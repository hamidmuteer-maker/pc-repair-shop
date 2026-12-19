function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const btn = document.getElementById("theme-toggle");
  if (document.body.classList.contains("dark-mode")) {
    btn.textContent = "الوضع النهاري";
  } else {
    btn.textContent = "الوضع الليلي";
  }
}

const themeBtn = document.getElementById("theme-toggle");
if (themeBtn) {
  themeBtn.addEventListener("click", toggleDarkMode);
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const status = document.getElementById("form-status");
    status.textContent = "تم استلام طلب الصيانة بنجاح، سنتواصل معك قريباً.";
    contactForm.reset();
  });
}