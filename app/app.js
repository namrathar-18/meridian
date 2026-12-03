(function (root) {
  "use strict";

  const CURRENCY_CONFIG = {
    USD: { symbol: "$", rate: 1, locale: "en-US" },
    EUR: { symbol: "€", rate: 0.92, locale: "de-DE" },
    GBP: { symbol: "£", rate: 0.79, locale: "en-GB" },
    INR: { symbol: "₹", rate: 84.5, locale: "en-IN" },
  };

  const DESTINATIONS = [
    {
      id: "santorini-greece",
      name: "Santorini Caldera",
      country: "Greece",
      region: "Europe",
      category: "Beach",
      days: 5,
      priceUsd: 1650,
      rating: 4.9,
      reviews: 418,
      image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=900&q=80",
      summary: "Cliffside Cycladic suites, sunset catamaran sails across volcanic hot springs, and private Assyrtiko wine tastings.",
      highlights: ["Caldera Sunset Cruise", "Oia Cliff Suites", "Vineyard Tasting"],
      itinerary: [
        "Day 1: Private transfer to Oia cave suite & sunset welcome dinner",
        "Day 2: Catamaran sail around Red Beach, White Beach & volcanic springs",
        "Day 3: Guided hike from Fira to Oia & cliffside cellar tasting",
        "Day 4: Akrotiri archaeological tour & Amoudi Bay seafood lunch",
        "Day 5: Leisure morning overlooking the Aegean & airport transfer"
      ]
    },
    {
      id: "kyoto-japan",
      name: "Kyoto & Arashiyama",
      country: "Japan",
      region: "Asia",
      category: "Culture",
      days: 7,
      priceUsd: 2450,
      rating: 4.95,
      reviews: 612,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
      summary: "Early-access bamboo groves, lantern-lit Gion walks, kaiseki dining, and serene ryokan stays with private onsen baths.",
      highlights: ["Private Tea Ceremony", "Arashiyama Dawn Walk", "Ryokan Onsen"],
      itinerary: [
        "Day 1: Arrival in Kyoto & evening stroll through historic Pontocho Alley",
        "Day 2: Dawn visit to Fushimi Inari & private Uji matcha ceremony",
        "Day 3: Arashiyama bamboo grove, Tenryu-ji gardens & river boat",
        "Day 4: Higashiyama temples, Kiyomizu-dera & pottery workshop",
        "Day 5: Day trip to Nara deer park & Todai-ji Great Buddha",
        "Day 6: Nishiki Market culinary tour & ryokan kaiseki dinner",
        "Day 7: Morning Zen garden meditation & bullet train transfer"
      ]
    },
    {
      id: "swiss-alps",
      name: "Zermatt & Swiss Alps",
      country: "Switzerland",
      region: "Europe",
      category: "Mountains",
      days: 6,
      priceUsd: 2890,
      rating: 4.9,
      reviews: 345,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
      summary: "Panoramic Glacier Express rail, alpine ridge hikes beneath the Matterhorn, and timber chalet wellness spas.",
      highlights: ["Glacier Express", "Gornergrat Ridge", "Alpine Chalet Spa"],
      itinerary: [
        "Day 1: Scenic rail arrival in car-free Zermatt village",
        "Day 2: Gornergrat cogwheel railway & Matterhorn glacier viewpoint",
        "Day 3: Five Lakes alpine trail & mountain hut raclette lunch",
        "Day 4: Klein Matterhorn cable car & Glacier Paradise ice palace",
        "Day 5: Afternoon Nordic spa recovery & Swiss fondue evening",
        "Day 6: Panoramic train descent to Zurich"
      ]
    },
    {
      id: "ubud-bali",
      name: "Ubud & Uluwatu",
      country: "Indonesia",
      region: "Asia",
      category: "Beach",
      days: 6,
      priceUsd: 1380,
      rating: 4.85,
      reviews: 529,
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
      summary: "Emerald rice terraces, jungle infinity villas, sacred water temples, and dramatic Indian Ocean cliffside sunsets.",
      highlights: ["Tegallalang Sunrise", "Balinese Spa Ritual", "Uluwatu Cliff Club"],
      itinerary: [
        "Day 1: Jungle villa check-in in Ubud & organic welcome tasting",
        "Day 2: Sunrise ridge walk & Tirta Empul spring purification",
        "Day 3: Waterfall trek & traditional Balinese cooking class",
        "Day 4: Transfer south to Uluwatu limestone cliffs",
        "Day 5: Nusa Penida boat excursion & sunset Kecak dance",
        "Day 6: Morning beach yoga & Denpasar departure"
      ]
    },
    {
      id: "paris-france",
      name: "Paris Art & Gastronomy",
      country: "France",
      region: "Europe",
      category: "City",
      days: 4,
      priceUsd: 1790,
      rating: 4.88,
      reviews: 488,
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
      summary: "Skip-the-line Louvre curator tours, Le Marais patisserie walks, and twilight cruises along the Seine.",
      highlights: ["Curated Louvre Tour", "Seine Twilight Cruise", "Le Marais Pastry Walk"],
      itinerary: [
        "Day 1: Boutique check-in in Saint-Germain & Seine evening cruise",
        "Day 2: Guided Louvre masterpiece route & Tuileries café afternoon",
        "Day 3: Montmartre artists’ quarter & Le Marais culinary tasting",
        "Day 4: Musée d'Orsay morning visit & farewell bistro lunch"
      ]
    },
    {
      id: "amalfi-italy",
      name: "Amalfi Coast & Capri",
      country: "Italy",
      region: "Europe",
      category: "Beach",
      days: 5,
      priceUsd: 2150,
      rating: 4.92,
      reviews: 390,
      image: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=900&q=80",
      summary: "Cliff-carved Positano terraces, private wooden gozzo boat charter to Capri, and lemon grove culinary sessions.",
      highlights: ["Private Capri Boat", "Ravello Gardens", "Lemon Grove Lunch"],
      itinerary: [
        "Day 1: Coastal drive to Positano & cliffside aperitivo",
        "Day 2: Private gozzo boat around Capri, Faraglioni & coves",
        "Day 3: Path of the Gods hike & local lemon orchard cooking class",
        "Day 4: Ravello Villa Cimbrone gardens & Amalfi cathedral",
        "Day 5: Espresso overlooking the sea & Naples transfer"
      ]
    },
    {
      id: "machu-picchu-peru",
      name: "Sacred Valley & Machu Picchu",
      country: "Peru",
      region: "South America",
      category: "Adventure",
      days: 8,
      priceUsd: 2340,
      rating: 4.94,
      reviews: 274,
      image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=900&q=80",
      summary: "Acclimatize in Cusco’s cobblestone alleys, explore Inca terraces, and arrive at Machu Picchu via panoramic Vistadome rail.",
      highlights: ["Vistadome Train", "Sun Gate Sunrise", "Cusco Culinary Tour"],
      itinerary: [
        "Day 1: Arrival in Cusco & transfer to lower-altitude Sacred Valley",
        "Day 2: Pisac market & Ollantaytambo fortress exploration",
        "Day 3: Maras salt mines & Moray agricultural terraces",
        "Day 4: Vistadome train to Aguas Calientes & cloud forest walk",
        "Day 5: Early entry to Machu Picchu citadel & Huayna Picchu views",
        "Day 6: Return to Cusco & San Pedro market tasting",
        "Day 7: Rainbow Mountain or Humantay Lake guided excursion",
        "Day 8: Departure from Cusco"
      ]
    },
    {
      id: "iceland-ring",
      name: "Iceland Golden Circle & South",
      country: "Iceland",
      region: "Europe",
      category: "Adventure",
      days: 7,
      priceUsd: 2680,
      rating: 4.91,
      reviews: 318,
      image: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=900&q=80",
      summary: "Thundering basalt waterfalls, glacier lagoon zodiac tours, black sand beaches, and geothermal lagoon soaks.",
      highlights: ["Glacier Lagoon", "Geothermal Lagoon", "Aurora Tracking"],
      itinerary: [
        "Day 1: Arrival in Reykjavik & Sky Lagoon geothermal soak",
        "Day 2: Thingvellir Rift Valley, Geysir & Gullfoss waterfall",
        "Day 3: Seljalandsfoss, Skogafoss & Vik black sand beaches",
        "Day 4: Skaftafell glacier hike with certified mountain guide",
        "Day 5: Jokulsarlon glacier lagoon & Diamond Beach",
        "Day 6: Return along southern coast & Reykjavik dining",
        "Day 7: Morning harbor stroll & Keflavik departure"
      ]
    },
    {
      id: "maldives-atoll",
      name: "Baa Atoll Overwater Escape",
      country: "Maldives",
      region: "Asia",
      category: "Beach",
      days: 5,
      priceUsd: 3250,
      rating: 4.97,
      reviews: 204,
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",
      summary: "Seaplane arrival to a UNESCO biosphere reserve with manta ray snorkeling, overwater villas, and sandbank dinners.",
      highlights: ["Seaplane Transfer", "Manta Ray Reef", "Overwater Villa"],
      itinerary: [
        "Day 1: Seaplane transfer to Baa Atoll & overwater villa check-in",
        "Day 2: Guided coral reef snorkel with resident marine biologist",
        "Day 3: Sunset dolphin dhoni cruise & private sandbank dinner",
        "Day 4: Paddleboarding, spa pavilion & stargazing deck",
        "Day 5: Sunrise lagoon swim & seaplane return to Male"
      ]
    },
    {
      id: "dubai-desert",
      name: "Dubai Skyline & Al Maha Dunes",
      country: "UAE",
      region: "Middle East",
      category: "City",
      days: 4,
      priceUsd: 1850,
      rating: 4.82,
      reviews: 365,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
      summary: "Futuristic architecture, Al Fahidi heritage creek crossings, and conservation desert stargazing camps.",
      highlights: ["Desert Conservation Camp", "Old Dubai Abra Ride", "Observation Deck"],
      itinerary: [
        "Day 1: Downtown skyline arrival & evening fountain promenade",
        "Day 2: Al Fahidi heritage district, spice souk & abra crossing",
        "Day 3: 4x4 dune conservation safari & Bedouin-inspired dinner",
        "Day 4: Museum of the Future visit & departure"
      ]
    },
    {
      id: "banff-canada",
      name: "Banff & Lake Louise Rockies",
      country: "Canada",
      region: "North America",
      category: "Mountains",
      days: 6,
      priceUsd: 2190,
      rating: 4.89,
      reviews: 289,
      image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=900&q=80",
      summary: "Turquoise glacial lakes, Icefields Parkway wildlife drives, canoe paddles, and alpine hot springs.",
      highlights: ["Moraine Lake Sunrise", "Icefields Parkway", "Glacial Canoeing"],
      itinerary: [
        "Day 1: Calgary arrival & scenic transfer to Banff townsite",
        "Day 2: Sunrise at Moraine Lake & canoeing on Lake Louise",
        "Day 3: Johnston Canyon hike & Banff Upper Hot Springs",
        "Day 4: Icefields Parkway drive to Peyto Lake & Athabasca Glacier",
        "Day 5: Emerald Lake & Yoho National Park waterfalls",
        "Day 6: Morning mountain gondola & Calgary airport transfer"
      ]
    },
    {
      id: "new-york-usa",
      name: "New York Architecture & Broadway",
      country: "United States",
      region: "North America",
      category: "City",
      days: 5,
      priceUsd: 1940,
      rating: 4.84,
      reviews: 511,
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=80",
      summary: "SoHo design lofts, High Line sunset strolls, Hudson River ferry views, and orchestra seats on Broadway.",
      highlights: ["Broadway Orchestra", "High Line & Chelsea", "Brooklyn Bridge Walk"],
      itinerary: [
        "Day 1: SoHo boutique check-in & Greenwich Village food tour",
        "Day 2: Central Park cycling, Met Museum & evening Broadway show",
        "Day 3: High Line elevated park, Chelsea Market & Hudson sunset",
        "Day 4: Brooklyn Bridge sunrise walk & DUMBO waterfront",
        "Day 5: Fifth Avenue gallery morning & departure"
      ]
    }
  ];

  const FALLBACK_SVG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#0f766e"/><stop offset="100%" stop-color="#0f172a"/>' +
        '</linearGradient></defs><rect width="800" height="500" fill="url(#g)"/>' +
        '<text x="50%" y="50%" fill="#ffffff" font-family="sans-serif" font-size="24" text-anchor="middle">Meridian Travel</text>' +
      "</svg>"
    );

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPrice(usdAmount, currencyCode) {
    const cfg = CURRENCY_CONFIG[currencyCode] || CURRENCY_CONFIG.USD;
    const converted = Math.round(Number(usdAmount) * cfg.rate);
    return new Intl.NumberFormat(cfg.locale, {
      style: "currency",
      currency: currencyCode in CURRENCY_CONFIG ? currencyCode : "USD",
      maximumFractionDigits: 0,
    }).format(converted);
  }

  function filterDestinations(list, filters) {
    const query = (filters.query || "").trim().toLowerCase();
    const category = filters.category || "All";
    const maxBudget = filters.maxBudget && filters.maxBudget !== "all" ? Number(filters.maxBudget) : Infinity;
    const duration = filters.duration || "all";
    const wishlistOnly = Boolean(filters.wishlistOnly);
    const wishlistSet = new Set(filters.wishlist || []);

    return list.filter((dest) => {
      if (category !== "All" && dest.category !== category) return false;
      if (dest.priceUsd > maxBudget) return false;
      if (duration === "short" && dest.days > 5) return false;
      if (duration === "medium" && (dest.days < 6 || dest.days > 8)) return false;
      if (duration === "long" && dest.days < 9) return false;
      if (wishlistOnly && !wishlistSet.has(dest.id)) return false;

      if (query) {
        const haystack = [dest.name, dest.country, dest.region, dest.category, dest.summary, ...dest.highlights]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function sortDestinations(list, sortKey) {
    const copy = [...list];
    switch (sortKey) {
      case "price-asc":
        return copy.sort((a, b) => a.priceUsd - b.priceUsd);
      case "price-desc":
        return copy.sort((a, b) => b.priceUsd - a.priceUsd);
      case "rating-desc":
        return copy.sort((a, b) => b.rating - a.rating);
      case "days-asc":
        return copy.sort((a, b) => a.days - b.days);
      default:
        return copy;
    }
  }

  function calculatePlannerTotals(items, travelers) {
    const count = Math.max(1, Math.min(12, Number(travelers) || 1));
    const totalDays = items.reduce((sum, item) => sum + item.days, 0);
    const totalUsd = items.reduce((sum, item) => sum + item.priceUsd * count, 0);
    return { travelers: count, totalDays, totalUsd };
  }

  function validateBooking(payload) {
    const errors = [];
    const name = (payload.fullName || "").trim();
    const email = (payload.email || "").trim();
    const departureDate = (payload.departureDate || "").trim();
    const travelers = Number(payload.travelers);

    if (name.length < 2) errors.push("Please enter a valid full name (at least 2 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Please enter a valid email address.");
    if (!departureDate) errors.push("Please select a preferred departure date.");
    if (!Number.isInteger(travelers) || travelers < 1 || travelers > 12) {
      errors.push("Traveler count must be between 1 and 12.");
    }

    return {
      valid: errors.length === 0,
      errors,
      bookingRef: errors.length === 0 ? "MRD-" + Math.random().toString(36).slice(2, 8).toUpperCase() : null,
    };
  }

  // Browser application controller
  function initApp() {
    if (typeof document === "undefined") return;

    const STORAGE_KEY = "meridian_travel_state_v1";

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      } catch (_err) {
        // Ignore storage errors in restricted environments
      }
      return {};
    }

    function saveState() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            currency: state.currency,
            theme: state.theme,
            wishlist: state.wishlist,
            plannerIds: state.plannerIds,
            travelers: state.travelers,
          })
        );
      } catch (_err) {
        // Ignore storage errors
      }
    }

    const saved = loadState();
    const state = {
      currency: saved.currency && CURRENCY_CONFIG[saved.currency] ? saved.currency : "USD",
      theme: saved.theme === "dark" ? "dark" : "light",
      wishlist: Array.isArray(saved.wishlist) ? saved.wishlist : [],
      plannerIds: Array.isArray(saved.plannerIds) ? saved.plannerIds : ["kyoto-japan"],
      travelers: Number(saved.travelers) >= 1 && Number(saved.travelers) <= 12 ? Number(saved.travelers) : 2,
      query: "",
      category: "All",
      maxBudget: "all",
      duration: "all",
      sort: "featured",
      wishlistOnly: false,
    };

    const els = {
      grid: document.getElementById("destinations-grid"),
      emptyState: document.getElementById("empty-state"),
      resultsMeta: document.getElementById("results-meta"),
      currencySelect: document.getElementById("currency-select"),
      sortSelect: document.getElementById("sort-select"),
      categoryFilters: document.getElementById("category-filters"),
      wishlistOnlyToggle: document.getElementById("wishlist-only-toggle"),
      wishlistBtn: document.getElementById("wishlist-btn"),
      wishlistCount: document.getElementById("wishlist-count"),
      plannerBtn: document.getElementById("planner-btn"),
      plannerCount: document.getElementById("planner-count"),
      plannerDrawer: document.getElementById("planner-drawer"),
      plannerItems: document.getElementById("planner-items"),
      plannerTotalDays: document.getElementById("planner-total-days"),
      plannerTotalCost: document.getElementById("planner-total-cost"),
      travelersInput: document.getElementById("travelers-input"),
      travelersDec: document.getElementById("travelers-dec"),
      travelersInc: document.getElementById("travelers-inc"),
      clearPlannerBtn: document.getElementById("clear-planner-btn"),
      bookItineraryBtn: document.getElementById("book-itinerary-btn"),
      modal: document.getElementById("destination-modal"),
      modalContent: document.getElementById("modal-content"),
      searchForm: document.getElementById("hero-search-form"),
      searchInput: document.getElementById("search-input"),
      heroBudget: document.getElementById("hero-budget"),
      heroDuration: document.getElementById("hero-duration"),
      resetFiltersBtn: document.getElementById("reset-filters-btn"),
      themeToggle: document.getElementById("theme-toggle"),
      toastContainer: document.getElementById("toast-container"),
      healthDot: document.getElementById("health-dot"),
      healthText: document.getElementById("health-text"),
      healthTimestamp: document.getElementById("health-timestamp"),
      recheckHealthBtn: document.getElementById("recheck-health-btn"),
    };

    function showToast(message) {
      const toast = document.createElement("div");
      toast.className = "toast";
      toast.textContent = message;
      els.toastContainer.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 2800);
    }

    function applyTheme() {
      document.documentElement.setAttribute("data-theme", state.theme);
    }

    function renderGrid() {
      const filtered = filterDestinations(DESTINATIONS, {
        query: state.query,
        category: state.category,
        maxBudget: state.maxBudget,
        duration: state.duration,
        wishlistOnly: state.wishlistOnly,
        wishlist: state.wishlist,
      });
      const sorted = sortDestinations(filtered, state.sort);

      els.resultsMeta.textContent = `Showing ${sorted.length} of ${DESTINATIONS.length} curated journeys (${state.currency})`;
      els.wishlistCount.textContent = String(state.wishlist.length);
      els.plannerCount.textContent = String(state.plannerIds.length);

      if (sorted.length === 0) {
        els.grid.innerHTML = "";
        els.emptyState.classList.remove("hidden");
        return;
      }

      els.emptyState.classList.add("hidden");
      els.grid.innerHTML = sorted
        .map((dest) => {
          const isSaved = state.wishlist.includes(dest.id);
          const inPlanner = state.plannerIds.includes(dest.id);
          return `
            <article class="dest-card" data-id="${escapeHtml(dest.id)}">
              <div class="dest-media">
                <img
                  src="${escapeHtml(dest.image)}"
                  alt="${escapeHtml(dest.name)}, ${escapeHtml(dest.country)}"
                  loading="lazy"
                />
                <span class="dest-tag">${escapeHtml(dest.category)} • ${dest.days} Days</span>
                <button
                  type="button"
                  class="wish-btn ${isSaved ? "saved" : ""}"
                  data-action="toggle-wish"
                  data-id="${escapeHtml(dest.id)}"
                  aria-label="${isSaved ? "Remove from saved" : "Save destination"}"
                >
                  ${isSaved ? "♥" : "♡"}
                </button>
              </div>
              <div class="dest-body">
                <div class="dest-top">
                  <div>
                    <h3 class="dest-title">${escapeHtml(dest.name)}</h3>
                    <span class="dest-country">${escapeHtml(dest.country)} • ${escapeHtml(dest.region)}</span>
                  </div>
                  <span class="dest-rating">★ ${dest.rating.toFixed(1)}</span>
                </div>
                <p class="dest-summary">${escapeHtml(dest.summary)}</p>
                <div class="dest-highlights">
                  ${dest.highlights.map((h) => `<span class="chip">${escapeHtml(h)}</span>`).join("")}
                </div>
                <div class="dest-footer">
                  <div class="price-block">
                    <strong>${escapeHtml(formatPrice(dest.priceUsd, state.currency))}</strong>
                    <span>per traveler</span>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn btn-outline btn-sm" data-action="view-details" data-id="${escapeHtml(dest.id)}">
                      Details
                    </button>
                    <button type="button" class="btn btn-primary btn-sm" data-action="toggle-plan" data-id="${escapeHtml(dest.id)}">
                      ${inPlanner ? "In Plan ✓" : "+ Plan"}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      // Attach safe image error fallback
      els.grid.querySelectorAll("img").forEach((img) => {
        img.addEventListener("error", () => {
          if (img.src !== FALLBACK_SVG) img.src = FALLBACK_SVG;
        });
      });
    }

    function renderPlanner() {
      const items = state.plannerIds
        .map((id) => DESTINATIONS.find((d) => d.id === id))
        .filter(Boolean);

      els.travelersInput.value = String(state.travelers);
      const totals = calculatePlannerTotals(items, state.travelers);
      els.plannerTotalDays.textContent = `${totals.totalDays} Days`;
      els.plannerTotalCost.textContent = formatPrice(totals.totalUsd, state.currency);

      if (items.length === 0) {
        els.plannerItems.innerHTML =
          '<p style="color: var(--text-muted); text-align: center; margin: 2rem 0;">Your itinerary is empty. Add destinations from the catalog to estimate your multi-stop journey.</p>';
        return;
      }

      els.plannerItems.innerHTML = items
        .map(
          (item) => `
          <div class="planner-item">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
            <div class="planner-item-info">
              <h4>${escapeHtml(item.name)}</h4>
              <p>${item.days} Days • ${escapeHtml(formatPrice(item.priceUsd * state.travelers, state.currency))} (${state.travelers} travelers)</p>
            </div>
            <button type="button" class="icon-btn" data-remove-plan="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)}">✕</button>
          </div>
        `
        )
        .join("");
    }

    function openModalForDestination(dest) {
      const todayMin = new Date().toISOString().split("T")[0];
      const totalForState = formatPrice(dest.priceUsd * state.travelers, state.currency);

      els.modalContent.innerHTML = `
        <img class="modal-hero" src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)}" />
        <div class="modal-body">
          <span class="eyebrow">${escapeHtml(dest.category)} • ${escapeHtml(dest.country)} • ${dest.days} Days</span>
          <h2 id="modal-title" style="margin: 0.2rem 0 0.5rem;">${escapeHtml(dest.name)}</h2>
          <p style="margin: 0; color: var(--text-muted);">${escapeHtml(dest.summary)}</p>

          <div class="modal-grid">
            <div>
              <h3 style="margin-bottom: 0.4rem;">Day-by-Day Highlights</h3>
              <ul class="itinerary-list">
                ${dest.itinerary.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
              </ul>
            </div>

            <div>
              <form class="booking-form" id="modal-booking-form" novalidate>
                <h3 style="margin: 0;">Reserve Journey</h3>
                <p style="margin: 0; font-size: 0.84rem; color: var(--text-muted);">
                  Base estimate (${state.travelers} travelers): <strong>${escapeHtml(totalForState)}</strong>
                </p>
                <div class="form-group">
                  <label for="book-name">Full Name</label>
                  <input id="book-name" type="text" required placeholder="Alex Rivera" />
                </div>
                <div class="form-group">
                  <label for="book-email">Email Address</label>
                  <input id="book-email" type="email" required placeholder="alex@example.com" />
                </div>
                <div class="form-group">
                  <label for="book-date">Departure Date</label>
                  <input id="book-date" type="date" min="${todayMin}" value="${todayMin}" required />
                </div>
                <div class="form-group">
                  <label for="book-travelers">Travelers</label>
                  <input id="book-travelers" type="number" min="1" max="12" value="${state.travelers}" required />
                </div>
                <div class="form-error hidden" id="book-error"></div>
                <button type="submit" class="btn btn-primary">Confirm Reservation</button>
              </form>
            </div>
          </div>
        </div>
      `;

      els.modal.classList.remove("hidden");

      const form = document.getElementById("modal-booking-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const result = validateBooking({
          fullName: document.getElementById("book-name").value,
          email: document.getElementById("book-email").value,
          departureDate: document.getElementById("book-date").value,
          travelers: document.getElementById("book-travelers").value,
        });

        const errEl = document.getElementById("book-error");
        if (!result.valid) {
          errEl.textContent = result.errors[0];
          errEl.classList.remove("hidden");
          return;
        }

        const totalBooked = formatPrice(dest.priceUsd * Number(document.getElementById("book-travelers").value), state.currency);
        form.outerHTML = `
          <div class="booking-confirmed">
            <h3 style="margin: 0 0 0.4rem;">Booking Confirmed</h3>
            <p style="margin: 0 0 0.5rem; font-size: 0.9rem;">Reference: <strong>${escapeHtml(result.bookingRef)}</strong></p>
            <p style="margin: 0; font-size: 0.86rem; color: var(--text-muted);">
              Your ${dest.days}-day itinerary to ${escapeHtml(dest.name)} (${escapeHtml(totalBooked)}) is locked in.
            </p>
          </div>
        `;
        showToast(`Confirmed ${dest.name} (${result.bookingRef})`);
      });
    }

    function openItineraryBookingModal() {
      const items = state.plannerIds.map((id) => DESTINATIONS.find((d) => d.id === id)).filter(Boolean);
      if (items.length === 0) {
        showToast("Add at least one destination to book.");
        return;
      }
      const totals = calculatePlannerTotals(items, state.travelers);
      const todayMin = new Date().toISOString().split("T")[0];

      els.modalContent.innerHTML = `
        <div class="modal-body">
          <span class="eyebrow">Multi-Stop Itinerary</span>
          <h2 id="modal-title" style="margin: 0.2rem 0 0.5rem;">Complete Trip Reservation</h2>
          <p style="margin: 0 0 1rem; color: var(--text-muted);">
            ${items.length} destination(s) • ${totals.totalDays} total days • ${state.travelers} traveler(s) • <strong>${escapeHtml(formatPrice(totals.totalUsd, state.currency))}</strong>
          </p>
          <form class="booking-form" id="multi-booking-form" novalidate>
            <div class="form-group">
              <label for="m-name">Lead Traveler Full Name</label>
              <input id="m-name" type="text" required placeholder="Alex Rivera" />
            </div>
            <div class="form-group">
              <label for="m-email">Confirmation Email</label>
              <input id="m-email" type="email" required placeholder="alex@example.com" />
            </div>
            <div class="form-group">
              <label for="m-date">Start Date</label>
              <input id="m-date" type="date" min="${todayMin}" value="${todayMin}" required />
            </div>
            <div class="form-error hidden" id="m-error"></div>
            <button type="submit" class="btn btn-primary">Confirm Multi-Stop Booking</button>
          </form>
        </div>
      `;

      els.plannerDrawer.classList.add("hidden");
      els.modal.classList.remove("hidden");

      const form = document.getElementById("multi-booking-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const result = validateBooking({
          fullName: document.getElementById("m-name").value,
          email: document.getElementById("m-email").value,
          departureDate: document.getElementById("m-date").value,
          travelers: state.travelers,
        });
        const errEl = document.getElementById("m-error");
        if (!result.valid) {
          errEl.textContent = result.errors[0];
          errEl.classList.remove("hidden");
          return;
        }
        form.outerHTML = `
          <div class="booking-confirmed">
            <h3 style="margin: 0 0 0.4rem;">Multi-Stop Itinerary Reserved</h3>
            <p style="margin: 0; font-size: 0.9rem;">Reference: <strong>${escapeHtml(result.bookingRef)}</strong></p>
          </div>
        `;
        showToast(`Multi-stop trip confirmed (${result.bookingRef})`);
      });
    }

    async function checkHealth() {
      const now = new Date().toLocaleTimeString();
      els.healthTimestamp.textContent = now;

      if (window.location.protocol === "file:") {
        els.healthDot.className = "status-dot fallback";
        els.healthText.textContent = "Local File Mode (OK)";
        return;
      }

      try {
        const res = await fetch("/healthz", { cache: "no-store" });
        if (res.ok) {
          els.healthDot.className = "status-dot healthy";
          els.healthText.textContent = "Nginx /healthz: 200 OK";
        } else {
          els.healthDot.className = "status-dot fallback";
          els.healthText.textContent = `App Running (HTTP ${res.status})`;
        }
      } catch (_err) {
        els.healthDot.className = "status-dot fallback";
        els.healthText.textContent = "Client Active (Offline Probe)";
      }
    }

    // Event bindings
    els.currencySelect.value = state.currency;
    els.currencySelect.addEventListener("change", (e) => {
      state.currency = e.target.value;
      saveState();
      renderGrid();
      renderPlanner();
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderGrid();
    });

    els.categoryFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category;
      els.categoryFilters.querySelectorAll(".pill").forEach((p) => {
        const active = p === btn;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      renderGrid();
    });

    els.wishlistOnlyToggle.addEventListener("click", () => {
      state.wishlistOnly = !state.wishlistOnly;
      els.wishlistOnlyToggle.classList.toggle("active", state.wishlistOnly);
      els.wishlistOnlyToggle.setAttribute("aria-pressed", String(state.wishlistOnly));
      renderGrid();
    });

    els.wishlistBtn.addEventListener("click", () => {
      state.wishlistOnly = !state.wishlistOnly;
      els.wishlistOnlyToggle.classList.toggle("active", state.wishlistOnly);
      els.wishlistOnlyToggle.setAttribute("aria-pressed", String(state.wishlistOnly));
      renderGrid();
      document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
    });

    els.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.query = els.searchInput.value;
      state.maxBudget = els.heroBudget.value;
      state.duration = els.heroDuration.value;
      renderGrid();
      document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
    });

    els.searchInput.addEventListener("input", () => {
      state.query = els.searchInput.value;
      renderGrid();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.query = "";
      state.category = "All";
      state.maxBudget = "all";
      state.duration = "all";
      state.sort = "featured";
      state.wishlistOnly = false;
      els.searchInput.value = "";
      els.heroBudget.value = "all";
      els.heroDuration.value = "all";
      els.sortSelect.value = "featured";
      els.wishlistOnlyToggle.classList.remove("active");
      els.categoryFilters.querySelectorAll(".pill").forEach((p) => {
        const active = p.dataset.category === "All";
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      renderGrid();
    });

    els.grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const dest = DESTINATIONS.find((d) => d.id === id);
      if (!dest) return;

      if (action === "toggle-wish") {
        if (state.wishlist.includes(id)) {
          state.wishlist = state.wishlist.filter((w) => w !== id);
          showToast(`Removed ${dest.name} from saved`);
        } else {
          state.wishlist.push(id);
          showToast(`Saved ${dest.name} to wishlist`);
        }
        saveState();
        renderGrid();
      } else if (action === "toggle-plan") {
        if (state.plannerIds.includes(id)) {
          state.plannerIds = state.plannerIds.filter((p) => p !== id);
          showToast(`Removed ${dest.name} from Trip Planner`);
        } else {
          state.plannerIds.push(id);
          showToast(`Added ${dest.name} to Trip Planner`);
        }
        saveState();
        renderGrid();
        renderPlanner();
      } else if (action === "view-details") {
        openModalForDestination(dest);
      }
    });

    // Planner drawer events
    els.plannerBtn.addEventListener("click", () => {
      renderPlanner();
      els.plannerDrawer.classList.remove("hidden");
    });

    els.plannerDrawer.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close-drawer")) {
        els.plannerDrawer.classList.add("hidden");
        return;
      }
      const removeId = e.target.getAttribute("data-remove-plan");
      if (removeId) {
        state.plannerIds = state.plannerIds.filter((id) => id !== removeId);
        saveState();
        renderGrid();
        renderPlanner();
      }
    });

    els.travelersDec.addEventListener("click", () => {
      if (state.travelers > 1) {
        state.travelers -= 1;
        saveState();
        renderPlanner();
      }
    });

    els.travelersInc.addEventListener("click", () => {
      if (state.travelers < 12) {
        state.travelers += 1;
        saveState();
        renderPlanner();
      }
    });

    els.clearPlannerBtn.addEventListener("click", () => {
      state.plannerIds = [];
      saveState();
      renderGrid();
      renderPlanner();
      showToast("Trip Planner cleared");
    });

    els.bookItineraryBtn.addEventListener("click", openItineraryBookingModal);

    // Modal close events
    els.modal.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close-modal")) {
        els.modal.classList.add("hidden");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        els.modal.classList.add("hidden");
        els.plannerDrawer.classList.add("hidden");
      }
    });

    // Theme toggle
    els.themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    els.recheckHealthBtn.addEventListener("click", checkHealth);

    applyTheme();
    renderGrid();
    renderPlanner();
    checkHealth();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initApp);
    } else {
      initApp();
    }
  }

  const exported = {
    CURRENCY_CONFIG,
    DESTINATIONS,
    escapeHtml,
    formatPrice,
    filterDestinations,
    sortDestinations,
    calculatePlannerTotals,
    validateBooking,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  } else {
    root.MeridianTravel = exported;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
