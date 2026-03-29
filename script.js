const RESTAURANT_INFO = {
  name: 'Pollería Chifa Raulito',
  address: 'Av. Libertadores 818, Pisco, Perú',
  phone: '964 261 114',
  whatsapp: '51964261114',
  hours: 'Lunes a Domingo: 11:00 AM - 11:00 PM',
  mapUrl: 'https://www.google.com/maps/search/Av.+Libertadores+818,+Pisco,+Perú'
};

const CATEGORIES = [
  { id: 'all', name: 'Todo' },
  { id: 'pollo', name: 'Pollo a la Brasa' },
  { id: 'chifa', name: 'Chifa' },
  { id: 'criollo', name: 'Criollo' },
  { id: 'sopas', name: 'Sopas' },
  { id: 'entradas', name: 'Entradas' },
  { id: 'bebidas', name: 'Bebidas' },
  { id: 'combos', name: 'Combos' },
  { id: 'promos', name: 'Promociones' }
];

const PRODUCTS = [
  {
    id: '1',
    name: '1/4 de Pollo a la Brasa',
    description: 'Acompañado de papas fritas crocantes y ensalada fresca de la casa.',
    price: 22.0,
    category: 'pollo',
    image: 'https://www.eatperu.com/wp-content/uploads/2019/10/pollo-a-la-brasa-with-salad-and-dipping-sauces.jpg',
    isPopular: true,
    tags: ['Clásico']
  },
  {
    id: '2',
    name: 'Arroz Chaufa de Pollo',
    description: 'Arroz frito al wok con trozos de pollo, cebollita china y tortilla de huevo.',
    price: 18.0,
    category: 'chifa',
    image: 'https://cdn.blog.paulinacocina.net/wp-content/uploads/2021/12/arroz-chaufa-peruano-receta.jpg',
    isRecommended: true,
    tags: ['Favorito']
  },
  {
    id: '3',
    name: 'Carapulcra con Sopa Seca',
    description: 'El dúo perfecto pisqueño: carapulcra de chancho y tallarines sazonados.',
    price: 25.0,
    category: 'criollo',
    image: 'https://cdn.blog.paulinacocina.net/wp-content/uploads/2021/12/arroz-chaufa-peruano-receta.jpg',
    isPopular: true,
    tags: ['Tradición']
  },
  {
    id: '4',
    name: 'Sopa Wantán Especial',
    description: 'Caldo sustancioso con wantanes rellenos, pollo, chancho y verduras.',
    price: 15.0,
    category: 'sopas',
    image: 'https://tofuu.getjusto.com/orioneat-local/resized2/7hGNwvKvoYpGm4j4j-2400-x.webp'
  },
  {
    id: '5',
    name: 'Combo Familiar Raulito',
    description: '1 Pollo entero + Papas familiares + Ensalada grande + Gaseosa 1.5L.',
    price: 75.0,
    category: 'combos',
    image: 'https://grupochios.com/wp-content/uploads/2022/02/familiar.jpg',
    tags: ['Ahorro']
  },
  {
    id: '6',
    name: 'Tallarín Saltado de Pollo',
    description: 'Tallarines al wok con verduras frescas y trozos de pollo jugoso.',
    price: 20.0,
    category: 'chifa',
    image: 'https://buenazo.cronosmedia.glr.pe/original/2020/09/23/5f6b89e58dba0136a669b1e2.jpg'
  },
  {
    id: '7',
    name: 'Wantán Frito (12 unidades)',
    description: 'Crujientes wantanes acompañados de nuestra salsa tamarindo especial.',
    price: 12.0,
    category: 'entradas',
    image: 'https://tofuu.getjusto.com/orioneat-local/resized2/2byd7YQCpnHjqRK3u-300-x.webp'
  },
  {
    id: '8',
    name: 'Chicha Morada Helada (Jarrita)',
    description: 'Preparada con maíz morado, piña, canela y clavo de olor.',
    price: 10.0,
    category: 'bebidas',
    image: 'https://www.peru.travel/Contenido/General/Imagen/es/653/1.1/chicha-morada-limon.jpg'
  }
];

const state = {
  activeCategory: 'all',
  searchQuery: '',
  cart: [],
  tableNumber: new URLSearchParams(window.location.search).get('mesa')
};

const el = {
  categories: document.getElementById('categories'),
  productsGrid: document.getElementById('productsGrid'),
  searchInput: document.getElementById('searchInput'),
  resultsCount: document.getElementById('resultsCount'),
  emptyState: document.getElementById('emptyState'),
  cartCount: document.getElementById('cartCount'),
  floatingCartButton: document.getElementById('floatingCartButton'),
  floatingCartItems: document.getElementById('floatingCartItems'),
  floatingCartTotal: document.getElementById('floatingCartTotal'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartBackdrop: document.getElementById('cartBackdrop'),
  cartItems: document.getElementById('cartItems'),
  cartTotal: document.getElementById('cartTotal'),
  sendOrderButton: document.getElementById('sendOrderButton'),
  menuButton: document.getElementById('menuButton'),
  sideMenu: document.getElementById('sideMenu'),
  menuBackdrop: document.getElementById('menuBackdrop'),
  tableBadge: document.getElementById('tableBadge'),
  cartTableBadge: document.getElementById('cartTableBadge'),
  openCartButton: document.getElementById('openCartButton'),
  heroWhatsappButton: document.getElementById('heroWhatsappButton'),
  addressText: document.getElementById('addressText'),
  mapLink: document.getElementById('mapLink'),
  phoneText: document.getElementById('phoneText'),
  phoneLink: document.getElementById('phoneLink'),
  hoursText: document.getElementById('hoursText')
};

function money(value) {
  return `S/ ${value.toFixed(2)}`;
}

function getFilteredProducts() {
  return PRODUCTS.filter((product) => {
    const matchesCategory = state.activeCategory === 'all' || product.category === state.activeCategory;
    const query = state.searchQuery.trim().toLowerCase();
    const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function getCartTotals() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  return { totalItems, totalPrice };
}

function addToCart(productId) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.product.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ product, quantity: 1 });
  }
  renderCart();
}

function removeFromCart(productId) {
  const existing = state.cart.find((item) => item.product.id === productId);
  if (!existing) return;

  if (existing.quantity > 1) {
    existing.quantity -= 1;
  } else {
    state.cart = state.cart.filter((item) => item.product.id !== productId);
  }
  renderCart();
}

function sendWhatsAppOrder() {
  if (state.cart.length === 0) return;
  const { totalPrice } = getCartTotals();
  const orderText = state.cart
    .map((item) => `- ${item.quantity}x ${item.product.name} (S/ ${(item.product.price * item.quantity).toFixed(2)})`)
    .join('\n');
  const mesaText = state.tableNumber ? `*Mesa:* ${state.tableNumber}\n` : '';
  const message = encodeURIComponent(
    `¡Hola! Quisiera realizar un pedido:\n\n${mesaText}${orderText}\n\n*Total:* ${money(totalPrice)}\n\n¡Muchas gracias!`
  );
  window.open(`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${message}`, '_blank');
}

function renderCategories() {
  el.categories.innerHTML = CATEGORIES.map((category) => `
    <button class="category-pill ${category.id === state.activeCategory ? 'active' : ''}" data-category="${category.id}">
      ${category.name}
    </button>
  `).join('');

  el.categories.querySelectorAll('[data-category]').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeCategory = button.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  el.resultsCount.textContent = `${filtered.length} platos encontrados`;
  el.emptyState.classList.toggle('hidden', filtered.length > 0);

  el.productsGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" referrerpolicy="no-referrer" />
        <div class="product-badges">
          ${product.isPopular ? '<span class="product-badge"><span class="material-symbols-rounded">local_fire_department</span>POPULAR</span>' : ''}
          ${product.isRecommended ? '<span class="product-badge recommended"><span class="material-symbols-rounded">workspace_premium</span>RECOMENDADO</span>' : ''}
        </div>
        <div class="product-price">${money(product.price)}</div>
      </div>
      <div class="product-body">
        <div class="product-tags">
          ${(product.tags || []).map((tag) => `<span class="product-tag">${tag}</span>`).join('')}
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <button class="add-btn" data-add-product="${product.id}"><span class="material-symbols-rounded">add_shopping_cart</span>Agregar al pedido</button>
      </div>
    </article>
  `).join('');

  el.productsGrid.querySelectorAll('[data-add-product]').forEach((button) => {
    button.addEventListener('click', () => addToCart(button.dataset.addProduct));
  });
}

function renderCart() {
  const { totalItems, totalPrice } = getCartTotals();

  el.cartCount.textContent = totalItems;
  el.cartCount.classList.toggle('hidden', totalItems === 0);
  el.floatingCartButton.classList.toggle('hidden', totalItems === 0);
  el.floatingCartItems.textContent = `${totalItems} ${totalItems === 1 ? 'producto' : 'productos'}`;
  el.floatingCartTotal.textContent = money(totalPrice);
  el.cartTotal.textContent = money(totalPrice);
  el.sendOrderButton.disabled = state.cart.length === 0;
  el.sendOrderButton.style.opacity = state.cart.length === 0 ? '0.5' : '1';
  el.sendOrderButton.style.cursor = state.cart.length === 0 ? 'not-allowed' : 'pointer';

  if (state.cart.length === 0) {
    el.cartItems.innerHTML = '<div class="cart-empty"><span class="material-symbols-rounded">shopping_cart</span><strong>Tu carrito está vacío</strong></div>'; 
  } else {
    el.cartItems.innerHTML = state.cart.map((item) => `
      <article class="cart-row">
        <img src="${item.product.image}" alt="${item.product.name}" />
        <div>
          <h4>${item.product.name}</h4>
          <div class="subtotal">${money(item.product.price * item.quantity)}</div>
          <div class="qty-controls">
            <button data-remove-product="${item.product.id}" aria-label="Quitar una unidad"><span class="material-symbols-rounded">remove</span></button>
            <strong>${item.quantity}</strong>
            <button data-add-product="${item.product.id}" aria-label="Agregar una unidad"><span class="material-symbols-rounded">add</span></button>
          </div>
        </div>
      </article>
    `).join('');

    el.cartItems.querySelectorAll('[data-remove-product]').forEach((button) => {
      button.addEventListener('click', () => removeFromCart(button.dataset.removeProduct));
    });

    el.cartItems.querySelectorAll('[data-add-product]').forEach((button) => {
      button.addEventListener('click', () => addToCart(button.dataset.addProduct));
    });
  }
}

function openMenu() {
  el.sideMenu.classList.add('open');
  el.menuBackdrop.classList.remove('hidden');
}

function closeMenu() {
  el.sideMenu.classList.remove('open');
  el.menuBackdrop.classList.add('hidden');
}

function openCart() {
  el.cartDrawer.classList.add('open');
  el.cartBackdrop.classList.remove('hidden');
}

function closeCart() {
  el.cartDrawer.classList.remove('open');
  el.cartBackdrop.classList.add('hidden');
}

function hydrateRestaurantInfo() {
  el.addressText.textContent = RESTAURANT_INFO.address;
  el.mapLink.href = RESTAURANT_INFO.mapUrl;
  el.phoneText.textContent = RESTAURANT_INFO.phone;
  el.phoneLink.href = `tel:${RESTAURANT_INFO.phone}`;
  el.hoursText.textContent = RESTAURANT_INFO.hours;

  if (state.tableNumber) {
    el.tableBadge.textContent = `Mesa ${state.tableNumber}`;
    el.tableBadge.classList.remove('hidden');
    el.cartTableBadge.textContent = `MESA ${state.tableNumber}`;
    el.cartTableBadge.classList.remove('hidden');
  }
}

function bindEvents() {
  el.searchInput.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderProducts();
  });

  el.menuButton.addEventListener('click', openMenu);
  document.querySelectorAll('.close-menu, .close-menu-link').forEach((node) => node.addEventListener('click', closeMenu));
  el.menuBackdrop.addEventListener('click', closeMenu);

  el.openCartButton.addEventListener('click', openCart);
  document.getElementById('closeCartButton').addEventListener('click', closeCart);
  el.cartBackdrop.addEventListener('click', closeCart);
  el.floatingCartButton.addEventListener('click', openCart);

  el.sendOrderButton.addEventListener('click', sendWhatsAppOrder);
  el.heroWhatsappButton.addEventListener('click', sendWhatsAppOrder);
}

hydrateRestaurantInfo();
bindEvents();
renderCategories();
renderProducts();
renderCart();
