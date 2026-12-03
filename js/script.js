document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ===========================
     Mobile Navigation Menu
     =========================== */
  function closeMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  /* ===========================
     Theme Toggle (Light / Dark)
     =========================== */
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "☀️" : "🌙";
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  }

  /* ===========================
     Active Nav & Scroll Top Button
     =========================== */
  const sections = document.querySelectorAll("main section[id]");

  function updateOnScroll() {
    const scrollY = window.scrollY;

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("visible", scrollY > 300);
    }

    let currentId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 110;
      if (scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ===========================
     Project Category Filter
     =========================== */
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  /* ===========================
     Contact Form Validation
     =========================== */
  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById("name"),
        error: document.getElementById("nameError"),
        validate: (value) =>
          value.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).",
      },
      email: {
        input: document.getElementById("email"),
        error: document.getElementById("emailError"),
        validate: (value) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
            ? ""
            : "Please enter a valid email address.",
      },
      subject: {
        input: document.getElementById("subject"),
        error: document.getElementById("subjectError"),
        validate: (value) =>
          value.trim().length >= 3 ? "" : "Please enter a subject (at least 3 characters).",
      },
      message: {
        input: document.getElementById("message"),
        error: document.getElementById("messageError"),
        validate: (value) =>
          value.trim().length >= 10
            ? ""
            : "Please enter a message (at least 10 characters).",
      },
    };

    function validateField(field) {
      const message = field.validate(field.input.value);
      const group = field.input.closest(".form-group");
      field.error.textContent = message;
      if (group) {
        group.classList.toggle("invalid", Boolean(message));
      }
      return !message;
    }

    Object.values(fields).forEach((field) => {
      field.input.addEventListener("input", () => {
        if (field.error.textContent) {
          validateField(field);
        }
      });
      field.input.addEventListener("blur", () => {
        if (field.input.value.trim() !== "") {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "";
      formStatus.className = "form-status";

      let isValid = true;
      Object.values(fields).forEach((field) => {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      if (!isValid) {
        formStatus.textContent = "Please fix the errors highlighted above.";
        formStatus.classList.add("error");
        return;
      }

      const senderName = fields.name.input.value.trim();
      contactForm.reset();
      Object.values(fields).forEach((field) => {
        field.error.textContent = "";
        const group = field.input.closest(".form-group");
        if (group) group.classList.remove("invalid");
      });

      formStatus.textContent = `Thank you, ${senderName}! Your message has been validated and sent.`;
      formStatus.classList.add("success");
    });
  }
});
