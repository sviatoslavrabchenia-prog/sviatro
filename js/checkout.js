var info = cartInfo();
var summary = document.getElementById('summary');

if (info.items.length === 0) {
  summary.innerHTML = '<p>Кошик порожній. <a href="catalog.html">Перейти до каталогу</a></p>';
  document.getElementById('form').style.display = 'none';
} else {
  var html = '';
  info.items.forEach(function (i) {
    html += '<p>' + i.product.name + ' x ' + i.qty + ' = ' + money(i.sum) + '</p>';
  });
  html += '<p class="total">До сплати: ' + money(info.total) + '</p>';
  summary.innerHTML = html;
}

document.getElementById('form').addEventListener('submit', function (e) {
  e.preventDefault();
  var name = document.getElementById('name').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var address = document.getElementById('address').value.trim();
  var error = document.getElementById('error');

  if (name.length < 2) {
    error.textContent = 'Введіть ім\'я';
    return;
  }
  if (!/^[0-9+ ()-]{10,}$/.test(phone)) {
    error.textContent = 'Введіть правильний номер телефону';
    return;
  }
  if (address.length < 5) {
    error.textContent = 'Введіть адресу доставки';
    return;
  }

  var order = {
    id: Date.now(),
    date: new Date().toLocaleString('uk-UA'),
    name: name,
    phone: phone,
    address: address,
    total: info.total,
    items: info.items.map(function (i) {
      return { name: i.product.name, qty: i.qty, sum: i.sum };
    })
  };
  var orders = load('orders');
  orders.push(order);
  save('orders', orders);
  save('cart', []);
  location.href = 'orders.html';
});
