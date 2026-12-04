(() => {
  "use strict";

  const translations = {
    ar: {
      languageButton: "English",

      // عام
      myAccount: "حسابي 👤",
      notifications: "الإشعارات",
      backHome: "العودة إلى الرئيسية",
      home: "الرئيسية",
      mainNavigation: "التنقل الرئيسي",
      smartAssistant: "المساعد الذكي",
      slogan: "خدماتك أقرب، ومستقبلك أسهل.",
      settings: "الإعدادات",
      settingsTitle: "⚙️ إعدادات سَهالات",

      // الصفحة الرئيسية
      homeTitle: "سَهالات | خدماتك أقرب",
      logoAlt: "شعار سَهالات",
      homeDescription: "منصتك الرقمية الموحدة للخدمات",
      searchLabel: "ابحث عن الخدمة التي تحتاجها",
      searchPlaceholder: "ابحث عن خدمة...",
      search: "بحث",
      exploreServices: "استكشف خدمات سَهالات",
      everythingInOnePlace: "كل ما تحتاجه في مكان واحد",
      governmentServices: "الخدمات الحكومية",
      governmentDescription: "المعاملات والوثائق",
      educationServices: "الخدمات التعليمية",
      educationDescription: "التعليم والتسجيل",
      privateServices: "خدمات القطاع الخاص",
      privateDescription: "الشركات ومقدمو الخدمات",
      personalServices: "خدماتي الشخصية",
      personalDescription: "الفواتير والاشتراكات",
      digitalFile: "ملفّي الرقمي",
      myOrders: "طلباتي",
      educationalInstitutions: "المؤسسات التعليمية",
      sahalatStatistics: "سَهالات في أرقام",
      demoServices: "خدمات تجريبية",
      mainTracks: "مسارات رئيسية",
      registeredOrders: "طلباتك المسجلة",
      demoNumbersNote: "الأرقام المعروضة تعريفية وتجريبية.",

      // الخدمات الحكومية
      governmentPageTitle: "الخدمات الحكومية | سَهالات",
      governmentHeader: "الخدمات الحكومية",
      governmentTitle: "الخدمات الحكومية",
      governmentIntro: "اختر الخدمة التي تريد الاستفادة منها.",
      personalCard: "استخراج البطاقة الشخصية",
      passport: "استخراج جواز السفر",
      birthCertificate: "شهادة الميلاد",
      drivingLicense: "رخصة القيادة",
      civilDocuments: "الوثائق المدنية",

      // الخدمات التعليمية
      educationPageTitle: "الخدمات التعليمية | سَهالات",
      educationHeader: "الخدمات التعليمية",
      discoverInstitutions: "اكتشف المؤسسات التعليمية",
      chooseInstitutionType: "اختر نوع المؤسسة التي تبحث عنها.",
      kindergartens: "رياض الأطفال",
      schools: "المدارس",
      highSchools: "الثانويات",
      universities: "الجامعات",
      institutes: "المعاهد والمراكز التدريبية",

      // دليل المؤسسات التعليمية
      institutionsPageTitle: "المؤسسات التعليمية | سَهالات",
      institutionDirectory: "دليل المؤسسات التعليمية",
      allInstitutions: "المؤسسات التعليمية",
      institutionIntro: "ابحث عن المؤسسة التعليمية المناسبة لك.",
      institutionDemoNotice: "تنبيه: المؤسسات المعروضة افتراضية لأغراض تجربة المنصة، وليست مؤسسات حقيقية أو معتمدة.",
      institutionSearchPlaceholder: "ابحث عن مؤسسة أو منطقة...",
      allCities: "كل المحافظات",
      hadramout: "حضرموت",
      aden: "عدن",
      sanaa: "صنعاء",
      backEducation: "العودة إلى الخدمات التعليمية",

      // خدمات القطاع الخاص
      privatePageTitle: "خدمات القطاع الخاص | سَهالات",
      privateHeader: "خدمات القطاع الخاص",
      privateTitle: "خدمات القطاع الخاص",
      privateIntro: "اكتشف الخدمات التجارية والمهنية وخدمات الشركات ومقدمي الخدمات من خلال منصة سَهالات.",
      privateCategories: "تصنيفات الخدمات",
      utilitiesServices: "⚡ خدمات الكهرباء والمياه",
      utilitiesDescription: "إضافة فواتيرك واشتراكاتك ومتابعة مواعيد استحقاقها.",
      billsDemoStatus: "إدارة الفواتير متاحة تجريبياً",
      maintenanceServices: "🔧 الصيانة والخدمات المنزلية",
      maintenanceDescription: "خدمات صيانة المنازل والأجهزة والأعمال الفنية.",
      deliveryServices: "🚚 خدمات التوصيل",
      deliveryDescription: "خدمات توصيل الطلبات والمستلزمات.",
      professionalServices: "💼 الخدمات المهنية",
      professionalDescription: "الوصول إلى مقدمي الخدمات المهنية والتخصصية.",
      businessServices: "🏢 خدمات الشركات",
      businessDescription: "خدمات المؤسسات والأعمال التجارية.",
      travelServices: "✈️ حجز الرحلات",
      travelDescription: "خدمات حجز الرحلات الجوية والبرية.",
      comingSoon: "قريباً",
      privateDemoNotice: "ملاحظة: التصنيفات المعروضة تعريفية وتجريبية، ولا تعني وجود شركات متعاقدة أو خدمات حجز ودفع مفعّلة.",

      // تقديم الطلب
      applyPageTitle: "تقديم طلب | سَهالات",
      applyService: "تقديم طلب خدمة",
      applicationForm: "نموذج تقديم الطلب",
      requestedService: "الخدمة المطلوبة",
      applicantInformation: "بيانات مقدم الطلب",
      fullName: "الاسم الكامل",
      phoneNumber: "رقم الهاتف",
      requiredDocuments: "المستندات المطلوبة",
      additionalNotes: "ملاحظات إضافية",
      submitRequest: "إرسال الطلب",
      requestReceived: "تم استلام طلبك التجريبي بنجاح",
      trackingNumber: "رقم متابعة الطلب:",
      keepTrackingNumber: "احتفظ بهذا الرقم لمراجعة طلبك في صفحة طلباتي.",
      goToOrders: "الانتقال إلى طلباتي",
      backToGovernment: "العودة للخدمات الحكومية",

      // الإعدادات
      settingsLanguage: "لغة التطبيق",
      settingsNotifications: "الإشعارات",
      settingsPrivacy: "الخصوصية والأمان",
      settingsAbout: "حول سَهالات"
    },

    en: {
      languageButton: "العربية",

      // General
      myAccount: "My Account 👤",
      notifications: "Notifications",
      backHome: "Back to Home",
      home: "Home",
      mainNavigation: "Main Navigation",
      smartAssistant: "Smart Assistant",
      slogan: "Services closer, a better future.",
      settings: "Settings",
      settingsTitle: "⚙️ SAHALAT Settings",

      // Home page
      homeTitle: "SAHALAT | Services Closer",
      logoAlt: "SAHALAT Logo",
      homeDescription: "Your unified digital services platform",
      searchLabel: "Search for the service you need",
      searchPlaceholder: "Search for a service...",
      search: "Search",
      exploreServices: "Explore SAHALAT Services",
      everythingInOnePlace: "Everything you need in one place",
      governmentServices: "Government Services",
      governmentDescription: "Transactions and documents",
      educationServices: "Educational Services",
      educationDescription: "Education and enrollment",
      privateServices: "Private Sector Services",
      privateDescription: "Companies and service providers",
      personalServices: "My Personal Services",
      personalDescription: "Bills and subscriptions",
      digitalFile: "My Digital File",
      myOrders: "My Requests",
      educationalInstitutions: "Educational Institutions",
      sahalatStatistics: "SAHALAT in Numbers",
      demoServices: "Demo Services",
      mainTracks: "Main Categories",
      registeredOrders: "Your Registered Requests",
      demoNumbersNote: "Displayed figures are illustrative and experimental.",

      // Government services
      governmentPageTitle: "Government Services | SAHALAT",
      governmentHeader: "Government Services",
      governmentTitle: "Government Services",
      governmentIntro: "Choose the service you want to use.",
      personalCard: "Apply for National ID",
      passport: "Apply for Passport",
      birthCertificate: "Birth Certificate",
      drivingLicense: "Driving License",
      civilDocuments: "Civil Documents",

      // Educational services
      educationPageTitle: "Educational Services | SAHALAT",
      educationHeader: "Educational Services",
      discoverInstitutions: "Explore Educational Institutions",
      chooseInstitutionType: "Choose the type of institution you are looking for.",
      kindergartens: "Kindergartens",
      schools: "Schools",
      highSchools: "High Schools",
      universities: "Universities",
      institutes: "Institutes and Training Centers",

      // Educational institutions directory
      institutionsPageTitle: "Educational Institutions | SAHALAT",
      institutionDirectory: "Educational Institutions Directory",
      allInstitutions: "Educational Institutions",
      institutionIntro: "Find the educational institution that suits you.",
      institutionDemoNotice: "Notice: The displayed institutions are fictional demo data, not real or accredited institutions.",
      institutionSearchPlaceholder: "Search for an institution or area...",
      allCities: "All Governorates",
      hadramout: "Hadramout",
      aden: "Aden",
      sanaa: "Sanaa",
      backEducation: "Back to Educational Services",

      // Private sector services
      privatePageTitle: "Private Sector Services | SAHALAT",
      privateHeader: "Private Sector Services",
      privateTitle: "Private Sector Services",
      privateIntro: "Discover commercial, professional, business, and service provider offerings through SAHALAT.",
      privateCategories: "Service Categories",
      utilitiesServices: "⚡ Electricity and Water Services",
      utilitiesDescription: "Add your bills and subscriptions and track their due dates.",
      billsDemoStatus: "Bill management is available in demo mode",
      maintenanceServices: "🔧 Maintenance and Home Services",
      maintenanceDescription: "Home, appliance, and technical maintenance services.",
      deliveryServices: "🚚 Delivery Services",
      deliveryDescription: "Order and supplies delivery services.",
      professionalServices: "💼 Professional Services",
      professionalDescription: "Find professional and specialized service providers.",
      businessServices: "🏢 Business Services",
      businessDescription: "Company and commercial business services.",
      travelServices: "✈️ Travel Booking",
      travelDescription: "Air and land travel booking services.",
      comingSoon: "Coming Soon",
      privateDemoNotice: "Note: These categories are illustrative demo content. They do not indicate contracted companies or active booking and payment services.",

      // Apply for a service
      applyPageTitle: "Apply for a Service | SAHALAT",
      applyService: "Apply for a Service",
      applicationForm: "Application Form",
      requestedService: "Requested Service",
      applicantInformation: "Applicant Information",
      fullName: "Full Name",
      phoneNumber: "Phone Number",
      requiredDocuments: "Required Documents",
      additionalNotes: "Additional Notes",
      submitRequest: "Submit Request",
      requestReceived: "Your demo request was received successfully",
      trackingNumber: "Request Tracking Number:",
      keepTrackingNumber: "Keep this number to track your request on the My Requests page.",
      goToOrders: "Go to My Requests",
      backToGovernment: "Back to Government Services",

      // Settings
      settingsLanguage: "App Language",
      settingsNotifications: "Notifications",
      settingsPrivacy: "Privacy and Security",
      settingsAbout: "About SAHALAT"
    }
  };

  const storageKey = "sahalat-language";

  function getLanguage() {
    return localStorage.getItem(storageKey) || "ar";
  }

  function applyLanguage() {
    const language = getLanguage();
    const dictionary = translations[language] || translations.ar;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    // ترجمة النصوص
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;

      if (dictionary[key] !== undefined) {
        element.textContent = dictionary[key];
      }
    });

    // ترجمة الحقول
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      const key = element.dataset.i18nPlaceholder;

      if (dictionary[key] !== undefined) {
        element.placeholder = dictionary[key];
      }
    });

    // ترجمة الوصف البديل للصور
    document.querySelectorAll("[data-i18n-alt]").forEach(element => {
      const key = element.dataset.i18nAlt;

      if (dictionary[key] !== undefined) {
        element.alt = dictionary[key];
      }
    });

    // ترجمة aria-label
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
      const key = element.dataset.i18nAria;

      if (dictionary[key] !== undefined) {
        element.setAttribute("aria-label", dictionary[key]);
      }
    });

    // ترجمة عناوين العناصر
    document.querySelectorAll("[data-i18n-title]").forEach(element => {
      const key = element.dataset.i18nTitle;

      if (dictionary[key] !== undefined) {
        element.title = dictionary[key];
      }
    });

    // تحديث عنوان الصفحة
    const titleElement = document.querySelector("title[data-i18n]");

    if (titleElement && dictionary[titleElement.dataset.i18n] !== undefined) {
      document.title = dictionary[titleElement.dataset.i18n];
    }

    // تحديث زر اللغة القديم إن كان موجوداً
    const button = document.getElementById("languageToggle");

    if (button) {
      button.textContent = dictionary.languageButton;
    }

    // إشعار بقية أجزاء التطبيق بتغيير اللغة
    window.dispatchEvent(
      new CustomEvent("sahalat:languagechange", {
        detail: { language }
      })
    );
  }

  function start() {
    applyLanguage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  // إعادة تطبيق اللغة عند الرجوع إلى الصفحة من ذاكرة المتصفح
  window.addEventListener("pageshow", function () {
    applyLanguage();
  });

  // مزامنة اللغة إذا تغيرت من صفحة أو تبويب آخر
  window.addEventListener("storage", function (event) {
    if (event.key === storageKey) {
      applyLanguage();
    }
  });

  // إتاحة وظائف اللغة لبقية الصفحات
  window.applySahalatLanguage = applyLanguage;
  window.getSahalatLanguage = getLanguage;

})();