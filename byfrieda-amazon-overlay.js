/* "Bei Amazon sehen": echter Link auf Produkt-Thumbnails (nur Produkte, die auf Amazon verkauft werden) */
(function () {
  var AMAZON = {
  "alphazoo-big-paw-ty-pfotenstick-pfotenpflege-gegen-kalte-streusalz": "https://www.amazon.de/dp/B0G4MP7CZ9?tag=byfrieda21-21",
  "amazon-basics-kotbeutel": "https://www.amazon.de/dp/B00NABTGY2?tag=byfrieda21-21",
  "anny-x-fun-brustgeschirr-ergonomisch-rueckenschonend-groesse-xs": "https://amzn.to/4v2qdzC",
  "briliantwerk-schnuffeldecke-10-verstecke-3-schwierigkeitsstufen": "https://www.amazon.de/dp/B09HS82MY9?tag=byfrieda21-21",
  "candure-krallenschere-mit-sicherheitsstopp": "https://www.amazon.de/dp/B09BBBC37S?tag=byfrieda21-21",
  "coomazy-schleckmatte": "https://www.amazon.de/dp/B09YYCMK4Z?tag=byfrieda21-21",
  "dokas-huhnerbrust-snack-100-huhn-glutenfrei-perfekt-furs-training": "https://www.amazon.de/dp/B07PZN6Z5Y?tag=byfrieda21-21",
  "dshzhm-intelligenzspielzeug-level-3": "https://www.amazon.de/dp/B0BNVGNSH2?tag=byfrieda21-21",
  "emwel-hundetrinkflasche-550ml": "https://www.amazon.de/dp/B0B7HCK1H6?tag=byfrieda21-21",
  "fonpoo-seilspielzeug-set-6-baumwollseile-fur-kleine-mittelgrose-hunde": "https://www.amazon.de/dp/B0DYV8V8RG?tag=byfrieda21-21",
  "gemek-professionelles-schererset-4-teilig": "https://www.amazon.de/dp/B073XBHY3L?tag=byfrieda21-21",
  "glueckstier-hundeshampoo": "https://www.amazon.de/dp/B079QBKY2N?tag=byfrieda21-21",
  "haokey-turklingel-set-fur-hunde": "https://www.amazon.de/dp/B08KZSJB93?tag=byfrieda21-21",
  "haustier-transporttasche-kabine": "https://www.amazon.de/dp/B08FQN7N7N?tag=byfrieda21-21",
  "heiniger-saphir-die-profi-schermaschine-fuer-pudel-pudelmixe": "https://www.amazon.de/dp/B08MLG2PZJ?tag=byfrieda21-21",
  "kong-classic": "https://www.amazon.de/dp/B001MUVYO8?tag=byfrieda21-21",
  "lionto-hundebox-welpen": "https://www.amazon.de/dp/B01IN3MZ6M?tag=byfrieda21-21",
  "mervela-kase-kauknochen": "https://www.amazon.de/dp/B0882VDQWF?tag=byfrieda21-21",
  "moki-bear-soft-brush-pudel-locken": "https://www.amazon.de/dp/B08LH8BFGW?tag=byfrieda21-21",
  "nordic-pure-bachblueten-tropfen": "https://www.amazon.de/dp/B0B3GLXYS2?tag=byfrieda21-21",
  "pet-room-jogging-leine-hands-free": "https://www.amazon.de/dp/B07RWVM79Z?tag=byfrieda21-21",
  "petpal-tubosnack-leberwurst-aus-der-tube": "https://www.amazon.de/dp/B01MXZ14FD?tag=byfrieda21-21",
  "pets-deli-classic-rind-brokkoli": "https://www.amazon.de/dp/B0B3S4B1BV?tag=byfrieda21-21",
  "petsfit-premium-falt-rucksack": "https://www.amazon.de/dp/B07G35TD9G?tag=byfrieda21-21",
  "rabbitgoo-hundegeschirr": "https://www.amazon.de/dp/B08S3LPZG5?tag=byfrieda21-21",
  "rudelkonig-hunde-sicherheitsgurt": "https://www.amazon.de/dp/B07G4D7PQF?tag=byfrieda21-21",
  "rudelkonig-kofferraum-schutzdecke": "https://www.amazon.de/dp/B08D9CZK72?tag=byfrieda21-21",
  "spunkyjunky-keramik-doppelnapf": "https://www.amazon.de/dp/B09698WL2V?tag=byfrieda21-21",
  "suoxu-geburtstags-bandana-set": "https://www.amazon.de/dp/B08P2Z5VX2?tag=byfrieda21-21",
  "toozey-schleppleine": "https://www.amazon.de/dp/B08DKT57FF?tag=byfrieda21-21",
  "trixie-poker-box-2": "https://www.amazon.de/dp/B009WPTW9E?tag=byfrieda21-21",
  "vivaglory-hundeschwimmweste": "https://www.amazon.de/dp/B08XVXZYGD?tag=byfrieda21-21",
  "wahre-tierliebe-fluffy-cloud-hundekissen": "https://www.amazon.de/dp/B0GNSH4DPS?tag=byfrieda21-21",
  "wahre-tierliebe-fluffy-wolke-hundebett": "https://www.amazon.de/dp/B0CGZYMXL9?tag=byfrieda21-21"
};
  var css = '.bf-thumb-wrap{position:relative}'
    + '.bf-amazon-btn{position:absolute;bottom:12px;right:12px;z-index:10;background:#000;color:#fff!important;padding:8px 16px;border-radius:4px;font-size:14px;font-weight:600;line-height:1.2;text-decoration:none!important;opacity:0;transition:opacity .3s ease}'
    + '.bf-thumb-wrap:hover .bf-amazon-btn,.bf-amazon-btn:focus{opacity:1}'
    + '@media (hover:none){.bf-amazon-btn{opacity:1}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  document.querySelectorAll('a.post-thumbnail').forEach(function (thumb) {
    var slug = (thumb.getAttribute('href') || '').replace(/^https?:\/\/[^\/]+/, '').replace(/^\/|\/$/g, '');
    var url = AMAZON[slug];
    if (!url) return;
    var wrap = document.createElement('div');
    wrap.className = 'bf-thumb-wrap';
    thumb.parentNode.insertBefore(wrap, thumb);
    wrap.appendChild(thumb);
    var a = document.createElement('a');
    a.className = 'bf-amazon-btn';
    a.href = url;
    a.target = '_blank';
    a.rel = 'nofollow sponsored noopener';
    a.textContent = 'Bei Amazon sehen';
    wrap.appendChild(a);
  });
})();
