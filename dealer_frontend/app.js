const PRODUCT_API_BASE = "https://PRODUCT_SERVICE_URL";
const PRICING_API_BASE = "https://PRICING_SERVICE_URL";

const productSelect = document.getElementById("productSelect");
const dealerSelect = document.getElementById("dealerSelect");
const singlePriceEl = document.getElementById("singlePrice");
const allPricesEl = document.getElementById("allPrices");

async function loadProducts() {
  try {
    const res = await fetch(`${PRODUCT_API_BASE}/api/products`);
    const products = await res.json();
    productSelect.innerHTML = '<option value="">Select a product...</option>';
    products.forEach(p => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${p.name} (${p.category})`;
      productSelect.appendChild(opt);
    });
  } catch (e) {
    console.error(e);
    productSelect.innerHTML = '<option value="">Error loading products</option>';
  }
}

async function loadDealers(productId) {
  dealerSelect.disabled = true;
  dealerSelect.innerHTML = '<option value="">Loading dealers...</option>';
  singlePriceEl.textContent = "–";
  allPricesEl.innerHTML = "";

  if (!productId) {
    dealerSelect.innerHTML = '<option value="">Select a product first</option>';
    return;
  }

  try {
    const res = await fetch(`${PRICING_API_BASE}/api/dealers?productId=${productId}`);
    const dealers = await res.json();
    dealerSelect.innerHTML = '<option value="">Select a dealer...</option>';
    dealers.forEach(d => {
      const opt = document.createElement("option");
      opt.value = d.dealerId;
      opt.textContent = d.dealerName;
      dealerSelect.appendChild(opt);
    });
    dealerSelect.disabled = !dealers.length;
    loadAllPrices(productId);
  } catch (e) {
    console.error(e);
    dealerSelect.innerHTML = '<option value="">Error loading dealers</option>';
  }
}

async function loadSinglePrice(productId, dealerId) {
  if (!productId || !dealerId) {
    singlePriceEl.textContent = "–";
    return;
  }
  try {
    const res = await fetch(
      `${PRICING_API_BASE}/api/prices?productId=${productId}&dealerId=${dealerId}`
    );
    if (!res.ok) {
      singlePriceEl.textContent = "Price not found";
      return;
    }
    const data = await res.json();
    singlePriceEl.textContent = `${data.price} ${data.currency} – ${data.dealerName}`;
  } catch (e) {
    console.error(e);
    singlePriceEl.textContent = "Error loading price";
  }
}

async function loadAllPrices(productId) {
  allPricesEl.innerHTML = "";
  if (!productId) return;
  try {
    const res = await fetch(`${PRICING_API_BASE}/api/prices/all?productId=${productId}`);
    const data = await res.json();
    if (!data.length) {
      allPricesEl.innerHTML = "<li>No dealers found for this product.</li>";
      return;
    }
    data.forEach(d => {
      const li = document.createElement("li");
      li.textContent = `${d.dealerName}: ${d.price} ${d.currency}`;
      allPricesEl.appendChild(li);
    });
  } catch (e) {
    console.error(e);
    allPricesEl.innerHTML = "<li>Error loading prices.</li>";
  }
}

productSelect.addEventListener("change", () => {
  const productId = productSelect.value;
  loadDealers(productId);
});

dealerSelect.addEventListener("change", () => {
  const productId = productSelect.value;
  const dealerId = dealerSelect.value;
  loadSinglePrice(productId, dealerId);
});

loadProducts();
