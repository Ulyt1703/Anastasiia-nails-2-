<?php
declare(strict_types=1);

date_default_timezone_set('Europe/Amsterdam');
header('Content-Type: application/json; charset=utf-8');

// ================= НАЛАШТУВАННЯ TELEGRAM =================
const TG_BOT_TOKEN = '9274641326:AAHiKv7uJGKWAxDo5Fd5p2TfOcrrRCG60Wk';
const TG_CHAT_ID   = '6265638165';
const TG_SECRET    = 'nails_secret_2026_key'; // Секретний ключ для захисту вебхука

// Дозволені часові слоти (мають збігатися з TIME_SLOTS у script.js)
const ALLOWED_SLOTS = ['09:30', '11:00', '12:30', '14:00', '15:30', '17:00'];

function getPdo(): PDO {
    $dataDir = __DIR__ . '/data';
    if (!is_dir($dataDir)) {
        mkdir($dataDir, 0755, true);
    }

    // Захищаємо папку з файлом SQLite від прямого завантаження через браузер
    $htaccess = $dataDir . '/.htaccess';
    if (!file_exists($htaccess)) {
        file_put_contents(
            $htaccess,
            "Order Deny,Allow\nDeny from all\n<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n"
        );
    }

    $dbPath = $dataDir . '/bookings.sqlite';
    $pdo = new PDO('sqlite:' . $dbPath, null, null, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);

    $pdo->exec('PRAGMA busy_timeout = 5000;');
    $pdo->exec('PRAGMA journal_mode = WAL;');

    // Автоматичне створення таблиці при першому запуску
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            service_title TEXT NOT NULL,
            service_price TEXT NOT NULL,
            service_duration TEXT DEFAULT NULL,
            booking_date TEXT NOT NULL,
            booking_time TEXT NOT NULL,
            client_name TEXT NOT NULL,
            client_phone TEXT NOT NULL,
            notes TEXT DEFAULT NULL,
            lang TEXT NOT NULL DEFAULT 'nl',
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(booking_date, booking_time)
        )
    ");

    return $pdo;
}

function sendJson(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function strLength(string $value): int {
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

function tgApiRequest(string $method, array $params): ?array {
    if (TG_BOT_TOKEN === '' || str_starts_with(TG_BOT_TOKEN, 'ВСТАВ_')) {
        return null;
    }

    $ch = curl_init('https://api.telegram.org/bot' . TG_BOT_TOKEN . "/{$method}");
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 8,
        CURLOPT_POSTFIELDS     => $params,
    ]);
    $response = curl_exec($ch);
    curl_close($ch);

    return $response ? json_decode($response, true) : null;
}

$action = $_GET['action'] ?? '';

try {
    // 1. ОТРИМАННЯ ЗАЙНЯТИХ ГОДИН НА КОНКРЕТНУ ДАТУ
    if ($action === 'slots' && $_SERVER['REQUEST_METHOD'] === 'GET') {
        $date = $_GET['date'] ?? '';
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
            sendJson(['error' => 'Invalid date format'], 400);
        }

        $pdo = getPdo();
        $stmt = $pdo->prepare('SELECT booking_time FROM bookings WHERE booking_date = ?');
        $stmt->execute([$date]);
        $booked = $stmt->fetchAll(PDO::FETCH_COLUMN);

        sendJson([
            'ok'           => true,
            'date'         => $date,
            'booked_times' => $booked,
        ]);
    }

    // 2. СТВОРЕННЯ НОВОГО БРОНЮВАННЯ
    if ($action === 'book' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $raw = file_get_contents('php://input');
        $data = json_decode($raw, true) ?: $_POST;

        $serviceTitle    = trim((string)($data['service_title'] ?? ''));
        $servicePrice    = trim((string)($data['service_price'] ?? ''));
        $serviceDuration = trim((string)($data['service_duration'] ?? ''));
        $dateIso         = trim((string)($data['date_iso'] ?? ''));
        $dateFormatted   = trim((string)($data['date_formatted'] ?? $dateIso));
        $time            = trim((string)($data['time'] ?? ''));
        $name            = trim((string)($data['name'] ?? ''));
        $phone           = trim((string)($data['phone'] ?? ''));
        $notes           = trim((string)($data['notes'] ?? ''));
        $lang            = trim((string)($data['lang'] ?? 'nl'));

        if (
            $serviceTitle === '' ||
            !preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateIso) ||
            !in_array($time, ALLOWED_SLOTS, true) ||
            strLength($name) < 2 ||
            strLength($phone) < 6
        ) {
            sendJson(['ok' => false, 'code' => 'VALIDATION_ERROR'], 400);
        }

        $today = (new DateTimeImmutable('today'))->format('Y-m-d');
        if ($dateIso < $today) {
            sendJson(['ok' => false, 'code' => 'PAST_DATE'], 400);
        }

        $pdo = getPdo();

        try {
            $stmt = $pdo->prepare(
                'INSERT INTO bookings 
                (service_title, service_price, service_duration, booking_date, booking_time, client_name, client_phone, notes, lang)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $serviceTitle,
                $servicePrice,
                $serviceDuration !== '' ? $serviceDuration : null,
                $dateIso,
                $time,
                $name,
                $phone,
                $notes !== '' ? $notes : null,
                $lang,
            ]);
        } catch (PDOException $e) {
            if ((string)$e->getCode() === '23000' || str_contains($e->getMessage(), 'UNIQUE')) {
                sendJson(['ok' => false, 'code' => 'SLOT_TAKEN'], 409);
            }
            throw $e;
        }

        $bookingId = (int)$pdo->lastInsertId();

        // Сповіщення для адміністратора в Telegram
        $esc = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES, 'UTF-8');

        $tgText  = "💅 <b>Новий запис #{$bookingId} • Nails by Anastasia</b>\n\n";
        $tgText .= "✨ <b>Послуга:</b> " . $esc($serviceTitle) . " (" . $esc($servicePrice) . ")\n";
        $tgText .= "📅 <b>Дата:</b> " . $esc($dateFormatted) . " (<code>{$dateIso}</code>)\n";
        $tgText .= "⏰ <b>Час:</b> <b>" . $esc($time) . "</b>\n";
        $tgText .= "👤 <b>Клієнт:</b> " . $esc($name) . "\n";
        $tgText .= "📞 <b>Телефон:</b> <code>" . $esc($phone) . "</code>\n";
        if ($notes !== '') {
            $tgText .= "📝 <b>Коментар:</b> " . $esc($notes) . "\n";
        }
        $tgText .= "🌐 <b>Мова сайту:</b> " . strtoupper($esc($lang));

        $keyboard = json_encode([
            'inline_keyboard' => [[
                [
                    'text'          => '❌ Скасувати запис (звільнити час)',
                    'callback_data' => "cancel_{$bookingId}",
                ]
            ]]
        ], JSON_UNESCAPED_UNICODE);

        tgApiRequest('sendMessage', [
            'chat_id'      => TG_CHAT_ID,
            'text'         => $tgText,
            'parse_mode'   => 'HTML',
            'reply_markup' => $keyboard,
        ]);

        sendJson([
            'ok'         => true,
            'booking_id' => $bookingId,
        ]);
    }

    // 3. ВЕБХУК ДЛЯ КНОПКИ «СКАСУВАТИ ЗАПИС» У TELEGRAM
    if ($action === 'tg_webhook' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        if (($_GET['secret'] ?? '') !== TG_SECRET) {
            sendJson(['error' => 'Forbidden'], 403);
        }

        $update = json_decode(file_get_contents('php://input'), true);
        if (!empty($update['callback_query'])) {
            $cb     = $update['callback_query'];
            $cbId   = $cb['id'];
            $cbData = $cb['data'] ?? '';

            if (preg_match('/^cancel_(\d+)$/', $cbData, $m)) {
                $id  = (int)$m[1];
                $pdo = getPdo();
                $del = $pdo->prepare('DELETE FROM bookings WHERE id = ?');
                $del->execute([$id]);

                $chatId = $cb['message']['chat']['id'] ?? TG_CHAT_ID;
                $msgId  = $cb['message']['message_id'] ?? null;
                $oldTxt = $cb['message']['text'] ?? '';

                if ($msgId) {
                    tgApiRequest('editMessageText', [
                        'chat_id'    => $chatId,
                        'message_id' => $msgId,
                        'text'       => "🚫 <b>ЗАПИС #{$id} СКАСОВАНО (час знову вільний на сайті)</b>\n\n" . htmlspecialchars($oldTxt, ENT_QUOTES, 'UTF-8'),
                        'parse_mode' => 'HTML',
                    ]);
                }

                tgApiRequest('answerCallbackQuery', [
                    'callback_query_id' => $cbId,
                    'text'              => 'Запис скасовано! Цей час знову доступний на сайті.',
                    'show_alert'        => true,
                ]);
            }
        }

        sendJson(['ok' => true]);
    }

    // 4. ОДНОРАЗОВА РЕЄСТРАЦІЯ ВЕБХУКА (відкрити в браузері після заливки на HTTPS-хостинг)
    if ($action === 'set_webhook' && $_SERVER['REQUEST_METHOD'] === 'GET') {
        $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
        $host   = $_SERVER['HTTP_HOST'];
        $path   = strtok($_SERVER['REQUEST_URI'], '?');
        $url    = "{$scheme}://{$host}{$path}?action=tg_webhook&secret=" . urlencode(TG_SECRET);

        $res = tgApiRequest('setWebhook', ['url' => $url]);
        sendJson(['webhook_url' => $url, 'telegram_response' => $res]);
    }

    sendJson(['error' => 'Unknown action'], 404);
} catch (Throwable $e) {
    sendJson(['ok' => false, 'code' => 'SERVER_ERROR', 'message' => $e->getMessage()], 500);
}