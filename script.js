/*
  DATA TOKO — EDIT BAGIAN INI UNTUK MENAMBAHKAN PRODUK.
  Contoh format:
  {
    id: "v75-001",
    motor: "yamaha-v75",
    name: "Nama sparepart",
    price: 75000,
    description: "Deskripsi singkat produk.",
    image: "assets/foto-produk.jpg",
    shopeeUrl: "https://shopee.co.id/tautan-produk-asli"
  }
  Jangan isi tautan Shopee dengan alamat toko umum. Gunakan URL produk yang benar.
*/

const STORE_CONFIG = {
  shopeeStoreUrl: "" // Isi URL toko Shopee resmi ZHONDHONX STORE.
};

const MOTOR_CATEGORIES = [
  { id: "yamaha-v75", name: "Yamaha V75", type: "YAMAHA • V SERIES" },
  { id: "yamaha-v80", name: "Yamaha V80", type: "YAMAHA • V SERIES" },
  { id: "suzuki-fr70", name: "Suzuki FR70", type: "SUZUKI • FR SERIES" },
  { id: "yamaha-alfa", name: "Yamaha Alfa", type: "YAMAHA • ALFA SERIES" },
  { id: "yamaha-l2-super", name: "Yamaha L2 Super", type: "YAMAHA • L SERIES" },
  { id: "vespa", name: "Vespa", type: "VESPA • CLASSIC SCOOTER" },
  { id: "suzuki-u50", name: "Suzuki U50", type: "SUZUKI • U SERIES" },
  {id: "yamaha-excellent", name: "Yamaha Excellent", type: "YAMAHA • V SERIES" }
];

// Produk asli belum dimasukkan karena data dari pemilik toko belum diberikan.
// Semua katalog akan menampilkan status kosong sampai produk ditambahkan di bawah ini.
const PRODUCTS = [
  {
    id: "fr-70",
    motor: "suzuki-fr70",
    name: "Filter Udara FR70",
    price: 50,
    description: "Filter busa udara fr70.",
    image: "assets/Filter Udara FR70.jpg",
    shopeeUrl: "https://shopee.co.id/product/1903778344/41337605766?d_id=84b39&uls_trackid=57eiqghc043d&utm_content=XkWQwXLSxxesV3JobxKpi4CKNXZ"
  },

  {
    id: "v80",
    motor: "yamaha-v80",
    name: "Speedometer NOS V80",
    price: 750,
    description: "Original speedometer NOS V80.",
    image: "assets/Speedometer b80 NOS JAPAN.jpeg",
    shopeeUrl: "https://shopee.co.id/product/1903778344/45073547547?d_id=84b39&uls_trackid=57ej2dur023d&utm_content=XkWQwXLSxwJmPnowgBLUty7kzaj"
  },
  {
    id: "v80",
    motor: "yamaha-v80",
    name: "Mika stoplamp",
    price: 160,
    description: "produk original dan layak pakai.",
    image: "assets/Stoplamp v80.jpeg",
    shopeeUrl: "https://shopee.co.id/product/1903778344/54473419920?d_id=84b39&uls_trackid=57f9jnq0032m&utm_content=XkWQwXLSxtzJvZ7jZrADt29a7KD"
  },
  {
    id: "L2Super",
    motor: "yamaha-l2-super",
    name: "Mika stoplamp",
    price: 160,
    description: "produk original dan layak pakai.",
    image: "assets/Stoplamp v80.jpeg",
    shopeeUrl: "https://shopee.co.id/product/1903778344/54473419920?d_id=84b39&uls_trackid=57f9jnq0032m&utm_content=XkWQwXLSxtzJvZ7jZrADt29a7KD"
  },
  {
    id: "fr-70",
    motor: "suzuki-fr70",
    name: "Mika sen suzuki fr70",
    price: 150,
    description: "Original dan kondisi masih layak pakai.",
    image: "assets/Mika Sen Suzuki FR70.jpeg",
    shopeeUrl:"https://shopee.co.id/product/1903778344/45173492867?d_id=84b39&uls_trackid=57f9lpd60538&utm_content=XkWQwXLSxzDaM8DQqdvKjzS9D75"
  },
  {
    id: "v80",
    motor: "yamaha-v80",
    name: "Spion 2nd",
    price: 220,
    description: "produk original, 2nd dan masih layak pakai.",
    image: "assets/spion v80v75.jpeg",
    shopeeUrl:"https://id.shp.ee/T6Zg7hdX"
  },
  {
    id: "v75",
    motor: "yamaha-v75",
    name: "Spion 2nd",
    price: 220,
    description: "produk original, 2nd dan masih layak pakai.",
    image: "assets/spion v80v75.jpeg",
    shopeeUrl:"https://id.shp.ee/T6Zg7hdX"
  },
  {
    id: "l2Super",
    motor: "yamaha-l2-super",
    name: "Spion 2nd",
    price: 220,
    description: "produk original, 2nd dan masih layak pakai.",
    image: "assets/spion v80v75.jpeg",
    shopeeUrl:"https://id.shp.ee/T6Zg7hdX"
  },
  {
    id: "excellent",
    motor: "yamaha-excellent",
    name: "Sayap",
    price: 800,
    description: "Produk original, komplit dengan bando dan masih layak pakai.",
    image: "assets/Sayap excellent.jpeg",
    shopeeUrl: "https://id.shp.ee/zTQt9baU"
  }
];

const $ = (selector) => document.querySelector(selector);
const categoryGrid = $("#categoryGrid");
const catalogView = $("#catalogView");
const productGrid = $("#productGrid");
const emptyState = $("#emptyState");
const searchInput = $("#productSearch");
const sortSelect = $("#sortSelect");
let selectedMotor = null;
let toastTimer;

function notify(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function setShopeeLinks() {
  ["#shopHeader", "#shopFooter"].forEach(selector => {
    const link = $(selector);
    if (STORE_CONFIG.shopeeStoreUrl.trim()) {
      link.href = STORE_CONFIG.shopeeStoreUrl;
      link.classList.remove("disabled-link");
    } else {
      link.href = "#";
      link.addEventListener("click", event => {
        event.preventDefault();
        notify("Tautan toko Shopee belum diatur oleh pengelola.");
      });
    }
  });
}

function renderCategories() {
  categoryGrid.innerHTML = MOTOR_CATEGORIES.map((motor, index) => `
    <button class="category-card" type="button" data-motor="${motor.id}" aria-label="Lihat katalog ${motor.name}">
      <span class="category-index">0${index + 1} / MOTOR</span>
      <h3>${motor.name}</h3>
      <p>${motor.type}</p>
      <span class="category-arrow">↗</span>
    </button>
  `).join("");

  categoryGrid.querySelectorAll("[data-motor]").forEach(card => {
    card.addEventListener("click", () => openCatalog(card.dataset.motor));
  });
}

function openCatalog(motorId) {
  selectedMotor = MOTOR_CATEGORIES.find(item => item.id === motorId);
  if (!selectedMotor) return;
  $("#catalogMotorName").textContent = selectedMotor.name.toUpperCase();
  searchInput.value = "";
  sortSelect.value = "default";
  catalogView.classList.remove("hidden");
  renderProducts();
  catalogView.scrollIntoView({ behavior: "smooth", block: "start" });
}

function backToCategories() {
  selectedMotor = null;
  catalogView.classList.add("hidden");
  categoryGrid.scrollIntoView({ behavior: "smooth", block: "center" });
}

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

function renderProducts() {
  if (!selectedMotor) return;
  const query = searchInput.value.trim().toLowerCase();
  let visible = PRODUCTS.filter(product =>
    product.motor === selectedMotor.id &&
    (`${product.name} ${product.description || ""}`).toLowerCase().includes(query)
  );

  const sort = sortSelect.value;
  if (sort === "low") visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible.sort((a, b) => b.price - a.price);
  if (sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name, "id"));

  $("#stockCount").textContent = `${visible.length} PRODUK`;
  productGrid.innerHTML = visible.map(product => {
    const imageMarkup = product.image
  ? `<img
      src="${escapeAttribute(product.image)}"
      alt="${escapeAttribute(product.name)}"
      style="width:100%;height:100%;object-fit:contain;padding:10px"
      onerror="this.parentElement.innerHTML='<span>FOTO TIDAK TERSEDIA</span>'"
    >`
  : `<span>FOTO BELUM ADA</span>`;
    const buyMarkup = product.shopeeUrl
      ? `<a class="buy-button" href="${escapeAttribute(product.shopeeUrl)}" target="_blank" rel="noopener">BELI DI SHOPEE ↗</a>`
      : `<button class="buy-button" type="button" data-no-link>TAUTAN BELUM ADA</button>`;
    return `<article class="product-card">
      <div class="product-photo">${imageMarkup}</div>
      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description || "Informasi produk belum ditambahkan.")}</p>
        <div class="product-price">${Number.isFinite(Number(product.price)) ? rupiah(Number(product.price)) : "Harga belum tersedia"}</div>
        ${buyMarkup}
      </div>
    </article>`;
  }).join("");

  productGrid.querySelectorAll("[data-no-link]").forEach(button => {
    button.addEventListener("click", () => notify("Tautan produk Shopee belum ditambahkan."));
  });

  const hasProducts = visible.length > 0;
  emptyState.classList.toggle("hidden", hasProducts);
  productGrid.classList.toggle("hidden", !hasProducts);
  if (!hasProducts && query) {
    emptyState.querySelector("h3").textContent = "Produk tidak ditemukan.";
    emptyState.querySelector("p:not(.eyebrow)").textContent = "Coba gunakan kata kunci lain atau hapus pencarian untuk melihat seluruh produk.";
  } else {
    emptyState.querySelector("h3").textContent = "Belum ada produk untuk motor ini.";
    emptyState.querySelector("p:not(.eyebrow)").textContent = "Produk akan ditampilkan di sini setelah data foto, nama, harga, dan tautan Shopee ditambahkan oleh pengelola toko.";
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}
function escapeAttribute(value) { return escapeHTML(value); }

$("#backButton").addEventListener("click", backToCategories);
$("#emptyBack").addEventListener("click", backToCategories);
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const open = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    $("#mainNav").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
    document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});
$("#brandHome").addEventListener("click", event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  backToCategories();
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    if (selectedMotor) searchInput.focus();
  }
});
$("#year").textContent = new Date().getFullYear();
setShopeeLinks();
renderCategories();
