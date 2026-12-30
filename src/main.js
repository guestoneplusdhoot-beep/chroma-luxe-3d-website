import { nailProducts, makeupProducts } from './products.js';
import { initTurntable360 } from './turntable360.js';
import { initScrollSequence } from './scrollSequence.js';

const allProducts = [...nailProducts, ...makeupProducts];
let activeShade = nailProducts[0];
let nailFilter = 'All';
let makeupFilter = 'All';
let bag = JSON.parse(localStorage.getItem('chroma_luxe_bag') || '[]');
let bottleApi = null;
let capOpened = false;
let autoRotate = true;
let photoMode = false;

function toast(msg) {
  const wrap = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2600);
}

function hexToRgbTuple(hex) {
  const c = hex.replace('#', '');
  const n = parseInt(c, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

function setActiveShade(shade, scrollTo3D = false) {
  activeShade = shade;
  document.documentElement.style.setProperty('--accent', shade.c3);
  document.documentElement.style.setProperty('--accent-rgb', hexToRgbTuple(shade.c3));

  document.getElementById('hud-shade-label').textContent = `${shade.code} · ${shade.name}`;
  document.getElementById('panel-category').textContent = shade.category;
  document.getElementById('panel-name').textContent = shade.name;
  document.getElementById('panel-rating').textContent = `★ ${shade.rating}`;
  document.getElementById('panel-reviews').textContent = `(${shade.reviews} verified ratings)`;
  document.getElementById('panel-price').textContent = `₹${shade.price}`;
  document.getElementById('panel-mrp').textContent = `₹${shade.mrp}`;
  document.getElementById('panel-discount').textContent = shade.discount;
  document.getElementById('panel-desc').textContent = shade.desc;

  document.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.id === shade.id);
  });

  if (bottleApi) bottleApi.setShade(shade);
  if (scrollTo3D) {
    document.getElementById('studio-3d').scrollIntoView({ behavior: 'smooth' });
  }
}

function renderSwatches() {
  const grid = document.getElementById('swatch-grid');
  grid.innerHTML = nailProducts
    .map(
      (p) => `
      <button class="swatch-btn ${p.id === activeShade.id ? 'active' : ''}" data-id="${p.id}" title="${p.name}">
        <span class="swatch-orb" style="background:radial-gradient(circle at 32% 28%, ${p.pearl}, ${p.c1} 52%, ${p.c2} 100%);"></span>
        <span class="swatch-code">${p.code}</span>
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shade = nailProducts.find((n) => n.id === btn.dataset.id);
      if (shade) setActiveShade(shade);
    });
  });
}

function productCardHTML(p, isNail = false) {
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="card-media" data-action="quickview" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="card-badge-top">
          <span class="card-cat">${isNail ? p.code : p.category}</span>
          <span class="card-off">${p.discount}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-meta-row">
          <span>${p.category}</span>
          <span class="rating-inline">★ ${p.rating} <span style="color:var(--muted);font-weight:400;">(${p.reviews})</span></span>
        </div>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-price-row">
          <div>
            <span class="card-price">₹${p.price}</span>
            <span class="card-mrp">₹${p.mrp}</span>
          </div>
          <button class="card-add-btn" data-action="add" data-id="${p.id}">Add +</button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalogs() {
  const nails =
    nailFilter === 'All'
      ? nailProducts
      : nailProducts.filter((p) => p.category === nailFilter);
  const nailGrid = document.getElementById('nail-grid');
  nailGrid.innerHTML = nails.map((p) => productCardHTML(p, true)).join('');

  const makeups =
    makeupFilter === 'All'
      ? makeupProducts
      : makeupFilter === 'Complexion'
        ? makeupProducts.filter((p) => p.category === 'Complexion' || p.category === 'Cheek Couture' || p.category === 'Prep & Set')
        : makeupProducts.filter((p) => p.category === makeupFilter);
  const makeupGrid = document.getElementById('makeup-grid');
  makeupGrid.innerHTML = makeups.map((p) => productCardHTML(p, false)).join('');
}

// Bag Logic
function saveBag() {
  localStorage.setItem('chroma_luxe_bag', JSON.stringify(bag));
  renderBag();
}

function addToBag(productId) {
  const p = allProducts.find((x) => x.id === productId);
  if (!p) return;
  const existing = bag.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ id: p.id, qty: 1 });
  }
  saveBag();
  toast(`Added ${p.name} to Bag`);
}

function updateQty(productId, delta) {
  const idx = bag.findIndex((x) => x.id === productId);
  if (idx === -1) return;
  bag[idx].qty += delta;
  if (bag[idx].qty <= 0) bag.splice(idx, 1);
  saveBag();
}

function renderBag() {
  const count = bag.reduce((s, x) => s + x.qty, 0);
  document.getElementById('bag-count').textContent = String(count);

  const list = document.getElementById('bag-items');
  if (bag.length === 0) {
    list.innerHTML = `
      <div style="text-align:center;padding:60px 20px;color:var(--muted);">
        <p class="font-serif" style="font-size:1.5rem;color:var(--text);margin:0 0 8px;">Your bag is empty</p>
        <p style="font-size:0.84rem;margin:0;">Select a chameleon lacquer or makeup couture piece to begin.</p>
      </div>
    `;
    document.getElementById('bag-savings').textContent = '₹0';
    document.getElementById('bag-total').textContent = '₹0';
    return;
  }

  let total = 0;
  let mrpTotal = 0;

  list.innerHTML = bag
    .map((item) => {
      const p = allProducts.find((x) => x.id === item.id);
      if (!p) return '';
      total += p.price * item.qty;
      mrpTotal += p.mrp * item.qty;
      return `
        <div style="display:flex;gap:14px;padding:12px;border-radius:16px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);">
          <img src="${p.image}" alt="${p.name}" style="width:68px;height:84px;object-fit:cover;border-radius:10px;background:#050508;" />
          <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-size:0.86rem;font-weight:600;color:var(--text);">${p.name}</div>
              <div style="font-size:0.72rem;color:var(--gold-light);margin-top:2px;">₹${p.price} <span style="color:var(--muted);text-decoration:line-through;margin-left:4px;">₹${p.mrp}</span></div>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <button class="viewer-chip" style="background:rgba(255,255,255,0.08);padding:4px 10px;" data-bag-dec="${p.id}">−</button>
                <span style="font-size:0.84rem;min-width:18px;text-align:center;">${item.qty}</span>
                <button class="viewer-chip" style="background:rgba(255,255,255,0.08);padding:4px 10px;" data-bag-inc="${p.id}">+</button>
              </div>
              <button class="viewer-chip" style="color:#f87171;" data-bag-rm="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  document.getElementById('bag-savings').textContent = `₹${mrpTotal - total}`;
  document.getElementById('bag-total').textContent = `₹${total}`;
}

function toggleBag(open) {
  document.getElementById('bag-drawer').classList.toggle('open', open);
  document.getElementById('bag-overlay').classList.toggle('open', open);
}

// Quick View Modal
function openQuickView(productId) {
  const p = allProducts.find((x) => x.id === productId);
  if (!p) return;
  const isNail = Boolean(p.code);
  document.getElementById('qv-content').innerHTML = `
    <img class="qv-img" src="${p.image}" alt="${p.name}" />
    <div class="qv-info">
      <div class="eyebrow">${p.category}${isNail ? ' · ' + p.code : ''}</div>
      <h3 class="font-serif" style="font-size:2.3rem;margin:0 0 8px;line-height:1.05;">${p.name}</h3>
      <div style="color:var(--gold-light);font-size:0.84rem;margin-bottom:14px;">★ ${p.rating} <span style="color:var(--muted);">(${p.reviews} verified ratings)</span></div>
      <p style="font-size:0.9rem;line-height:1.65;color:#bcbac9;margin:0 0 18px;">${p.desc}</p>
      <div style="font-size:0.78rem;color:var(--muted);margin-bottom:16px;">Finish: <strong style="color:var(--text);">${p.finish || 'Luxury Couture'}</strong>${p.volume ? ' · ' + p.volume : ''}</div>
      <div class="shade-price-row" style="margin:0 0 22px;">
        <span class="shade-price">₹${p.price}</span>
        <span class="shade-mrp">₹${p.mrp}</span>
        <span class="discount-pill">${p.discount}</span>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn-gold" id="qv-add" style="flex:1;">Add To Bag</button>
        ${isNail ? `<button class="btn-ghost" id="qv-3d">Preview In 3D</button>` : `<button class="btn-ghost" id="qv-inq">Bulk Inquiry</button>`}
      </div>
    </div>
  `;
  document.getElementById('qv-modal').classList.add('open');

  document.getElementById('qv-add').onclick = () => {
    addToBag(p.id);
    document.getElementById('qv-modal').classList.remove('open');
    toggleBag(true);
  };
  const qv3d = document.getElementById('qv-3d');
  if (qv3d) {
    qv3d.onclick = () => {
      document.getElementById('qv-modal').classList.remove('open');
      setActiveShade(p, true);
    };
  }
  const qvInq = document.getElementById('qv-inq');
  if (qvInq) {
    qvInq.onclick = () => {
      document.getElementById('qv-modal').classList.remove('open');
      openInquiry(p.name);
    };
  }
}

// Inquiry Modal
function openInquiry(defaultProduct = 'CHROMA LUXE Full Collection Pitch') {
  document.getElementById('inq-product').value = defaultProduct;
  document.getElementById('inquiry-form-wrap').style.display = 'block';
  document.getElementById('inquiry-success').style.display = 'none';
  document.getElementById('inquiry-modal').classList.add('open');
}

function closeInquiry() {
  document.getElementById('inquiry-modal').classList.remove('open');
}

// Wire everything on load
window.addEventListener('DOMContentLoaded', () => {
  // Header scroll polish
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // 1. Init Scroll-Driven Hero Frame Sequence
  initScrollSequence({
    canvas: document.getElementById('hero-seq-canvas'),
    container: document.getElementById('scroll-stage'),
    progressFill: document.getElementById('hero-progress-fill'),
    progressLabel: document.getElementById('hero-progress-label'),
    loaderBadge: document.getElementById('seq-loader'),
    chapters: Array.from(document.querySelectorAll('.hero-chapter'))
  });

  // 2. Init Real 360° Studio Turntable (Drag-to-Spin Flow Frames + WebGL Chameleon Shader)
  bottleApi = initTurntable360(
    document.getElementById('three-bottle-canvas'),
    activeShade,
    (state) => {
      if (typeof state.autoSpin === 'boolean') {
        autoRotate = state.autoSpin;
        document.getElementById('btn-toggle-rotate').classList.toggle('active', autoRotate);
      }
      if (state.mode === 'spin' && state.opened === false) {
        capOpened = false;
        const capBtn = document.getElementById('btn-toggle-cap');
        capBtn.classList.remove('active');
        capBtn.textContent = 'Open Brush';
      }
    }
  );

  // 3. Render UI
  renderSwatches();
  setActiveShade(activeShade);
  renderCatalogs();
  renderBag();

  // Studio controls
  document.querySelectorAll('[data-light]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-light]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      bottleApi.setLighting(btn.dataset.light);
    });
  });

  document.getElementById('btn-toggle-cap').addEventListener('click', (e) => {
    capOpened = !capOpened;
    photoMode = false;
    document.getElementById('btn-toggle-photo').classList.remove('active');
    e.currentTarget.classList.toggle('active', capOpened);
    e.currentTarget.textContent = capOpened ? 'Close Cap' : 'Open Brush';
    if (capOpened) {
      autoRotate = false;
      document.getElementById('btn-toggle-rotate').classList.remove('active');
    }
    bottleApi.setOpened(capOpened);
  });

  document.getElementById('btn-toggle-photo').addEventListener('click', (e) => {
    photoMode = !photoMode;
    capOpened = false;
    document.getElementById('btn-toggle-cap').classList.remove('active');
    document.getElementById('btn-toggle-cap').textContent = 'Open Brush';
    e.currentTarget.classList.toggle('active', photoMode);
    if (photoMode) {
      autoRotate = false;
      document.getElementById('btn-toggle-rotate').classList.remove('active');
    }
    bottleApi.setPhotoMode(photoMode);
  });

  document.getElementById('btn-toggle-rotate').addEventListener('click', (e) => {
    autoRotate = !autoRotate;
    if (autoRotate) {
      capOpened = false;
      photoMode = false;
      document.getElementById('btn-toggle-cap').classList.remove('active');
      document.getElementById('btn-toggle-cap').textContent = 'Open Brush';
      document.getElementById('btn-toggle-photo').classList.remove('active');
    }
    e.currentTarget.classList.toggle('active', autoRotate);
    bottleApi.setAutoRotate(autoRotate);
  });

  document.getElementById('btn-reset-cam').addEventListener('click', () => {
    capOpened = false;
    photoMode = false;
    autoRotate = true;
    document.getElementById('btn-toggle-cap').classList.remove('active');
    document.getElementById('btn-toggle-cap').textContent = 'Open Brush';
    document.getElementById('btn-toggle-photo').classList.remove('active');
    document.getElementById('btn-toggle-rotate').classList.add('active');
    bottleApi.resetCamera();
  });

  document.getElementById('btn-panel-add').addEventListener('click', () => {
    addToBag(activeShade.id);
    toggleBag(true);
  });

  document.getElementById('btn-panel-inquiry').addEventListener('click', () => {
    openInquiry(`${activeShade.code} — ${activeShade.name}`);
  });

  // Filter pills
  document.querySelectorAll('#nail-filters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#nail-filters .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      nailFilter = btn.dataset.cat;
      renderCatalogs();
    });
  });

  document.querySelectorAll('#makeup-filters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#makeup-filters .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      makeupFilter = btn.dataset.cat;
      renderCatalogs();
    });
  });

  // Delegate catalog clicks
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-action="add"]');
    if (addBtn) {
      addToBag(addBtn.dataset.id);
      return;
    }
    const qvBtn = e.target.closest('[data-action="quickview"]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.id);
      return;
    }
    const incBtn = e.target.closest('[data-bag-inc]');
    if (incBtn) {
      updateQty(incBtn.dataset.bagInc, 1);
      return;
    }
    const decBtn = e.target.closest('[data-bag-dec]');
    if (decBtn) {
      updateQty(decBtn.dataset.bagDec, -1);
      return;
    }
    const rmBtn = e.target.closest('[data-bag-rm]');
    if (rmBtn) {
      bag = bag.filter((x) => x.id !== rmBtn.dataset.bagRm);
      saveBag();
    }
  });

  // Bag open/close/checkout
  document.getElementById('btn-open-bag').addEventListener('click', () => toggleBag(true));
  document.getElementById('btn-close-bag').addEventListener('click', () => toggleBag(false));
  document.getElementById('bag-overlay').addEventListener('click', () => toggleBag(false));
  document.getElementById('btn-checkout').addEventListener('click', () => {
    if (bag.length === 0) {
      toast('Add at least one product first.');
      return;
    }
    const summary = bag
      .map((item) => {
        const p = allProducts.find((x) => x.id === item.id);
        return `${p?.name} ×${item.qty}`;
      })
      .join(', ');
    toggleBag(false);
    openInquiry(`Order Request: ${summary}`);
  });

  // Quick view & Inquiry modals
  document.getElementById('btn-close-qv').addEventListener('click', () => {
    document.getElementById('qv-modal').classList.remove('open');
  });
  document.getElementById('qv-modal').addEventListener('click', (e) => {
    if (e.target.id === 'qv-modal') e.target.classList.remove('open');
  });

  document.getElementById('btn-open-inquiry').addEventListener('click', () => openInquiry());
  document.getElementById('btn-footer-inquiry').addEventListener('click', () => openInquiry('Wholesale & Salon Partnership'));
  document.getElementById('btn-close-inquiry').addEventListener('click', closeInquiry);
  document.getElementById('btn-inq-done').addEventListener('click', closeInquiry);
  document.getElementById('inquiry-modal').addEventListener('click', (e) => {
    if (e.target.id === 'inquiry-modal') closeInquiry();
  });

  document.getElementById('inquiry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const prod = document.getElementById('inq-product').value;
    document.getElementById('inq-confirm-prod').textContent = prod;
    document.getElementById('inquiry-form-wrap').style.display = 'none';
    document.getElementById('inquiry-success').style.display = 'block';
    toast('Inquiry submitted successfully!');
  });
});
