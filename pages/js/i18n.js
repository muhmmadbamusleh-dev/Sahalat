/* =========================================
   SAHALAT - نظام اللغات المركزي
   العربية والإنجليزية
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "sahalat-language";

  const translations = {
    ar: {
      appName: "سَهالات",
      home: "الرئيسية",
      services: "الخدمات",
      government: "الخدمات الحكومية",
      education: "الخدمات التعليمية",
      health: "الخدمات الصحية",
      personal: "الخدمات الشخصية",
      profile: "الملف الشخصي",
      notifications: "الإشعارات",
      reports: "البلاغات",
      settings: "الإعدادات",
      language: "لغة التطبيق",
      arabic: "العربية",
      english: "الإنجليزية",
      save: "حفظ",
      cancel: "إلغاء",
      back: "رجوع",
      search: "ابحث عن خدمة...",
      welcome: "مرحباً بك في سَهالات",
      slogan: "خدماتك أقرب، ومستقبلك أسهل."
    },

    en: {
      appName: "Sahalat",
      home: "Home",
      services: "Services",
      government: "Government Services",
      education: "Educational Services",
      health: "Health Services",
      personal: "Personal Services",
      profile: "Profile",
      notifications: "Notifications",
      reports: "Reports",
      settings: "Settings",
      language: "App Language",
      arabic: "Arabic",
      english: "English",
      save: "Save",
      cancel: "Cancel",
      back: "Back",
      search: "Search for a service...",
      welcome: "Welcome to Sahalat",
      slogan: "Your services are closer, your future is easier."
    }
  };

  function getLanguage() {
    return localStorage.getItem(STORAGE_KEY) || "ar";
  }

  function translate(key) {
    const language = getLanguage();

    return translations[language]?.[key]
      || translations.ar[key]
      || key;
  }

  function applyLanguage() {
    const language = getLanguage();
    const isArabic = language === "ar";

    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.getAttribute("data-i18n");
      element.textContent = translate(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      const key = element.getAttribute("data-i18n-placeholder");
      element.placeholder = translate(key);
    });

    document.querySelectorAll("[data-i18n-title]").forEach(element => {
      const key = element.getAttribute("data-i18n-title");
      element.title = translate(key);
    });

    document.dispatchEvent(
      new CustomEvent("sahalat:languagechange", {
        detail: { language }
      })
    );
  }

  function setLanguage(language) {
    if (!translations[language]) return;

    localStorage.setItem(STORAGE_KEY, language);
    applyLanguage();
  }

  window.SahalatI18n = {
    t: translate,
    getLanguage,
    setLanguage,
    apply: applyLanguage
  };

  document.addEventListener("DOMContentLoaded", applyLanguage);
})();