const themeButton = document.getElementById("theme-toggle");
const body = document.body;

function updateThemeButton() {
  const dark = body.classList.contains("dark-mode");
  themeButton.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

themeButton.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  body.classList.toggle("light-mode");
  localStorage.setItem("portfolio-theme", body.classList.contains("dark-mode") ? "dark" : "light");
  updateThemeButton();
});

const saved = localStorage.getItem("portfolio-theme");
if (saved === "light") {
  body.classList.remove("dark-mode");
  body.classList.add("light-mode");
}
updateThemeButton();