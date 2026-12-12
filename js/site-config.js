/**
 * Restaurant Web Studio — Phase 2 Demo Configuration
 * --------------------------------------------------
 * Edit this file to customize the restaurant's name, contact details,
 * WhatsApp number, menu items, and gallery for new clients (Phase 7).
 */

window.SITE_CONFIG = {
  demoBanner: {
    enabled: true,
    text: "Sample Restaurant Demo by Restaurant Web Studio • Starting at ₹1,499",
    ctaLabel: "Build Yours",
    ctaHref: "#whatsapp-enquiry"
  },

  restaurant: {
    name: "Malabar Spice House",
    shortName: "Malabar Spice",
    tagline: "Authentic Kozhikode Flavours, Served Fresh Daily",
    established: "Kozhikode • Est. 2018",
    city: "Kozhikode (Calicut), Kerala",
    heroBadge: "Coastal Malabar Kitchen • Beach Road, Kozhikode",
    heroTitle: "The Soul of Kozhikode on Every Plate",
    heroSubtitle:
      "Slow-cooked Malabar dum biryani, fresh coastal catch roasted in banana leaves, and crispy evening snacks paired with hot Sulaimani chai.",
    heroImage: "assets/images/hero-malabar.jpg",
    aboutTitle: "Rooted in Kozhikode’s Culinary Heritage",
    aboutParagraphs: [
      "Tucked near Kozhikode Beach Road, Malabar Spice House brings together time-honoured family recipes from North Kerala and warm coastal hospitality.",
      "Every morning begins with hand-roasted whole spices, freshly grated coconut, and Jeerakasala rice layered into sealed copper pots for our signature Kozhikode Dum Biryani."
    ],
    aboutImage: "assets/images/interior-dining.jpg",
    highlights: [
      {
        title: "Copper-Pot Dum Kitchen",
        description: "Authentic Kozhikode biryani steamed slowly over gentle charcoal heat."
      },
      {
        title: "Daily Coastal Catch",
        description: "Fresh Pearl Spot, Kingfish, and prawns sourced every morning from local boats."
      },
      {
        title: "Family Dining & Parcel",
        description: "Warm indoor seating for families plus quick takeaway and party trays."
      }
    ]
  },

  contact: {
    // Use international format without '+' or spaces for wa.me links (e.g., 919876543210)
    whatsappNumber: "918136951065",
    displayPhone: "+91 81369 51065",
    email: "emamrizzly@gmail.com",
    addressLine1: "Near Lions Park, Beach Road",
    addressLine2: "Kozhikode (Calicut), Kerala 673001",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Beach+Road+Kozhikode+Kerala",
    instagramHandle: "@malabarspice.clt",
    instagramUrl: "https://instagram.com/",
    hours: [
      { days: "Monday – Thursday", time: "11:30 AM – 10:45 PM" },
      { days: "Friday – Sunday", time: "11:30 AM – 11:30 PM" },
      { days: "Evening Chai & Snacks", time: "4:00 PM – 7:30 PM" }
    ]
  },

  menuCategories: [
    { id: "all", label: "All Dishes" },
    { id: "biryani", label: "Biryani & Meals" },
    { id: "coastal", label: "Coastal & Grills" },
    { id: "breads", label: "Parotta & Curries" },
    { id: "chai", label: "Chai & Desserts" }
  ],

  menuItems: [
    {
      id: "kozhikode-chicken-biryani",
      name: "Kozhikode Chicken Dum Biryani",
      category: "biryani",
      price: 240,
      isVeg: false,
      isSignature: true,
      description:
        "Fragrant Jeerakasala rice layered with spiced chicken, golden shallots, cashews, raisins, raita, and date pickle."
    },
    {
      id: "mutton-dum-biryani",
      name: "Malabar Mutton Dum Biryani",
      category: "biryani",
      price: 340,
      isVeg: false,
      isSignature: true,
      description:
        "Tender bone-in mutton slow-cooked in ghee and Malabar garam masala under aromatic short-grain rice."
    },
    {
      id: "veg-malabar-biryani",
      name: "Subz Malabar Dum Biryani",
      category: "biryani",
      price: 180,
      isVeg: true,
      isSignature: false,
      description:
        "Seasonal vegetables, paneer cubes, and toasted cashews steamed with saffron-infused Jeerakasala rice."
    },
    {
      id: "naadan-meals",
      name: "Kerala Sadya / Naadan Meals (Lunch)",
      category: "biryani",
      price: 160,
      isVeg: true,
      isSignature: false,
      description:
        "Matta rice served with sambar, parippu, avial, thoran, moru curry, papadam, and mango pickle."
    },
    {
      id: "karimeen-pollichathu",
      name: "Karimeen Pollichathu",
      category: "coastal",
      price: 420,
      isVeg: false,
      isSignature: true,
      description:
        "Fresh Pearl Spot fish marinated in thick Malabar red masala and roasted inside a charred banana leaf."
    },
    {
      id: "neymeen-tawa-fry",
      name: "Neymeen (Seer Fish) Tawa Fry",
      category: "coastal",
      price: 360,
      isVeg: false,
      isSignature: false,
      description:
        "Pan-seared kingfish steaks crusted with crushed black pepper, shallots, curry leaves, and coconut oil."
    },
    {
      id: "chemmeen-roast",
      name: "Malabar Chemmeen Roast",
      category: "coastal",
      price: 320,
      isVeg: false,
      isSignature: false,
      description:
        "Juicy coastal prawns slow-roasted with caramelized onions, kudampuli, and freshly ground spices."
    },
    {
      id: "paneer-pepper-roast",
      name: "Malabar Paneer Pepper Roast",
      category: "coastal",
      price: 220,
      isVeg: true,
      isSignature: false,
      description:
        "Soft cottage cheese cubes tossed in a fiery Tellicherry black pepper, curry leaf, and shallot masala."
    },
    {
      id: "parotta-combo",
      name: "Flaky Malabar Parotta (2 pcs) & Chicken Varattiyathu",
      category: "breads",
      price: 210,
      isVeg: false,
      isSignature: true,
      description:
        "Hand-tossed, crisp layered parottas paired with slow-roasted Malabar pepper chicken."
    },
    {
      id: "appam-stew",
      name: "Vellayappam (3 pcs) & Coconut Veg Stew",
      category: "breads",
      price: 150,
      isVeg: true,
      isSignature: false,
      description:
        "Lacy fermented rice hoppers served with a velvety first-press coconut milk vegetable stew."
    },
    {
      id: "puttu-kadala",
      name: "Steamed Puttu & Kadala Curry",
      category: "breads",
      price: 130,
      isVeg: true,
      isSignature: false,
      description:
        "Traditional rice-flour and coconut cylinders paired with spiced black chickpea gravy."
    },
    {
      id: "sulaimani-pazhampori",
      name: "Kozhikode Sulaimani & Pazham Pori Combo",
      category: "chai",
      price: 90,
      isVeg: true,
      isSignature: true,
      description:
        "Spiced amber black tea with fresh lemon and mint, served with two golden ripe-banana fritters."
    },
    {
      id: "unnakkaya-platter",
      name: "Unnakkaya & Calicut Halwa Tasting",
      category: "chai",
      price: 120,
      isVeg: true,
      isSignature: false,
      description:
        "Stuffed sweet plantain spindles alongside classic ghee-rich black Kozhikode halwa."
    },
    {
      id: "elaneer-payasam",
      name: "Chilled Elaneer Payasam",
      category: "chai",
      price: 110,
      isVeg: true,
      isSignature: false,
      description:
        "Silky tender coconut pudding lightly sweetened with cardamom and garnished with toasted cashews."
    }
  ],

  galleryItems: [
    {
      src: "assets/images/hero-malabar.jpg",
      title: "The Kozhikode Feast Table",
      caption: "Copper-pot dum biryani, clay-pot curries & flaky parotta",
      span: "wide"
    },
    {
      src: "assets/images/dish-biryani.jpg",
      title: "Kozhikode Chicken Dum Biryani",
      caption: "Jeerakasala rice, fried shallots, cashews & house raita",
      span: "normal"
    },
    {
      src: "assets/images/dish-seafood.jpg",
      title: "Karimeen Pollichathu",
      caption: "Banana-leaf roasted pearl spot with Malabar parotta",
      span: "normal"
    },
    {
      src: "assets/images/interior-dining.jpg",
      title: "Warm Dining Hall",
      caption: "Teak wood seating and traditional brass lighting on Beach Road",
      span: "normal"
    },
    {
      src: "assets/images/dish-snacks.jpg",
      title: "Evening Sulaimani & Snacks",
      caption: "Pazham pori, unnakkaya, and authentic Calicut halwa",
      span: "normal"
    }
  ]
};
