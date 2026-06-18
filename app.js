const themeToggle = document.getElementById('theme-toggle');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const body = document.body;
const menuGrid = document.getElementById('product-grid');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const weatherLocation = document.getElementById('weather-location');
const weatherSummary = document.getElementById('weather-summary');
const weatherTemperature = document.getElementById('weather-temperature');
const drinkRecommendation = document.getElementById('drink-recommendation');
const checkoutButton = document.getElementById('checkout-button');
const prevSlide = document.getElementById('prev-slide');
const nextSlide = document.getElementById('next-slide');
const slides = Array.from(document.querySelectorAll('.slide'));
const responsiveBgElements = Array.from(document.querySelectorAll('[data-bg-desktop]'));
let currentSlide = 0;
let cart = {};

const products = [
  {
    id: 'rosette-latte',
    name: 'Rosette Latte',
    description: 'Café con leche de almendra, rosa, canela y espuma sedosa.',
    price: 78,
    label: 'Especial'
  },
  {
    id: 'miel-corto',
    name: 'Cortado de miel',
    description: 'Espresso intenso con espuma ligera y toques de miel de lavanda.',
    price: 62,
    label: 'Clásico'
  },
  {
    id: 'flor-de-chai',
    name: 'Chai Floral',
    description: 'Té chai preparado con especias suaves y pétalos de rosa.',
    price: 64,
    label: 'Temporada'
  },
  {
    id: 'cheesecake-rosa',
    name: 'Cheesecake de rosa',
    description: 'Porción cremosa con esencia de rosa y crumble de almendra.',
    price: 98,
    label: 'Dulce'
  },
  {
    id: 'brownie-café',
    name: 'Brownie moka',
    description: 'Brownie chocolate oscuro con ganache de café y pétalos confitados.',
    price: 76,
    label: 'Postre'
  },
  {
    id: 'capuccino-rosa',
    name: 'Capuccino Rosa',
    description: 'Café espumoso con crema batida, esencia de rosa y cacao.',
    price: 70,
    label: 'Nuevo'
  }
];

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <span class="tag">${product.label}</span>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <div class="price">${formatCurrency(product.price)}</div>
    <button class="button button-secondary" data-product="${product.id}">Agregar</button>
  `;
  const button = card.querySelector('button');
  button.addEventListener('click', () => addToCart(product.id));
  return card;
}

function renderMenu() {
  menuGrid.innerHTML = '';
  products.forEach(product => {
    menuGrid.appendChild(createProductCard(product));
  });
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  if (!cart[productId]) {
    cart[productId] = { ...product, quantity: 0 };
  }
  cart[productId].quantity += 1;
  renderCart();
}

function updateQuantity(productId, amount) {
  if (!cart[productId]) return;
  cart[productId].quantity += amount;
  if (cart[productId].quantity <= 0) {
    delete cart[productId];
  }
  renderCart();
}

function formatCurrency(value) {
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB'
  }).format(value);
}

function renderCart() {
  cartItemsContainer.innerHTML = '';
  const entries = Object.values(cart);
  if (entries.length === 0) {
    cartItemsContainer.innerHTML = '<p style="color: var(--muted);">Tu carrito está vacío. Agrega algo delicioso del menú.</p>';
    cartTotal.textContent = formatCurrency(0);
    return;
  }

  let total = 0;
  entries.forEach(item => {
    total += item.price * item.quantity;
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <p>${formatCurrency(item.price)} x ${item.quantity}</p>
      </div>
      <div class="quantity-control" aria-label="Control de cantidad de ${item.name}">
        <button aria-label="Disminuir cantidad" class="decrease">–</button>
        <span>${item.quantity}</span>
        <button aria-label="Aumentar cantidad" class="increase">+</button>
      </div>
    `;
    cartItem.querySelector('.decrease').addEventListener('click', () => updateQuantity(item.id, -1));
    cartItem.querySelector('.increase').addEventListener('click', () => updateQuantity(item.id, 1));
    cartItemsContainer.appendChild(cartItem);
  });

  cartTotal.textContent = formatCurrency(total);
}

checkoutButton.addEventListener('click', () => {
  const entries = Object.values(cart);
  if (entries.length === 0) {
    alert('Agrega al menos un producto para completar tu pedido.');
    return;
  }
  alert('¡Pedido registrado! Nos pondremos en contacto para confirmar tu orden.');
  cart = {};
  renderCart();
});

function setResponsiveBackgrounds() {
  const isMobile = window.innerWidth <= 860;
  responsiveBgElements.forEach(element => {
    const url = isMobile ? element.dataset.bgMobile : element.dataset.bgDesktop;
    if (url) {
      element.style.backgroundImage = `url('${url}')`;
    }
  });
}

function showSlide(index) {
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === index);
  });
  currentSlide = index;
}

function nextSlideIndex(direction = 1) {
  const next = currentSlide + direction;
  if (next < 0) return slides.length - 1;
  if (next >= slides.length) return 0;
  return next;
}

prevSlide.addEventListener('click', () => showSlide(nextSlideIndex(-1)));
nextSlide.addEventListener('click', () => showSlide(nextSlideIndex(1)));

setInterval(() => {
  showSlide(nextSlideIndex(1));
}, 7000);

function applyTheme(theme) {
  body.classList.toggle('dark-mode', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
  localStorage.setItem('vadit-theme', theme);
}

themeToggle.addEventListener('click', () => {
  const current = body.classList.contains('dark-mode') ? 'dark' : 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

function loadTheme() {
  const saved = localStorage.getItem('vadit-theme');
  if (saved) {
    applyTheme(saved);
    return;
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

async function fetchWeather(lat, lon) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;
    const res = await fetch(url);
    const data = await res.json();
    return data.current_weather;
  } catch (error) {
    console.error('Error al obtener clima', error);
    return null;
  }
}

function recommendDrink(temperature) {
  if (temperature <= 14) {
    return 'Perfecto para un Rosette Latte caliente y reconfortante.';
  }
  if (temperature <= 22) {
    return 'Un Capuccino Rosa con espuma sedosa es una excelente opción.';
  }
  return 'Disfruta un Chai Floral fresco o un Brownie moka para equilibrar el día.';
}

function showWeatherInfo(locationName, temperature, weatherDescription) {
  weatherLocation.textContent = locationName;
  weatherTemperature.textContent = `${Math.round(temperature)}°C`;
  weatherSummary.textContent = weatherDescription;
  drinkRecommendation.textContent = recommendDrink(temperature);
}

function resolveLocation(position) {
  const { latitude, longitude } = position.coords;
  return fetchWeather(latitude, longitude).then(weather => {
    if (!weather) {
      showWeatherInfo('Ubicación encontrada', 0, 'No fue posible obtener el clima en este momento.');
      return;
    }
    showWeatherInfo('Tu ciudad', weather.temperature, `Condición actual: ${weather.weathercode || 'Despejado'}`);
  });
}

function loadWeather() {
  if (!navigator.geolocation) {
    fetchWeather(-34.6037, -58.3816).then(weather => {
      if (weather) {
        showWeatherInfo('Buenos Aires', weather.temperature, 'Recomendación para clima local.');
      }
    });
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => resolveLocation(position),
    () => {
      fetchWeather(-34.6037, -58.3816).then(weather => {
        if (weather) {
          showWeatherInfo('Buenos Aires (fallback)', weather.temperature, 'No se pudo detectar tu ubicación.');
        }
      });
    },
    { timeout: 7000 }
  );
}

window.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  renderMenu();
  renderCart();
  loadWeather();
  AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });
  setResponsiveBackgrounds();

  window.addEventListener('resize', () => {
    setResponsiveBackgrounds();
  });

  if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', 'Abrir menú');
      }
    });
  }
});
