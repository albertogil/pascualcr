(() => {
  const top = document.querySelector('[data-blossom="top"]');
  const bottom = document.querySelector('[data-blossom="bottom"]');
  if (!top || !bottom) return;
  const es = document.documentElement.lang.startsWith('es');
  const pots = !!document.querySelector('[data-location-menu]');
  const source = pots ? 'potsandbowls' : 'pascual';
  const locationId = location.pathname.includes('playa-grande') ? 'playa_grande' : 'las_catalinas';
  const menu = pots ? 'food' : location.pathname.split('-').pop().replace('/', '');
  const local = ['127.0.0.1', 'localhost'].includes(location.hostname);
  const base = local ? 'http://127.0.0.1:4183' : 'https://blossomgroupcr.com';
  const copy = (en, spanish) => es ? spanish : en;
  const ads = [
    {
      id: 'wedding', path: copy('/wedding-catering/', '/es/catering-bodas/'),
      title: copy('Getting married in Costa Rica?', '¿Se casan en Guanacaste?'),
      detail: copy('From welcome cocktails to the reception, we cater at your villa or wedding venue.', 'Del cóctel de bienvenida a la recepción, llevamos el catering a la villa o al lugar de la boda.'),
      action: copy('Explore wedding catering', 'Ver catering para bodas')
    },
    {
      id: 'weekend', path: copy('/breakfast-brunch-catering/', '/es/desayunos-brunch-a-domicilio/'),
      title: copy('One last brunch after the wedding', 'Un brunch para despedir a los invitados'),
      detail: copy('Get everyone together at the villa for gallo pinto, waffles and coffee before they head home.', 'Reúnan a todos en la villa para compartir gallo pinto, waffles y café antes del viaje de regreso.'),
      action: copy('Plan a farewell brunch', 'Planear el brunch')
    },
    {
      id: 'corporate', path: copy('/corporate-community-events/', '/es/eventos-empresariales-comunitarios/'),
      title: copy('Hosting a team or school event?', '¿Organizás una actividad de empresa o del cole?'),
      detail: copy('Bring a pizza station, taco bar or coffee break to your next gathering in Guanacaste.', 'Llevamos estaciones de pizza, tacos o un coffee break a tu próxima actividad en Guanacaste.'),
      action: copy('Explore event menus', 'Ver opciones para eventos')
    },
    {
      id: 'vacation', path: copy('/villa-catering/', '/es/catering-a-domicilio/'),
      title: copy('Take a vacation from cooking', 'Dale vacaciones a la cocina'),
      detail: copy('Choose the meals you want delivered to your rental, from the first dinner to the last breakfast.', 'Elegí qué comidas recibir en tu casa de vacaciones, desde la primera cena hasta el último desayuno.'),
      action: copy('Plan my meals', 'Planear mis comidas')
    },
    {
      id: 'birthday', path: copy('/private-events/', '/es/eventos-privados/'),
      title: copy('Your birthday. Your turn to enjoy it.', 'En tu cumple, disfrutá la fiesta'),
      detail: copy('Celebrate at home with your favorite people. Ask us about drinks, tableware and cleanup.', 'Celebrá en casa con tu gente. Podemos incluir bebidas, vajilla y limpieza en tu cotización.'),
      action: copy('Plan my party', 'Cotizar mi fiesta')
    },
    {
      id: 'dining', path: copy('/villa-catering/', '/es/catering-a-domicilio/'),
      title: copy('A private dinner at your villa', 'Una cena privada en tu villa'),
      detail: copy('Pick a menu for your group and ask about a chef cooking on site for selected dishes.', 'Elegí el menú para tu grupo y consultá qué platos puede preparar un chef en tu villa.'),
      action: copy('Explore private dining', 'Planear mi cena')
    },
    {
      id: 'bbq', path: copy('/bbq-catering/', '/es/parrilladas-a-domicilio/'),
      title: copy('You invite the friends. We’ll grill.', 'Vos invitás. Nosotros hacemos la parrillada.'),
      detail: copy('Share grilled meats, fresh tortillas and guacamole at your place. Ask about on-site grilling and cleanup.', 'Compartí carnes, tortillas y guacamole en casa. Consultá por el servicio de parrilla y limpieza.'),
      action: copy('Plan my BBQ', 'Cotizar mi parrillada')
    },
    {
      id: 'breakfast', path: copy('/breakfast-brunch-catering/', '/es/desayunos-brunch-a-domicilio/'),
      title: copy('Breakfast delivered to your villa', 'Desayuno a domicilio en tu villa'),
      detail: copy('Enjoy a slow morning with gallo pinto, handmade tortillas and fresh fruit delivered to your door.', 'Empezá el día sin apuro. Te llevamos gallo pinto, tortillas palmeadas y fruta fresca.'),
      action: copy('Plan breakfast', 'Cotizar desayuno')
    }
  ];

  // Only remember creative IDs in this tab. Filters never rerun the draw.
  const key = 'blossom-last-pair';
  let previous = [];
  try { previous = sessionStorage.getItem(key)?.split(',') || []; } catch {}
  const pool = ads.filter(ad => !previous.includes(ad.id));
  function draw() {
    const weights = pool.map(ad => 16 - ads.indexOf(ad));
    let remaining = Math.random() * weights.reduce((sum, n) => sum + n, 0);
    const index = weights.findIndex(weight => (remaining -= weight) < 0);
    return pool.splice(index, 1)[0];
  }
  const first = draw();
  const second = draw();
  if (local) {
    const preview = ads.find(ad => ad.id === new URLSearchParams(location.search).get('ad'));
    if (preview) {
      render(top, preview);
      render(bottom, ads[(ads.indexOf(preview) + 1) % ads.length]);
      return;
    }
  }
  try { sessionStorage.setItem(key, [first.id, second.id].join(',')); } catch {}
  render(top, first);
  render(bottom, second);

  function render(slot, ad) {
    const position = slot.dataset.blossom;
    const url = new URL(ad.path, base);
    const campaign = 'menu_' + locationId;
    const creative = [ad.id, position, es ? 'es' : 'en', menu, 'v1'].join('_');
    url.search = new URLSearchParams({utm_source: source, utm_medium: 'referral', utm_campaign: campaign, utm_content: creative});
    const link = document.createElement('a');
    link.href = url.href;
    link.className = 'blossom-ad';
    const description = position === 'bottom' ? '<span class="bl-detail">' + ad.detail + '</span>' : '';
    link.innerHTML = '<img alt="" width="720" height="496" loading="' + (position === 'top' ? 'eager' : 'lazy') +
      '" src="/assets/images/blossom/' + ad.id + '.webp"><span class="bl-copy">' +
      '<strong>' + ad.title + '</strong>' + description + '<span class="bl-action">' + ad.action + ' →</span></span>';
    slot.replaceChildren(link);
    const item = { item_id: ad.id, item_name: ad.title, promotion_id: campaign, promotion_name: ad.id, creative_name: creative, creative_slot: position };
    function track(event) {
      if (typeof window.gtag !== 'function') return false;
      window.gtag('event', event, { ...item, items: [item] });
      return true;
    }
    link.addEventListener('click', () => track('select_promotion'));
    let visible = false;
    function impression() {
      if (visible && !document.hidden && track('view_promotion')) {
        observer.disconnect();
        document.removeEventListener('visibilitychange', impression);
        window.removeEventListener('restaurant-analytics-ready', impression);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      impression();
    }, {threshold: 0.5});
    observer.observe(link);
    document.addEventListener('visibilitychange', impression);
    window.addEventListener('restaurant-analytics-ready', impression);
  }
})();
