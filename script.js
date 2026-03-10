/* ====== ترجمة أسماء الحزم ====== */
const translations = {
  "الحزمة الكلاسيكية": "Classic Package",
  "الحزمة المميزة": "Premium Package",
  "الحزمة اليومية": "Daily Package"
};

function translatePackages() {
  const packages = document.querySelectorAll(".package-name");
  packages.forEach(pkg => {
    pkg.innerText = translations[pkg.innerText] || pkg.innerText;
  });
}

/* ====== عرض مواعيد دوام الفندق حسب اليوم ====== */
const hours = {
  "الاثنين": "8:00 - 18:00",
  "الثلاثاء": "8:00 - 18:00",
  "الأربعاء": "8:00 - 18:00",
  "الخميس": "8:00 - 18:00",
  "الجمعة": "مغلق",
  "السبت": "10:00 - 16:00",
  "الأحد": "10:00 - 16:00"
};

function showTodayHours() {
  const today = new Date().toLocaleDateString("ar-JO", { weekday: "long" });
  const element = document.getElementById("todayHours");
  if(element) element.innerText = hours[today] || "غير محدد";
}

/* ====== تأثير البطاقات عند المرور ====== */
const cards = document.querySelectorAll(".dog-package");
cards.forEach(card => {
  card.addEventListener("mouseenter", () => card.style.transform = "scale(1.05)");
  card.addEventListener("mouseleave", () => card.style.transform = "scale(1)");
});

/* ====== زر التواصل السريع ====== */
const contactBtn = document.getElementById("contactBtn");
if(contactBtn) {
  contactBtn.addEventListener("click", () => {
    alert("سيتم تحويلك إلى صفحة التواصل!");
  });
}

/* ====== تشغيل كل الوظائف بعد تحميل الصفحة ====== */
window.addEventListener("DOMContentLoaded", () => {
  showTodayHours();
});