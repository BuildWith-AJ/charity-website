// 1. Donate buttons: point every [data-donate] link at the admin DM link from config.js.
document.querySelectorAll("[data-donate]").forEach((link) => {
  link.href = SITE_CONFIG.donateUrl;
  link.target = "_blank";
  link.rel = "noopener";
});

// 2. Mobile navigation: open and close the menu.
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

function setNavOpen(isOpen) {
  siteNav.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => setNavOpen(!siteNav.classList.contains("is-open")));
  siteNav.addEventListener("click", (event) => { if (event.target.closest("a")) setNavOpen(false); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") setNavOpen(false); });
}

// 3. Scroll reveal: fade sections in once as they enter the screen.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".section-head, .grid, .split, .stats, .impact-item").forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// 4. Contact form: HTML handles validation, this sends the data once an endpoint is set.
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const status = contactForm.querySelector(".form-status");

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const endpoint = contactForm.dataset.endpoint;

    if (!endpoint) {
      status.textContent = "This form is not connected yet. Add your Formspree URL to data-endpoint in index.html.";
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Request failed");
      contactForm.reset();
      status.textContent = "Thank you. Your message has been sent.";
    } catch (error) {
      status.textContent = "Sorry, something went wrong. Please try again.";
    }
  });
}

// 5. Footer year.
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
