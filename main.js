// main.js

document.addEventListener("DOMContentLoaded", () => {
  // ---- 1. Menu mobile ----
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("hidden");
    });
  }

  // ---- 2. Formulaire contact ----
  const form = document.getElementById("contactForm");
  const status = document.getElementById("status");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const res = await fetch("/contact", {
          method: "POST",
          body: new FormData(form),
          headers: { "Accept": "application/json" }
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        // Redirection après succès
        window.location.href = "/merci.html";
      } catch (err) {
        if (status) status.textContent = "Erreur d’envoi (offline ?).";
        console.error(err);
      }
    });
  }

  // ---- 3. Service Worker ----
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js", { scope: "/" })
      .then(reg => console.log("SW enregistré :", reg.scope))
      .catch(err => console.error("SW échec :", err));
  }
});
