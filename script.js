/*
  THALIR CHILD AND HIND CLINIC — CONFIGURATION
*/
const CLINIC_CONFIG = {
  whatsappNumber: "919626333435",
  clinicName: "Thalir Child and Mind Clinic",
  mapSearch: "Thalir Child and Mind Clinic, Othakadai, Madurai, Tamil Nadu"
};

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappLink = document.getElementById("whatsappLink");
if (whatsappLink) {
  whatsappLink.href = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_CONFIG.clinicName}, I'd like to book an appointment.`
  )}`;
}

const googleMapsUrl =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC_CONFIG.mapSearch)}`;

["mapLink", "heroMapLink", "navMapLink"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.href = googleMapsUrl;
});

// Intro animation: plays once per session, skippable with the top-right × button
const introOverlay = document.getElementById("introOverlay");
const introClose = document.getElementById("introClose");
if (introOverlay) {
  const hideIntro = () => {
    introOverlay.classList.add("is-hidden");
    try { sessionStorage.setItem("thalirIntroSeen", "1"); } catch (_) {}
  };

  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem("thalirIntroSeen") === "1"; } catch (_) {}

  if (alreadySeen) {
    introOverlay.classList.add("is-hidden");
  } else {
    if (introClose) introClose.addEventListener("click", hideIntro);
    setTimeout(hideIntro, 4200);
  }
}
