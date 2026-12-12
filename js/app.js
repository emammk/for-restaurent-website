(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const state = {
    category: "all",
    vegOnly: false,
    search: "",
    lightboxIndex: 0
  };

  function buildWhatsAppUrl(text) {
    const cleanNum = String(cfg.contact.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
  }

  function hydrateSiteContent() {
    // Demo banner
    const demoBar = document.getElementById("demo-bar");
    if (cfg.demoBanner?.enabled && demoBar) {
      demoBar.hidden = false;
      document.getElementById("demo-bar-text").textContent = cfg.demoBanner.text;
      const cta = document.getElementById("demo-bar-cta");
      cta.textContent = cfg.demoBanner.ctaLabel;
      cta.href = cfg.demoBanner.ctaHref;
    }

    // Branding & Hero
    document.title = `${cfg.restaurant.name} | ${cfg.restaurant.city}`;
    document.getElementById("brand-name").textContent = cfg.restaurant.name;
    document.getElementById("brand-sub").textContent = cfg.restaurant.established;
    document.getElementById("hero-badge").textContent = cfg.restaurant.heroBadge;
    document.getElementById("hero-title").textContent = cfg.restaurant.heroTitle;
    document.getElementById("hero-subtitle").textContent = cfg.restaurant.heroSubtitle;

    const heroImg = document.getElementById("hero-img");
    heroImg.src = cfg.restaurant.heroImage;
    heroImg.alt = `${cfg.restaurant.name} signature Malabar dining spread`;

    // Quick Info Strip
    document.getElementById("strip-location").textContent = cfg.contact.addressLine1;
    document.getElementById("strip-hours").textContent = cfg.contact.hours[0]?.time || "11:30 AM – 11:00 PM";
    document.getElementById("strip-phone").textContent = cfg.contact.displayPhone;

    // About
    document.getElementById("about-title").textContent = cfg.restaurant.aboutTitle;
    document.getElementById("about-city-badge").textContent = cfg.restaurant.city;
    const aboutImg = document.getElementById("about-img");
    aboutImg.src = cfg.restaurant.aboutImage;
    aboutImg.alt = `${cfg.restaurant.name} dining hall interior`;

    const paragraphsEl = document.getElementById("about-paragraphs");
    paragraphsEl.innerHTML = cfg.restaurant.aboutParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    const highlightsEl = document.getElementById("about-highlights");
    highlightsEl.innerHTML = cfg.restaurant.highlights
      .map(
        (h) => `
          <div class="highlight-card">
            <h3>${escapeHtml(h.title)}</h3>
            <p>${escapeHtml(h.description)}</p>
          </div>
        `
      )
      .join("");

    // Contact
    document.getElementById("contact-address-1").textContent = cfg.contact.addressLine1;
    document.getElementById("contact-address-2").textContent = cfg.contact.addressLine2;

    const phoneLink = document.getElementById("contact-phone-link");
    phoneLink.textContent = cfg.contact.displayPhone;
    phoneLink.href = `tel:${cfg.contact.displayPhone.replace(/\s+/g, "")}`;

    const emailLink = document.getElementById("contact-email-link");
    emailLink.textContent = cfg.contact.email;
    emailLink.href = `mailto:${cfg.contact.email}`;

    document.getElementById("contact-maps-link").href = cfg.contact.mapsUrl;
    document.getElementById("contact-ig-link").href = cfg.contact.instagramUrl;
    document.getElementById("contact-ig-handle").textContent = cfg.contact.instagramHandle;

    const hoursList = document.getElementById("contact-hours");
    hoursList.innerHTML = cfg.contact.hours
      .map(
        (row) => `
          <li>
            <span>${escapeHtml(row.days)}</span>
            <strong>${escapeHtml(row.time)}</strong>
          </li>
        `
      )
      .join("");

    // Footer & Floating WhatsApp link
    document.getElementById("footer-brand").textContent = cfg.restaurant.name;
    document.getElementById("footer-tagline").textContent = cfg.restaurant.tagline;
    document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} ${cfg.restaurant.name} • ${cfg.restaurant.city}`;

    const floatLink = document.getElementById("wa-float-link");
    floatLink.href = buildWhatsAppUrl(`Hello ${cfg.restaurant.name}! I saw your website and would like to enquire.`);
    floatLink.target = "_blank";
    floatLink.rel = "noopener noreferrer";
  }

  function renderCategoryTabs() {
    const container = document.getElementById("category-tabs");
    container.innerHTML = cfg.menuCategories
      .map(
        (cat) => `
          <button
            type="button"
            class="tab-btn ${cat.id === state.category ? "is-active" : ""}"
            role="tab"
            aria-selected="${cat.id === state.category}"
            data-category="${escapeHtml(cat.id)}"
          >
            ${escapeHtml(cat.label)}
          </button>
        `
      )
      .join("");

    container.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.category;
        renderCategoryTabs();
        renderMenu();
      });
    });
  }

  function renderMenu() {
    const grid = document.getElementById("menu-grid");
    const query = state.search.trim().toLowerCase();

    const filtered = cfg.menuItems.filter((item) => {
      if (state.category !== "all" && item.category !== state.category) return false;
      if (state.vegOnly && !item.isVeg) return false;
      if (query) {
        const hay = `${item.name} ${item.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="menu-empty">No dishes match your current filter. Try clearing the search or switching categories.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
          <article class="menu-card">
            <div>
              <div class="menu-card__top">
                <div class="menu-card__title-wrap">
                  <span
                    class="diet-badge ${item.isVeg ? "" : "diet-badge--nonveg"}"
                    title="${item.isVeg ? "Vegetarian" : "Non-Vegetarian"}"
                    aria-label="${item.isVeg ? "Vegetarian" : "Non-Vegetarian"}"
                  ></span>
                  <h3 class="menu-card__title">${escapeHtml(item.name)}</h3>
                </div>
                <span class="menu-card__price">₹${item.price}</span>
              </div>
              <p class="menu-card__desc">${escapeHtml(item.description)}</p>
            </div>
            <div class="menu-card__footer">
              ${item.isSignature ? '<span class="chef-pill">House Special</span>' : ""}
              <button
                type="button"
                class="dish-enquire-btn"
                data-dish="${escapeHtml(item.name)}"
                data-price="${item.price}"
              >
                Enquire on WhatsApp →
              </button>
            </div>
          </article>
        `
      )
      .join("");

    grid.querySelectorAll(".dish-enquire-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dish = btn.dataset.dish;
        const price = btn.dataset.price;
        const msgBox = document.getElementById("wa-message");
        const typeBox = document.getElementById("wa-type");
        if (typeBox) typeBox.value = "Menu & Today's Specials";
        if (msgBox) {
          msgBox.value = `Hi! Is "${dish}" (₹${price}) available today? I'd like to enquire about ordering.`;
        }
        document.getElementById("whatsapp-enquiry")?.scrollIntoView({ behavior: "smooth" });
        document.getElementById("wa-name")?.focus();
      });
    });
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    grid.innerHTML = cfg.galleryItems
      .map(
        (item, index) => `
          <button
            type="button"
            class="gallery-card ${item.span === "wide" ? "gallery-card--wide" : ""}"
            data-gallery-index="${index}"
            aria-label="View ${escapeHtml(item.title)}"
          >
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)} — ${escapeHtml(item.caption)}" loading="lazy" />
            <span class="gallery-card__caption">
              <strong>${escapeHtml(item.title)}</strong>
              <span>${escapeHtml(item.caption)}</span>
            </span>
          </button>
        `
      )
      .join("");

    grid.querySelectorAll(".gallery-card").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(Number(card.dataset.galleryIndex));
      });
    });
  }

  function openLightbox(index) {
    state.lightboxIndex = (index + cfg.galleryItems.length) % cfg.galleryItems.length;
    const item = cfg.galleryItems[state.lightboxIndex];
    const lightbox = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    img.src = item.src;
    img.alt = item.title;
    document.getElementById("lightbox-title").textContent = item.title;
    document.getElementById("lightbox-caption").textContent = item.caption;
    lightbox.classList.add("is-open");
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.remove("is-open");
  }

  function setupInteractions() {
    // Mobile nav toggle
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");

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

    // Menu filters
    document.getElementById("veg-only-toggle").addEventListener("change", (e) => {
      state.vegOnly = e.target.checked;
      renderMenu();
    });

    document.getElementById("menu-search").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderMenu();
    });

    // Lightbox controls
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => {
      openLightbox(state.lightboxIndex - 1);
    });
    document.getElementById("lightbox-next").addEventListener("click", () => {
      openLightbox(state.lightboxIndex + 1);
    });
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      const lightbox = document.getElementById("lightbox");
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    });

    // WhatsApp Enquiry Form
    const form = document.getElementById("wa-enquiry-form");
    const previewBox = document.getElementById("wa-preview-box");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("wa-name").value.trim();
      const phone = document.getElementById("wa-phone").value.trim();
      const type = document.getElementById("wa-type").value;
      const guests = document.getElementById("wa-guests").value.trim();
      const msg = document.getElementById("wa-message").value.trim();

      const lines = [
        `Hello ${cfg.restaurant.name}!`,
        `*Enquiry Type:* ${type}`,
        `*Name:* ${name}`,
        `*Phone:* ${phone}`
      ];
      if (guests) lines.push(`*Guests / Pack Size:* ${guests}`);
      if (msg) lines.push(`*Details:* ${msg}`);

      const waText = lines.join("\n");
      const waUrl = buildWhatsAppUrl(waText);

      previewBox.innerHTML = `
        <strong>WhatsApp message ready!</strong> If WhatsApp didn't open automatically,
        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 700">
          tap here to open WhatsApp
        </a>.
      `;
      previewBox.classList.add("is-visible");

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  hydrateSiteContent();
  renderCategoryTabs();
  renderMenu();
  renderGallery();
  setupInteractions();
})();
