(function ($) {
  "use strict";

  var WHATSAPP_NUMBER = "201022695719";

  var translations = {
    ar: {
      page_title: "كابتن محمد بهنسي | التدريب الشخصي والتغذية",
      nav_home: "الرئيسية",
      nav_programs: "البرامج",
      nav_services: "الخدمات",
      nav_achievements: "الإنجازات",
      nav_gallery: "المعرض",
      nav_pricing: "الباقات",
      nav_about: "عن المدرب",
      nav_contact: "تواصل معي",
      header_cta: "احجز عبر واتساب",
      lang_btn: "EN",

      hero_eyebrow: "لياقة بدنية • باور ليفتنج • تغذية",
      hero_title_line1: "كابتن محمد",
      hero_title_line2: "بهنسي",
      hero_subtitle: "قوتك تبدأ بخطة صح",
      hero_desc:
        "مدرب لياقة بدنية وباور ليفتنج. تدريب أونلاين وتدريب شخصي داخل الجيم، مع متابعة مستمرة وخطة تدريب وتغذية تناسب احتياجاتك وأهدافك.",
      hero_cta_packages: "اكتشف الباقات",
      hero_cta_about: "اعرف عني",

      prog_personal_title: "التدريب الشخصي داخل الجيم",
      prog_personal_desc:
        "تدريب مباشر داخل الجيم مع متابعة الأداء الصحيح وتصحيح التكنيك والتدرج في الأوزان لتحقيق أعلى نتائج.",
      prog_online_title: "التدريب الأونلاين",
      prog_online_desc:
        "برنامج تدريبي وغذائي مفصل على هدفك ومستواك مع متابعة أسبوعية مستمرة وتعديلات دورية أينما كنت.",
      prog_btn: "احجز الآن",

      services_title: "ماذا أقدم لك",
      services_sub: "خدمات احترافية مبنية على أسس علمية وعملية",
      srv1_title: "التدريب الأونلاين",
      srv1_desc:
        "برنامج تدريبي يناسب هدفك ومستواك، مع متابعة مستمرة وتوجيهات لتطوير أدائك.",
      srv2_title: "التدريب الشخصي",
      srv2_desc:
        "تدريب داخل الجيم مع الاهتمام بالأداء الصحيح والتدرج الآمن في التمرين.",
      srv3_title: "التغذية العلاجية والرياضية",
      srv3_desc:
        "نظام غذائي مخصص حسب احتياجاتك ورغبتك وأهدافك بدون حرمان.",

      ach_title: "الإنجازات والشهادات",
      ach_sub: "خبرة ميدانية واعتمادات دولية في التدريب والتغذية",
      ach1_title: "المركز الأول",
      ach1_desc: "المركز الأول في بطولة الجمهورية للياقة البدنية.",
      ach2_title: "التدريب الشخصي",
      ach2_desc: "شهادة IASST المعتمدة للتدريب الشخصي.",
      ach3_title: "أخصائي تغذية معتمد",
      ach3_desc: "كورس تغذية من IASST وأخصائي تغذية معتمد.",

      gal_1: "بناء العضلات",
      gal_2: "تطوير القوة البدنية",
      gal_3: "الباور ليفتنج",
      gal_4: "اللياقة البدنية",
      gal_5: "التنشيف وحرق الدهون",
      gal_6: "التدريب الشخصي",

      pricing_title: "باقات التدريب والأسعار",
      pricing_sub: "عروض خاصة لفترة محدودة — اختر الباقة المناسبة وابدأ رحلتك",
      badge_popular: "الأكثر طلباً",

      pkg1_title: "باقة شهر واحد",
      pkg1_old: "1500 جنيه",
      pkg1_price: "799",
      pkg1_curr: "جنيه / شهر",
      pkg1_save: "وفر 701 جنيه",

      pkg2_title: "باقة شهرين",
      pkg2_old: "3000 جنيه",
      pkg2_price: "1499",
      pkg2_curr: "جنيه / شهرين",
      pkg2_save: "وفر 1501 جنيه",

      pkg3_title: "باقة 3 شهور",
      pkg3_old: "4500 جنيه",
      pkg3_price: "2000",
      pkg3_curr: "جنيه / 3 شهور",
      pkg3_save: "وفر 2500 جنيه",

      feat_online: "تدريب أونلاين أو شخصي داخل الجيم",
      feat_program: "برنامج تدريبي مناسب لهدفك ومستواك",
      feat_diet: "نظام غذائي مخصص حسب احتياجاتك",
      feat_followup: "متابعة مستمرة وتوجيه طوال الاشتراك",
      pkg_btn: "اشترك الآن عبر واتساب",

      all_inc_title: "جميع الباقات تشمل",
      all_inc_1_t: "متابعة مستمرة",
      all_inc_1_d: "متابعة وتوجيه يومي خلال فترة الاشتراك",
      all_inc_2_t: "نظام غذائي مخصص",
      all_inc_2_d: "محسوب السعرات حسب احتياجاتك ورغبتك",
      all_inc_3_t: "برنامج تدريبي متكامل",
      all_inc_3_d: "مصمم خصيصاً لهدفك ومستواك البدني",

      about_title: "عن الكابتن محمد بهنسي",
      about_p1:
        "مدرب لياقة بدنية وباور ليفتنج، مهتم بتطوير الأداء البدني ومساعدة المتدربين على الوصول لأهدافهم بأفضل نتائج ممكنة من خلال برامج تدريبية وخطط غذائية مخصصة.",
      about_p2:
        "سواء كنت تفضل التدريب الأونلاين أو التدريب الشخصي داخل الجيم، أركز معك على الأداء الصحيح، التدرج الذكي، وبناء جسم قوي وصحي يدوم معك.",
      about_btn_packages: "عرض الباقات",
      about_btn_wa: "استفسر عبر واتساب",

      contact_loc_title: "نظام التدريب",
      contact_loc_desc: "تدريب شخصي داخل الجيم & تدريب أونلاين في أي مكان",
      contact_phone_title: "واتساب وهاتف",
      contact_cert_title: "الاعتمادات",
      contact_cert_desc: "بطل الجمهورية • شهادة IASST للتدريب والتغذية",
      contact_ready: "جاهز تبدأ رحلتك؟ تواصل الآن لحجز باقتك عبر واتساب",
      contact_btn: "ابدأ المحادثة على واتساب",

      footer_copy: "© 2026 كابتن محمد بهنسي — جميع الحقوق محفوظة",
      wa_float: "تواصل واتساب"
    },
    en: {
      page_title: "MOHAMED BAHNASY | Personal Training & Nutrition",
      nav_home: "Home",
      nav_programs: "Programs",
      nav_services: "Services",
      nav_achievements: "Achievements",
      nav_gallery: "Gallery",
      nav_pricing: "Pricing",
      nav_about: "About",
      nav_contact: "Contact",
      header_cta: "WhatsApp Me",
      lang_btn: "عربي",

      hero_eyebrow: "FITNESS • POWERLIFTING • NUTRITION",
      hero_title_line1: "MOHAMED",
      hero_title_line2: "BAHNASY",
      hero_subtitle: "Your Strength Starts With The Right Plan",
      hero_desc:
        "Fitness & Powerlifting Coach. Online coaching and in-gym personal training with continuous follow-up and customized workout & nutrition plans built around your goals.",
      hero_cta_packages: "Explore Packages",
      hero_cta_about: "About Me",

      prog_personal_title: "In-Gym Personal Training",
      prog_personal_desc:
        "1-on-1 in-gym sessions focused on proper form, technique mastery, and progressive overload for maximum results.",
      prog_online_title: "Online Coaching",
      prog_online_desc:
        "Tailored training & nutrition plans matching your level and goals with weekly check-ins and continuous adjustments anywhere.",
      prog_btn: "Book Now",

      services_title: "What I Offer",
      services_sub: "Science-backed coaching built around your lifestyle",
      srv1_title: "Online Coaching",
      srv1_desc:
        "A training plan tailored to your level and goals with ongoing check-ins and guidance.",
      srv2_title: "Personal Training",
      srv2_desc:
        "In-gym coaching focused on safe execution, proper technique, and steady progression.",
      srv3_title: "Sports & Clinical Nutrition",
      srv3_desc:
        "A flexible, customized meal plan designed around your preferences and goals.",

      ach_title: "Achievements & Certificates",
      ach_sub: "Competitive excellence & internationally recognized credentials",
      ach1_title: "1st Place Champion",
      ach1_desc: "1st Place in the Republic Fitness Championship.",
      ach2_title: "Personal Training",
      ach2_desc: "Certified Personal Trainer by IASST.",
      ach3_title: "Certified Nutritionist",
      ach3_desc: "IASST Nutrition Course & Certified Nutrition Specialist.",

      gal_1: "Muscle Building",
      gal_2: "Strength Conditioning",
      gal_3: "Powerlifting",
      gal_4: "Fitness Training",
      gal_5: "Fat Loss & Toning",
      gal_6: "Personal Coaching",

      pricing_title: "Training Packages",
      pricing_sub: "Limited-time offers — Pick your plan and start today",
      badge_popular: "Best Value",

      pkg1_title: "1 Month Package",
      pkg1_old: "1500 EGP",
      pkg1_price: "799",
      pkg1_curr: "EGP / Month",
      pkg1_save: "Save 701 EGP",

      pkg2_title: "2 Months Package",
      pkg2_old: "3000 EGP",
      pkg2_price: "1499",
      pkg2_curr: "EGP / 2 Months",
      pkg2_save: "Save 1501 EGP",

      pkg3_title: "3 Months Package",
      pkg3_old: "4500 EGP",
      pkg3_price: "2000",
      pkg3_curr: "EGP / 3 Months",
      pkg3_save: "Save 2500 EGP",

      feat_online: "Online coaching or in-gym personal training",
      feat_program: "Customized workout plan for your goal & level",
      feat_diet: "Personalized nutrition plan tailored to you",
      feat_followup: "Continuous follow-up throughout your plan",
      pkg_btn: "Join via WhatsApp",

      all_inc_title: "All Packages Include",
      all_inc_1_t: "Continuous Follow-up",
      all_inc_1_d: "Ongoing guidance & check-ins throughout your plan",
      all_inc_2_t: "Custom Nutrition Plan",
      all_inc_2_d: "Calculated macros & meals tailored to your taste",
      all_inc_3_t: "Tailored Workout Plan",
      all_inc_3_d: "Designed specifically for your fitness level & goal",

      about_title: "About Mohamed Bahnasy",
      about_p1:
        "A dedicated Fitness & Powerlifting Coach focused on elevating physical performance and helping clients achieve lasting transformations through structured training and personalized nutrition.",
      about_p2:
        "Whether you choose online coaching or 1-on-1 personal training in the gym, we focus on proper form, smart progression, and building a strong, healthy physique.",
      about_btn_packages: "View Packages",
      about_btn_wa: "Ask on WhatsApp",

      contact_loc_title: "Training Mode",
      contact_loc_desc: "In-Gym Personal Training & Worldwide Online Coaching",
      contact_phone_title: "WhatsApp & Phone",
      contact_cert_title: "Credentials",
      contact_cert_desc: "Republic Champion • Certified IASST Trainer & Nutritionist",
      contact_ready: "Ready to start? Message me on WhatsApp to book your plan",
      contact_btn: "Chat on WhatsApp",

      footer_copy: "© 2026 MOHAMED BAHNASY — All Rights Reserved",
      wa_float: "WhatsApp"
    }
  };

  function applyLanguage(lang) {
    var dict = translations[lang] || translations.ar;
    var isAr = lang === "ar";

    $("html").attr("lang", lang).attr("dir", isAr ? "rtl" : "ltr");
    document.title = dict.page_title;

    $("[data-i18n]").each(function () {
      var key = $(this).attr("data-i18n");
      if (dict[key] !== undefined) {
        $(this).text(dict[key]);
      }
    });

    // Update all WhatsApp links with localized pre-filled message
    $("[data-wa-ar]").each(function () {
      var msg = isAr ? $(this).attr("data-wa-ar") : $(this).attr("data-wa-en");
      $(this).attr("href", "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg));
    });

    // Update localized alt attributes and floating WhatsApp aria-label
    $("[data-alt-ar]").each(function () {
      $(this).attr("alt", isAr ? $(this).attr("data-alt-ar") : $(this).attr("data-alt-en"));
    });
    $(".whatsapp-float").attr("aria-label", dict.wa_float);

    try {
      sessionStorage.setItem("mb_lang", lang);
    } catch (e) {}
  }

  $(document).ready(function () {
    var initialLang = "ar";
    try {
      var saved = sessionStorage.getItem("mb_lang");
      if (saved === "en" || saved === "ar") {
        initialLang = saved;
      }
    } catch (e) {}

    applyLanguage(initialLang);

    // Language switch click
    $("#lang-toggle").on("click", function () {
      var current = $("html").attr("lang") === "en" ? "en" : "ar";
      applyLanguage(current === "ar" ? "en" : "ar");
    });

    // Mobile drawer toggle
    var $drawer = $("#mobile-drawer");
    var $menuBtn = $("#mobile-menu-toggle");

    function closeMobileDrawer() {
      $drawer.removeClass("is-open");
      $menuBtn.attr("aria-expanded", "false");
      $menuBtn.find("i").removeClass("fa-times").addClass("fa-bars");
    }

    $menuBtn.on("click", function () {
      var willOpen = !$drawer.hasClass("is-open");
      if (willOpen) {
        $drawer.addClass("is-open");
        $menuBtn.attr("aria-expanded", "true");
        $menuBtn.find("i").removeClass("fa-bars").addClass("fa-times");
      } else {
        closeMobileDrawer();
      }
    });

    // Smooth scrolling for all single-page anchor links
    $(document).on("click", 'a[href^="#"]', function (e) {
      var targetSelector = $(this).attr("href");
      if (!targetSelector || targetSelector === "#") return;
      var $target = $(targetSelector);
      if ($target.length) {
        e.preventDefault();
        closeMobileDrawer();
        var headerOffset = $("#site-header").outerHeight() || 76;
        var targetTop = $target.offset().top - headerOffset + 2;
        $("html, body").stop().animate({ scrollTop: targetTop < 0 ? 0 : targetTop }, 650);
      }
    });

    // Active nav highlight & sticky header state on scroll
    var sectionIds = ["home", "programs", "services", "achievements", "gallery", "pricing", "about", "contact"];
    $(window).on("scroll", function () {
      var top = $(window).scrollTop();
      if (top > 30) {
        $("#site-header").addClass("is-scrolled");
      } else {
        $("#site-header").removeClass("is-scrolled");
      }

      var scrollPos = top + 140;
      var activeId = "home";
      for (var i = 0; i < sectionIds.length; i++) {
        var $sec = $("#" + sectionIds[i]);
        if ($sec.length && $sec.offset().top <= scrollPos) {
          activeId = sectionIds[i];
        }
      }
      $('#navigation a, #mobile-drawer a:not(.btn)').removeClass("active-link");
      $('#navigation a[href="#' + activeId + '"], #mobile-drawer a[href="#' + activeId + '"]').addClass("active-link");
    });
  });
})(jQuery);
