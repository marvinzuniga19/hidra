// Cambia esta ruta por la ubicación real de tu archivo APK.
const APK_PATH = "app/hidra.apk";

const downloadButton = document.getElementById("downloadButton");
const downloadHint = document.getElementById("downloadHint");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");

document.getElementById("year").textContent = new Date().getFullYear();
downloadButton.href = APK_PATH;

// Menú móvil
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Si el APK todavía no está colocado, explica cómo configurarlo.
downloadButton.addEventListener("click", event => {
  if (APK_PATH === "app/hidra.apk") {
    downloadHint.textContent = "Coloca tu APK en la carpeta app/ y nómbralo hidra.apk.";
  }
});