(function () {
  "use strict";
  const config = window.siteConfig;
  if (!config) return;

  const destinations = {
    instagram: config.instagramUrl,
    tiktok: config.tiktokUrl,
    email: "mailto:" + config.businessEmail,
    portfolio: config.portfolio.url
  };
  document.querySelectorAll("[data-site-link]").forEach((link) => {
    const destination = destinations[link.getAttribute("data-site-link")];
    if (destination) link.href = destination;
  });
  document.querySelectorAll("[data-site-src]").forEach((element) => {
    const destination = destinations[element.getAttribute("data-site-src")];
    if (destination) element.src = destination;
  });
  document.querySelectorAll("[data-wa-message]").forEach((link) => {
    const message = config.whatsappMessages[link.getAttribute("data-wa-message")];
    if (message) link.href = "https://wa.me/" + config.whatsappNumber + "?text=" + encodeURIComponent(message);
  });
  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    };
    menuButton.addEventListener("click", () => {
      const opening = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(opening));
      menuButton.setAttribute("aria-label", opening ? "Close navigation" : "Open navigation");
      navigation.classList.toggle("is-open", opening);
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window && sections.length) {
    const navLinks = [...document.querySelectorAll(".primary-nav a[href^='#']")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
})();
