(function () {
  'use strict';

  var intro = document.querySelector('.bf-home-intro');
  var finder = document.getElementById('gf-finder');
  var slider = document.getElementById('gf-budget');
  var puppy = document.getElementById('gf-puppy');
  var output = document.getElementById('gf-budget-value');
  var status = document.getElementById('gf-status');
  var cards = Array.from(document.querySelectorAll('.bf-discovery-card'));
  var labels = ['Bis 20 €', 'Bis 50 €', 'Alle Preisgruppen'];
  var products = null;
  var loading = null;

  function update() {
    var level = Number(slider.value);
    slider.style.setProperty('--gf-progress', (level * 50) + '%');
    output.textContent = labels[level];
    slider.setAttribute('aria-valuetext', labels[level]);
    if (!products) return;

    var count = 0;
    cards.forEach(function (card) {
      var product = products.get(card.pathname);
      var priceMatches = level === 2 ||
        product.priceBand === 'unter-20' ||
        (level === 1 && product.priceBand === '20-50');
      var puppyMatches = !puppy.checked || product.puppySuitable === true;
      card.hidden = !priceMatches || !puppyMatches;
      if (!card.hidden) count++;
    });
    status.textContent = count ?
      count + (count === 1 ? ' Geschenkidee' : ' Geschenkideen') :
      'Für diese Auswahl gibt es derzeit keine Geschenkideen.';
  }

  function loadProducts() {
    if (products || loading) return;
    slider.disabled = true;
    puppy.disabled = true;
    status.textContent = 'Geschenkideen werden geladen …';
    loading = fetch('/recommendations.json')
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) throw new Error('Ungültige Produktdaten');
        var byPath = new Map();
        data.forEach(function (product) {
          if (!product.link ||
              ![null, 'unter-20', '20-50', 'ueber-50'].includes(product.priceBand) ||
              ![null, true, false].includes(product.puppySuitable)) {
            throw new Error('Ungültige Produktzuordnung');
          }
          var path = new URL(product.link).pathname;
          if (byPath.has(path)) throw new Error('Doppelte Produktzuordnung: ' + path);
          byPath.set(path, product);
        });
        if (cards.some(function (card) { return !byPath.has(card.pathname); })) {
          throw new Error('Produktzuordnung fehlt');
        }
        products = byPath;
        slider.disabled = false;
        puppy.disabled = false;
        update();
      })
      .catch(function (error) {
        console.error('Geschenkideen konnten nicht gefiltert werden:', error);
        status.textContent = 'Der Filter konnte nicht geladen werden. Bitte lade die Seite erneut.';
      })
      .finally(function () { loading = null; });
  }

  function showCurrentView() {
    var active = new URLSearchParams(location.search).get('geschenkfinder') === '1';
    intro.hidden = active;
    finder.hidden = !active;
    if (active) {
      update();
      loadProducts();
    } else {
      slider.value = '2';
      puppy.checked = false;
      cards.forEach(function (card) { card.hidden = false; });
    }
  }

  slider.addEventListener('input', update);
  puppy.addEventListener('change', update);
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a');
    if (!link || link.origin !== location.origin ||
        link.pathname !== '/geschenkfinder/' ||
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, '', '/?geschenkfinder=1');
    showCurrentView();
    finder.scrollIntoView({ block: 'start' });
  });
  window.addEventListener('popstate', showCurrentView);
  showCurrentView();
})();
