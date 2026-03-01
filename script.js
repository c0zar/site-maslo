document.addEventListener("DOMContentLoaded", () => {

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {

      const isOpen = item.classList.contains("active");

      // закриваємо всі
      faqItems.forEach(i => {
        i.classList.remove("active");
        i.querySelector(".faq-answer").style.height = "0px";
      });

      // відкриваємо поточний
      if (!isOpen) {
        item.classList.add("active");
        answer.style.height = answer.scrollHeight + "px";
      }

    });
  });

});
document.addEventListener("DOMContentLoaded", () => {

  /* ================= FAQ ================= */
  document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    // спочатку приховуємо відповіді
    answer.style.maxHeight = "0px";
    answer.style.overflow = "hidden";
    answer.style.transition = "max-height 0.3s ease";

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      // закриваємо всі
      faqItems.forEach(i => {
        i.classList.remove("active");
        i.querySelector(".faq-answer").style.maxHeight = "0px";
      });

      // відкриваємо поточний
      if (!isOpen) {
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
});
  /* ================= LANGUAGE ================= */
  const langToggle = document.getElementById("langToggle");
  const langMenu = document.getElementById("langMenu");

  if (langToggle && langMenu) {
    langToggle.addEventListener("click", e => {
      e.stopPropagation();
      langMenu.classList.toggle("show");
    });

    document.querySelectorAll("#langMenu div").forEach(item => {
      item.addEventListener("click", () => {
        const lang = item.getAttribute("data-lang");
        setLanguage(lang);
        langMenu.classList.remove("show");
      });
    });

    document.addEventListener("click", () => {
      langMenu.classList.remove("show");
    });
  }

  /* ================= TRANSLATIONS ================= */
  const translations = {
    uk: {
      nav_product: "Продукт",
      nav_reviews: "Відгуки",
      nav_faq: "FAQ",
      nav_support: "Підтримка",
      nav_company: "Компанія",
      nav_about: "Про нас",
      nav_delivery: "Доставка",
      nav_terms: "Умови",
      nav_info: "Інфо",
      hero_title: "Ідеальне нанесення міноксидилу",
      order_now: "Замовити зараз",
      product_title: "Minoxi Applicator Pro",
      product_desc: "Точне нанесення міноксидилу без втрат. Чисто. Просто. Ефективно.",
      buy: "Купити",
      extra_title: "Ultra Skin Serum X",
      extra_desc: "Інноваційний серум нового покоління.",
      extra_li1: "✔ Глибоке зволоження",
      extra_li2: "✔ Швидке вбирання",
      extra_li3: "✔ Без ароматизаторів",
      extra_btn: "Дізнатися більше",
      reviews_title: "Що кажуть клієнти",
      review1: "Дуже зручно! Більше не проливаю.",
      review2: "Виглядає стильно і реально працює.",
      review3: "За таку ціну — топ продукт.",
      faq_title: "Часті питання",
      faq_q1: "Чи підходить для будь-якого міноксидилу?",
      faq_a1: "Так, аплікатор сумісний з більшістю стандартних флаконів.",
      faq_q2: "Чи легко його мити?",
      faq_a2: "Достатньо промити теплою водою після використання.",
      faq_q3: "Чи можна використовувати для бороди?",
      faq_a3: "Ідеально підходить для точкового нанесення.",
      faq_q4: "Чи не протікає?",
      faq_a4: "Герметична конструкція без втрат.",
      faq_q5: "Скільки часу служить?",
      faq_a5: "Кілька місяців при щоденному використанні.",
      faq_q6: "Чи зручно брати в подорож?",
      faq_a6: "Так, компактний розмір дозволяє носити з собою.",
      faq_q7: "Яка доставка?",
      faq_a7: "5–8 днів по Європі з трек-номером.",
      nav_info_g: "Гарантія 100%",
      nav_info_p: "Оплата карткою / PayPal",
    },
    ru: {
      nav_product: "Продукт",
      nav_reviews: "Отзывы",
      nav_faq: "FAQ",
      nav_support: "Поддержка",
      nav_company: "Компания",
      nav_about: "О нас",
      nav_delivery: "Доставка",
      nav_terms: "Условия",
      nav_info: "Инфо",
      hero_title: "Идеальное нанесение миноксидила",
      order_now: "Заказать сейчас",
      product_title: "Minoxi Applicator Pro",
      product_desc: "Точное нанесение миноксидила без потерь. Чисто. Просто. Эффективно.",
      buy: "Купить",
      extra_title: "Ultra Skin Serum X",
      extra_desc: "Инновационная сыворотка нового поколения.",
      extra_li1: "✔ Глубокое увлажнение",
      extra_li2: "✔ Быстрое впитывание",
      extra_li3: "✔ Без ароматизаторов",
      extra_btn: "Узнать больше",
      reviews_title: "Что говорят клиенты",
      review1: "Очень удобно! Больше не проливаю.",
      review2: "Выходит стильно и реально работает.",
      review3: "За такую цену — топ продукт.",
      faq_title: "Частые вопросы",
      faq_q1: "Подходит для любого миноксидила?",
      faq_a1: "Да, аппликатор совместим с большинством стандартных флаконов.",
      faq_q2: "Легко ли его мыть?",
      faq_a2: "Достаточно промыть теплой водой после использования.",
      faq_q3: "Можно использовать для бороды?",
      faq_a3: "Идеально подходит для точечного нанесения.",
      faq_q4: "Не протекает?",
      faq_a4: "Герметичная конструкция без потерь.",
      faq_q5: "Сколько времени служит?",
      faq_a5: "Несколько месяцев при ежедневном использовании.",
      faq_q6: "Удобно брать в путешествие?",
      faq_a6: "Да, компактный размер позволяет носить с собой.",
      faq_q7: "Какая доставка?",
      faq_a7: "5–8 дней по Европе с трек-номером.",
      nav_info_g: "Гарантия 100%",
      nav_info_p: "Оплата картой / PayPal",
    },
    fr: {
      nav_product: "Produit",
      nav_reviews: "Avis",
      nav_faq: "FAQ",
      nav_support: "Support",
      nav_company: "Entreprise",
      nav_about: "À propos",
      nav_delivery: "Livraison",
      nav_terms: "Conditions",
      nav_info: "Infos",
      hero_title: "Application parfaite du minoxidil",
      order_now: "Commander maintenant",
      product_title: "Minoxi Applicator Pro",
      product_desc: "Application précise sans perte. Propre. Simple. Efficace.",
      buy: "Acheter",
      extra_title: "Ultra Skin Serum X",
      extra_desc: "Sérum innovant de nouvelle génération.",
      extra_li1: "✔ Hydratation en profondeur",
      extra_li2: "✔ Absorption rapide",
      extra_li3: "✔ Sans parfum",
      extra_btn: "En savoir plus",
      reviews_title: "Avis clients",
      review1: "Très pratique ! Plus de déversements.",
      review2: "Look élégant et fonctionne réellement.",
      review3: "Pour ce prix — produit top.",
      faq_title: "Questions fréquentes",
      faq_q1: "Convient pour tout type de minoxidil ?",
      faq_a1: "Oui, l'applicateur est compatible avec la plupart des flacons standards.",
      faq_q2: "Facile à nettoyer ?",
      faq_a2: "Il suffit de rincer à l'eau tiède après utilisation.",
      faq_q3: "Peut-on l'utiliser pour la barbe ?",
      faq_a3: "Parfait pour une application ciblée.",
      faq_q4: "Fuit-il ?",
      faq_a4: "Conception étanche sans perte.",
      faq_q5: "Combien de temps dure-t-il ?",
      faq_a5: "Quelques mois avec une utilisation quotidienne.",
      faq_q6: "Pratique à emporter en voyage ?",
      faq_a6: "Oui, sa taille compacte permet de l’emporter.",
      faq_q7: "Quel est le délai de livraison ?",
      faq_a7: "5–8 jours en Europe avec numéro de suivi.",
      nav_info_g: "Garantie 100%",
      nav_info_p: "Paiement par carte / PayPal",
    },
    en: {
      nav_product: "Product",
      nav_reviews: "Reviews",
      nav_faq: "FAQ",
      nav_support: "Support",
      nav_company: "Company",
      nav_about: "About",
      nav_delivery: "Delivery",
      nav_terms: "Terms",
      nav_info: "Info",
      hero_title: "Perfect minoxidil application",
      order_now: "Order now",
      product_title: "Minoxi Applicator Pro",
      product_desc: "Precise application with no waste. Clean. Simple. Effective.",
      buy: "Buy",
      extra_title: "Ultra Skin Serum X",
      extra_desc: "Innovative next-gen serum.",
      extra_li1: "✔ Deep hydration",
      extra_li2: "✔ Fast absorption",
      extra_li3: "✔ No fragrance",
      extra_btn: "Learn more",
      reviews_title: "Customer reviews",
      review1: "Very convenient! No more spills.",
      review2: "Looks stylish and really works.",
      review3: "For this price — top product.",
      faq_title: "Frequently asked questions",
      faq_q1: "Suitable for any minoxidil?",
      faq_a1: "Yes, the applicator works with most standard bottles.",
      faq_q2: "Easy to clean?",
      faq_a2: "Simply rinse with warm water after use.",
      faq_q3: "Can it be used for beard?",
      faq_a3: "Perfect for precise application.",
      faq_q4: "Does it leak?",
      faq_a4: "Sealed design with no loss.",
      faq_q5: "How long does it last?",
      faq_a5: "Several months with daily use.",
      faq_q6: "Convenient to take on trips?",
      faq_a6: "Yes, compact size allows easy transport.",
      faq_q7: "Delivery time?",
      faq_a7: "5–8 days in Europe with tracking number.",
      nav_info_g: "Guarantee 100% ",
      nav_info_p: "Payment by card / PayPal",
    },
    de: {
      nav_product: "Produkt",
      nav_reviews: "Bewertungen",
      nav_faq: "FAQ",
      nav_support: "Support",
      nav_company: "Unternehmen",
      nav_about: "Über uns",
      nav_delivery: "Lieferung",
      nav_terms: "Bedingungen",
      nav_info: "Info",
      hero_title: "Perfekte Minoxidil-Anwendung",
      order_now: "Jetzt bestellen",
      product_title: "Minoxi Applicator Pro",
      product_desc: "Präzise Anwendung ohne Verlust. Sauber. Einfach. Effektiv.",
      buy: "Kaufen",
      extra_title: "Ultra Skin Serum X",
      extra_desc: "Innovatives Serum der nächsten Generation.",
      extra_li1: "✔ Tiefenfeuchtigkeit",
      extra_li2: "✔ Schnelles Einziehen",
      extra_li3: "✔ Ohne Duftstoffe",
      extra_btn: "Mehr erfahren",
      reviews_title: "Kundenbewertungen",
      review1: "Sehr praktisch! Kein Verschütten mehr.",
      review2: "Sieht stilvoll aus und funktioniert wirklich.",
      review3: "Für diesen Preis — Top Produkt.",
      faq_title: "Häufige Fragen",
      faq_q1: "Für jedes Minoxidil geeignet?",
      faq_a1: "Ja, der Applikator ist mit den meisten Standardflaschen kompatibel.",
      faq_q2: "Leicht zu reinigen?",
      faq_a2: "Nach Gebrauch einfach mit warmem Wasser abspülen.",
      faq_q3: "Kann für Bart verwendet werden?",
      faq_a3: "Ideal für punktgenaues Auftragen.",
      faq_q4: "Läuft es aus?",
      faq_a4: "Dichtes Design ohne Verluste.",
      faq_q5: "Wie lange hält es?",
      faq_a5: "Mehrere Monate bei täglicher Nutzung.",
      faq_q6: "Praktisch für Reisen?",
      faq_a6: "Ja, kompakte Größe erlaubt leichten Transport.",
      faq_q7: "Lieferzeit?",
      faq_a7: "5–8 Tage in Europa mit Sendungsverfolgung.",
      nav_info_g: "100% Garantie ",
      nav_info_p: "Bezahlung per Karte / PayPal",
    },
    ar: {
      nav_product: "المنتج",
      nav_reviews: "المراجعات",
      nav_faq: "الأسئلة الشائعة",
      nav_support: "الدعم",
      nav_company: "الشركة",
      nav_about: "معلومات عنا",
      nav_delivery: "التوصيل",
      nav_terms: "الشروط",
      nav_info: "معلومات",
      hero_title: "تطبيق مثالي للمينوكسيديل",
      order_now: "اطلب الآن",
      product_title: "Minoxi Applicator Pro",
      product_desc: "تطبيق دقيق بدون هدر. نظيف. بسيط. فعال.",
      buy: "شراء",
      extra_title: "Ultra Skin Serum X",
      extra_desc: "سيروم مبتكر للجيل الجديد.",
      extra_li1: "✔ ترطيب عميق",
      extra_li2: "✔ امتصاص سريع",
      extra_li3: "✔ بدون عطر",
      extra_btn: "اعرف المزيد",
      reviews_title: "آراء العملاء",
      review1: "مريح جدًا! لا تسرب بعد الآن.",
      review2: "يبدو أنيقًا ويعمل حقًا.",
      review3: "بهذا السعر — منتج ممتاز.",
      faq_title: "الأسئلة الشائعة",
      faq_q1: "هل يناسب أي مينوكسيديل؟",
      faq_a1: "نعم، التطبيق متوافق مع معظم الزجاجات القياسية.",
      faq_q2: "هل من السهل تنظيفه؟",
      faq_a2: "يكفي شطفه بالماء الدافئ بعد الاستخدام.",
      faq_q3: "هل يمكن استخدامه لللحية؟",
      faq_a3: "مثالي للتطبيق الدقيق.",
      faq_q4: "هل لا يتسرب؟",
      faq_a4: "تصميم محكم بدون فقدان.",
      faq_q5: "كم من الوقت يستمر؟",
      faq_a5: "عدة أشهر مع الاستخدام اليومي.",
      faq_q6: "هل من السهل أخذه أثناء السفر؟",
      faq_a6: "نعم، الحجم الصغير يسمح بحمله بسهولة.",
      faq_q7: "ما هي مدة التوصيل؟",
      faq_a7: "5–8 أيام في أوروبا مع رقم التتبع.",
      nav_info_g: "ضمان 100٪",
      nav_info_p: "الدفع بواسطة البطاقة / باي بال",
    }
  };

  function setLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }

  const savedLang = localStorage.getItem("lang") || "uk";
  setLanguage(savedLang);

});