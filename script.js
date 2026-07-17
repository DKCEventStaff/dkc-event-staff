const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".main-navigation");

menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("quote-form");
form.addEventListener("submit", (event) => {
  if (form.action.includes("REPLACE_WITH_YOUR_FORM_ID")) {
    event.preventDefault();
    alert("Before publishing, connect the form to Formspree by replacing the placeholder form ID in index.html.");
  }
});
