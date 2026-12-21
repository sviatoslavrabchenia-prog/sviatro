var f = {
  search: document.getElementById('search'),
  category: document.getElementById('category'),
  brand: document.getElementById('brand'),
  min: document.getElementById('min'),
  max: document.getElementById('max'),
  rating: document.getElementById('rating'),
  sort: document.getElementById('sort'),
  stock: document.getElementById('stock'),
  sale: document.getElementById('sale')
};

function fillSelect(select, key) {
  var values = [];
  products.forEach(function (p) {
    if (values.indexOf(p[key]) === -1) values.push(p[key]);
  });
  values.forEach(function (v) {
    select.innerHTML += '<option value="' + v + '">' + v + '</option>';
  });
}

function refresh() {
  var q = f.search.value.trim().toLowerCase();
  var min = Number(f.min.value) || 0;
  var max = Number(f.max.value) || Infinity;
  var minRating = Number(f.rating.value);

  var list = products.filter(function (p) {
    var price = priceOf(p);
    if (q && p.name.toLowerCase().indexOf(q) === -1) return false;
    if (f.category.value && p.category !== f.category.value) return false;
    if (f.brand.value && p.brand !== f.brand.value) return false;
    if (price < min || price > max) return false;
    if (p.rating < minRating) return false;
    if (f.stock.checked && !p.inStock) return false;
    if (f.sale.checked && !p.discount) return false;
    return true;
  });

  var s = f.sort.value;
  list.sort(function (a, b) {
    if (s === 'price-asc') return priceOf(a) - priceOf(b);
    if (s === 'price-desc') return priceOf(b) - priceOf(a);
    if (s === 'name-asc') return a.name.localeCompare(b.name, 'uk');
    if (s === 'name-desc') return b.name.localeCompare(a.name, 'uk');
    if (s === 'rating') return b.rating - a.rating;
    if (s === 'discount') return b.discount - a.discount;
    return a.id - b.id;
  });

  document.getElementById('count').textContent = 'Знайдено товарів: ' + list.length;
  showList('list', list);
}

fillSelect(f.category, 'category');
fillSelect(f.brand, 'brand');

var urlCategory = new URLSearchParams(location.search).get('category');
if (urlCategory) f.category.value = urlCategory;

Object.keys(f).forEach(function (key) {
  f[key].addEventListener('input', refresh);
  f[key].addEventListener('change', refresh);
});

document.getElementById('reset').onclick = function () {
  f.search.value = '';
  f.category.value = '';
  f.brand.value = '';
  f.min.value = '';
  f.max.value = '';
  f.rating.value = '0';
  f.sort.value = 'none';
  f.stock.checked = false;
  f.sale.checked = false;
  refresh();
};

refresh();
