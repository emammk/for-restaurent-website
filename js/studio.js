(function () {
  const WHATSAPP_NUMBER = "918136951065";

  // Mobile nav drawer
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // IntersectionObserver staggered scroll reveal with anchor/fallback safety
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  function revealVisibleInViewport() {
    const cutoff = window.innerHeight + 160;
    revealEls.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= cutoff) {
        el.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 140px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", revealVisibleInViewport, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealVisibleInViewport, 80));
    // Ensure anchor jumps and tall viewports never leave cards/buttons invisible
    setTimeout(revealVisibleInViewport, 200);
    setTimeout(() => {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }, 1500);
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Quick-select industry or package -> pre-fill WhatsApp enquiry form
  const typeSelect = document.getElementById("studio-biz-type");
  const pkgSelect = document.getElementById("studio-package");
  const msgInput = document.getElementById("studio-message");

  document.querySelectorAll("[data-select-niche]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const niche = btn.dataset.selectNiche;
      if (typeSelect) typeSelect.value = niche;
      if (msgInput && !msgInput.value.trim()) {
        msgInput.value = `Hi! I'm interested in a website for my ${niche}. Please share details.`;
      }
      document.getElementById("whatsapp-enquiry")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("studio-name")?.focus();
    });
  });

  document.querySelectorAll("[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.selectPlan;
      if (pkgSelect) pkgSelect.value = plan;
      if (msgInput) {
        msgInput.value = `Hi! I'd like to enquire about the ${plan} website package.`;
      }
      document.getElementById("whatsapp-enquiry")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("studio-name")?.focus();
    });
  });

  // WhatsApp Enquiry Form submission
  const form = document.getElementById("studio-wa-form");
  const previewBox = document.getElementById("studio-wa-preview");

  if (form && previewBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("studio-name").value.trim();
      const phone = document.getElementById("studio-phone").value.trim();
      const bizType = typeSelect ? typeSelect.value : "Business Website";
      const pkg = pkgSelect ? pkgSelect.value : "Standard (₹1,999)";
      const msg = msgInput ? msgInput.value.trim() : "";

      const lines = [
        "Hello Restaurant Web Studio!",
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
        `*Business Type:* ${bizType}`,
        `*Package:* ${pkg}`
      ];
      if (msg) lines.push(`*Details:* ${msg}`);

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

      previewBox.innerHTML = `
        <strong>WhatsApp message ready!</strong> If WhatsApp didn't open automatically,
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 700">
          tap here to open WhatsApp
        </a>.
      `;
      previewBox.classList.add("is-visible");
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
