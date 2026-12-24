// LAUNCH25 ends 2027-01-06 23:59 UTC. After that this hides every offer label and
// strips the code from Gumroad links, so no expired discount is ever advertised.
(() => {
  const left = Date.parse('2027-01-06T23:59:00Z') - Date.now();
  const live = left > 0;
  document.querySelectorAll('[data-launch]').forEach(el => { el.hidden = !live; });
  if (!live) {
    document.querySelectorAll('a[href*="/LAUNCH25"]').forEach(a => { a.href = a.href.replace('/LAUNCH25', ''); });
    return;
  }
  const days = Math.ceil(left / 864e5);
  document.querySelectorAll('[data-countdown]').forEach(el => {
    el.textContent = days > 1 ? ` (${days} days left)` : ' (last day)';
  });
})();
