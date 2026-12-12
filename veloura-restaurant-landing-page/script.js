/* =========================================
   VELOURA — Navigation and form interactions
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("#nav-menu");
  const backToTopButton = document.querySelector("#back-to-top");
  const reservationForm = document.querySelector("#reservation-form");
  const reservationFeedback = document.querySelector("#reservation-feedback");
  const bookingDate = document.querySelector("#booking-date");

  // Keep the footer year current.
  document.querySelector("#current-year").textContent = new Date().getFullYear();

  // Prevent guests from selecting a date in the past.
  if (bookingDate) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];

    bookingDate.min = localDate;
  }

  // Accessible mobile navigation.
  if (menuToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Menyuni ochish");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

      navMenu.classList.toggle("is-open", !isOpen);
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Menyuni ochish" : "Menyuni yopish");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Reveal the top button after the visitor scrolls down.
  const updateBackToTop = () => {
    backToTopButton.classList.toggle("is-visible", window.scrollY > 420);
  };

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Demo reservation form. Connect a backend or booking service
  // before using this form to accept real restaurant reservations.
  if (reservationForm) {
    reservationForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!reservationForm.reportValidity()) return;

      const formData = new FormData(reservationForm);
      const guestName = String(formData.get("name")).trim();

      reservationFeedback.textContent =
        `Rahmat, ${guestName}! Bandlov so‘rovingiz demo tarzida qabul qilindi. ` +
        "Tasdiqlash uchun restoran bilan bog‘lanishingiz kerak.";

      reservationForm.reset();

      // Re-apply the minimum date after resetting the form.
      if (bookingDate) {
        const today = new Date();
        bookingDate.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
          .toISOString()
          .split("T")[0];
      }
    });
  }
});
