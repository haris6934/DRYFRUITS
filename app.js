document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  // =========================
  // Helpers
  // =========================
  const toastRoot = document.createElement("div");
  toastRoot.id = "toastRoot";
  document.body.appendChild(toastRoot);

  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast-msg toast-${type}`;
    toast.textContent = message;
    toastRoot.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add("show");
    });

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 250);
    }, 2200);
  }

  // =========================
  // Theme toggle
  // =========================
  const themeBtn = document.createElement("button");
  themeBtn.type = "button";
  themeBtn.id = "themeToggle";
  themeBtn.className = "theme-toggle";
  themeBtn.setAttribute("aria-label", "Toggle dark mode");
  themeBtn.textContent = "🌙";
  document.body.appendChild(themeBtn);

  const savedTheme = localStorage.getItem("maru-theme");
  if (savedTheme === "dark") body.classList.add("dark-mode");

  function syncThemeIcon() {
    themeBtn.textContent = body.classList.contains("dark-mode") ? "☀️" : "🌙";
  }

  syncThemeIcon();

  themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    localStorage.setItem(
      "maru-theme",
      body.classList.contains("dark-mode") ? "dark" : "light"
    );
    syncThemeIcon();
    showToast(body.classList.contains("dark-mode") ? "Dark mode on" : "Light mode on");
  });

  // =========================
  // Scroll to top
  // =========================
  const topBtn = document.createElement("button");
  topBtn.id = "topBtn";
  topBtn.type = "button";
  topBtn.textContent = "↑";
  topBtn.setAttribute("aria-label", "Scroll to top");
  document.body.appendChild(topBtn);

  function toggleTopBtn() {
    topBtn.style.display = window.scrollY > 250 ? "grid" : "none";
  }

  window.addEventListener("scroll", toggleTopBtn);
  toggleTopBtn();

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // =========================
  // Quick shop actions
  // =========================
  document.querySelectorAll(".quick").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const card = link.closest(".product-card");
      const title = card?.querySelector(".card-title")?.textContent?.trim() || "Product";
      showToast(`${title} added to cart 🛒`);
    });
  });

  // =========================
  // View all button demo
  // =========================
  document.querySelectorAll(".last").forEach((btn) => {
    btn.addEventListener("click", () => {
      showToast("More products are loading soon");
    });
  });

  // =========================
  // Contact form validation
  // =========================
  document.querySelectorAll("form").forEach((form) => {
    const nameInput = form.querySelector('input[type="text"]');
    const emailInput = form.querySelector('input[type="email"]');
    const textInputs = form.querySelectorAll('input[type="text"]');
    const mobileInput = textInputs.length > 1 ? textInputs[1] : null;
    const messageInput = form.querySelector("textarea");
    const robotBox = form.querySelector('input[type="checkbox"]');

    if (!nameInput || !emailInput || !messageInput) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      clearErrors(form);

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const mobile = mobileInput ? mobileInput.value.trim() : "";
      const message = messageInput.value.trim();
      const isRobotChecked = robotBox ? robotBox.checked : true;

      let valid = true;

      if (name.length < 3) {
        markError(nameInput, "Please enter a valid name");
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        markError(emailInput, "Please enter a valid email");
        valid = false;
      }

      if (mobileInput && !/^[0-9+\-\s()]{7,}$/.test(mobile)) {
        markError(mobileInput, "Please enter a valid mobile number");
        valid = false;
      }

      if (message.length < 10) {
        markError(messageInput, "Message should be at least 10 characters");
        valid = false;
      }

      if (!isRobotChecked) {
        markError(robotBox?.parentElement, "Please confirm the checkbox");
        valid = false;
      }

      if (!valid) {
        showToast("Please fix the highlighted fields", "error");
        return;
      }

      form.reset();
      showToast("Form submitted successfully ✅");
    });
  });

  function markError(el, msg) {
    if (!el) return;

    if (el instanceof HTMLElement && el.tagName === "INPUT" || el instanceof HTMLElement && el.tagName === "TEXTAREA") {
      el.classList.add("input-error");
      const error = document.createElement("div");
      error.className = "error-text";
      error.textContent = msg;
      el.insertAdjacentElement("afterend", error);
    } else if (el instanceof HTMLElement) {
      const error = document.createElement("div");
      error.className = "error-text";
      error.textContent = msg;
      el.appendChild(error);
    }
  }

  function clearErrors(form) {
    form.querySelectorAll(".input-error").forEach((el) => el.classList.remove("input-error"));
    form.querySelectorAll(".error-text").forEach((el) => el.remove());
  }

  // =========================
  // Reveal on scroll
  // =========================
  const revealTargets = document.querySelectorAll(
    ".card, .product-card, .feature-box, .about-text, .about-img, .timing-left, .timing-right, .in-img, .upper-img, .open, .cut-heading, .heading"
  );

  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));

  // =========================
  // Active nav link
  // =========================
  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-left li, .nav-right li").forEach((li) => {
    const a = li.querySelector("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.includes(currentPage)) li.classList.add("active");
  });

  // =========================
  // Update footer year if needed
  // =========================
  document.querySelectorAll(".footer-bottom p").forEach((p) => {
    if (p.textContent.includes("2026")) {
      p.textContent = `© ${new Date().getFullYear()} maru-dry-fruits.com All Rights Reserved.`;
    }
  });
});