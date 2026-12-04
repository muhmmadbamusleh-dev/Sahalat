window.SAHALAT_SERVICES = {
  "personal-card": {
    title: "استخراج البطاقة الشخصية",
    sector: "الخدمات الحكومية",
    description: "نموذج تجريبي لطلب خدمة استخراج البطاقة الشخصية ومتابعة الطلب.",
    requirements: [
      { name: "صورة شخصية", required: true },
      { name: "مستند إثبات البيانات", required: true }
    ],
    fields: [
      { name: "birthDate", label: "تاريخ الميلاد", type: "date", required: true },
      { name: "address", label: "العنوان", type: "text", required: true }
    ]
  },

  "passport": {
    title: "استخراج جواز السفر",
    sector: "الخدمات الحكومية",
    description: "نموذج تجريبي لطلب إصدار جواز سفر ومتابعة إجراءاته.",
    requirements: [
      { name: "صورة شخصية", required: true },
      { name: "نسخة من البطاقة الشخصية", required: true }
    ],
    fields: [
      { name: "birthDate", label: "تاريخ الميلاد", type: "date", required: true },
      { name: "address", label: "العنوان", type: "text", required: true }
    ]
  },

  "birth-certificate": {
    title: "استخراج شهادة الميلاد",
    sector: "الخدمات الحكومية",
    description: "نموذج تجريبي لطلب استخراج شهادة ميلاد.",
    requirements: [
      { name: "مستند إثبات بيانات الميلاد", required: true },
      { name: "وثيقة ولي الأمر عند الحاجة", required: false }
    ],
    fields: [
      { name: "birthDate", label: "تاريخ الميلاد", type: "date", required: true },
      { name: "birthPlace", label: "مكان الميلاد", type: "text", required: true }
    ]
  },

  "driving-license": {
    title: "استخراج رخصة القيادة",
    sector: "الخدمات الحكومية",
    description: "نموذج تجريبي لطلب استخراج رخصة قيادة.",
    requirements: [
      { name: "صورة شخصية", required: true },
      { name: "نسخة من البطاقة الشخصية", required: true },
      { name: "مستند الفحص عند الحاجة", required: false }
    ],
    fields: [
      { name: "licenseType", label: "نوع الرخصة المطلوبة", type: "text", required: true }
    ]
  },

  "civil-documents": {
    title: "استخراج الوثائق المدنية",
    sector: "الخدمات الحكومية",
    description: "نموذج تجريبي لطلب وثيقة مدنية.",
    requirements: [
      { name: "نسخة من الوثيقة المرتبطة بالطلب", required: true },
      { name: "مستند إثبات الهوية", required: true }
    ],
    fields: [
      { name: "documentType", label: "نوع الوثيقة المطلوبة", type: "text", required: true }
    ]
  }
};