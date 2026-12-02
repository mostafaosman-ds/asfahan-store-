/* ============================================================
   ASFAHAN STORE — Shared Logic & Smart Advisor
   ============================================================ */

const SUPABASE_URL = "";       
const SUPABASE_ANON_KEY = "";  
let supabaseClient = null;
if (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

const BRAND = {
  name: "عطور أصفهان",
  nameEn: "ASFAHAN",
  slogan: "عطرك سفيرك الصامت",
  whatsapp: "201224822164",
  phoneAlt: "01069995311",
  email: "asfahanperfumes@gmail.com",
  facebook: "https://www.facebook.com/asfahanperfumes.store/",
  instagram: "https://www.instagram.com/asfahanperfumes/",
  maps: "https://maps.google.com/maps?cid=9530915075561884951"
};

const LS_PRODUCTS = "asfahan_products_v1";
const LS_ORDERS   = "asfahan_orders_v1";
const LS_CART     = "asfahan_cart_v1";
const LS_ADMIN_PW = "asfahan_admin_pw";

const DEFAULT_PRODUCTS = [
  {
    id: "p1", name: "سوفاج بارفيوم", cat: "men",
    catLabel: "عطور رجالي",
    notes: "مقدمة: برغموت، فلفل · قلب: الخزامى، الباتشولي · قاعدة: الأمبروكسان، خشب الأرز",
    notesObj: { top: "برغموت، فلفل", heart: "الخزامى، الباتشولي", base: "الأمبروكسان، خشب الأرز" },
    strength: 92, strengthLabel: "ثبات استثنائي",
    img: "images/sauvage.jpg", 
    prices: { "30": 350, "50": 500, "100": 800 },
    active: true
  },
  {
    id: "p2", name: "فهرنهايت", cat: "men",
    catLabel: "عطور رجالي",
    notes: "مقدمة: زهر جوزة الطيب · قلب: أوراق البنفسج · قاعدة: نجيل الهند، المسك",
    notesObj: { top: "زهر جوزة الطيب", heart: "أوراق البنفسج", base: "نجيل الهند، المسك" },
    strength: 85, strengthLabel: "ثبات قوي جداً",
    img: "images/fahrenheit.jpg",
    prices: { "30": 300, "50": 450, "100": 700 },
    active: true
  },
  {
    id: "p3", name: "إنفكتوس أكوا", cat: "men",
    catLabel: "عطور رجالي",
    notes: "مقدمة: الجريب فروت، أوراق البنفسج · قلب: نسيم البحر، أخشاب الورد · قاعدة: الأمبرغريس، خشب العنبر",
    notesObj: { top: "الجريب فروت، أوراق البنفسج", heart: "نسيم البحر، أخشاب الورد", base: "الأمبرغريس، خشب العنبر" },
    strength: 88, strengthLabel: "ثبات قوي",
    img: "images/invictus.jpg",
    prices: { "30": 280, "50": 420, "100": 680 },
    active: true
  },
  {
    id: "p4", name: "بيور إكس إس", cat: "men",
    catLabel: "عطور رجالي",
    notes: "مقدمة: الزنجبيل، الجريب فروت · قلب: الفانيليا، القرفة والتفاح · قاعدة: أخشاب الكشمير، الباتشولي",
    notesObj: { top: "الزنجبيل، الجريب فروت", heart: "الفانيليا، القرفة والتفاح", base: "أخشاب الكشمير، الباتشولي" },
    strength: 90, strengthLabel: "ثبات قوي جداً",
    img: "images/pure-xs.jpg",
    prices: { "30": 270, "50": 400, "100": 650 },
    active: true
  },
  {
    id: "p5", name: "كريد أفينتوس", cat: "men",
    catLabel: "عطور رجالي",
    notes: "مقدمة: الأناناس، البرغموت · قلب: الباتشولي، الياسمين المغربي · قاعدة: المسك، الفانيليا",
    notesObj: { top: "الأناناس، البرغموت", heart: "الباتشولي، الياسمين المغربي", base: "المسك، الفانيليا" },
    strength: 95, strengthLabel: "ثبات أسطوري",
    img: "images/creed.jpg",
    prices: { "30": 400, "50": 600, "100": 950 },
    active: true
  },
  {
    id: "p6", name: "مضاوي", cat: "gulf",
    catLabel: "إصدارات الخليج",
    notes: "مقدمة: الخوخ، وبراعم التفاح · قلب: الأناناس، بلوسام · قاعدة: المسك، والورد البري",
    notesObj: { top: "الخوخ، وبراعم التفاح", heart: "الأناناس، بلوسام", base: "المسك، والورد البري" },
    strength: 93, strengthLabel: "ثبات استثنائي",
    img: "images/madawi.jpg",
    prices: { "30": 220, "50": 350, "100": 550 },
    active: true
  },
  {
    id: "p7", name: "بربري هير", cat: "women",
    catLabel: "عطور حريمي",
    notes: "مقدمة: الفراولة، الكرز · قلب: الياسمين، البنفسج · قاعدة: المسك، خشب الصندل",
    notesObj: { top: "الفراولة، الكرز", heart: "الياسمين، البنفسج", base: "المسك، خشب الصندل" },
    strength: 80, strengthLabel: "ثبات جيد",
    img: "images/body-spray.jpg", 
    prices: { "30": 250, "50": 380, "100": 600 },
    active: true
  },
  {
    id: "p8", name: "بخور عبق أصفهان", cat: "bakhoor",
    catLabel: "بخور ومباخر",
    notes: "خلطة شرقية فاخرة من العود الكمبودي، العنبر، والمسك الأبيض المعتق",
    notesObj: { top: "ورد طائفي", heart: "عود كمبودي", base: "عنبر ومسك" },
    strength: 96, strengthLabel: "ثبات استثنائي",
    img: "images/mabkhara.jpg", 
    prices: { "30": 150, "50": 220, "100": 350 },
    active: true
  }
];

function loadProducts() {
  const raw = localStorage.getItem(LS_PRODUCTS);
  if (!raw) {
    localStorage.setItem(LS_PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS.slice();
  }
  try { return JSON.parse(raw); } catch { return DEFAULT_PRODUCTS.slice(); }
}
function saveProducts(list) { localStorage.setItem(LS_PRODUCTS, JSON.stringify(list)); }
function loadOrders() {
  const raw = localStorage.getItem(LS_ORDERS);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch { return []; }
}
function saveOrder(order) {
  const all = loadOrders();
  all.push(order);
  localStorage.setItem(LS_ORDERS, JSON.stringify(all));
}
function loadCart() {
  const raw = localStorage.getItem(LS_CART);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch { return []; }
}
function saveCart(cart) { localStorage.setItem(LS_CART, JSON.stringify(cart)); }

function fmtEGP(n) { return new Intl.NumberFormat('ar-EG').format(n) + " ج.م"; }
function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2200);
}
function uid() { return 'o_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7); }

function initStore() {
  if (!document.getElementById("productGrid")) return;

  let products = loadProducts();
  let cart = loadCart();
  let activeCat = "all";
  let searchQuery = "";
  let currentProduct = null;
  let currentSize = "50";

  const grid = document.getElementById("productGrid");
  const noResults = document.getElementById("noResults");
  const cartPanel = document.getElementById("cartPanel");
  const cartOverlay = document.getElementById("cartOverlay");
  const cartItemsEl = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCountLabel = document.getElementById("cartItemsCountLabel");
  const smartReco = document.getElementById("smartReco");
  const smartRecoContent = document.getElementById("smartRecoContent");

  const yEl = document.getElementById("year");
  if (yEl) yEl.textContent = new Date().getFullYear();

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderGrid();
    });
  });

  const searchToggle = document.getElementById("searchToggle");
  const searchBar = document.getElementById("searchBar");
  const searchInput = document.getElementById("searchInput");
  const searchClose = document.getElementById("searchClose");
  if (searchToggle && searchBar) {
    searchToggle.addEventListener("click", () => {
      searchBar.classList.toggle("open");
      if (searchBar.classList.contains("open")) searchInput.focus();
    });
  }
  if (searchClose) {
    searchClose.addEventListener("click", () => {
      searchBar.classList.remove("open");
      searchInput.value = "";
      searchQuery = "";
      renderGrid();
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", e => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderGrid();
    });
  }

  function renderGrid() {
    const filtered = products.filter(p => {
      if (!p.active) return false;
      if (activeCat !== "all" && p.cat !== activeCat) return false;
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery)) return false;
      return true;
    });

    grid.innerHTML = filtered.map(p => {
      const defPrice = p.prices["50"] || p.prices["30"] || p.prices["100"];
      const sizes = Object.keys(p.prices).sort((a,b) => +a - +b);
      return `
        <article class="product-card" data-id="${p.id}">
          <div class="p-img-wrap">
            <img src="${p.img}" alt="${p.name}" loading="lazy" />
            <div class="quick-view">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>
                نظرة سريعة
              </span>
            </div>
          </div>
          <div class="p-body">
            <p class="p-cat">${p.catLabel}</p>
            <h3 class="p-name">${p.name}</h3>
            <p class="p-notes">${p.notes}</p>
            <div class="p-sizes">
              ${sizes.map((s,i) => `<button class="size-pill ${i===0?'active':''}" data-size="${s}">${s} مل</button>`).join("")}
            </div>
            <div class="p-foot">
              <span class="p-price" data-price>${fmtEGP(defPrice)}</span>
              <button class="p-add" data-add aria-label="أضف للسلة">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    noResults.hidden = filtered.length > 0;

    grid.querySelectorAll(".product-card").forEach(card => {
      const id = card.dataset.id;
      const product = products.find(x => x.id === id);
      let selectedSize = Object.keys(product.prices).sort((a,b)=>+a - +b)[0];

      const priceEl = card.querySelector("[data-price]");
      const sizeBtns = card.querySelectorAll(".size-pill");

      sizeBtns.forEach(b => {
        b.addEventListener("click", e => {
          e.stopPropagation();
          sizeBtns.forEach(x => x.classList.remove("active"));
          b.classList.add("active");
          selectedSize = b.dataset.size;
          priceEl.textContent = fmtEGP(product.prices[selectedSize]);
        });
      });

      card.querySelector("[data-add]").addEventListener("click", e => {
        e.stopPropagation();
        addToCart(product.id, selectedSize, 1);
      });

      card.addEventListener("click", () => openProductModal(product));
    });
  }

  const productModal = document.getElementById("productModal");
  const mImage = document.getElementById("mImage");
  const mCat = document.getElementById("mCat");
  const mName = document.getElementById("mName");
  const mNotes = document.getElementById("mNotes");
  const mStrength = document.getElementById("mStrength");
  const mStrengthLabel = document.getElementById("mStrengthLabel");
  const mSizes = document.getElementById("mSizes");
  const mPrice = document.getElementById("mPrice");
  const mAddBtn = document.getElementById("mAddBtn");
  const closeProductModal = document.getElementById("closeProductModal");

  function openProductModal(p) {
    currentProduct = p;
    currentSize = Object.keys(p.prices).sort((a,b)=>+a - +b)[0];
    mImage.src = p.img;
    mImage.alt = p.name;
    mCat.textContent = p.catLabel;
    mName.textContent = p.name;
    const n = p.notesObj || {};
    mNotes.innerHTML = `
      <div><strong>مقدمة</strong> ${n.top || '—'}</div>
      <div><strong>قلب</strong> ${n.heart || '—'}</div>
      <div><strong>قاعدة</strong> ${n.base || '—'}</div>
    `;
    mStrength.style.width = p.strength + "%";
    mStrengthLabel.textContent = p.strength + "% · " + (p.strengthLabel || "");
    mPrice.textContent = fmtEGP(p.prices[currentSize]);
    mSizes.innerHTML = Object.keys(p.prices).sort((a,b)=>+a - +b).map(s => `
      <button class="size-pill ${s===currentSize?'active':''}" data-size="${s}">${s} مل</button>
    `).join("");
    mSizes.querySelectorAll(".size-pill").forEach(b => {
      b.addEventListener("click", () => {
        currentSize = b.dataset.size;
        mSizes.querySelectorAll(".size-pill").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        mPrice.textContent = fmtEGP(p.prices[currentSize]);
      });
    });
    productModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closePModal() {
    productModal.hidden = true;
    document.body.style.overflow = "";
  }
  closeProductModal.addEventListener("click", closePModal);
  productModal.querySelector(".modal-backdrop").addEventListener("click", closePModal);

  mAddBtn.addEventListener("click", () => {
    if (currentProduct) addToCart(currentProduct.id, currentSize, 1);
    closePModal();
  });

  function openCart() {
    cartOverlay.hidden = false;
    requestAnimationFrame(() => cartPanel.classList.add("open"));
    document.body.style.overflow = "hidden";
  }
  function closeCartFn() {
    cartPanel.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { cartOverlay.hidden = true; }, 300);
  }

  document.getElementById("cartBtn").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCartFn);
  cartOverlay.addEventListener("click", closeCartFn);

  function addToCart(productId, size, qty) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(c => c.id === productId && c.size === size);
    if (existing) existing.qty += qty;
    else cart.push({ id: productId, size, qty, price: product.prices[size], name: product.name });
    saveCart(cart);
    renderCart();
    toast("تمت الإضافة إلى الحقيبة");
    openCart();
  }

  function updateQty(idx, delta) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart(cart);
    renderCart();
  }
  function removeItem(idx) {
    cart.splice(idx, 1);
    saveCart(cart);
    renderCart();
  }

  function cartTotals() {
    const count = cart.reduce((s,c) => s + c.qty, 0);
    const total = cart.reduce((s,c) => s + c.qty * c.price, 0);
    return { count, total };
  }

  function renderCart() {
    const { count, total } = cartTotals();
    cartCount.textContent = count;
    cartCountLabel.textContent = count + " عنصر";
    cartTotalEl.textContent = fmtEGP(total);
    document.getElementById("checkoutTotal").textContent = fmtEGP(total);

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p class="cart-empty">حقيبتك فارغة حالياً</p>`;
      smartReco.hidden = true;
      return;
    }

    cartItemsEl.innerHTML = cart.map((c, i) => {
      const p = products.find(x => x.id === c.id);
      return `
        <div class="cart-item">
          <img src="${p ? p.img : ''}" alt="${c.name}" />
          <div class="ci-body">
            <div class="ci-name">${c.name}</div>
            <div class="ci-meta">${c.size} مل</div>
            <div class="ci-foot">
              <span class="ci-price">${fmtEGP(c.price * c.qty)}</span>
              <div class="qty-controls">
                <button class="qty-btn" data-minus="${i}">−</button>
                <span class="qty-num">${c.qty}</span>
                <button class="qty-btn" data-plus="${i}">+</button>
              </div>
            </div>
          </div>
          <button class="ci-remove" data-remove="${i}" aria-label="حذف">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
      `;
    }).join("");

    cartItemsEl.querySelectorAll("[data-plus]").forEach(b => b.addEventListener("click", () => updateQty(+b.dataset.plus, +1)));
    cartItemsEl.querySelectorAll("[data-minus]").forEach(b => b.addEventListener("click", () => updateQty(+b.dataset.minus, -1)));
    cartItemsEl.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => removeItem(+b.dataset.remove)));

    renderSmartReco();
  }

  function renderSmartReco() {
    const cartCat = new Set(cart.map(c => {
      const p = products.find(x => x.id === c.id);
      return p ? p.cat : null;
    }));
    let suggestion = products.find(p => p.active && !cart.some(c => c.id === p.id) && !cartCat.has(p.cat));
    if (!suggestion) suggestion = products.find(p => p.active && !cart.some(c => c.id === p.id));
    if (!suggestion) { smartReco.hidden = true; return; }
    smartReco.hidden = false;
    const defaultSize = Object.keys(suggestion.prices)[0];
    smartRecoContent.innerHTML = `
      <img src="${suggestion.img}" alt="${suggestion.name}" />
      <div class="rc-body">
        <div class="rc-name">${suggestion.name}</div>
        <div class="rc-price">${fmtEGP(suggestion.prices[defaultSize])} · ${defaultSize} مل</div>
      </div>
      <button class="rc-add" data-reco-add="${suggestion.id}" aria-label="إضافة">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
      </button>
    `;
    smartRecoContent.querySelector("[data-reco-add]").addEventListener("click", () => {
      addToCart(suggestion.id, defaultSize, 1);
    });
  }

  const checkoutModal = document.getElementById("checkoutModal");
  const closeCheckout = document.getElementById("closeCheckout");
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) { toast("حقيبتك فارغة"); return; }
    closeCartFn();
    setTimeout(() => { checkoutModal.hidden = false; }, 200);
  });
  closeCheckout.addEventListener("click", () => { checkoutModal.hidden = true; });
  checkoutModal.querySelector(".modal-backdrop").addEventListener("click", () => { checkoutModal.hidden = true; });

  document.getElementById("orderForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const order = {
      id: uid(),
      date: new Date().toISOString(),
      name: fd.get("name").trim(),
      phone: fd.get("phone").trim(),
      area: fd.get("area"),
      address: fd.get("address").trim(),
      items: cart.map(c => ({ id: c.id, name: c.name, size: c.size, qty: c.qty, price: c.price })),
      total: cartTotals().total
    };

    saveOrder(order);

    const lines = [
      `*طلب جديد من عطور أصفهان*`,
      `-----------------------------`,
      `الاسم: ${order.name}`,
      `الموبايل: ${order.phone}`,
      `المنطقة: ${order.area}`,
      `العنوان: ${order.address}`,
      `-----------------------------`,
      ...order.items.map(i => `• ${i.name} — ${i.size} مل × ${i.qty} = ${i.price * i.qty} ج.م`),
      `-----------------------------`,
      `*الإجمالي: ${order.total} ج.م*`
    ];

    const url = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank");

    cart = [];
    saveCart(cart);
    renderCart();
    checkoutModal.hidden = true;
    e.target.reset();
    toast("تم حفظ طلبك وإرساله");
  });

  renderGrid();
  renderCart();
}

function initAdmin() {
  if (!document.getElementById("adminRoot")) return;

  const loginScreen = document.getElementById("loginScreen");
  const dashboard = document.getElementById("dashboard");
  const pwInput = document.getElementById("pwInput");
  const pwError = document.getElementById("pwError");
  const loginBtn = document.getElementById("loginBtn");
  const adminPw = localStorage.getItem(LS_ADMIN_PW) || "1234";

  function tryLogin() {
    if (pwInput.value === adminPw) {
      loginScreen.hidden = true;
      dashboard.hidden = false;
      initDashboard();
    } else {
      pwError.hidden = false;
      pwInput.value = "";
    }
  }
  loginBtn.addEventListener("click", tryLogin);
  pwInput.addEventListener("keydown", e => { if (e.key === "Enter") tryLogin(); });

  function initDashboard() {
    let products = loadProducts();
    let orders = loadOrders();

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((s,o) => s + o.total, 0);
    const aov = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;

    const sizeCount = { "30": 0, "50": 0, "100": 0 };
    orders.forEach(o => o.items.forEach(i => {
      if (sizeCount[i.size] !== undefined) sizeCount[i.size] += i.qty;
    }));
    let topSize = "—", topSizeCount = 0;
    Object.entries(sizeCount).forEach(([s,n]) => {
      if (n > topSizeCount) { topSizeCount = n; topSize = s + " مل"; }
    });

    setText("kpiOrders", totalOrders);
    setText("kpiRevenue", fmtEGP(totalRevenue));
    setText("kpiAOV", fmtEGP(aov));
    setText("kpiSize", topSize);

    renderCharts(orders, products);
    renderTable();

    const form = document.getElementById("addProductForm");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(form);
      const newP = {
        id: "p_" + Date.now(),
        name: fd.get("name").trim(),
        cat: fd.get("cat"),
        catLabel: catLabelOf(fd.get("cat")),
        notes: fd.get("notes").trim() || "—",
        notesObj: { top: "—", heart: "—", base: "—" },
        strength: 80, strengthLabel: "ثبات قوي",
        img: fd.get("img").trim(),
        prices: {
          "30": +fd.get("p30") || 0,
          "50": +fd.get("p50") || 0,
          "100": +fd.get("p100") || 0
        },
        active: true
      };
      products.push(newP);
      saveProducts(products);
      form.reset();
      renderTable();
      toast("تمت إضافة المنتج");
    });

    function catLabelOf(cat) {
      return { men: "عطور رجالي", women: "عطور حريمي", gulf: "إصدارات الخليج", bakhoor: "بخور ومباخر" }[cat] || cat;
    }

    function renderTable() {
      const tbody = document.getElementById("productsTbody");
      tbody.innerHTML = products.map(p => `
        <tr data-id="${p.id}">
          <td><img src="${p.img}" alt="" style="width:44px;height:44px;border-radius:8px;object-fit:cover" /></td>
          <td>${p.name}</td>
          <td>${p.catLabel}</td>
          <td>${p.prices["30"]}</td>
          <td>${p.prices["50"]}</td>
          <td>${p.prices["100"]}</td>
          <td>
            <button class="tbl-btn" data-toggle="${p.id}">${p.active ? "نشط" : "مخفي"}</button>
          </td>
          <td>
            <button class="tbl-btn danger" data-del="${p.id}">حذف</button>
          </td>
        </tr>
      `).join("");

      tbody.querySelectorAll("[data-toggle]").forEach(b => {
        b.addEventListener("click", () => {
          const p = products.find(x => x.id === b.dataset.toggle);
          p.active = !p.active;
          saveProducts(products);
          renderTable();
        });
      });
      tbody.querySelectorAll("[data-del]").forEach(b => {
        b.addEventListener("click", () => {
          if (!confirm("تأكيد الحذف؟")) return;
          products = products.filter(x => x.id !== b.dataset.del);
          saveProducts(products);
          renderTable();
        });
      });
    }
    renderForecast(orders);
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function renderCharts(orders, products) {
    if (typeof Chart === "undefined") return;

    const catTotals = { men:0, women:0, gulf:0, bakhoor:0 };
    orders.forEach(o => o.items.forEach(i => {
      const p = products.find(x => x.id === i.id);
      if (p && catTotals[p.cat] !== undefined) catTotals[p.cat] += i.qty * i.price;
    }));

    const ctx1 = document.getElementById("chartCategories");
    if (ctx1) {
      new Chart(ctx1, {
        type: "doughnut",
        data: {
          labels: ["رجالي", "حريمي", "خليجي", "بخور"],
          datasets: [{
            data: [catTotals.men, catTotals.women, catTotals.gulf, catTotals.bakhoor],
            backgroundColor: ["#C5A059","#a8843e","#DFBE7D","#8a6b2e"],
            borderColor: "#111",
            borderWidth: 2
          }]
        },
        options: {
          plugins: { legend: { labels: { color: "#ccc", font: { family: "Readex Pro" } } } }
        }
      });
    }

    const areas = ["السنبلاوين المدينة","طماي الزهايرة","ديو الوسطى","المقاطعة","شبرا سندي","قرى أخرى"];
    const areaCounts = areas.map(a => orders.filter(o => o.area === a).length);
    const ctx2 = document.getElementById("chartAreas");
    if (ctx2) {
      new Chart(ctx2, {
        type: "bar",
        data: {
          labels: areas,
          datasets: [{
            label: "عدد الطلبات",
            data: areaCounts,
            backgroundColor: "#C5A059",
            borderRadius: 6
          }]
        },
        options: {
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: "#aaa" }, grid: { color: "rgba(255,255,255,.05)" } },
            y: { ticks: { color: "#aaa" }, grid: { color: "rgba(255,255,255,.05)" }, beginAtZero: true }
          }
        }
      });
    }
  }

  function renderForecast(orders) {
    const box = document.getElementById("forecastBox");
    if (!box) return;
    if (orders.length === 0) {
      box.innerHTML = `<p class="muted">لا توجد بيانات كافية للتنبؤ بعد. سيظهر التنبؤ بعد أول طلب.</p>`;
      return;
    }
    const sizeTotals = { "30":0, "50":0, "100":0 };
    orders.forEach(o => o.items.forEach(i => { if (sizeTotals[i.size]!==undefined) sizeTotals[i.size]+=i.qty; }));
    const sorted = Object.entries(sizeTotals).sort((a,b)=>b[1]-a[1]);
    const top = sorted[0];

    const itemTotals = {};
    orders.forEach(o => o.items.forEach(i => {
      itemTotals[i.name] = (itemTotals[i.name]||0) + i.qty;
    }));
    const topItem = Object.entries(itemTotals).sort((a,b)=>b[1]-a[1])[0];

    box.innerHTML = `
      <p>الحجم الأكثر طلباً: <strong>${top[0]} مل</strong> (${top[1]} قطعة)</p>
      <p>المنتج الأعلى مبيعاً: <strong>${topItem ? topItem[0] : "—"}</strong></p>
      <p class="muted">التوصية: جهّز مخزون إضافي من الزجاجات بحجم ${top[0]} مل والزيوت الخام للمنتج "${topItem ? topItem[0] : ""}" قبل نفاده.</p>
    `;
  }
}

/* ============================================================
   SMART FRAGRANCE ADVISOR
   ============================================================ */
function initAdvisor() {
  const advisorBtn = document.getElementById("smartAdvisorBtn");
  const advisorModal = document.getElementById("advisorModal");
  const closeAdvisor = document.getElementById("closeAdvisor");
  
  if (!advisorBtn) return;

  const step1 = document.getElementById("advisorStep1");
  const step2 = document.getElementById("advisorStep2");
  const resultBox = document.getElementById("advisorResult");
  
  let userType = "";
  let userOccasion = "";
  let recommendedProduct = null;

  advisorBtn.addEventListener("click", () => {
    advisorModal.hidden = false;
    step1.hidden = false;
    step2.hidden = true;
    resultBox.hidden = true;
    userType = "";
    userOccasion = "";
  });

  closeAdvisor.addEventListener("click", () => advisorModal.hidden = true);
  advisorModal.querySelector(".modal-backdrop").addEventListener("click", () => advisorModal.hidden = true);

  step1.querySelectorAll(".advisor-opt").forEach(btn => {
    btn.addEventListener("click", (e) => {
      userType = e.target.dataset.type;
      step1.hidden = true;
      step2.hidden = false;
    });
  });

  step2.querySelectorAll(".advisor-opt").forEach(btn => {
    btn.addEventListener("click", (e) => {
      userOccasion = e.target.dataset.occasion;
      step2.hidden = true;
      calculateResult();
    });
  });

  function calculateResult() {
    const products = loadProducts();
    let pool = products.filter(p => p.active);

    if (userType === "fresh") {
      recommendedProduct = pool.find(p => p.cat === "men" && (p.id === "p3" || p.id === "p5")) || pool[0];
    } else if (userType === "dark") {
      recommendedProduct = pool.find(p => p.cat === "men" && (p.id === "p1" || p.id === "p4")) || pool[1];
    } else if (userType === "sweet") {
      recommendedProduct = pool.find(p => p.cat === "women" || p.cat === "gulf") || pool[2];
    }
    
    if (!recommendedProduct) recommendedProduct = pool[0];

    document.getElementById("advisorImg").src = recommendedProduct.img;
    document.getElementById("advisorName").textContent = recommendedProduct.name;
    document.getElementById("advisorPrice").textContent = fmtEGP(recommendedProduct.prices["50"] || recommendedProduct.prices["30"]);
    resultBox.hidden = false;
  }

  document.getElementById("advisorAddBtn").addEventListener("click", () => {
    if (!recommendedProduct) return;
    advisorModal.hidden = true;
    const defaultSize = recommendedProduct.prices["50"] ? "50" : Object.keys(recommendedProduct.prices)[0];
    addToCart(recommendedProduct.id, defaultSize, 1);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initStore();
  initAdmin();
  initAdvisor();
});