document.addEventListener('DOMContentLoaded', () => {
  // ================= 0. ПРЕЛОАДЕР =================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    document.body.classList.add('is-loading');

    setTimeout(() => preloader.classList.add('step-hide-brand'), 1100);
    setTimeout(() => preloader.classList.add('step-draw-line'), 1450);
    setTimeout(() => {
      preloader.classList.add('step-open');
      document.body.classList.remove('is-loading');
    }, 2150);
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 3150);
  }

  // ================= 1. ШАПКА, БУРГЕР ТА ПЛАВНА ПОЯВА =================
  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  function closeMobileMenu() {
    nav.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !burger.contains(e.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revealObserver.observe(el));

  // ================= 2. ПРАЙС-ЛИСТ =================
  const pricelistData = [
    {
      category: { nl: "Categorie 01", en: "Category 01", ua: "Категорія 01" },
      items: [
        {
          title: { nl: "Behandeling 01", en: "Treatment 01", ua: "Послуга 01" },
          note: { nl: "Korte toevoeging (optioneel)", en: "Short note (optional)", ua: "Коротке уточнення (необов'язково)" },
          duration: "-- min",
          price: "€ --"
        },
        {
          title: { nl: "Behandeling 02", en: "Treatment 02", ua: "Послуга 02" },
          duration: "-- min",
          price: "€ --"
        },
        {
          title: { nl: "Behandeling 03", en: "Treatment 03", ua: "Послуга 03" },
          duration: "-- min",
          price: "€ --"
        },
        {
          title: { nl: "Behandeling 04", en: "Treatment 04", ua: "Послуга 04" },
          duration: "-- min",
          price: "€ --"
        }
      ]
    },
    {
      category: { nl: "Categorie 02", en: "Category 02", ua: "Категорія 02" },
      items: [
        {
          title: { nl: "Behandeling 01", en: "Treatment 01", ua: "Послуга 01" },
          duration: "-- min",
          price: "€ --"
        },
        {
          title: { nl: "Behandeling 02", en: "Treatment 02", ua: "Послуга 02" },
          duration: "-- min",
          price: "€ --"
        }
      ]
    },
    {
      category: { nl: "Categorie 03", en: "Category 03", ua: "Категорія 03" },
      items: [
        {
          title: { nl: "Extra Optie 01", en: "Extra Option 01", ua: "Додаткова опція 01" },
          duration: "-- min",
          price: "€ --"
        }
      ]
    }
  ];

  // ================= 3. СЛОВНИК ПЕРЕКЛАДІВ СТОРІНКИ =================
  const dictionary = {
    "Luxe Nagelstudio": { en: "Luxury Nail Studio", ua: "Люксова студія манікюру" },
    "Behandelingen": { en: "Treatments", ua: "Послуги" },
    "Prijslijst": { en: "Price list", ua: "Прайс-лист" },
    "Over ons": { en: "About us", ua: "Про нас" },
    "Galerij": { en: "Gallery", ua: "Галерея" },
    "Contact": { en: "Contact", ua: "Контакти" },
    "Afspraak maken": { en: "Book appointment", ua: "Записатися" },

    "Luxe Nagelverzorging & Esthetiek": { en: "Luxury Nail Care & Aesthetics", ua: "Люксовий догляд за нігтями та естетика" },
    "Verfijnde schoonheid tot in de": { en: "Refined beauty down to the", ua: "Витончена краса до" },
    "kleinste": { en: "smallest", ua: "найменших" },
    "details": { en: "details", ua: "деталей" },
    "Ervaar hoogwaardige manicure, BIAB en minimalistische nail art in een serene en exclusieve omgeving.": {
      en: "Experience high-end manicure, BIAB, and minimalist nail art in a serene and exclusive setting.",
      ua: "Відчуйте бездоганний манікюр, укріплення BIAB та мінімалістичний нейл-арт у спокійній та ексклюзивній атмосфері."
    },
    "Boek een behandeling": { en: "Book a treatment", ua: "Записатися на процедуру" },
    "Bekijk prijslijst →": { en: "View price list →", ua: "Переглянути прайс →" },

    "Onze Expertise": { en: "Our Expertise", ua: "Наша експертиза" },
    "Populaire Behandelingen": { en: "Popular Treatments", ua: "Популярні послуги" },
    "Hygiënische manicure & Gellak / BIAB-coating": { en: "Hygienic manicure & Gel polish / BIAB coating", ua: "Гігієнічний манікюр & гель-лак / покриття BIAB" },
    "Natuurlijke versteviging van de nagels met een langdurige, elegante glans en perfecte vormgeving.": {
      en: "Natural nail strengthening with a long-lasting, elegant shine and impeccable shaping.",
      ua: "Природне зміцнення нігтів зі стійким, елегантним блиском та бездоганною формою."
    },
    "Pedicure & Gelnagellak coating": { en: "Pedicure & Gel Nail Polish Coating", ua: "Педикюр та покриття гель-лаком" },
    "Strakke nagelverlenging op maat met aandacht voor anatomie, comfort en een verfijnde afwerking.": {
      en: "Sleek, custom nail extensions crafted with attention to anatomy, comfort, and a refined finish.",
      ua: "Витончене нарощування нігтів з урахуванням анатомії, комфорту та бездоганного фінішу."
    },
    "Nagelverlenging": { en: "Nail extension", ua: "Нарощування нігтів" },
    "Complete verzorging van de voeten inclusief scrub, voedend masker en gellak naar keuze.": {
      en: "Complete foot care including exfoliating scrub, nourishing mask, and gel polish of your choice.",
      ua: "Комплексний догляд за стопами, включаючи скраб, живильну маску та покриття гель-лаком на вибір."
    },

    "Tarieven": { en: "Rates", ua: "Тарифи" },

    "De Studio": { en: "The Studio", ua: "Про студію" },
    "Rust, hygiëne en pure kwaliteit": { en: "Serenity, hygiene, and pure quality", ua: "Спокій, гігієна та бездоганна якість" },
    "Bij Nails by Anastasia draait alles om persoonlijke aandacht. Wij werken uitsluitend met gecertificeerde premium producten en medische sterilisatie, zodat jij onbezorgd kunt ontspannen.": {
      en: "At Nails by Anastasia, everything revolves around personal attention. We work exclusively with certified premium products and medical-grade sterilization, allowing you to relax without a worry.",
      ua: "У Nails by Anastasia все побудовано навколо індивідуальної уваги до вас. Ми працюємо виключно із сертифікованими преміум-матеріалами та медичною стерилізацією, щоб ви почувалися в абсолютному комфорті та безпеці."
    },
    "Meer over ons": { en: "More about us", ua: "Дізнатися більше" },

    "Exclusieve nagelstudio voor moderne elegantie.": {
      en: "Exclusive nail studio for modern elegance.",
      ua: "Ексклюзивна студія манікюру для сучасної елегантності."
    },
    "Di – Za: 09:30 – 18:30": { en: "Tue – Sat: 09:30 – 18:30", ua: "Вт – Сб: 09:30 – 18:30" },
    "© 2026 Nails by Anastasia Nail Studio. Alle rechten voorbehouden.": {
      en: "© 2026 Nails by Anastasia Nail Studio. All rights reserved.",
      ua: "© 2026 Nails by Anastasia Nail Studio. Усі права захищено."
    }
  };

  // ================= 4. РЕНДЕР ПРАЙСУ ТА ПЕРЕМИКАННЯ МОВ =================
  let activeTabIndex = 0;

  function renderPricelist(lang) {
    const container = document.getElementById('pricelist-container');
    if (!container) return;

    const tabsHtml = pricelistData.map((cat, idx) => `
      <button class="tab-btn ${idx === activeTabIndex ? 'active' : ''}" data-idx="${idx}">
        ${cat.category[lang] || cat.category.nl}
      </button>
    `).join('');

    const panelsHtml = pricelistData.map((cat, idx) => `
      <div class="tab-panel ${idx === activeTabIndex ? 'active' : ''}">
        <div class="price-grid">
          ${cat.items.map(item => `
            <div class="price-row">
              <div class="price-row__top">
                <span class="price-row__title">${item.title[lang] || item.title.nl}</span>
                ${item.duration ? `<span class="price-row__duration">${item.duration}</span>` : ''}
                <span class="price-row__line"></span>
                <span class="price-row__price">${item.price}</span>
              </div>
              ${item.note ? `<p class="price-row__note">${item.note[lang] || item.note.nl}</p>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="tabs__nav">${tabsHtml}</div>
      <div class="tabs__content">${panelsHtml}</div>
    `;

    container.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTabIndex = Number(btn.dataset.idx);
        renderPricelist(lang);
      });
    });
  }

  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (parent.closest('.notranslate') || parent.closest('#pricelist-container')) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  let currentNode;
  while ((currentNode = walker.nextNode())) {
    currentNode._origText = currentNode.nodeValue;
    textNodes.push(currentNode);
  }

  const langButtons = document.querySelectorAll('.lang-btn');

  // ================= 5. РЕАЛЬНЕ ОНЛАЙН-БРОНЮВАННЯ (PHP + MySQL + Telegram) =================
  const API_URL = "./bookingsCheck.php";
  const SALON_WHATSAPP = "312345678"; // <-- Впиши реальний номер телефону салону без "+"
  const TIME_SLOTS = ["09:30", "11:00", "12:30", "14:00", "15:30", "17:00"];

  const bookingText = {
    nl: {
      eyebrow: "Online Reserveren",
      title: "Afspraak maken",
      step1: "Behandeling",
      step2: "Datum & Tijd",
      step3: "Gegevens",
      next: "Volgende →",
      back: "← Terug",
      date: "Kies een datum",
      time: "Kies een tijdstip",
      name: "Jouw naam",
      namePh: "Bijv. Emma de Vries",
      phone: "Telefoon / WhatsApp",
      notes: "Opmerking (optioneel)",
      notesPh: "Bijv. oude gellak verwijderen of nail art",
      submit: "Afspraak bevestigen",
      submitting: "Bezig met boeken...",
      errTime: "Selecteer eerst een gewenst tijdstip.",
      errSlotTaken: "Dit tijdstip is zojuist door iemand anders geboekt. Kies een ander tijdstip.",
      errServer: "Er is een verbindingsfout opgetreden. Probeer het opnieuw.",
      okEyebrow: (id) => `Bevestigd • Reservering #${id}`,
      okTitle: "Jouw afspraak staat vast!",
      okDesc: "Bedankt! Jouw tijdstip is gereserveerd in onze agenda en de studio heeft direct een melding ontvangen.",
      doneBtn: "Sluiten",
      waOptBtn: "Vraag of foto sturen via WhatsApp",
      lblWhen: "Wanneer",
      lblCost: "Kosten",
      sumService: "Behandeling",
      sumClient: "Klant",
      sumLocation: "Locatie",
      sumNotes: "Opmerking",
      waMsg: (id, s, d, t, n) =>
        `Hallo! Mijn reservering #${id} staat gepland bij Nails by Anastasia (${s}, ${d} om ${t}). Naam: ${n}.`
    },
    en: {
      eyebrow: "Online Booking",
      title: "Book an appointment",
      step1: "Treatment",
      step2: "Date & Time",
      step3: "Details",
      next: "Next →",
      back: "← Back",
      date: "Choose a date",
      time: "Choose a time slot",
      name: "Your name",
      namePh: "E.g. Emma Smith",
      phone: "Phone / WhatsApp",
      notes: "Note (optional)",
      notesPh: "E.g. old gel removal or nail art",
      submit: "Confirm appointment",
      submitting: "Booking...",
      errTime: "Please select a preferred time slot first.",
      errSlotTaken: "This time slot was just booked by someone else. Please pick another time.",
      errServer: "Connection error. Please try again.",
      okEyebrow: (id) => `Confirmed • Booking #${id}`,
      okTitle: "Your appointment is booked!",
      okDesc: "Thank you! Your time slot is locked in our schedule and the studio has been notified.",
      doneBtn: "Close",
      waOptBtn: "Send a question or photo via WhatsApp",
      lblWhen: "When",
      lblCost: "Total price",
      sumService: "Treatment",
      sumClient: "Client",
      sumLocation: "Location",
      sumNotes: "Note",
      waMsg: (id, s, d, t, n) =>
        `Hello! My booking #${id} at Nails by Anastasia is confirmed (${s}, ${d} at ${t}). Name: ${n}.`
    },
    ua: {
      eyebrow: "Онлайн-запис",
      title: "Записатися на візит",
      step1: "Послуга",
      step2: "Дата і час",
      step3: "Контакти",
      next: "Далі →",
      back: "← Назад",
      date: "Оберіть дату",
      time: "Оберіть зручний час",
      name: "Ваше ім'я",
      namePh: "Напр. Анна",
      phone: "Телефон / WhatsApp",
      notes: "Коментар (необов'язково)",
      notesPh: "Напр. зняття старого покриття або дизайн",
      submit: "Підтвердити запис",
      submitting: "Бронюємо...",
      errTime: "Будь ласка, спочатку оберіть зручний час.",
      errSlotTaken: "Цей час щойно встиг забронювати інший клієнт. Будь ласка, оберіть іншу годину.",
      errServer: "Помилка з'єднання із сервером. Спробуйте ще раз.",
      okEyebrow: (id) => `Підтверджено • Запис #${id}`,
      okTitle: "Ваш візит заброньовано!",
      okDesc: "Дякуємо! Обраний час закріплено за вами в розкладі, а майстер уже отримав сповіщення.",
      doneBtn: "Закрити",
      waOptBtn: "Надіслати фото дизайну у WhatsApp",
      lblWhen: "Коли",
      lblCost: "Вартість",
      sumService: "Послуга",
      sumClient: "Клієнт",
      sumLocation: "Адреса",
      sumNotes: "Коментар",
      waMsg: (id, s, d, t, n) =>
        `Вітаю! Мій запис #${id} до Nails by Anastasia підтверджено (${s}, ${d} о ${t}). Ім'я: ${n}.`
    }
  };

  const modal = document.getElementById('booking-modal');
  let bkCurrentStep = 1;
  let bkCatIdx = 0;
  let bkItemIdx = 0;
  let selectedDateIdx = 0;
  let selectedTimeStr = "";
  let bookedSlotsCache = {}; // { "2026-11-24": ["11:00", "14:00"] }

  function toLocalIsoDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getUpcomingWorkDays(count = 15) {
    const days = [];
    const cursor = new Date();
    cursor.setDate(cursor.getDate() + 1);
    while (days.length < count) {
      const dow = cursor.getDay();
      if (dow !== 0 && dow !== 1) days.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    return days;
  }

  const workDays = getUpcomingWorkDays(15);

  function formatFullDate(dateObj, lang) {
    const locale = lang === 'ua' ? 'uk-UA' : (lang === 'en' ? 'en-GB' : 'nl-NL');
    return new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'long' }).format(dateObj);
  }

  // Завантаження актуальних зайнятих годин із MySQL через api.php
  async function loadBookedSlotsForDate(dateIso) {
    const timesContainer = document.getElementById('bk-times');
    timesContainer?.classList.add('is-loading-slots');

    try {
      const res = await fetch(`${API_URL}?action=slots&date=${encodeURIComponent(dateIso)}`, {
        cache: 'no-store'
      });
      const json = await res.json();
      if (json.ok && Array.isArray(json.booked_times)) {
        bookedSlotsCache[dateIso] = json.booked_times;
      }
    } catch (err) {
      console.error('Slots fetch error:', err);
    } finally {
      timesContainer?.classList.remove('is-loading-slots');
      const currentLang = localStorage.getItem('site_lang') || 'nl';
      updateBookingUI(currentLang);
    }
  }

  function canNavigateToStep(targetStep) {
    if (targetStep === bkCurrentStep) return false;
    if (targetStep < bkCurrentStep) return true;
    if (targetStep === 2) return true;
    if (targetStep === 3) return Boolean(selectedTimeStr);
    return false;
  }

  function goToBookingStep(step) {
    bkCurrentStep = step;
    document.querySelectorAll('.bk-pane').forEach(p => {
      p.classList.toggle('active', Number(p.dataset.stepPane) === step);
    });
    document.querySelectorAll('.bk-step').forEach(ind => {
      const num = Number(ind.dataset.stepInd);
      ind.classList.toggle('active', num === step);
      ind.classList.toggle('done', num < step);
      ind.classList.toggle('is-clickable', canNavigateToStep(num));
    });
  }

  function updateBookingUI(lang) {
    if (!modal) return;
    const t = bookingText[lang] || bookingText.nl;
    const locale = lang === 'ua' ? 'uk-UA' : (lang === 'en' ? 'en-GB' : 'nl-NL');

    document.getElementById('bk-eyebrow').textContent = t.eyebrow;
    document.getElementById('bk-title').textContent = t.title;
    document.getElementById('bk-step1-lbl').textContent = t.step1;
    document.getElementById('bk-step2-lbl').textContent = t.step2;
    document.getElementById('bk-step3-lbl').textContent = t.step3;

    document.getElementById('bk-to-step2').textContent = t.next;
    document.getElementById('bk-to-step3').textContent = t.next;
    document.getElementById('bk-back-to-1').textContent = t.back;
    document.getElementById('bk-back-to-2').textContent = t.back;

    document.getElementById('bk-label-date').textContent = t.date;
    document.getElementById('bk-label-time').textContent = t.time;
    document.getElementById('bk-label-name').textContent = t.name;
    document.getElementById('bk-name').placeholder = t.namePh;
    document.getElementById('bk-label-phone').textContent = t.phone;
    document.getElementById('bk-label-notes').textContent = t.notes;
    document.getElementById('bk-notes').placeholder = t.notesPh;
    document.getElementById('bk-submit').textContent = t.submit;

    document.getElementById('bk-done-close-btn').textContent = t.doneBtn;
    document.getElementById('bk-whatsapp-btn').textContent = t.waOptBtn;

    // 1. Рендер категорій-пігулок
    const catContainer = document.getElementById('bk-cat-pills');
    catContainer.innerHTML = pricelistData.map((cat, idx) => `
      <button type="button" class="bk-cat-pill ${idx === bkCatIdx ? 'active' : ''}" data-cat="${idx}">
        ${cat.category[lang] || cat.category.nl}
      </button>
    `).join('');

    catContainer.querySelectorAll('.bk-cat-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        bkCatIdx = Number(pill.dataset.cat);
        bkItemIdx = 0;
        updateBookingUI(lang);
      });
    });

    // 2. Рендер карток послуг обраної категорії
    const activeCat = pricelistData[bkCatIdx] || pricelistData[0];
    const listContainer = document.getElementById('bk-service-list');
    listContainer.innerHTML = activeCat.items.map((item, idx) => {
      const title = item.title[lang] || item.title.nl;
      const note = item.note ? (item.note[lang] || item.note.nl) : '';
      const meta = [item.duration, note].filter(Boolean).join(' • ');

      return `
        <button type="button" class="bk-service-card ${idx === bkItemIdx ? 'active' : ''}" data-item="${idx}">
          <div>
            <span class="bk-service-card__name">${title}</span>
            ${meta ? `<span class="bk-service-card__meta">${meta}</span>` : ''}
          </div>
          <div class="bk-service-card__right">
            <span class="bk-service-card__price">${item.price}</span>
            <span class="bk-service-card__check">&#10003;</span>
          </div>
        </button>
      `;
    }).join('');

    listContainer.querySelectorAll('.bk-service-card').forEach(card => {
      card.addEventListener('click', () => {
        bkItemIdx = Number(card.dataset.item);
        updateBookingUI(lang);
      });
    });

    const chosenItem = activeCat.items[bkItemIdx] || activeCat.items[0];
    const chosenTitle = chosenItem.title[lang] || chosenItem.title.nl;
    document.getElementById('bk-step1-preview').innerHTML = `<strong>${chosenTitle}</strong> (${chosenItem.price})`;

    // 3. Рендер дат
    const datesContainer = document.getElementById('bk-dates');
    const prevDateScroll = datesContainer.scrollLeft;
    datesContainer.innerHTML = workDays.map((dateObj, idx) => {
      const dayName = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(dateObj);
      const dayNum = dateObj.getDate();
      const monthName = new Intl.DateTimeFormat(locale, { month: 'short' }).format(dateObj);

      return `
        <button type="button" class="date-chip ${idx === selectedDateIdx ? 'active' : ''}" data-idx="${idx}">
          <span class="date-chip__day">${dayName}</span>
          <span class="date-chip__num">${dayNum}</span>
          <span class="date-chip__month">${monthName}</span>
        </button>
      `;
    }).join('');
    datesContainer.scrollLeft = prevDateScroll;

    datesContainer.querySelectorAll('.date-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        selectedDateIdx = Number(chip.dataset.idx);
        document.getElementById('bk-error-step2').textContent = "";
        updateBookingUI(lang);
        loadBookedSlotsForDate(toLocalIsoDate(workDays[selectedDateIdx]));
      });
    });

    // 4. Рендер часу з урахуванням даних із сервера
    const currentDayIso = toLocalIsoDate(workDays[selectedDateIdx]);
    const bookedTimesForDay = bookedSlotsCache[currentDayIso] || [];

    if (bookedTimesForDay.includes(selectedTimeStr)) {
      selectedTimeStr = "";
    }

    const timesContainer = document.getElementById('bk-times');
    timesContainer.innerHTML = TIME_SLOTS.map(slot => {
      const isBooked = bookedTimesForDay.includes(slot);
      const isActive = !isBooked && selectedTimeStr === slot;
      return `
        <button type="button"
          class="time-chip ${isActive ? 'active' : ''} ${isBooked ? 'is-booked' : ''}"
          data-time="${slot}"
          ${isBooked ? 'disabled' : ''}>
          ${slot}
        </button>
      `;
    }).join('');

    timesContainer.querySelectorAll('.time-chip:not(.is-booked)').forEach(chip => {
      chip.addEventListener('click', () => {
        timesContainer.querySelectorAll('.time-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        selectedTimeStr = chip.dataset.time;
        document.getElementById('bk-error-step2').textContent = "";
        document.querySelector('.bk-step[data-step-ind="3"]')?.classList.add('is-clickable');
      });
    });

    // 5. Живий чек на Кроці 3
    const fullDate = formatFullDate(workDays[selectedDateIdx], lang);
    document.getElementById('bk-mini-receipt').innerHTML = `
      <div class="bk-mini-receipt__main">
        <strong>${chosenTitle}</strong>
        <span>${fullDate}${selectedTimeStr ? ` • ${selectedTimeStr}` : ''}</span>
      </div>
      <div class="bk-mini-receipt__price">${chosenItem.price}</div>
    `;
  }

  // Навігація між кроками
  document.querySelectorAll('.bk-step').forEach(ind => {
    ind.addEventListener('click', () => {
      const targetStep = Number(ind.dataset.stepInd);
      if (targetStep === bkCurrentStep) return;

      const lang = localStorage.getItem('site_lang') || 'nl';
      const t = bookingText[lang] || bookingText.nl;

      if (targetStep === 3 && !selectedTimeStr) {
        goToBookingStep(2);
        document.getElementById('bk-error-step2').textContent = t.errTime;
        return;
      }

      document.getElementById('bk-error-step2').textContent = "";
      document.getElementById('bk-error-step3').textContent = "";

      if (targetStep === 2) {
        loadBookedSlotsForDate(toLocalIsoDate(workDays[selectedDateIdx]));
      }
      if (targetStep === 3) {
        updateBookingUI(lang);
      }
      goToBookingStep(targetStep);
    });
  });

  document.getElementById('bk-to-step2')?.addEventListener('click', () => {
    goToBookingStep(2);
    loadBookedSlotsForDate(toLocalIsoDate(workDays[selectedDateIdx]));
  });

  document.getElementById('bk-back-to-1')?.addEventListener('click', () => {
    goToBookingStep(1);
  });

  document.getElementById('bk-to-step3')?.addEventListener('click', () => {
    const lang = localStorage.getItem('site_lang') || 'nl';
    const t = bookingText[lang] || bookingText.nl;
    if (!selectedTimeStr) {
      document.getElementById('bk-error-step2').textContent = t.errTime;
      return;
    }
    document.getElementById('bk-error-step3').textContent = "";
    updateBookingUI(lang);
    goToBookingStep(3);
  });

  document.getElementById('bk-back-to-2')?.addEventListener('click', () => {
    document.getElementById('bk-error-step3').textContent = "";
    goToBookingStep(2);
    loadBookedSlotsForDate(toLocalIsoDate(workDays[selectedDateIdx]));
  });

  function openBookingModal() {
    if (!modal) return;
    const currentLang = localStorage.getItem('site_lang') || 'nl';
    document.getElementById('booking-success-view').hidden = true;
    document.getElementById('booking-form').hidden = false;
    document.getElementById('bk-stepper').hidden = false;
    document.getElementById('bk-error-step2').textContent = "";
    document.getElementById('bk-error-step3').textContent = "";
    goToBookingStep(1);
    updateBookingUI(currentLang);
    loadBookedSlotsForDate(toLocalIsoDate(workDays[selectedDateIdx]));
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-loading');
    closeMobileMenu();
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-loading');
  }

  document.querySelectorAll('a[href="#afspraak"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  modal?.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', closeBookingModal);
  });

  document.getElementById('bk-done-close-btn')?.addEventListener('click', closeBookingModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeBookingModal();
  });

  // Відправка реального бронювання на PHP + MySQL
  const bookingForm = document.getElementById('booking-form');
  const submitBtn = document.getElementById('bk-submit');

  bookingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const lang = localStorage.getItem('site_lang') || 'nl';
    const t = bookingText[lang] || bookingText.nl;
    const errStep3 = document.getElementById('bk-error-step3');
    if (errStep3) errStep3.textContent = "";

    const chosenCat = pricelistData[bkCatIdx] || pricelistData[0];
    const chosenItem = chosenCat.items[bkItemIdx] || chosenCat.items[0];
    const serviceTitle = chosenItem.title[lang] || chosenItem.title.nl;
    const servicePrice = chosenItem.price;
    const serviceDuration = chosenItem.duration || '';

    const dateObj = workDays[selectedDateIdx];
    const dateIso = toLocalIsoDate(dateObj);
    const dateVal = formatFullDate(dateObj, lang);
    const nameVal = document.getElementById('bk-name').value.trim();
    const phoneVal = document.getElementById('bk-phone').value.trim();
    const notesVal = document.getElementById('bk-notes').value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = t.submitting;

    try {
      const res = await fetch(`${API_URL}?action=book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_title: serviceTitle,
          service_price: servicePrice,
          service_duration: serviceDuration,
          date_iso: dateIso,
          date_formatted: dateVal,
          time: selectedTimeStr,
          name: nameVal,
          phone: phoneVal,
          notes: notesVal,
          lang
        })
      });

      const result = await res.json();

      // Якщо хтось встиг забрати цей час на 1 секунду раніше
      if (res.status === 409 || result.code === 'SLOT_TAKEN') {
        selectedTimeStr = "";
        await loadBookedSlotsForDate(dateIso);
        goToBookingStep(2);
        document.getElementById('bk-error-step2').textContent = t.errSlotTaken;
        return;
      }

      if (!res.ok || !result.ok) {
        if (errStep3) errStep3.textContent = t.errServer;
        return;
      }

      // Додаємо щойно заброньований слот у локальний кеш
      if (!bookedSlotsCache[dateIso]) bookedSlotsCache[dateIso] = [];
      if (!bookedSlotsCache[dateIso].includes(selectedTimeStr)) {
        bookedSlotsCache[dateIso].push(selectedTimeStr);
      }

      const bookingId = result.booking_id;
      document.getElementById('bk-ok-eyebrow').textContent = t.okEyebrow(bookingId);
      document.getElementById('bk-ok-title').textContent = t.okTitle;
      document.getElementById('bk-ok-desc').textContent = t.okDesc;

      document.getElementById('bk-summary').innerHTML = `
        <div class="bk-highlight-grid">
          <div class="bk-highlight-box">
            <span class="bk-highlight-box__label">${t.lblWhen}</span>
            <span class="bk-highlight-box__val">${dateVal}</span>
            <span class="bk-highlight-box__sub">${selectedTimeStr}</span>
          </div>
          <div class="bk-highlight-box">
            <span class="bk-highlight-box__label">${t.lblCost}</span>
            <span class="bk-highlight-box__price">${servicePrice}</span>
            ${serviceDuration ? `<span class="bk-highlight-box__sub">${serviceDuration}</span>` : ''}
          </div>
        </div>

        <div class="bk-details-list">
          <div class="bk-summary-row"><span>${t.sumService}</span><strong>${serviceTitle}</strong></div>
          <div class="bk-summary-row"><span>${t.sumClient}</span><strong>${nameVal} (${phoneVal})</strong></div>
          <div class="bk-summary-row"><span>${t.sumLocation}</span><strong>Kerkstraat 12, Eindhoven</strong></div>
          ${notesVal ? `<div class="bk-summary-row"><span>${t.sumNotes}</span><strong>${notesVal}</strong></div>` : ''}
        </div>
      `;

      const waBtn = document.getElementById('bk-whatsapp-btn');
      const waText = encodeURIComponent(t.waMsg(bookingId, serviceTitle, dateVal, selectedTimeStr, nameVal));
      waBtn.href = `https://wa.me/${SALON_WHATSAPP}?text=${waText}`;

      // Очищаємо вибір часу для наступних записів
      selectedTimeStr = "";

      document.getElementById('booking-form').hidden = true;
      document.getElementById('bk-stepper').hidden = true;
      document.getElementById('booking-success-view').hidden = false;
    } catch (err) {
      console.error(err);
      if (errStep3) errStep3.textContent = t.errServer;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t.submit;
    }
  });

  // ================= 6. ФУНКЦІЯ ЗМІНИ МОВИ ТА СТАРТ =================
  function setLanguage(lang) {
    if (!['nl', 'en', 'ua'].includes(lang)) lang = 'nl';

    textNodes.forEach(node => {
      const orig = node._origText;
      const clean = orig.replace(/\s+/g, ' ').trim();

      if (lang === 'nl') {
        node.nodeValue = orig;
      } else if (dictionary[clean] && dictionary[clean][lang]) {
        const leadingSpace = orig.match(/^\s*/)[0];
        const trailingSpace = orig.match(/\s*$/)[0];
        node.nodeValue = leadingSpace + dictionary[clean][lang] + trailingSpace;
      } else if (clean.startsWith('vanaf ')) {
        const prefix = lang === 'en' ? 'from ' : 'від ';
        node.nodeValue = orig.replace('vanaf ', prefix);
      }
    });

    renderPricelist(lang);
    updateBookingUI(lang);

    langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
    document.documentElement.lang = lang === 'ua' ? 'uk' : lang;
    localStorage.setItem('site_lang', lang);
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  setLanguage(localStorage.getItem('site_lang') || 'nl');
});