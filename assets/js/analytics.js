(() => {
  const id = document.querySelector('meta[name="ga-measurement-id"]')?.content;
  const choiceKey = 'pascual-analytics-choice';
  if (!id) return;

  const load = () => {
    if (window.gtag) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.append(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
    window.dispatchEvent(new Event('restaurant-analytics-ready'));
    if (document.body.dataset.pageType === 'menu') window.gtag('event', 'view_menu', { menu_name: document.body.dataset.menuName });
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (link.classList.contains('guide-promo')) {
        window.gtag('event', 'select_promotion', {promotion_id:'blossom_discover', creative_slot:'guide_footer', page_path:location.pathname, language:document.documentElement.lang});
        return;
      }
      const whatsapp = href.match(/^https:\/\/wa\.me\/(\d+)/);
      if (whatsapp) {
        const restaurant = {'50664403850':'pascual','50684925051':'playa_grande','50685005950':'las_catalinas'}[whatsapp[1]];
        window.gtag('event', 'reservation_whatsapp', { restaurant, language:document.documentElement.lang, page_path: location.pathname });
        return;
      }
      const eventName = href.startsWith('tel:') ? 'contact_click' : href.startsWith('mailto:') ? 'contact_click' : href.includes('google.com/maps') ? 'directions_click' : href.includes('instagram.com') || href.includes('facebook.com') ? 'social_click' : href.includes('/menu-') ? 'select_menu' : '';
      if (eventName) window.gtag('event', eventName, { page_path:location.pathname, language:document.documentElement.lang, link_url: link.href, link_text: link.textContent.trim() });
    });
  };

  const choice = localStorage.getItem(choiceKey);
  if (choice === 'accepted') return load();
  if (choice === 'declined') return;
  const banner = document.createElement('aside');
  banner.className = 'analytics-notice';
  if (document.documentElement.lang.startsWith('es')) {
    banner.innerHTML = '<p>Usamos analítica opcional para entender las visitas. <a href="/privacy/">Privacidad</a></p><button type="button" data-choice="declined">Rechazar</button><button type="button" data-choice="accepted">Aceptar</button>';
  } else banner.innerHTML = '<p>We use optional analytics to understand site use. <a href="/privacy/">Privacy</a></p><button type="button" data-choice="declined">Decline</button><button type="button" data-choice="accepted">Accept analytics</button>';
  banner.addEventListener('click', (event) => {
    const choice = event.target.dataset.choice;
    if (!choice) return;
    localStorage.setItem(choiceKey, choice);
    banner.remove();
    if (choice === 'accepted') load();
  });
  document.body.append(banner);
})();
