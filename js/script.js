// 1. Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

if (menuBtn && navMenu) {
menuBtn.addEventListener("click", () => {
navMenu.classList.toggle("show");
});
}

// 2. Contact form check
const form = document.getElementById("contact-form");
const msgBox = document.getElementById("form-feedback");

if (form && msgBox) {
form.addEventListener("submit", (e) => {
e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const subject = document.getElementById("subject").value.trim();
const message = document.getElementById("message").value.trim();

if (!name || !email || !subject || !message) {
  msgBox.textContent = "Please fill in all fields.";
  msgBox.style.color = "red";
  return;
}

msgBox.textContent = "Message sent successfully!";
msgBox.style.color = "green";
form.reset();
});
}
