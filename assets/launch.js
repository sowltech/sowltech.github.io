// Campaign links default to ordinary product URLs if the script is unavailable.
// The shop remains authoritative for code eligibility, remaining uses and final price.
(() => {
  const expiry = Date.parse('2027-01-06T23:59:00Z');
  const labels = document.querySelectorAll('[data-launch]');
  const links = [...document.querySelectorAll('a[data-launch-link]')].map(a => ({a, original: a.getAttribute('href')}));
  const countdowns = document.querySelectorAll('[data-countdown]');
  function refresh() {
    const left = expiry - Date.now();
    const live = left > 0;
    labels.forEach(el => { el.hidden = !live; });
    links.forEach(({a, original}) => {
      a.setAttribute('href', live ? original.replace(/(gumroad\.com\/l\/[a-z0-9]+)(?=\?|$)/, '$1/LAUNCH25') : original);
    });
    countdowns.forEach(el => {
      const days = Math.ceil(left / 864e5);
      el.textContent = live ? (days > 1 ? ` (${days} days left)` : ' (last day)') : '';
    });
    return live;
  }
  refresh();
  setInterval(refresh, 1000 * 30);
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
})();
