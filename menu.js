const menuItems = [
  { id: "fatayers-olives", name: "Fatayers aux olives", detail: "Olives vertes, sauce tomate et huile d’olive.", category: "entrees", image: "fatayers-olives.jpg", unitPrice: 2, unit: "pièce" },
  { id: "samboussek-viande", name: "Samboussek à la viande", detail: "Viande hachée de bœuf.", category: "entrees", image: "samboussek-viande.jpg", unitPrice: 2, unit: "pièce" },
  { id: "fatayers-epinards", name: "Fatayers aux épinards", detail: "Épinard, oignon et citron.", category: "entrees", image: "fatayers-epinards.jpg", unitPrice: 2, unit: "pièce" },
  { id: "falafel-maison", name: "Falafel maison", detail: "Boules croustillantes de pois chiches épicés, servies avec une sauce tahini.", category: "entrees", image: "falafel.jpg", unitPrice: 1.8, unit: "pièce" },
  { id: "kebbe", name: "Kebbé", detail: "Viande hachée de bœuf mélangée avec du boulgour et des épices.", category: "entrees", image: "kebbe.jpg", unitPrice: 2, unit: "pièce" },
  { id: "rouleau-viande", name: "Rouleau à la viande", detail: "Viande hachée de bœuf.", category: "entrees", image: "rouleau-viande.jpg", unitPrice: 2, unit: "pièce" },
  { id: "rouleau-fromage", name: "Rouleau au fromage", detail: "Mozzarella, feta et nigelle.", category: "entrees", image: "rouleau-fromage.jpg", unitPrice: 2, unit: "pièce" },
  { id: "samboussek-fromage", name: "Samboussek au fromage", detail: "Mozzarella, feta et nigelle.", category: "entrees", image: "samboussek-fromage.jpg", unitPrice: 2, unit: "pièce" },
  { id: "moussaka", name: "Moussaka libanaise", detail: "Plat de légumes grillés, sauce tomate, cuit au four.", category: "plats", image: "moussaka.jpg", unitPrice: 26, unit: "kg" },
  { id: "shawarma-poulet", name: "Shawarma poulet", detail: "Poulet mariné et rôti.", category: "plats", image: "shawarma-poulet.jpg", unitPrice: 26, unit: "kg" },
  { id: "tarama", name: "Tarama rose", detail: "Huile de colza, œufs de cabillaud.", category: "plats", image: "tarama.jpg", unitPrice: 26, unit: "kg" },
  { id: "labne-menthe", name: "Labné à la menthe", detail: "Fromage blanc, menthe et huile d’olive.", category: "plats", image: "labne-menthe.jpg", unitPrice: 26, unit: "kg" },
  { id: "taboule", name: "Taboulé libanais", detail: "Salade fraîche à base de persil, tomate, menthe et boulgour, assaisonnée de citron.", category: "plats", image: "taboule.jpg", unitPrice: 26, unit: "kg" },
  { id: "baba-ganoush", name: "Baba Ganoush (salade du moine)", detail: "Purée d’aubergine grillée mélangée à du tahini, ail et citron, servie avec du pain pita.", category: "plats", image: "baba-ganoush.jpg", unitPrice: 26, unit: "kg" },
  { id: "mujaddara", name: "Mujaddara", detail: "Lentilles, riz, oignons frits et huile d’olive.", category: "plats", image: "mujaddara.jpg", unitPrice: 26, unit: "kg" },
  { id: "feuilles-vigne", name: "Feuilles de vigne", detail: "Riz, jus de citron et huile d’olive.", category: "plats", image: "feuilles-vigne.jpg", unitPrice: 0.8, unit: "pièce" },
  { id: "fatouche", name: "Fatouche", detail: "Salade orientale avec du pain grillé, concombre, tomates, menthe, citron et huile d’olive.", category: "plats", image: "fatouche.jpg", unitPrice: 26, unit: "kg" },
  { id: "mouhammara", name: "Mouhammara", detail: "Poivrons rouges, noix, biscuits grillés, oignons, mélasse de grenade, huile de sésame et huile d’olive.", category: "plats", image: "mouhammara.jpg", unitPrice: 26, unit: "kg" },
  { id: "loubie", name: "Loubié", detail: "Haricots blancs, sauce tomate et huile d’olive.", category: "plats", image: "loubie.jpg", unitPrice: 26, unit: "kg" },
  { id: "aubergines-farcies", name: "Aubergines farcies à la viande", detail: "Aubergine, viande hachée de bœuf, oignons, sauce tomate et pin.", category: "plats", image: "aubergines-farcies.jpg", unitPrice: 26, unit: "kg" },
  { id: "moutabbal-betteraves", name: "Moutabbal de betteraves", detail: "Betterave cuite et râpée, huile de sésame et huile d’olive.", category: "plats", image: "moutabbal-betteraves.jpg", unitPrice: 26, unit: "kg" },
  { id: "moutabbal-aubergine", name: "Moutabbal d’aubergine", detail: "Caviar d’aubergine, huile de sésame et huile d’olive.", category: "plats", image: "moutabbal-aubergine.jpg", unitPrice: 26, unit: "kg" },
  { id: "hoummos", name: "Hoummos", detail: "Purée de pois chiche, huile de sésame et huile d’olive.", category: "plats", image: "hoummos.jpg", unitPrice: 26, unit: "kg" },
  { id: "creme-ail", name: "Crème d’ail", detail: "Fromage blanc, ail, blanc d’œufs, huile de tournesol, jus de citron.", category: "plats", image: "creme-ail.jpg", unitPrice: 26, unit: "kg" },
  { id: "boulgour", name: "Boulgour", detail: "Blé concassé, sauce tomate, poivron, pois chiche, oignons, huile d’olive.", category: "plats", image: "boulgour.jpg", unitPrice: 26, unit: "kg" },
  { id: "galette-falafel", name: "Galette falafel", detail: "Hoummos, falafel et taboulé.", category: "galettes", image: "galettes-libanaises.jpg", unitPrice: 6, unit: "pièce" },
  { id: "galette-fromage", name: "Galette fromage", detail: "Mozzarella, feta et nigelle.", category: "galettes", image: "galettes-libanaises.jpg", unitPrice: 6, unit: "pièce" },
  { id: "manaiche-zaatar", name: "Manaïche au zaatar", detail: "Thym, sésame et huile d’olive.", category: "galettes", image: "galettes-libanaises.jpg", unitPrice: 6, unit: "pièce" },
  { id: "galette-viande", name: "Galette viande", detail: "Crème d’ail, viande hachée de bœuf et tomate.", category: "galettes", image: "galettes-libanaises.jpg", unitPrice: 6, unit: "pièce" },
  { id: "galette-poulet", name: "Galette poulet", detail: "Crème d’ail, poulet chawarma et tomate.", category: "galettes", image: "galettes-libanaises.jpg", unitPrice: 6, unit: "pièce" },
  { id: "baklawa", name: "Baklawa", detail: "Farine de blé, fleur d’oranger, miel et pistache.", category: "desserts", image: "baklawa.jpg", unitPrice: 3.5, unit: "pièce" },
  { id: "knafeh", name: "Knafeh", detail: "Dessert à base de pâte filo, fromage et sirop sucré, servi chaud.", category: "desserts", image: "knafeh.jpg", unitPrice: 3.5, unit: "pièce" },
  { id: "mahalabia", name: "Mahalabia", detail: "Crème dessert à base de lait et fleur d’oranger, garnie de pistaches.", category: "desserts", image: "mahalabia.jpg", unitPrice: 3.5, unit: "pièce" }
];

const menuCategories = [
  { id: "tout", label: "Tout" },
  { id: "entrees", label: "Entrées" },
  { id: "plats", label: "Plats" },
  { id: "galettes", label: "Galettes" },
  { id: "desserts", label: "Desserts" }
];

// on : jours habituels, 0 = dimanche … 6 = samedi
const marketSpots = [
  { place: "Les Ulis", days: "Vendredi et dimanche matin", on: [5, 0], period: "matin" },
  { place: "Issy-les-Moulineaux", days: "Mardi, jeudi, samedi et dimanche matin", on: [2, 4, 6, 0], period: "matin" },
  { place: "Montrouge", days: "Samedi matin", on: [6], period: "matin" },
  { place: "Vélizy-Villacoublay", days: "Vendredi soir", on: [5], period: "soir" },
  { place: "Joinville-le-Pont", days: "Mercredi et samedi matin", on: [3, 6], period: "matin" }
];

// Marchés des 7 prochains jours, à l'heure de Paris.
// shortcut: un marché est considéré fini à 13 h (matin) ou 21 h (soir), à remplacer par les vrais horaires s'ils sont publiés.
function upcomingMarkets(now = new Date()) {
  const [today, hour] = now.toLocaleString("sv-SE", { timeZone: "Europe/Paris" }).split(/[ :]/);
  const list = [];
  for (let offset = 0; offset < 8; offset += 1) {
    const date = new Date(`${today}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + offset);
    const day = date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
    const holiday = ["01-01", "05-01", "12-25"].includes(date.toISOString().slice(5, 10));
    for (const period of ["matin", "soir"]) {
      if (offset === 0 && Number(hour) >= (period === "matin" ? 13 : 21)) continue;
      const places = marketSpots.filter(spot => spot.period === period && spot.on.includes(date.getUTCDay())).map(spot => spot.place);
      const when = offset === 0 ? (period === "matin" ? "Ce matin" : "Ce soir") : offset === 1 ? `Demain ${period}` : `${day[0].toUpperCase()}${day.slice(1)}, ${period}`;
      if (places.length) list.push({ when, day: `${day.split(" ").slice(0, 2).join(" ")} ${period}`, places, holiday });
    }
  }
  return list;
}

const cartKey = "delices-alrawas-panier-v1";
const pageTabs = [...document.querySelectorAll("[data-page]")];
const pages = [...document.querySelectorAll("[data-view]")];
const menuList = document.getElementById("menu-list");
const menuFilters = document.getElementById("menu-filters");
const marketList = document.getElementById("market-day-list");
const basketDialog = document.getElementById("basket-dialog");
const basketBody = document.getElementById("basket-body");
const basketFooter = document.getElementById("basket-footer");
const weightDialog = document.getElementById("weight-dialog");
const weightForm = document.getElementById("weight-form");
const weightAmount = document.getElementById("weight-amount");
const weightUnit = document.getElementById("weight-unit");
let pendingWeightItem = null;
const toast = document.getElementById("toast");
let toastTimer;
let activeCategory = "tout";
let cart = readCart();
let pickup = "";

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey) || "[]");
    return Array.isArray(saved)
      ? saved.filter(line => {
        const item = menuItems.find(entry => entry.id === line.id);
        // un plat passé du poids à la pièce ne garde pas une quantité décimale
        return item && Number.isFinite(line.quantity) && line.quantity > 0 && (item.unit === "kg" || Number.isInteger(line.quantity));
      })
      : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch { /* Panier encore utilisable pour cette visite. */ }
}

function totalItems() {
  return cart.reduce((sum, line) => sum + (menuItems.find(item => item.id === line.id).unit === "kg" ? 1 : line.quantity), 0);
}

function formatPrice(amount) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(amount);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function switchPage(pageName, updateHash = true) {
  const pageExists = pages.some(page => page.dataset.view === pageName);
  const selected = pageExists ? pageName : "accueil";
  pages.forEach(page => {
    const active = page.dataset.view === selected;
    page.hidden = !active;
    page.classList.toggle("is-active", active);
  });
  pageTabs.forEach(tab => {
    const active = tab.dataset.page === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  if (updateHash && location.hash !== `#${selected}`) history.pushState({ page: selected }, "", `#${selected}`);
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

function renderMenu() {
  menuFilters.innerHTML = menuCategories.map(category => `
    <button type="button" class="menu-filter${category.id === activeCategory ? " is-current" : ""}" data-category="${category.id}" aria-pressed="${category.id === activeCategory}">${category.label}</button>`).join("");
  const visibleItems = activeCategory === "tout" ? menuItems : menuItems.filter(item => item.category === activeCategory);
  menuList.innerHTML = visibleItems.map((item, index) => `${activeCategory === "tout" && item.category !== visibleItems[index - 1]?.category ? `
    <h2 class="menu-group">${menuCategories.find(category => category.id === item.category).label}</h2>` : ""}
    <article class="menu-item">
      <img class="menu-item-photo" src="assets/${item.image}" alt="${item.name}" loading="lazy">
      <div class="menu-item-copy">
        <h3>${item.name}</h3><p>${item.detail}</p>
        <div class="menu-item-bottom">
          <span class="price"><b>${formatPrice(item.unitPrice)}</b> / ${item.unit}</span>
          <button type="button" class="add-button" data-add="${item.id}" aria-label="Ajouter ${item.name} au panier">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg>Ajouter
          </button>
        </div>
      </div>
    </article>`).join("");
}

function renderMarkets() {
  marketList.innerHTML = marketSpots.map(spot => `
    <article class="market-entry">
      <div class="market-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></div>
      <div class="market-entry-copy"><h2>${spot.place}</h2><p>${spot.days}</p><a href="https://maps.google.com/?q=${encodeURIComponent(spot.place)}" target="_blank" rel="noopener noreferrer">Voir la ville sur la carte</a></div>
    </article>`).join("");

  const [next] = upcomingMarkets();
  document.getElementById("next-when").textContent = next.when;
  document.getElementById("next-places").textContent = next.places.join(" · ");
  document.getElementById("next-holiday").hidden = !next.holiday;
}

function renderCart() {
  const count = totalItems();
  document.getElementById("basket-count").textContent = String(count);
  document.getElementById("basket-count").setAttribute("aria-label", `${count} ${count === 1 ? "article" : "articles"}`);
  document.getElementById("dialog-count").textContent = `(${count})`;

  if (!cart.length) {
    basketBody.innerHTML = `<div class="basket-empty"><p>Votre panier est vide.</p><button class="button button-dark" type="button" data-page-link="menu">Voir le menu</button></div>`;
    basketFooter.innerHTML = `<p class="basket-notice">Composez votre sélection, le montant se met à jour automatiquement.</p>`;
    return;
  }

  basketBody.innerHTML = cart.map(line => {
    const item = menuItems.find(product => product.id === line.id);
    const weightUnit = line.weightUnit || "g";
    const weightValue = weightUnit === "g" ? Math.round(line.quantity * 1000) : line.quantity;
    const quantityControl = item.unit === "kg"
      ? `<div class="weight-controls"><input type="number" min="${weightUnit === "g" ? "1" : "0.001"}" step="${weightUnit === "g" ? "1" : "0.001"}" value="${weightValue}" data-weight="${item.id}" data-weight-unit="${weightUnit}" aria-label="Quantité de ${item.name}"><select data-weight-unit-select="${item.id}" aria-label="Unité pour ${item.name}"><option value="g"${weightUnit === "g" ? " selected" : ""}>g</option><option value="kg"${weightUnit === "kg" ? " selected" : ""}>kg</option></select></div>`
      : `<div class="quantity" aria-label="Quantité de ${item.name}">
        <button type="button" data-quantity="${item.id}" data-change="-1" aria-label="Retirer une unité de ${item.name}">−</button>
        <output>${line.quantity} ${line.quantity > 1 ? "pièces" : "pièce"}</output>
        <button type="button" data-quantity="${item.id}" data-change="1" aria-label="Ajouter une unité de ${item.name}">+</button>
      </div>`;
    return `<article class="basket-line">
      <div><h3>${item.name}</h3><p>${item.detail}</p><p>${formatPrice(item.unitPrice)} / ${item.unit}</p><button class="remove-line" type="button" data-remove="${item.id}">Retirer</button></div>
      ${quantityControl}
    </article>`;
  }).join("");

  const total = cart.reduce((sum, line) => sum + menuItems.find(item => item.id === line.id).unitPrice * line.quantity, 0);
  basketFooter.innerHTML = `
    <div class="basket-total"><span>Total estimé</span><span>${formatPrice(total)}</span></div>
    <label class="pickup" for="pickup">Où récupérez-vous la commande ?<select id="pickup"><option value="">Je choisis plus tard</option>${upcomingMarkets().flatMap(market => market.places.map(place => `${place}, ${market.day}`)).map(choice => `<option${choice === pickup ? " selected" : ""}>${choice}</option>`).join("")}</select></label>
    <p class="basket-notice">Votre commande est confirmée quand nous répondons à votre SMS.</p>
    <div class="basket-actions"><a class="sms-order" id="sms-order" href="${smsOrderLink()}">Envoyer le panier par SMS</a><button type="button" class="copy-order" id="copy-order">Copier ma sélection</button><a class="call-order" href="tel:+33766509521">Appeler</a></div>`;
}

function addToCart(itemId, weightQuantity, weightUnitValue) {
  const item = menuItems.find(entry => entry.id === itemId);
  const line = cart.find(entry => entry.id === itemId);
  if (item.unit === "kg") {
    const quantityInKg = weightUnitValue === "g" ? weightQuantity / 1000 : weightQuantity;
    if (line) line.quantity += quantityInKg;
    else cart.push({ id: itemId, quantity: quantityInKg, weightUnit: weightUnitValue });
  } else if (line) line.quantity += 1;
  else cart.push({ id: itemId, quantity: 1 });
  saveCart();
  renderCart();
  showToast(item.unit === "kg" ? `${item.name} · ${weightQuantity} ${weightUnitValue} ajoutés au panier` : `${item.name} ajouté au panier`);
}

function askWeight(itemId) {
  const item = menuItems.find(entry => entry.id === itemId);
  pendingWeightItem = itemId;
  document.getElementById("weight-product").textContent = `${item.name} · ${formatPrice(item.unitPrice)} / kg`;
  weightForm.reset();
  weightAmount.min = "1";
  weightAmount.step = "1";
  updateWeightPrice();
  weightDialog.showModal();
  weightAmount.focus();
}

function updateWeightPrice() {
  const item = menuItems.find(entry => entry.id === pendingWeightItem);
  const priceLine = document.getElementById("weight-price");
  if (!item) return;
  const amount = Number(weightAmount.value);
  const kilos = weightUnit.value === "g" ? amount / 1000 : amount;
  priceLine.textContent = Number.isFinite(kilos) && kilos > 0
    ? `Prix estimé : ${formatPrice(item.unitPrice * kilos)} (${formatPrice(item.unitPrice)} / kg)`
    : `Prix : ${formatPrice(item.unitPrice)} / kg`;
}

weightAmount.addEventListener("input", updateWeightPrice);

weightUnit.addEventListener("change", () => {
  const amount = Number(weightAmount.value);
  if (Number.isFinite(amount) && amount > 0) {
    // Arrondi pour éviter les valeurs du type 300.00000000000006
    weightAmount.value = weightUnit.value === "kg" ? String(Number((amount / 1000).toFixed(3))) : String(Math.round(amount * 1000));
  }
  weightAmount.min = weightUnit.value === "kg" ? "0.001" : "1";
  weightAmount.step = weightUnit.value === "kg" ? "any" : "1";
  updateWeightPrice();
});

function changeQuantity(itemId, amount) {
  const line = cart.find(entry => entry.id === itemId);
  if (!line) return;
  line.quantity += amount;
  if (line.quantity <= 0) cart = cart.filter(entry => entry.id !== itemId);
  saveCart();
  renderCart();
}

function buildOrderText() {
  const lines = cart.map(line => {
    const item = menuItems.find(entry => entry.id === line.id);
    const quantityText = item.unit === "kg"
      ? (line.quantity < 1 ? `${Math.round(line.quantity * 1000)} g` : `${Number(line.quantity.toFixed(3))} kg`)
      : `${line.quantity} ${line.quantity > 1 ? "pièces" : "pièce"}`;
    return `${quantityText} × ${item.name} — ${formatPrice(item.unitPrice)} / ${item.unit}`;
  });
  const total = cart.reduce((sum, line) => sum + menuItems.find(item => item.id === line.id).unitPrice * line.quantity, 0);
  return `Commande Délices Alrawas\n${lines.join("\n")}\nTotal estimé : ${formatPrice(total)}${pickup ? `\nRetrait : ${pickup}` : ""}`;
}

function copyCart() {
  navigator.clipboard.writeText(buildOrderText())
    .then(() => showToast("Sélection copiée"))
    .catch(() => showToast("La copie n’est pas disponible dans ce navigateur."));
}

function smsOrderLink() {
  // "?&body=" est compris à la fois par iOS et par Android.
  return `sms:+33766509521?&body=${encodeURIComponent(buildOrderText())}`;
}

function prepareSmsOrder() {
  const openSms = () => { window.location.href = smsOrderLink(); };
  if (!navigator.clipboard) return openSms();
  navigator.clipboard.writeText(buildOrderText())
    .then(() => showToast("Commande préparée dans Messages (aussi copiée, au cas où)."))
    .catch(() => {})
    .finally(openSms);
}

pageTabs.forEach(tab => {
  tab.addEventListener("click", () => switchPage(tab.dataset.page));
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = pageTabs.indexOf(tab);
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? pageTabs.length - 1 : (currentIndex + (event.key === "ArrowRight" ? 1 : pageTabs.length - 1)) % pageTabs.length;
    pageTabs[nextIndex].focus();
    switchPage(pageTabs[nextIndex].dataset.page);
  });
});

document.addEventListener("click", event => {
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    const { category } = categoryButton.dataset, scroll = menuFilters.scrollLeft;
    activeCategory = category;
    renderMenu();
    menuFilters.scrollLeft = scroll;
    menuFilters.querySelector(`[data-category="${category}"]`).focus({ preventScroll: true });
    if (menuList.getBoundingClientRect().top < menuFilters.getBoundingClientRect().bottom) menuList.scrollIntoView({ behavior: "instant" });
    return;
  }
  const pageLink = event.target.closest("[data-page-link]");
  if (pageLink) {
    event.preventDefault();
    switchPage(pageLink.dataset.pageLink);
    return;
  }
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const item = menuItems.find(entry => entry.id === addButton.dataset.add);
    if (item.unit === "kg") askWeight(item.id);
    else addToCart(item.id);
    return;
  }
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart = cart.filter(line => line.id !== removeButton.dataset.remove);
    saveCart();
    renderCart();
  }
  if (event.target.closest("#sms-order")) {
    event.preventDefault();
    prepareSmsOrder();
    return;
  }
  if (event.target.closest("#copy-order")) copyCart();
  if (event.target.closest("#basket-open")) basketDialog.showModal();
  if (event.target.closest("#basket-close")) basketDialog.close();
  if (event.target.closest("#weight-close") || event.target.closest("#weight-cancel")) weightDialog.close();
});

weightForm.addEventListener("submit", event => {
  event.preventDefault();
  const amount = Number(weightAmount.value);
  if (!pendingWeightItem || !Number.isFinite(amount) || amount <= 0) return;
  const unit = weightUnit.value;
  const itemId = pendingWeightItem;
  pendingWeightItem = null;
  weightDialog.close();
  addToCart(itemId, amount, unit);
});

document.addEventListener("change", event => {
  if (event.target.id === "pickup") {
    pickup = event.target.value;
    document.getElementById("sms-order").href = smsOrderLink();
    return;
  }
  const unitSelect = event.target.closest("[data-weight-unit-select]");
  if (unitSelect) {
    const line = cart.find(entry => entry.id === unitSelect.dataset.weightUnitSelect);
    if (line) {
      line.weightUnit = unitSelect.value;
      saveCart();
      renderCart();
    }
    return;
  }
  const weightInput = event.target.closest("[data-weight]");
  if (!weightInput) return;
  const amount = Number(weightInput.value);
  const line = cart.find(entry => entry.id === weightInput.dataset.weight);
  if (!line || !Number.isFinite(amount) || amount <= 0) {
    renderCart();
    return;
  }
  line.weightUnit = weightInput.dataset.weightUnit;
  line.quantity = line.weightUnit === "g" ? amount / 1000 : amount;
  saveCart();
  renderCart();
});

basketDialog.addEventListener("click", event => {
  if (event.target === basketDialog) basketDialog.close();
});
window.addEventListener("popstate", () => switchPage(location.hash.slice(1) || "accueil", false));
window.addEventListener("hashchange", () => switchPage(location.hash.slice(1) || "accueil", false));

renderMenu();
renderMarkets();
renderCart();
switchPage(location.hash.slice(1) || "accueil", false);
