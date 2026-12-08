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

  // ================= 2. ПРАЙС-ЛИСТ ТА ПРАВИЛА СТУДІЇ =================
  const studioPoliciesData = {
    nl: {
      bookingTitle: "Annuleringsbeleid",
      bookingSubtitle: "Lees dit zorgvuldig voordat je boekt:",
      bookingItems: [
        "Annuleren of verzetten dient minimaal 12 uur van tevoren te gebeuren.",
        "Bij te late annulering of het niet verschijnen (no-show) wordt 100% van de behandeling in rekening gebracht."
      ],
      guaranteeTitle: "5 Dagen Garantie",
      guaranteeSubtitle: "Wij bieden 5 dagen garantie na jouw afspraak.",
      guaranteeItems: [
        "Voldoet iets niet aan het verwachte resultaat, dan zorgen wij voor een kosteloze correctie.",
        "Neem binnen 5 dagen contact met ons op en stuur een foto ter beoordeling."
      ],
      notCoveredTitle: "Niet gedekt",
      notCoveredSubtitle: "De garantie is niet van toepassing indien:",
      notCoveredItems: [
        "De nazorginstructies niet zijn opgevolgd",
        "Externe factoren het resultaat hebben beïnvloed",
        "De klant van gedachten is veranderd over het resultaat",
        "Het werk is aangepast door een andere specialist",
        "Er meer dan 5 dagen zijn verstreken"
      ],
      footerNote: "Bedankt voor je begrip",
      modalSummary: "Lees voor het boeken: annuleringsbeleid (12u) & 5 dagen garantie"
    },
    en: {
      bookingTitle: "Booking Policy",
      bookingSubtitle: "Please read before booking:",
      bookingItems: [
        "Cancellations or rescheduling must be made at least 12 hours in advance.",
        "Late cancellations or no-shows will be charged 100% of the service."
      ],
      guaranteeTitle: "5-Day Guarantee",
      guaranteeSubtitle: "We offer a 5-day guarantee after your appointment.",
      guaranteeItems: [
        "If something doesn’t meet the expected result, we provide a free adjustment.",
        "Please contact us within 5 days and send a photo for evaluation."
      ],
      notCoveredTitle: "Not Covered",
      notCoveredSubtitle: "The guarantee does not apply if:",
      notCoveredItems: [
        "Aftercare instructions were not followed",
        "External factors affected the result",
        "The client changed their mind about the result",
        "Work was modified by another specialist",
        "More than 5 days have passed"
      ],
      footerNote: "Thank you for your understanding",
      modalSummary: "Please read before booking: 12h cancellation policy & 5-day guarantee"
    },
    ua: {
      bookingTitle: "Правила запису",
      bookingSubtitle: "Будь ласка, ознайомтеся перед бронюванням:",
      bookingItems: [
        "Скасування або перенесення запису можливе щонайменше за 12 годин до візиту.",
        "У разі пізнього скасування або неявки (no-show) стягується 100% вартості послуги."
      ],
      guaranteeTitle: "Гарантія 5 днів",
      guaranteeSubtitle: "Ми надаємо гарантію 5 днів після вашого візиту.",
      guaranteeItems: [
        "Якщо результат не відповідає очікуваному, ми безкоштовно виконаємо корекцію.",
        "Зв’яжіться з нами протягом 5 днів та надішліть фото для оцінки."
      ],
      notCoveredTitle: "Гарантія не поширюється",
      notCoveredSubtitle: "Гарантія не діє, якщо:",
      notCoveredItems: [
        "Не дотримувалися рекомендації щодо догляду",
        "На результат вплинули зовнішні фактори",
        "Клієнт змінив думку щодо обраного результату",
        "Роботу змінював або коригував інший майстер",
        "Минуло більше 5 днів"
      ],
      footerNote: "Дякуємо за розуміння",
      modalSummary: "Ознайомтеся перед записом: перенесення за 12 год та гарантія 5 днів"
    }
  };

  const pricelistData = [
    {
      category: { nl: "Manicure", en: "Manicure", ua: "Манікюр" },
      notes: {
        nl: {
          title: "Extra Verzorging",
          items: [
            "Elke behandeling wordt afgesloten met verzorgende en hydraterende mousse, handcrème en nagelriemolie om de huid en nagelriemen optimaal te verzorgen.",
            "De aangegeven behandeltijden zijn indicatief en kunnen variëren afhankelijk van de conditie van de nagels en de complexiteit van de behandeling.",
            "Nageldesign wordt apart berekend boven op de prijs van de gekozen behandeling."
          ]
        },
        en: {
          title: "Aftercare",
          items: [
            "Every treatment is finished with moisturising foam or hand cream and cuticle oil to nourish and hydrate the skin and cuticles.",
            "All treatment durations are approximate and may vary depending on the condition of the nails and the complexity of the service.",
            "Nail design is charged in addition to the selected manicure or nail extension service."
          ]
        },
        ua: {
          title: "Додатковий догляд",
          items: [
            "Кожна процедура завершується зволоженням шкіри рук та кутикули за допомогою професійної пінки, крему та олійки для кутикули.",
            "Зазначений час є орієнтовним і може змінюватися залежно від стану нігтів та складності роботи.",
            "Вартість дизайну додається до вартості основної процедури."
          ]
        }
      },
      importantNotice: {
        nl: {
          title: "Belangrijke Mededeling",
          paragraphs: [
            "In onze studio gebruiken wij geen acryl vanwege de mogelijke negatieve effecten op de gezondheid van de natuurlijke nagels en de gezondheid van zowel onze klanten als nagelstylisten.",
            "In plaats daarvan gebruiken wij polygel als alternatief voor nagelverlengingen.",
            "Het verwijderen van bestaande acrylnagels is mogelijk bij het boeken van een nieuwe nagelverlenging in onze studio, tegen een toeslag van €10."
          ]
        },
        en: {
          title: "Important Notice",
          paragraphs: [
            "At our studio, we do not use acrylic due to its potential negative effects on nail health and the health of both our clients and nail technicians.",
            "Instead, we use polygel as an alternative for nail extensions.",
            "Removal of existing acrylic is available when booking a new nail extension service at our studio, with an additional fee of €10."
          ]
        },
        ua: {
          title: "Важливо!",
          paragraphs: [
            "У нашій студії ми не використовуємо акрил через потенційний негативний вплив на здоров’я нігтів, майстра та клієнта.",
            "Для нарощування ми використовуємо полігель — сучасну альтернативу акрилу.",
            "Зняття акрилового матеріалу можливе при бронюванні нового нарощування в нашій студії з додатковою оплатою 10 €."
          ]
        }
      },
      items: [
        // --- MANICURE ---
        {
          group: { nl: "Manicure", en: "Manicure", ua: "Манікюр" },
          title: {
            nl: "Manicure met Gellak / BIAB",
            en: "Manicure with Gel Polish / BIAB",
            ua: "Гігієнічний манікюр з покриттям гель-лаком / BIAB"
          },
          note: {
            nl: "Combi-manicure met behulp van een elektrische frees en het knippen van de nagelriemen. Inclusief het vijlen van de nagels in de gewenste vorm, voorbereiding van de nagelplaat en het aanbrengen van gellak of BIAB met egalisatie.",
            en: "Combined manicure using an e-file and cuticle trimming. Includes nail shaping, nail plate preparation and application of gel polish or BIAB with nail levelling.",
            ua: "Комбінований манікюр із використанням фрезера та обрізанням кутикули. Надання нігтям бажаної форми, підготовка нігтьової пластини, нанесення гель-лаку або BIAB з вирівнюванням."
          },
          duration: { nl: "1 uur en 30 minuten", en: "1 hour 30 minutes", ua: "1 год 30 хв" },
          price: { nl: "€70", en: "€70", ua: "70 €" }
        },
        {
          group: { nl: "Manicure", en: "Manicure", ua: "Манікюр" },
          title: {
            nl: "Manicure zonder Lak",
            en: "Manicure without Polish",
            ua: "Гігієнічний манікюр без покриття"
          },
          note: {
            nl: "Combi-manicure inclusief het verzorgen van de nagelriemen met een elektrische frees en het knippen ervan met een schaartje of nagelriemtang. Inclusief het vijlen van de nagels in de gewenste vorm en het zorgvuldig voorbereiden van de natuurlijke nagelplaat.",
            en: "Combined manicure including e-file cuticle work and cuticle trimming with scissors or nippers, nail shaping and gentle preparation of the natural nail plate.",
            ua: "Комбінована обробка кутикули фрезером та ножицями/кусачками, надання нігтям бажаної форми та делікатна обробка нігтьової пластини."
          },
          duration: { nl: "45–50 minuten", en: "45–50 minutes", ua: "45–50 хв" },
          price: { nl: "€55", en: "€55", ua: "55 €" }
        },
        {
          group: { nl: "Manicure", en: "Manicure", ua: "Манікюр" },
          title: {
            nl: "Extra Nagelversteviging met Base / Buildergel",
            en: "Additional Nail Strengthening with Base / Builder Gel",
            ua: "Додаткове укріплення базою / гелем"
          },
          note: {
            nl: "Extra versteviging van de natuurlijke nagels voor meer stevigheid en een betere duurzaamheid van de manicure.",
            en: "Additional strengthening of natural nails to improve their strength and enhance the durability of the manicure.",
            ua: "Додаткове укріплення натуральних нігтів для підвищення їхньої міцності та стійкості покриття."
          },
          duration: { nl: "+10 minuten", en: "+10 minutes", ua: "10 хв" },
          price: { nl: "+€10", en: "+€10", ua: "+10 €" }
        },
        {
          group: { nl: "Manicure", en: "Manicure", ua: "Манікюр" },
          title: {
            nl: "Verwijderen van Product van een Andere Nagelstylist / Salon (zonder manicure)",
            en: "Removal of Product Applied by Another Nail Technician / Salon (without a manicure)",
            ua: "Зняття покриття іншого майстра / салону без подальшого манікюру"
          },
          note: {
            nl: "Een aparte behandeling voor het verwijderen van product dat door een andere nagelstylist of salon is aangebracht, zonder aansluitende manicure.",
            en: "A separate removal service for product applied by another nail technician or salon, without a manicure.",
            ua: "Окрема процедура зняття матеріалу, нанесеного в іншому салоні або іншим майстром, без виконання манікюру."
          },
          duration: { nl: "15 minuten", en: "15 minutes", ua: "15 хв" },
          price: { nl: "€15", en: "€15", ua: "15 €" }
        },
        {
          group: { nl: "Manicure", en: "Manicure", ua: "Манікюр" },
          title: {
            nl: "Verwijderen van Product van een Andere Nagelstylist / Salon (in combinatie met een manicure)",
            en: "Removal of Product Applied by Another Nail Technician / Salon (when booked with a manicure)",
            ua: "Зняття покриття іншого майстра / салону при записі на манікюр"
          },
          note: {
            nl: "Een gereduceerd tarief voor het verwijderen van product wanneer je tegelijkertijd een manicure bij onze studio boekt. De €5 wordt boven op de prijs van de gekozen manicure gerekend.",
            en: "A reduced removal fee when booking a manicure at our studio. The €5 removal fee is added to the price of your chosen manicure service.",
            ua: "Доплата за зняття чужого покриття при записі на манікюр у нашій студії. 5 € додаються до вартості обраного манікюру."
          },
          duration: { nl: "+15 minuten", en: "+15 minutes", ua: "+15 хв" },
          price: { nl: "+€5", en: "+€5", ua: "+5 €" }
        },
        {
          group: { nl: "Manicure", en: "Manicure", ua: "Манікюр" },
          title: {
            nl: "Reparatie van Eén Nagel",
            en: "Repair of One Nail",
            ua: "Ремонт одного нігтика"
          },
          note: {
            nl: "Het herstellen van een beschadigde nagel met geschikt modellerend materiaal en het terugbrengen van de oorspronkelijke vorm.",
            en: "Repair of a damaged nail using a suitable builder product to restore its shape.",
            ua: "Відновлення пошкодженого нігтя з використанням моделюючого матеріалу та відновленням його форми."
          },
          duration: { nl: "5 minuten", en: "5 minutes", ua: "5 хв" },
          price: { nl: "€2", en: "€2", ua: "2 €" }
        },

        // --- NAGELDESIGN ---
        {
          group: { nl: "Nageldesign", en: "Nail Design", ua: "Дизайн" },
          title: {
            nl: "French Design",
            en: "French Design",
            ua: "Френч"
          },
          note: {
            nl: "Een klassiek of modern French design.",
            en: "Classic or modern French manicure design.",
            ua: "Класичний або сучасний французький дизайн."
          },
          duration: { nl: "+15 minuten", en: "+15 minutes", ua: "+15 хв" },
          price: { nl: "€10", en: "€10", ua: "10 €" }
        },
        {
          group: { nl: "Nageldesign", en: "Nail Design", ua: "Дизайн" },
          title: {
            nl: "Nageldesign (1–3 Nagels)",
            en: "Nail Design (1–3 Nails)",
            ua: "Дизайн (1–3 нігтики)"
          },
          note: {
            nl: "Decoratieve details, nail art en persoonlijke accenten op 1 tot 3 nagels.",
            en: "Decorative details, nail art and individual accents on 1–3 selected nails.",
            ua: "Декоративні елементи, малюнки та індивідуальні акценти на вибраних нігтях."
          },
          duration: { nl: "+15 minuten", en: "+15 minutes", ua: "+15 хв" },
          price: { nl: "€10", en: "€10", ua: "10 €" }
        },
        {
          group: { nl: "Nageldesign", en: "Nail Design", ua: "Дизайн" },
          title: {
            nl: "Nageldesign (Alle Nagels)",
            en: "Nail Design (All Nails)",
            ua: "Дизайн на всіх нігтиках"
          },
          note: {
            nl: "Een persoonlijk design op alle nagels met decoratieve elementen en unieke details.",
            en: "Custom nail art on all nails, using decorative elements and individual design details.",
            ua: "Індивідуальне оформлення всіх нігтів із використанням декоративних елементів та дизайнерських рішень."
          },
          duration: { nl: "+30 minuten", en: "+30 minutes", ua: "+30 хв" },
          price: { nl: "€15", en: "€15", ua: "15 €" }
        },

        // --- NAGELVERLENGING ---
        {
          group: { nl: "Nagelverlenging", en: "Nail Extensions", ua: "Нарощування нігтів" },
          title: {
            nl: "Nagelverlenging – Lengte S",
            en: "Nail Extensions – S Length",
            ua: "Нарощування довжина S"
          },
          note: {
            nl: "Inclusief combi-manicure, het verlengen en modelleren van de nagels met de juiste nagelarchitectuur, de gewenste lengte en vorm, en het aanbrengen van een kleur.",
            en: "Includes a combined manicure, nail extensions with proper structure and architecture, your chosen length and shape, and colour application.",
            ua: "Комбінований манікюр, моделювання нігтів із побудовою правильної архітектури, створення бажаної довжини та форми, нанесення кольорового покриття."
          },
          duration: { nl: "2–2,5 uur", en: "2–2.5 hours", ua: "2–2,5 год" },
          price: { nl: "vanaf €80", en: "from €80", ua: "від 80 €" }
        },
        {
          group: { nl: "Nagelverlenging", en: "Nail Extensions", ua: "Нарощування нігтів" },
          title: {
            nl: "Nagelverlenging – Lengte M",
            en: "Nail Extensions – M Length",
            ua: "Нарощування довжина M"
          },
          note: {
            nl: "Inclusief combi-manicure, het verlengen van de nagels op medium lengte, het opbouwen van de juiste nagelarchitectuur, het creëren van de gewenste vorm en het aanbrengen van een kleur.",
            en: "Includes a combined manicure, medium-length nail extensions, proper nail architecture, your chosen shape and colour application.",
            ua: "Комбінований манікюр, моделювання нігтів середньої довжини, побудова архітектури, створення форми та нанесення кольорового покриття."
          },
          duration: { nl: "2–2,5 uur", en: "2–2.5 hours", ua: "2–2,5 год" },
          price: { nl: "vanaf €85", en: "from €85", ua: "від 85 €" }
        },
        {
          group: { nl: "Nagelverlenging", en: "Nail Extensions", ua: "Нарощування нігтів" },
          title: {
            nl: "Nagelverlenging – Lengte L",
            en: "Nail Extensions – L Length",
            ua: "Нарощування довжина L"
          },
          note: {
            nl: "Inclusief combi-manicure, het verlengen van lange nagels met een zorgvuldig opgebouwde nagelarchitectuur, de gewenste vorm en het aanbrengen van een kleur.",
            en: "Includes a combined manicure, long nail extensions with carefully constructed architecture, your chosen shape and colour application.",
            ua: "Комбінований манікюр, моделювання довгих нігтів із побудовою правильної архітектури, створення форми та нанесення кольорового покриття."
          },
          duration: { nl: "2,5–3 uur", en: "2.5–3 hours", ua: "2,5–3 год" },
          price: { nl: "vanaf €90", en: "from €90", ua: "від 90 €" }
        },

        // --- OPVULLEN VAN NAGELS ---
        {
          group: { nl: "Opvullen van Nagels", en: "Nail Infills", ua: "Корекція нарощування" },
          title: {
            nl: "Opvullen – Lengte S",
            en: "Nail Infill – S Length",
            ua: "Корекція довжина S"
          },
          note: {
            nl: "Verwijderen van de oude kleur, combi-manicure, correctie van de nagelarchitectuur en lengte, herstel van de vorm en het aanbrengen van een nieuwe kleur.",
            en: "Removal of the old colour, combined manicure, correction of nail architecture and length, reshaping and application of a new colour.",
            ua: "Зняття старого покриття, комбінований манікюр, корекція архітектури та довжини, відновлення форми й нанесення нового кольорового покриття."
          },
          duration: { nl: "1,5–2 uur", en: "1.5–2 hours", ua: "1,5–2 год" },
          price: { nl: "vanaf €70", en: "from €70", ua: "від 70 €" }
        },
        {
          group: { nl: "Opvullen van Nagels", en: "Nail Infills", ua: "Корекція нарощування" },
          title: {
            nl: "Opvullen – Lengte M",
            en: "Nail Infill – M Length",
            ua: "Корекція довжина M"
          },
          note: {
            nl: "Verwijderen van de oude kleur, combi-manicure, correctie van de nagelarchitectuur, lengte en vorm, en het aanbrengen van een nieuwe kleur.",
            en: "Removal of the old colour, combined manicure, correction of nail architecture, length and shape, and application of a new colour.",
            ua: "Зняття старого покриття, комбінований манікюр, корекція архітектури, довжини та форми, нанесення нового кольорового покриття."
          },
          duration: { nl: "1,5–2 uur", en: "1.5–2 hours", ua: "1,5–2 год" },
          price: { nl: "vanaf €75", en: "from €75", ua: "від 75 €" }
        },
        {
          group: { nl: "Opvullen van Nagels", en: "Nail Infills", ua: "Корекція нарощування" },
          title: {
            nl: "Opvullen – Lengte L",
            en: "Nail Infill – L Length",
            ua: "Корекція довжина L"
          },
          note: {
            nl: "Verwijderen van de oude kleur, combi-manicure, correctie van de nagelarchitectuur en lengte, herstel van de vorm en het aanbrengen van een nieuwe kleur.",
            en: "Removal of the old colour, combined manicure, correction of nail architecture and length, reshaping and application of a new colour.",
            ua: "Зняття старого покриття, комбінований манікюр, корекція архітектури та довжини, відновлення форми й нанесення нового кольорового покриття."
          },
          duration: { nl: "2–2,5 uur", en: "2–2.5 hours", ua: "2–2,5 год" },
          price: { nl: "vanaf €80", en: "from €80", ua: "від 80 €" }
        }
      ]
    },
    {
      category: { nl: "Pedicure", en: "Pedicure", ua: "Педикюр" },
      notes: {
        nl: {
          title: "Extra Verzorging",
          items: [
            "Elke behandeling wordt afgesloten met verzorgende, hydraterende mousse voor de voeten en nagelriemolie om de huid en nagelriemen te verzorgen."
          ]
        },
        en: {
          title: "Extra Care",
          items: [
            "Every treatment is finished with moisturising foam for the feet and cuticle oil to nourish and hydrate the skin and cuticles."
          ]
        },
        ua: {
          title: "Додатковий догляд",
          items: [
            "Кожна процедура завершується нанесенням зволожувальної пінки для догляду за шкірою стоп та олійки для кутикули."
          ]
        }
      },
      items: [
        {
          group: { nl: "Pedicure", en: "Pedicure", ua: "Педикюр" },
          title: {
            nl: "Pedicure zonder Gellak",
            en: "Pedicure without Gel Polish",
            ua: "Гігієнічний педикюр без покриття"
          },
          note: {
            nl: "Verzorging van de nagels, vijlen in de gewenste vorm, gecombineerde nagelriemverzorging en verzorging van de natuurlijke nagelplaat.",
            en: "Nail care, shaping, combined cuticle treatment and care of the natural nail plate.",
            ua: "Обробка нігтів, надання бажаної форми, комбінована обробка кутикули та догляд за нігтьовою пластиною."
          },
          duration: { nl: "45 minuten", en: "45 minutes", ua: "45 хв" },
          price: { nl: "€60", en: "€60", ua: "60 €" }
        },
        {
          group: { nl: "Pedicure", en: "Pedicure", ua: "Педикюр" },
          title: {
            nl: "Pedicure met Gellak",
            en: "Pedicure with Gel Polish",
            ua: "Гігієнічний педикюр з покриттям"
          },
          note: {
            nl: "Verzorging van de nagels en nagelriemen, vijlen in de gewenste vorm, voorbereiding van de nagelplaat en het aanbrengen van gellak.",
            en: "Nail and cuticle care, nail shaping, preparation of the nail plate and application of gel polish.",
            ua: "Обробка нігтів і кутикули, надання форми, підготовка нігтьової пластини та нанесення гель-лаку."
          },
          duration: { nl: "1 uur en 20 minuten", en: "1 hour 20 minutes", ua: "1 год 20 хв" },
          price: { nl: "€70", en: "€70", ua: "70 €" }
        },
        {
          group: { nl: "Pedicure", en: "Pedicure", ua: "Педикюр" },
          title: {
            nl: "Extra Voetverzorging",
            en: "Additional Foot Care",
            ua: "Додаткова обробка стоп"
          },
          note: {
            nl: "Machinale behandeling van de voeten met een speciale pedicureschijf om eelt en ruwe huid te verwijderen en de voeten glad en zacht te maken.",
            en: "E-file foot treatment using a special pedicure disc to remove rough, hardened skin and leave the feet feeling smooth.",
            ua: "Апаратна обробка стоп за допомогою спеціального педикюрного диска для видалення огрубілої шкіри та надання стопам гладкості."
          },
          duration: { nl: "+10 minuten", en: "+10 minutes", ua: "+10 хв" },
          price: { nl: "+€10", en: "+€10", ua: "+10 €" }
        },
        {
          group: { nl: "Pedicure", en: "Pedicure", ua: "Педикюр" },
          title: {
            nl: "French Design",
            en: "French Design",
            ua: "Френч-дизайн"
          },
          note: {
            nl: "Klassiek French design op de teennagels.",
            en: "Classic French nail design.",
            ua: "Класичний французький дизайн."
          },
          duration: { nl: "+15 minuten", en: "+15 minutes", ua: "+15 хв" },
          price: { nl: "+€10", en: "+€10", ua: "+10 €" }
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
    "Hygiënische manicure & Gellak / BIAB-coating": {
      en: "Hygienic manicure & Gel polish / BIAB coating",
      ua: "Гігієнічний манікюр & гель-лак / покриття BIAB"
    },
    "Zorgvuldige verzorging van de nagelriemen en natuurlijke versteviging met BIAB of gellak voor een langdurige, elegante glans.": {
      en: "Meticulous cuticle care and natural nail strengthening with BIAB or gel polish for a long-lasting, elegant shine.",
      ua: "Ретельний догляд за кутикулою та природне зміцнення нігтів BIAB або гель-лаком для стійкого, елегантного блиску."
    },
    "Pedicure & Gelnagellak coating": {
      en: "Pedicure & Gel Nail Polish Coating",
      ua: "Педикюр та покриття гель-лаком"
    },
    "Professionele voet- en nagelverzorging met een strakke afwerking in gellak naar keuze voor verzorgde, zachte voeten.": {
      en: "Professional foot and nail care finished with a sleek gel polish of your choice for soft, well-groomed feet.",
      ua: "Професійний догляд за стопами та нігтями з бездоганним покриттям гель-лаком на вибір для доглянутих і ніжних ніжок."
    },
    "Nagelverlenging": {
      en: "Nail extension",
      ua: "Нарощування нігтів"
    },
    "Strakke verlenging op maat met oog voor natuurlijke anatomie, draagcomfort en een verfijnde, duurzame afwerking.": {
      en: "Sleek, custom-tailored nail extensions crafted with attention to natural anatomy, comfort, and a refined, durable finish.",
      ua: "Витончене нарощування на замовлення з урахуванням природної анатомії, комфорту та стійкого, бездоганного фінішу."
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

  function getItemPrice(item, lang) {
    if (!item || !item.price) return '';
    return typeof item.price === 'object' ? (item.price[lang] || item.price.nl) : item.price;
  }

  function getItemDuration(item, lang) {
    if (!item || !item.duration) return '';
    return typeof item.duration === 'object' ? (item.duration[lang] || item.duration.nl) : item.duration;
  }

  function renderPricelist(lang) {
    const container = document.getElementById('pricelist-container');
    if (!container) return;

    const tabsHtml = pricelistData.map((cat, idx) => `
      <button class="tab-btn ${idx === activeTabIndex ? 'active' : ''}" data-idx="${idx}">
        ${cat.category[lang] || cat.category.nl}
      </button>
    `).join('');

    const panelsHtml = pricelistData.map((cat, idx) => {
      const groups = [];
      cat.items.forEach(item => {
        const gTitle = item.group ? (item.group[lang] || item.group.nl) : '';
        let grp = groups.find(g => g.title === gTitle);
        if (!grp) {
          grp = { title: gTitle, items: [] };
          groups.push(grp);
        }
        grp.items.push(item);
      });

      const groupsHtml = groups.map(grp => `
        <div class="price-group">
          ${grp.title ? `<h3 class="price-group__title">${grp.title}</h3>` : ''}
          <div class="price-grid">
            ${grp.items.map(item => {
              const dur = getItemDuration(item, lang);
              const prc = getItemPrice(item, lang);
              return `
                <div class="price-row">
                  <div class="price-row__top">
                    <span class="price-row__title">${item.title[lang] || item.title.nl}</span>
                    ${dur ? `<span class="price-row__duration">${dur}</span>` : ''}
                    <span class="price-row__line"></span>
                    <span class="price-row__price">${prc}</span>
                  </div>
                  ${item.note ? `<p class="price-row__note">${item.note[lang] || item.note.nl}</p>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `).join('');

      return `
        <div class="tab-panel ${idx === activeTabIndex ? 'active' : ''}">
          ${groupsHtml}
        </div>
      `;
    }).join('');

    const activeCat = pricelistData[activeTabIndex] || pricelistData[0];

    const notesObj = activeCat.notes ? (activeCat.notes[lang] || activeCat.notes.nl) : null;
    const notesHtml = notesObj ? `
      <div class="pricelist__notes">
        <h4 class="pricelist__notes-title">${notesObj.title}</h4>
        <ul class="pricelist__notes-list">
          ${notesObj.items.map(text => `<li>${text}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    const impObj = activeCat.importantNotice ? (activeCat.importantNotice[lang] || activeCat.importantNotice.nl) : null;
    const importantHtml = impObj ? `
      <div class="pricelist__important">
        <h4 class="pricelist__important-title">${impObj.title}</h4>
        <div class="pricelist__important-body">
          ${impObj.paragraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
      </div>
    ` : '';

    const pol = studioPoliciesData[lang] || studioPoliciesData.nl;
    const policiesHtml = `
      <div class="pricelist__policies">
        <div class="policy-card">
          <h4 class="policy-card__title">${pol.bookingTitle}</h4>
          <p class="policy-card__subtitle">${pol.bookingSubtitle}</p>
          <ul class="policy-card__list">
            ${pol.bookingItems.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>

        <div class="policy-card">
          <h4 class="policy-card__title">${pol.guaranteeTitle}</h4>
          <p class="policy-card__subtitle">${pol.guaranteeSubtitle}</p>
          <ul class="policy-card__list">
            ${pol.guaranteeItems.map(item => `<li>${item}</li>`).join('')}
          </ul>

          <hr class="policy-card__divider" />

          <h5 class="policy-card__subhead">${pol.notCoveredTitle}</h5>
          <p class="policy-card__subtitle">${pol.notCoveredSubtitle}</p>
          <ul class="policy-card__list policy-card__list--muted">
            ${pol.notCoveredItems.map(item => `<li>${item}</li>`).join('')}
          </ul>

          <p class="policy-card__footer">${pol.footerNote}</p>
        </div>
      </div>
    `;

    container.innerHTML = `
      <div class="tabs__nav">${tabsHtml}</div>
      <div class="tabs__content">${panelsHtml}</div>
      ${notesHtml}
      ${importantHtml}
      ${policiesHtml}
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

  // ================= 5. РЕАЛЬНЕ ОНЛАЙН-БРОНЮВАННЯ =================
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
  let bookedSlotsCache = {};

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
    const pol = studioPoliciesData[lang] || studioPoliciesData.nl;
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

    // Вставка нагадування про правила запису та гарантію на кроці 3
    const step3Pane = document.querySelector('.bk-pane[data-step-pane="3"]');
    const submitEl = document.getElementById('bk-submit');
    if (step3Pane && submitEl) {
      let reminderEl = document.getElementById('bk-policy-reminder');
      if (!reminderEl) {
        reminderEl = document.createElement('details');
        reminderEl.id = 'bk-policy-reminder';
        reminderEl.className = 'bk-policy-reminder';
        const anchor = submitEl.closest('.bk-actions') || submitEl;
        anchor.parentNode.insertBefore(reminderEl, anchor);
      }
      reminderEl.innerHTML = `
        <summary>${pol.modalSummary}</summary>
        <div class="bk-policy-reminder__content">
          ${pol.bookingItems.map(item => `<div>• ${item}</div>`).join('')}
          ${pol.guaranteeItems.map(item => `<div>• ${item}</div>`).join('')}
        </div>
      `;
    }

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

    const activeCat = pricelistData[bkCatIdx] || pricelistData[0];
    const listContainer = document.getElementById('bk-service-list');
    listContainer.innerHTML = activeCat.items.map((item, idx) => {
      const title = item.title[lang] || item.title.nl;
      const meta = getItemDuration(item, lang);
      const prc = getItemPrice(item, lang);

      return `
        <button type="button" class="bk-service-card ${idx === bkItemIdx ? 'active' : ''}" data-item="${idx}">
          <div>
            <span class="bk-service-card__name">${title}</span>
            ${meta ? `<span class="bk-service-card__meta">${meta}</span>` : ''}
          </div>
          <div class="bk-service-card__right">
            <span class="bk-service-card__price">${prc}</span>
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
    const chosenPrice = getItemPrice(chosenItem, lang);
    document.getElementById('bk-step1-preview').innerHTML = `<strong>${chosenTitle}</strong> (${chosenPrice})`;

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

    const fullDate = formatFullDate(workDays[selectedDateIdx], lang);
    document.getElementById('bk-mini-receipt').innerHTML = `
      <div class="bk-mini-receipt__main">
        <strong>${chosenTitle}</strong>
        <span>${fullDate}${selectedTimeStr ? ` • ${selectedTimeStr}` : ''}</span>
      </div>
      <div class="bk-mini-receipt__price">${chosenPrice}</div>
    `;
  }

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
    const servicePrice = getItemPrice(chosenItem, lang);
    const serviceDuration = getItemDuration(chosenItem, lang);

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