// Bargain Beacon — rendering, search, filters and sorting.
// The page is one static grid: deals.js holds the data, this file turns it
// into cards and keeps the controls honest (every filter actually filters).

import { CHECKED_DATE, DEALS } from "./deals.js";

const grid = document.getElementById("dealGrid");
const countLine = document.getElementById("countLine");
const searchBox = document.getElementById("searchBox");
const categoryRow = document.getElementById("categoryRow");
const storeSelect = document.getElementById("storeSelect");
const discountSelect = document.getElementById("discountSelect");
const sortSelect = document.getElementById("sortSelect");
const emptyNote = document.getElementById("emptyNote");

const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
const STORES = [...new Set(DEALS.map((d) => d.store))].sort();

const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  routine: "Routine sale",
};

let activeCategory = "All";
let query = "";
let activeStore = "All";
let minDiscount = 0;
let sortMode = "discount";

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function discountPct(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

function saveAmount(d) {
  return d.was - d.price;
}

function buildCategoryChips() {
  const all = ["All", ...CATEGORIES];
  categoryRow.innerHTML = "";
  for (const cat of all) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", cat === activeCategory ? "true" : "false");
    btn.addEventListener("click", () => {
      activeCategory = cat;
      buildCategoryChips();
      render();
    });
    categoryRow.appendChild(btn);
  }
}

function buildStoreOptions() {
  storeSelect.innerHTML = "";
  for (const s of ["All", ...STORES]) {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s === "All" ? "All stores" : s;
    storeSelect.appendChild(opt);
  }
}

function dealMatches(d) {
  if (activeCategory !== "All" && d.category !== activeCategory) return false;
  if (activeStore !== "All" && d.store !== activeStore) return false;
  if (discountPct(d) < minDiscount) return false;
  if (query) {
    const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
    if (!hay.includes(query)) return false;
  }
  return true;
}

const SIGNAL_RANK = { "new-low": 0, strong: 1, routine: 2 };

function sortDeals(list) {
  const out = [...list];
  if (sortMode === "discount") out.sort((a, b) => discountPct(b) - discountPct(a) || a.price - b.price);
  else if (sortMode === "price-asc") out.sort((a, b) => a.price - b.price);
  else if (sortMode === "price-desc") out.sort((a, b) => b.price - a.price);
  else if (sortMode === "signal") out.sort((a, b) => SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || discountPct(b) - discountPct(a));
  else if (sortMode === "savings") out.sort((a, b) => saveAmount(b) - saveAmount(a));
  return out;
}

function dealCard(d) {
  const pct = discountPct(d);
  const card = document.createElement("article");
  card.className = "card";
  card.id = "deal-" + d.id;

  const head = document.createElement("div");
  head.className = "card-head";
  const storePill = document.createElement("span");
  storePill.className = "store-pill store-" + d.store.toLowerCase().replace(/[^a-z]/g, "");
  storePill.textContent = d.store;
  const catPill = document.createElement("span");
  catPill.className = "cat-pill";
  catPill.textContent = d.category;
  head.append(storePill, catPill);

  const title = document.createElement("h3");
  title.textContent = d.title;

  const prices = document.createElement("div");
  prices.className = "prices";
  const sale = document.createElement("span");
  sale.className = "sale-price";
  sale.textContent = money(d.price);
  const was = document.createElement("span");
  was.className = "was-price";
  was.textContent = money(d.was);
  const badge = document.createElement("span");
  badge.className = "off-badge";
  badge.textContent = "-" + pct + "%";
  prices.append(sale, was, badge);

  const save = document.createElement("p");
  save.className = "save-line";
  save.textContent = "You save " + money(saveAmount(d)) + " off the usual price.";

  const signal = document.createElement("p");
  signal.className = "signal signal-" + d.signal;
  const signalTag = document.createElement("strong");
  signalTag.textContent = SIGNAL_LABEL[d.signal] + ": ";
  signal.append(signalTag, document.createTextNode(d.signalNote));

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = "Checked " + CHECKED_DATE + " · via " + d.source;

  const link = document.createElement("a");
  link.className = "store-link";
  link.href = d.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View at " + d.store + " →";

  card.append(head, title, prices, save, signal, meta, link);
  return card;
}

function render() {
  const filtered = sortDeals(DEALS.filter(dealMatches));
  grid.innerHTML = "";
  for (const d of filtered) grid.appendChild(dealCard(d));
  const total = DEALS.length;
  countLine.textContent =
    filtered.length === total
      ? total + " deals · sorted by " + sortSelect.options[sortSelect.selectedIndex].textContent.toLowerCase()
      : filtered.length + " of " + total + " deals match";
  emptyNote.hidden = filtered.length !== 0;
}

searchBox.addEventListener("input", () => {
  query = searchBox.value.trim().toLowerCase();
  render();
});
storeSelect.addEventListener("change", () => {
  activeStore = storeSelect.value;
  render();
});
discountSelect.addEventListener("change", () => {
  minDiscount = Number(discountSelect.value);
  render();
});
sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  render();
});

buildCategoryChips();
buildStoreOptions();
render();
