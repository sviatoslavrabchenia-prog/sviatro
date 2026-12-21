var productId = Number(new URLSearchParams(location.search).get('id'));

function refresh() {
  var box = document.getElementById('product');
  var p = findProduct(productId);
  if (!p) {
    box.innerHTML = '<p>Товар не знайдено. <a href="catalog.html">Повернутися до каталогу</a></p>';
    return;
  }
  document.title = p.name + ' - TechNova';
  var isFav = load('favorites').indexOf(p.id) !== -1;
  var price = '<span class="price">' + money(priceOf(p)) + '</span>';
  if (p.discount) {
    price += ' <span class="old">' + money(p.price) + '</span> <span class="badge">-' + p.discount + '%</span>';
  }
  box.innerHTML = '<div class="detail">' +
    '<img src="' + p.image + '" alt="' + p.name + '">' +
    '<div><h1>' + p.name + '</h1>' +
    '<p>Категорія: ' + p.category + '</p>' +
    '<p>Виробник: ' + p.brand + '</p>' +
    '<p>Рейтинг: ' + p.rating + ' з 5</p>' +
    '<p>' + (p.inStock ? 'Є в наявності' : 'Немає в наявності') + '</p>' +
    '<p>' + price + '</p>' +
    '<button class="btn" data-add="' + p.id + '"' + (p.inStock ? '' : ' disabled') + '>У кошик</button> ' +
    '<button class="btn btn-light" data-fav="' + p.id + '">' + (isFav ? 'Видалити з обраного' : 'В обране') + '</button> ' +
    '<a class="btn btn-light" href="catalog.html">До каталогу</a></div></div>';
}

refresh();
