// Загальні функції для всіх сторінок

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    return [];
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function money(n) {
  return n.toLocaleString('uk-UA') + ' грн';
}

function priceOf(p) {
  if (p.discount) {
    return Math.round(p.price * (100 - p.discount) / 100);
  }
  return p.price;
}

function findProduct(id) {
  return products.find(function (p) { return p.id === id; });
}

// Тема
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
}
applyTheme(localStorage.getItem('theme') || 'light');

// Шапка, підвал, кнопка вгору
function renderLayout() {
  document.getElementById('header').innerHTML =
    '<div class="container bar">' +
    '<a class="logo" href="index.html"><img src="images/logo.svg" alt="logo"> TechNova</a>' +
    '<nav><a href="index.html">Головна</a><a href="catalog.html">Каталог</a>' +
    '<a href="favorites.html">Обране</a><a href="orders.html">Замовлення</a>' +
    '<a href="cart.html">Кошик (<span id="cart-count">0</span>)</a></nav>' +
    '<button id="theme-btn" class="btn btn-light">Світла / темна тема</button></div>';
  document.getElementById('footer').innerHTML =
    '<div class="container"><p><b>TechNova</b> - магазин електроніки</p>' +
    '<p class="muted">Телефон: +380 44 123 45 67<br>Email: info@technova.example<br>' +
    'Адреса: м. Київ, вул. Прикладна, 1</p></div>';
  document.body.insertAdjacentHTML('beforeend',
    '<button id="to-top">Вгору</button><div id="toast"></div>');

  document.getElementById('theme-btn').onclick = function () {
    var current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };
  var topBtn = document.getElementById('to-top');
  topBtn.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.onscroll = function () {
    topBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
  };
}

function showToast(text) {
  var t = document.getElementById('toast');
  t.textContent = text;
  t.style.display = 'block';
  setTimeout(function () { t.style.display = 'none'; }, 1500);
}

// Кошик
function cartInfo() {
  var info = { items: [], count: 0, total: 0 };
  load('cart').forEach(function (c) {
    var p = findProduct(c.id);
    if (!p) return;
    var sum = priceOf(p) * c.qty;
    info.items.push({ product: p, qty: c.qty, sum: sum });
    info.count += c.qty;
    info.total += sum;
  });
  return info;
}

function updateCartCount() {
  var el = document.getElementById('cart-count');
  if (el) el.textContent = cartInfo().count;
}

function addToCart(id) {
  var cart = load('cart');
  var item = cart.find(function (c) { return c.id === id; });
  if (item) {
    item.qty = item.qty + 1;
  } else {
    cart.push({ id: id, qty: 1 });
  }
  save('cart', cart);
  showToast('Товар додано в кошик');
}

// Обране
function toggleFav(id) {
  var fav = load('favorites');
  var index = fav.indexOf(id);
  if (index === -1) {
    fav.push(id);
  } else {
    fav.splice(index, 1);
  }
  save('favorites', fav);
}

// Картка товару
function cardHtml(p) {
  var isFav = load('favorites').indexOf(p.id) !== -1;
  var price = '<span class="price">' + money(priceOf(p)) + '</span>';
  if (p.discount) {
    price += ' <span class="old">' + money(p.price) + '</span> <span class="badge">-' + p.discount + '%</span>';
  }
  return '<div class="card">' +
    '<img src="' + p.image + '" alt="' + p.name + '">' +
    '<h3>' + p.name + '</h3>' +
    '<p class="muted">' + p.brand + ', рейтинг ' + p.rating + '</p>' +
    '<p>' + price + '</p>' +
    '<p class="muted">' + (p.inStock ? 'Є в наявності' : 'Немає в наявності') + '</p>' +
    '<a class="btn" href="product.html?id=' + p.id + '">Детальніше</a> ' +
    '<button class="btn" data-add="' + p.id + '"' + (p.inStock ? '' : ' disabled') + '>У кошик</button> ' +
    '<button class="btn btn-light" data-fav="' + p.id + '">' + (isFav ? 'Видалити з обраного' : 'В обране') + '</button>' +
    '</div>';
}

function showList(id, list) {
  var box = document.getElementById(id);
  if (list.length === 0) {
    box.innerHTML = '<p class="muted">Нічого не знайдено</p>';
    return;
  }
  box.innerHTML = list.map(cardHtml).join('');
}

// Слайдер
function initSlider() {
  var slides = document.querySelectorAll('.slide');
  if (slides.length === 0) return;
  var current = 0;
  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      s.classList.toggle('active', k === current);
    });
  }
  document.getElementById('prev').onclick = function () { show(current - 1); };
  document.getElementById('next').onclick = function () { show(current + 1); };
  setInterval(function () { show(current + 1); }, 4000);
}

// Головна сторінка
function renderHome() {
  var cats = [];
  products.forEach(function (p) {
    if (cats.indexOf(p.category) === -1) cats.push(p.category);
  });
  document.getElementById('categories').innerHTML = cats.map(function (c) {
    var first = products.find(function (p) { return p.category === c; });
    return '<div class="card"><img src="' + first.image + '" alt="' + c + '">' +
      '<h3><a class="cat-link" href="catalog.html?category=' + encodeURIComponent(c) + '">' + c + '</a></h3></div>';
  }).join('');
  showList('popular', products.filter(function (p) { return p.popular; }).slice(0, 4));
  showList('sale', products.filter(function (p) { return p.discount > 0; }).slice(0, 4));
}

// Спільний обробник кліків: додати в кошик і в обране
document.addEventListener('click', function (e) {
  var t = e.target;
  var changed = false;
  if (t.dataset.add) {
    addToCart(Number(t.dataset.add));
    changed = true;
  }
  if (t.dataset.fav) {
    toggleFav(Number(t.dataset.fav));
    changed = true;
  }
  if (changed) {
    updateCartCount();
    if (typeof refresh === 'function') refresh();
  }
});

renderLayout();
updateCartCount();
initSlider();
if (document.getElementById('popular')) {
  window.refresh = renderHome;
  renderHome();
}
