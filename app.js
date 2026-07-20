
/* ============================================================
   DBC PIZZA — DATA & APP LOGIC
   ============================================================ */
import { saveOrder } from "./orders.js";

(function(){
  "use strict";

  /* ---------- MENU DATA (from restaurant's printed menu) ---------- */
  const ULTIMATE_SIZES = [
    {label:"Regular", price:1450},
    {label:"Medium", price:1950},
    {label:"Large", price:2450},
    {label:"X-Large", price:2990}
  ];
  const LEGEND_SIZES = [
    {label:"Regular", price:1150},
    {label:"Medium", price:1550},
    {label:"Large", price:1950},
    {label:"X-Large", price:2490}
  ];

  const CATEGORIES = [
    {id:"ultimates", name:"Ultimates Pizza"},
    {id:"legends", name:"Legends Pizza"},
    {id:"10inch", name:"10 Inch Pizza"},
    {id:"specialty", name:"Specialty Pizza"}
  ];

  const PRODUCTS = [
    // ---- Ultimates ----
    {id:"u1", name:"Ultimate Supreme", category:"ultimates", signature:false,
      desc:"Pepperoni, chicken fajita, Italian sausage, mushrooms, onions, green peppers, olives & extra cheese.",
      image:"https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: ULTIMATE_SIZES},
    {id:"u2", name:"Ultimate Cheese Lovers", category:"ultimates", signature:true,
      desc:"Loaded with mozzarella, cheddar, parmesan, feta & a creamy cheese blend for true cheese lovers.",
      image:"https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: ULTIMATE_SIZES},
    {id:"u3", name:"Ultimate Chicken Supreme", category:"ultimates", signature:true,
      desc:"Grilled chicken, chicken fajita, onions, green peppers, mushrooms & cheese on our special sauce.",
      image:"https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: ULTIMATE_SIZES},
    {id:"u4", name:"Ultimate Italiano", category:"ultimates", signature:false,
      desc:"Italian sausage, pepperoni, mushrooms, black olives, onions & mozzarella cheese.",
      image:"https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: ULTIMATE_SIZES},
    {id:"u5", name:"Ultimate Mix Veg", category:"ultimates", signature:false,
      desc:"Mushrooms, black olives, onions, green peppers, tomatoes, sweet corn, jalapenos & mozzarella cheese.",
      image:"https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: ULTIMATE_SIZES},
    {id:"u6", name:"Ultimate Tikka", category:"ultimates", signature:false,
      desc:"Chicken tikka, onions, green peppers, tomatoes, jalapenos & our creamy tikka sauce.",
      image:"https://images.pexels.com/photos/2619970/pexels-photo-2619970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: ULTIMATE_SIZES},
    {id:"u7", name:"Ultimate BBQ Chicken", category:"ultimates", signature:false,
      desc:"BBQ chicken, onions, green peppers & mozzarella cheese on a smoky BBQ sauce.",
      image:"https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: ULTIMATE_SIZES},
    {id:"u8", name:"Ultimate Fajita", category:"ultimates", signature:false,
      desc:"Chicken fajita, onions, green peppers, jalapenos & mozzarella cheese.",
      image:"https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: ULTIMATE_SIZES},

    // ---- Legends ----
    {id:"l1", name:"Chicken Tikka", category:"legends", signature:false,
      desc:"Chicken tikka, onions, green peppers & mozzarella cheese.",
      image:"https://images.pexels.com/photos/2619970/pexels-photo-2619970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: LEGEND_SIZES},
    {id:"l2", name:"Chicken Fajita", category:"legends", signature:false,
      desc:"Chicken fajita, onions, green peppers & mozzarella cheese.",
      image:"https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: LEGEND_SIZES},
    {id:"l3", name:"Chicken Supreme", category:"legends", signature:true,
      desc:"Chicken, mushrooms, onions, green peppers & mozzarella cheese.",
      image:"https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: LEGEND_SIZES},
    {id:"l4", name:"Veggie Supreme", category:"legends", signature:false,
      desc:"Mushrooms, onions, green peppers, tomatoes, sweet corn & black olives with mozzarella cheese.",
      image:"https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: LEGEND_SIZES},
    {id:"l5", name:"Hot & Spicy", category:"legends", signature:false,
      desc:"Chicken, onions, green peppers, jalapenos & hot sauce with mozzarella cheese.",
      image:"https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: LEGEND_SIZES},
    {id:"l6", name:"Pepperoni", category:"legends", signature:false,
      desc:"Classic pepperoni slices layered generously with mozzarella cheese.",
      image:"https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: LEGEND_SIZES},
    {id:"l7", name:"BBQ Chicken", category:"legends", signature:false,
      desc:"BBQ chicken, onions, green peppers & mozzarella cheese.",
      image:"https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: LEGEND_SIZES},
    {id:"l8", name:"Margherita", category:"legends", signature:false,
      desc:"Classic mozzarella cheese with our special tomato sauce.",
      image:"https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes: LEGEND_SIZES},

    // ---- 10 Inch ----
    {id:"t1", name:"Cheese Pizza (10\")", category:"10inch", signature:false,
      desc:"Classic melted mozzarella cheese on our signature tomato sauce — a personal 10-inch pizza.",
      image:"https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes:[{label:"10 Inch", price:950}]},
    {id:"t2", name:"Chicken Fajita (10\")", category:"10inch", signature:false,
      desc:"Chicken fajita, onions & green peppers on a personal 10-inch pizza.",
      image:"https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes:[{label:"10 Inch", price:1150}]},

    // ---- Specialty ----
    {id:"s1", name:"Cheesy Nuggets Jal Pizza", category:"specialty", signature:true,
      desc:"Crispy chicken nuggets, jalapenos & extra cheese layered on our special sauce.",
      image:"https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes:[{label:"Regular", price:1750},{label:"Large", price:2250},{label:"Party (21\")", price:3250}]},
    {id:"s2", name:"Choco Crown Dessert Pizza", category:"specialty", signature:true,
      desc:"A sweet dough crown filled with chocolate spread, Cadbury chocolate & crunchy nuts.",
      image:"https://images.pexels.com/photos/34077096/pexels-photo-34077096.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700",
      sizes:[{label:"Regular", price:1650},{label:"Large", price:2150},{label:"Party (21\")", price:3150}]}
  ];

  const DIPS = [
    {id:"d1", name:"Ranch Sauce", price:100},
    {id:"d2", name:"Garlic Mayo", price:100},
    {id:"d3", name:"Chipotle Sauce", price:100}
  ];

  const DELIVERY_FEE = 200;
  const FREE_DELIVERY_THRESHOLD = 2500;
  const CART_KEY = "dbc_cart_v1";

  const fmt = (n) => "Rs. " + Number(n).toLocaleString("en-PK");

  /* ---------- STATE ---------- */
  let cart = loadCart();
  let activeCategory = "all";
  let currentDetailProduct = null;
  let detailSelectedSize = null;
  let detailQty = 1;

  function loadCart(){
    try{
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    }catch(e){ return []; }
  }
  function saveCart(){
    try{ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }catch(e){}
  }

  /* ---------- TOAST ---------- */
  function showToast(msg, isError){
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast" + (isError ? " error" : "");
    toast.innerHTML = (isError ? "⚠️ " : "✅ ") + msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = ".25s";
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  /* ---------- RENDER: CATEGORY FILTER ---------- */
  function renderCategoryFilter(){
    const wrap = document.getElementById("categoryFilter");
    let html = '<button class="filter-btn active" data-category="all">All Pizzas</button>';
    CATEGORIES.forEach(cat => {
      html += `<button class="filter-btn" data-category="${cat.id}">${cat.name}</button>`;
    });
    wrap.innerHTML = html;
    wrap.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        wrap.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderMenuGrid();
      });
    });
  }

  /* ---------- RENDER: MENU GRID ---------- */
  function categoryName(catId){
    const c = CATEGORIES.find(c => c.id === catId);
    return c ? c.name : catId;
  }

  function renderMenuGrid(){
    const grid = document.getElementById("menuGrid");
    const items = activeCategory === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
    if(!items.length){
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#948575;">No items in this category yet.</p>';
      return;
    }
    grid.innerHTML = items.map(p => {
      const minPrice = Math.min(...p.sizes.map(s => s.price));
      return `
      <article class="product-card" data-id="${p.id}">
        <div class="product-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${p.signature ? '<span class="product-badge">Signature</span>' : ''}
          <span class="product-cat-chip">${categoryName(p.category)}</span>
        </div>
        <div class="product-body">
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-footer">
            <div class="product-price">${fmt(minPrice)}<small>Starting price</small></div>
            <button class="details-btn" data-open-detail="${p.id}">
              View Details
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </div>
        </div>
      </article>`;
    }).join("");

    grid.querySelectorAll("[data-open-detail]").forEach(btn => {
      btn.addEventListener("click", () => openDetail(btn.dataset.openDetail));
    });
  }

  /* ---------- RENDER: DIPS ---------- */
  function renderDips(){
    const wrap = document.getElementById("dipsGrid");
    wrap.innerHTML = DIPS.map(d => `
      <div class="dip-card">
        <div>
          <div class="dip-name">${d.name}</div>
          <div class="dip-price">${fmt(d.price)}</div>
        </div>
        <button class="dip-add" data-dip="${d.id}" aria-label="Add ${d.name}">+</button>
      </div>
    `).join("");
    wrap.querySelectorAll("[data-dip]").forEach(btn => {
      btn.addEventListener("click", () => {
        const dip = DIPS.find(d => d.id === btn.dataset.dip);
        addToCart({
          productId: dip.id,
          name: dip.name,
          image: null,
          size: "Add-on",
          price: dip.price,
          qty: 1
        });
        showToast(dip.name + " added to cart");
      });
    });
  }

  /* ---------- CART LOGIC ---------- */
  function cartKeyFor(productId, size){ return productId + "::" + size; }

  function addToCart({productId, name, image, size, price, qty}){
    const key = cartKeyFor(productId, size);
    const existing = cart.find(i => i.key === key);
    if(existing){
      existing.qty += qty;
    }else{
      cart.push({ key, productId, name, image, size, price, qty });
    }
    saveCart();
    renderCart();
  }

  function updateCartQty(key, delta){
    const item = cart.find(i => i.key === key);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0){
      cart = cart.filter(i => i.key !== key);
    }
    saveCart();
    renderCart();
  }

  function removeFromCart(key){
    cart = cart.filter(i => i.key !== key);
    saveCart();
    renderCart();
  }

  function cartSubtotal(){
    return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  }
  function cartCount(){
    return cart.reduce((sum, i) => sum + i.qty, 0);
  }
  function deliveryFeeFor(subtotal){
    return subtotal === 0 ? 0 : (subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE);
  }

  function renderCart(){
    document.getElementById("cartCount").textContent = cartCount();
    const itemsWrap = document.getElementById("cartItems");
    const footer = document.getElementById("cartFooter");

    if(!cart.length){
      itemsWrap.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🛒</div>
          <h4>Your cart is empty</h4>
          <p>Add some delicious pizzas to get started!</p>
        </div>`;
      footer.style.display = "none";
      return;
    }
    footer.style.display = "block";

    itemsWrap.innerHTML = cart.map(i => `
      <div class="cart-item" data-key="${i.key}">
        ${i.image ? `<img src="${i.image}" alt="${i.name}" />` : `<div style="width:64px;height:64px;border-radius:10px;background:var(--crust);display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0;">🥫</div>`}
        <div class="cart-item-body">
          <h5>${i.name}</h5>
          <small>${i.size}</small>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button type="button" data-qty-minus="${i.key}" aria-label="Decrease">−</button>
              <span>${i.qty}</span>
              <button type="button" data-qty-plus="${i.key}" aria-label="Increase">+</button>
            </div>
            <span class="cart-item-price">${fmt(i.price * i.qty)}</span>
          </div>
          <a href="#" class="item-remove" data-remove="${i.key}">Remove</a>
        </div>
      </div>
    `).join("");

    const subtotal = cartSubtotal();
    const delivery = deliveryFeeFor(subtotal);
    document.getElementById("cartSubtotal").textContent = fmt(subtotal);
    document.getElementById("cartDelivery").textContent = delivery === 0 ? "Free" : fmt(delivery);
    document.getElementById("cartTotal").textContent = fmt(subtotal + delivery);

    itemsWrap.querySelectorAll("[data-qty-minus]").forEach(b => b.addEventListener("click", () => updateCartQty(b.dataset.qtyMinus, -1)));
    itemsWrap.querySelectorAll("[data-qty-plus]").forEach(b => b.addEventListener("click", () => updateCartQty(b.dataset.qtyPlus, 1)));
    itemsWrap.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", (e) => {
      e.preventDefault();
      removeFromCart(b.dataset.remove);
    }));
  }

  /* ---------- CART SIDEBAR TOGGLE ---------- */
  function openCart(){
    document.getElementById("cartSidebar").classList.add("show");
    document.getElementById("cartOverlay").classList.add("show");
    document.getElementById("cartSidebar").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeCart(){
    document.getElementById("cartSidebar").classList.remove("show");
    document.getElementById("cartOverlay").classList.remove("show");
    document.getElementById("cartSidebar").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ---------- PRODUCT DETAIL MODAL ---------- */
  function openDetail(productId){
    const p = PRODUCTS.find(x => x.id === productId);
    if(!p) return;
    currentDetailProduct = p;
    detailSelectedSize = p.sizes[0];
    detailQty = 1;

    document.getElementById("detailImg").src = p.image;
    document.getElementById("detailImg").alt = p.name;
    document.getElementById("detailTitle").textContent = p.name;
    document.getElementById("detailDesc").textContent = p.desc;
    document.getElementById("detailBadges").innerHTML =
      (p.signature ? '<span class="detail-badge badge-signature">Signature</span>' : '') +
      `<span class="detail-badge badge-cat">${categoryName(p.category)}</span>`;

    const sizesWrap = document.getElementById("detailSizes");
    sizesWrap.innerHTML = p.sizes.map((s, idx) => `
      <div class="size-option">
        <input type="radio" name="detailSize" id="size-${idx}" value="${idx}" ${idx === 0 ? "checked" : ""} />
        <label for="size-${idx}"><strong>${s.label}</strong><span>${fmt(s.price)}</span></label>
      </div>
    `).join("");
    sizesWrap.querySelectorAll('input[name="detailSize"]').forEach(input => {
      input.addEventListener("change", () => {
        detailSelectedSize = p.sizes[parseInt(input.value, 10)];
        updateDetailTotal();
      });
    });

    document.getElementById("detailQtyValue").textContent = detailQty;
    updateDetailTotal();

    document.getElementById("detailModal").classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function updateDetailTotal(){
    const total = (detailSelectedSize ? detailSelectedSize.price : 0) * detailQty;
    document.getElementById("detailTotalPrice").textContent = fmt(total);
  }

  function closeDetail(){
    document.getElementById("detailModal").classList.remove("show");
    document.body.style.overflow = "";
    currentDetailProduct = null;
  }

  function addCurrentDetailToCart(){
    if(!currentDetailProduct || !detailSelectedSize) return;
    console.log(currentDetailProduct);
console.log(detailSelectedSize);
    addToCart({
      productId: currentDetailProduct.id,
      name: currentDetailProduct.name,
      image: currentDetailProduct.image,
      size: detailSelectedSize.label,
      price: detailSelectedSize.price,
      qty: detailQty
    });
  }

  /* ---------- CHECKOUT MODAL ---------- */
  function openCheckout(){
    if(!cart.length){
      showToast("Your cart is empty — add a pizza first!", true);
      return;
    }
    const itemsWrap = document.getElementById("checkoutItems");
    itemsWrap.innerHTML = cart.map(i => `
      <div class="checkout-line"><span>${i.qty} × ${i.name} (${i.size})</span><span>${fmt(i.price * i.qty)}</span></div>
    `).join("");
    const subtotal = cartSubtotal();
    const delivery = deliveryFeeFor(subtotal);
    document.getElementById("checkoutSubtotal").textContent = fmt(subtotal);
    document.getElementById("checkoutDeliveryFee").textContent = delivery === 0 ? "Free" : fmt(delivery);
    document.getElementById("checkoutTotal").textContent = fmt(subtotal + delivery);

    closeCart();
    closeDetail();
    document.getElementById("checkoutModal").classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeCheckout(){
    document.getElementById("checkoutModal").classList.remove("show");
    document.body.style.overflow = "";
  }

  async function handleCheckoutSubmit(e){
    e.preventDefault();
    const submitBtn = document.getElementById("checkoutSubmitBtn");
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const address = document.getElementById("custAddress").value.trim();

    if(!name || !phone || !address){
      showToast("Please fill in all required fields", true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Placing order...";

    const orderId = await saveOrder(name, phone, address, cart);

    if (!orderId) {
      showToast("Firebase is not connected yet. Add your real Firebase keys in firebase-config.js.", true);
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Place Order <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
      return;
    }

    document.getElementById("successName").textContent = name;
    document.getElementById("successOrderId").textContent = `#${orderId.slice(0, 8).toUpperCase()}`;

    cart = [];
    saveCart();
    renderCart();

    document.getElementById("checkoutForm").reset();
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Place Order <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

    closeCheckout();
    document.getElementById("successModal").classList.add("show");
  }

  function closeSuccess(){
    document.getElementById("successModal").classList.remove("show");
    document.body.style.overflow = "";
  }

  /* ---------- NAV / MOBILE MENU ---------- */
  function setupNav(){
    const navLinks = document.getElementById("navLinks");
    const toggle = document.getElementById("menuToggle");
    toggle.addEventListener("click", () => navLinks.classList.toggle("show"));
    navLinks.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        navLinks.classList.remove("show");
      });
    });
  }

  /* ---------- GLOBAL EVENT WIRING ---------- */
  function setupEvents(){
    document.getElementById("cartBtn").addEventListener("click", openCart);
    document.getElementById("cartClose").addEventListener("click", closeCart);
    document.getElementById("cartOverlay").addEventListener("click", closeCart);
    document.getElementById("checkoutBtn").addEventListener("click", openCheckout);

    document.getElementById("detailClose").addEventListener("click", closeDetail);
    document.getElementById("detailModal").addEventListener("click", (e) => {
      if(e.target.id === "detailModal") closeDetail();
    });
    document.getElementById("detailQtyMinus").addEventListener("click", () => {
      if(detailQty > 1){ detailQty--; document.getElementById("detailQtyValue").textContent = detailQty; updateDetailTotal(); }
    });
    document.getElementById("detailQtyPlus").addEventListener("click", () => {
      detailQty++; document.getElementById("detailQtyValue").textContent = detailQty; updateDetailTotal();
    });
    document.getElementById("detailAddCart").addEventListener("click", () => {
      addCurrentDetailToCart();
      showToast(currentDetailProduct.name + " added to cart");
      closeDetail();
      openCart();
    });
    document.getElementById("detailPlaceOrder").addEventListener("click", () => {
      addCurrentDetailToCart();
      openCheckout();
    });

    document.getElementById("checkoutClose").addEventListener("click", closeCheckout);
    document.getElementById("checkoutModal").addEventListener("click", (e) => {
      if(e.target.id === "checkoutModal") closeCheckout();
    });
    document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

    document.getElementById("successCloseBtn").addEventListener("click", closeSuccess);
    document.getElementById("successModal").addEventListener("click", (e) => {
      if(e.target.id === "successModal") closeSuccess();
    });

    document.addEventListener("keydown", (e) => {
      if(e.key === "Escape"){
        closeDetail();
        closeCheckout();
        closeCart();
        closeSuccess();
      }
    });

    // Active nav link on scroll
    const sections = ["home","menu","about","contact"].map(id => document.getElementById(id)).filter(Boolean);
    window.addEventListener("scroll", () => {
      let current = "home";
      sections.forEach(sec => {
        if(window.scrollY >= sec.offsetTop - 140) current = sec.id;
      });
      document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
      });
    });
  }

  /* ---------- INIT ---------- */
  function init(){
    renderCategoryFilter();
    renderMenuGrid();
    renderDips();
    renderCart();
    setupNav();
    setupEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();


