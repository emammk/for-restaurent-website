# Malabar Spice House — Restaurant Demo Website

Phase 2 demo template for **Restaurant Web Studio**, themed around an authentic Kozhikode (Calicut) restaurant. Built with plain HTML, CSS, and JavaScript so it deploys directly to **GitHub Pages** at zero hosting cost.

## Sections Included
- **Home** (`#home`): Full-bleed hero with quick-info strip (location, hours, phone).
- **About** (`#about`): Kozhikode story, interior photography, and key kitchen highlights.
- **Menu** (`#menu`): Interactive category tabs, **Veg Only** filter, live dish search, `₹` pricing, and one-tap dish WhatsApp enquiries.
- **Gallery** (`#gallery`): Responsive photo grid with keyboard-accessible lightbox preview.
- **Contact & WhatsApp** (`#contact`, `#whatsapp-enquiry`): Kozhikode address, Google Maps link, Instagram link, opening hours, floating WhatsApp button, and structured WhatsApp enquiry builder.

---

## Publish Free on GitHub Pages (Phase 2 Deliverable)
1. Create a new public GitHub repository (for example, `malabar-spice-demo`).
2. Upload all files in this folder (`index.html`, `css/`, `js/`, `assets/`, `README.md`).
   - Or push via Git:
     ```bash
     git init
     git add .
     git commit -m "Add Kozhikode restaurant demo website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/malabar-spice-demo.git
     git push -u origin main
     ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Wait ~1–2 minutes for your live URL:
   `https://<your-username>.github.io/malabar-spice-demo/`

---

## Customize for a Paying Customer (Phase 7 Checklist)
When a restaurant owner orders a website:
1. **Duplicate this folder** into a new project folder / repository for the client.
2. **Edit `js/site-config.js`**:
   - Set `demoBanner.enabled = false` to hide the top demo ribbon.
   - Replace `restaurant` details (`name`, `tagline`, `aboutParagraphs`, `highlights`).
   - Update `contact.whatsappNumber` (international format, digits only, e.g., `919876543210`), `displayPhone`, `email`, `addressLine1/2`, `mapsUrl`, `instagramHandle`, and `hours`.
   - Replace `menuCategories`, `menuItems`, and `galleryItems` with the customer's actual menu and prices.
3. **Replace images in `assets/images/`**:
   - Ensure the customer owns or authorizes every photo and logo used.
4. **Update brand colours (optional)** in `css/styles.css` under `:root` (`--accent`, `--bg-cream`, `--bg-dark`, etc.).
5. **Test on desktop and mobile**, share the preview for feedback, collect final payment, and publish to their GitHub Pages repo.
