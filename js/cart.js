function changeQty(id, delta) {
  var cart = load('cart');
  var item = cart.find(function (c) { return c.id === id; });
  if (!item) return;
  item.qty = item.qty + delta;
  if (item.qty < 1) {
    cart = cart.filter(function (c) { return c.id !== id; });
  }
  save('cart', cart);
}

function refresh() {
  var box = document.getElementById('cart');
  var info = cartInfo();
  updateCartCount();
  if (info.items.length === 0) {
    box.innerHTML = '<p>Кошик порожній. <a href="catalog.html">Перейти до каталогу</a></p>';
    return;
  }
  var html = '';
  info.items.forEach(function (i) {
    html += '<div class="row">' +
      '<div><b>' + i.product.name + '</b><br><span class="muted">Ціна: ' + money(priceOf(i.product)) + '</span></div>' +
      '<div class="qty"><button data-minus="' + i.product.id + '">-</button> ' + i.qty +
      ' <button data-plus="' + i.product.id + '">+</button></div>' +
      '<div>Сума: <b>' + money(i.sum) + '</b></div>' +
      '<button class="btn btn-light" data-del="' + i.product.id + '">Видалити</button></div>';
  });
  html += '<p>Загальна кількість товарів: <b>' + info.count + '</b></p>' +
    '<p class="total">Разом: ' + money(info.total) + '</p>' +
    '<button id="clear" class="btn btn-light">Очистити кошик</button> ' +
    '<a class="btn" href="checkout.html">Оформити замовлення</a>';
  box.innerHTML = html;
}

document.getElementById('cart').addEventListener('click', function (e) {
  var t = e.target;
  if (t.dataset.plus) changeQty(Number(t.dataset.plus), 1);
  if (t.dataset.minus) changeQty(Number(t.dataset.minus), -1);
  if (t.dataset.del) {
    save('cart', load('cart').filter(function (c) { return c.id !== Number(t.dataset.del); }));
  }
  if (t.id === 'clear') save('cart', []);
  refresh();
});

refresh();
