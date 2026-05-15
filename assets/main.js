(function () {
  const root = document.documentElement;
  const toggle = document.querySelector("[data-theme-toggle]");

  const savedTheme = localStorage.getItem("theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let theme = savedTheme || (systemDark ? "dark" : "light");

  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    localStorage.setItem("theme", t);
  }

  function renderIcon(t) {
    if (!toggle) return;
    toggle.innerHTML =
      t === "dark"
        ? '<i data-lucide="sun-medium" style="width:18px;height:18px;"></i>'
        : '<i data-lucide="moon-star" style="width:18px;height:18px;"></i>';
    if (window.lucide) lucide.createIcons();
  }

  applyTheme(theme);
  renderIcon(theme);

  if (toggle) {
    toggle.addEventListener("click", () => {
      theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(theme);
      renderIcon(theme);
    });
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".navbar__toggle");
  const menu = document.querySelector(".navbar__mobile");

  if (btn && menu) {
    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));

      const spans = btn.querySelectorAll("span");
      if (spans.length === 3) {
        if (open) {
          spans[0].style.transform = "translateY(7px) rotate(45deg)";
          spans[1].style.opacity = "0";
          spans[2].style.transform = "translateY(-7px) rotate(-45deg)";
        } else {
          spans[0].style.transform = "";
          spans[1].style.opacity = "";
          spans[2].style.transform = "";
        }
      }
    });

    document.addEventListener("click", (e) => {
      if (menu.classList.contains("open") && !menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        const spans = btn.querySelectorAll("span");
        if (spans.length === 3) {
          spans[0].style.transform = "";
          spans[1].style.opacity = "";
          spans[2].style.transform = "";
        }
      }
    });
  }

  const links = document.querySelectorAll(".navbar__link");
  const path = location.pathname.split("/").pop() || "index.html";
  links.forEach((link) => {
    const href = (link.getAttribute("href") || "").split("/").pop();
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  if (window.lucide) lucide.createIcons();

  const form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let valid = true;
      const requiredFields = form.querySelectorAll("[required]");

      requiredFields.forEach((field) => {
        field.style.borderColor = "";
        if (!field.value.trim()) {
          field.style.borderColor = "#ef4444";
          valid = false;
        }
      });

      const checkedServices = form.querySelectorAll('input[name="services"]:checked');
      const servicesBox = form.querySelector(".checkbox-group");
      if (servicesBox) servicesBox.style.border = "";
      if (checkedServices.length === 0) {
        if (servicesBox) servicesBox.style.border = "1px solid #ef4444";
        valid = false;
      }

      if (!valid) return;

      form.style.display = "none";
      const success = document.querySelector(".form-success");
      if (success) success.style.display = "block";
      if (window.lucide) lucide.createIcons();
      if (success) success.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    form.querySelectorAll("[required]").forEach((field) => {
      field.addEventListener("input", () => {
        field.style.borderColor = "";
      });
    });

    form.querySelectorAll('input[name="services"]').forEach((box) => {
      box.addEventListener("change", () => {
        const servicesBox = form.querySelector(".checkbox-group");
        if (servicesBox) servicesBox.style.border = "";
      });
    });
  }
});