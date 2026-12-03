const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const {
  DESTINATIONS,
  formatPrice,
  filterDestinations,
  sortDestinations,
  calculatePlannerTotals,
  validateBooking,
  escapeHtml,
} = require("../app/app.js");

test("catalog has 12 valid destinations with Unsplash images", () => {
  assert.equal(DESTINATIONS.length, 12);
  for (const dest of DESTINATIONS) {
    assert.ok(dest.id && dest.name && dest.country);
    assert.ok(dest.priceUsd > 0);
    assert.ok(dest.days >= 4);
    assert.ok(dest.image.startsWith("https://images.unsplash.com/photo-"));
    assert.ok(Array.isArray(dest.itinerary) && dest.itinerary.length >= 4);
  }
});

test("filterDestinations filters by category, query, budget, duration, and wishlist", () => {
  const beaches = filterDestinations(DESTINATIONS, { category: "Beach" });
  assert.ok(beaches.length >= 3);
  assert.ok(beaches.every((d) => d.category === "Beach"));

  const kyotoSearch = filterDestinations(DESTINATIONS, { query: "kyoto" });
  assert.equal(kyotoSearch.length, 1);
  assert.equal(kyotoSearch[0].id, "kyoto-japan");

  const budgetFiltered = filterDestinations(DESTINATIONS, { maxBudget: "1800" });
  assert.ok(budgetFiltered.every((d) => d.priceUsd <= 1800));

  const shortTrips = filterDestinations(DESTINATIONS, { duration: "short" });
  assert.ok(shortTrips.every((d) => d.days <= 5));

  const savedOnly = filterDestinations(DESTINATIONS, {
    wishlistOnly: true,
    wishlist: ["santorini-greece", "ubud-bali"],
  });
  assert.equal(savedOnly.length, 2);
});

test("sortDestinations sorts properly without mutating input", () => {
  const originalFirst = DESTINATIONS[0].id;
  const asc = sortDestinations(DESTINATIONS, "price-asc");
  assert.ok(asc[0].priceUsd <= asc[asc.length - 1].priceUsd);
  assert.equal(DESTINATIONS[0].id, originalFirst);

  const desc = sortDestinations(DESTINATIONS, "price-desc");
  assert.ok(desc[0].priceUsd >= desc[desc.length - 1].priceUsd);

  const topRated = sortDestinations(DESTINATIONS, "rating-desc");
  assert.ok(topRated[0].rating >= topRated[1].rating);
});

test("formatPrice formats supported currencies cleanly", () => {
  const usd = formatPrice(1000, "USD");
  const eur = formatPrice(1000, "EUR");
  const inr = formatPrice(1000, "INR");
  assert.ok(usd.includes("$"));
  assert.ok(eur.includes("€"));
  assert.ok(inr.includes("₹"));
});

test("calculatePlannerTotals computes travelers, days, and total cost", () => {
  const selected = DESTINATIONS.slice(0, 2);
  const totals = calculatePlannerTotals(selected, 3);
  assert.equal(totals.travelers, 3);
  assert.equal(totals.totalDays, selected[0].days + selected[1].days);
  assert.equal(totals.totalUsd, (selected[0].priceUsd + selected[1].priceUsd) * 3);
});

test("validateBooking validates inputs and generates booking ref", () => {
  const invalid = validateBooking({
    fullName: "A",
    email: "not-an-email",
    departureDate: "",
    travelers: 0,
  });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.length, 4);
  assert.equal(invalid.bookingRef, null);

  const valid = validateBooking({
    fullName: "Alex Rivera",
    email: "alex@example.com",
    departureDate: "2026-12-20",
    travelers: 2,
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.errors.length, 0);
  assert.match(valid.bookingRef, /^MRD-[A-Z0-9]+$/);
});

test("escapeHtml prevents XSS injection", () => {
  assert.equal(escapeHtml('<script>alert("x")</script>'), "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
});

test("application static files exist and wire styles and scripts", () => {
  const appDir = path.join(__dirname, "..", "app");
  const html = fs.readFileSync(path.join(appDir, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(appDir, "styles.css"), "utf8");
  assert.ok(html.includes('href="styles.css"'));
  assert.ok(html.includes('src="app.js"'));
  assert.ok(css.includes(":root"));
});
