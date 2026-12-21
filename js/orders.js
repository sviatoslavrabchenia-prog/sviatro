function refresh() {
  var box = document.getElementById('orders');
  var orders = load('orders');
  if (orders.length === 0) {
    box.innerHTML = '<p>Замовлень поки що немає. <a href="catalog.html">Перейти до каталогу</a></p>';
    return;
  }
  var html = '';
  orders.slice().reverse().forEach(function (o) {
    html += '<div class="order"><h3>Замовлення № ' + o.id + '</h3>' +
      '<p class="muted">' + o.date + '</p>';
    o.items.forEach(function (i) {
      html += '<p>' + i.name + ' x ' + i.qty + ' = ' + money(i.sum) + '</p>';
    });
    html += '<p class="total">Разом: ' + money(o.total) + '</p>' +
      '<p class="muted">' + o.name + ', ' + o.phone + ', ' + o.address + '</p></div>';
  });
  box.innerHTML = html;
}

refresh();
