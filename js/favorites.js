function refresh() {
  var ids = load('favorites');
  var list = products.filter(function (p) { return ids.indexOf(p.id) !== -1; });
  if (list.length === 0) {
    document.getElementById('list').innerHTML = '<p>В обраному поки що нічого немає. <a href="catalog.html">Перейти до каталогу</a></p>';
    return;
  }
  showList('list', list);
}

refresh();
