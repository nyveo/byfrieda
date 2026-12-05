(function () {
  'use strict';

  var intro = document.querySelector('.bf-home-intro');
  var finder = document.getElementById('gf-finder');
  var budgetButtons = Array.from(finder.querySelectorAll('[data-budget]'));
  var ageButtons = Array.from(finder.querySelectorAll('[data-age]'));
  var controls = budgetButtons.concat(ageButtons);
  var status = document.getElementById('gf-status');
  var cards = Array.from(document.querySelectorAll('.bf-discovery-card'));
  var level = 3;
  var selectedAges = new Set();
  var products = null;
  var loading = null;

  function update() {
    if (!products) return;

    var count = 0;
    cards.forEach(function (card) {
      var product = products.get(card.pathname);
      var priceMatches = level === 3 ||
        (level === 0 && product.priceBand === 'unter-10') ||
        (level === 1 && product.priceBand === '10-20') ||
        (level === 2 && product.priceBand === '20-30');
      var priceMatches = level === 3 ||
        (level === 0 && product.priceBand === 'unter-10') ||
        (level === 1 && product.priceBand === '10-20') ||
        (level === 2 && product.priceBand === '20-30');
      var priceMatches = level === 3 ||
        (level === 0 && product.priceBand === 'unter-10') ||
        (level === 1 && product.priceBand === '10-20') ||
        (level === 2 && product.priceBand === '20-30');
      var priceMatches = level === 3 ||
        (level === 0 && product.priceBand === 'unter-10') ||
        (level === 1 && product.priceBand === '10-20') ||
        (level === 2 && product.priceBand === '20-30');
      var ageMatches = selectedAges.size === 0 ||
        (selectedAges.has('puppy') && product.puppySuitable === true);
      card.hidden = !priceMatches || !ageMatches;
      if (!card.hidden) count++;
    });
    status.textContent = 'Bilder passen sich dem Filter an';
  }

  function loadProducts() {
    if (products || loading) return;
    controls.forEach(function (button) { button.disabled = true; });
    status.textContent = 'Geschenkideen werden geladen …';
    loading = fetch('/recommendations.json?ver=10')
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) throw new Error('Ungültige Produktdaten');
        var byPath = new Map();
        data.forEach(function (product) {
          if (!product.link ||
              ![null, 'unter-10', '10-20', '20-30', 'ueber-30'].includes(product.priceBand) ||
              ![null, true, false].includes(product.puppySuitable) ||
              ![null, true, false].includes(product.adultSuitable)) {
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
        controls.forEach(function (button) { button.disabled = false; });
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
      level = 3;
      selectedAges.clear();
      budgetButtons.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.budget === '3'));
      });
      ageButtons.forEach(function (button) { button.setAttribute('aria-pressed', 'false'); });
      cards.forEach(function (card) { card.hidden = false; });
    }
  }

  budgetButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      level = Number(button.dataset.budget);
      budgetButtons.forEach(function (option) {
        option.setAttribute('aria-pressed', String(option === button));
      });
      update();
    });
  });
  ageButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var age = button.dataset.age;
      if (selectedAges.has(age)) selectedAges.delete(age);
      else selectedAges.add(age);
      button.setAttribute('aria-pressed', String(selectedAges.has(age)));
      update();
    });
  });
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
