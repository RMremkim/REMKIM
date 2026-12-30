/* REMKİM V9.2 — sürekli akış, erişilebilir duraklatma ve görünürlük yönetimi */
(() => {
  const flow = document.querySelector('[data-hybrid-flow]');
  if (!flow) return;
  const toggle = flow.querySelector('.v92-motion-toggle');
  if (!toggle) return;
  let paused = false;
  toggle.addEventListener('click', () => {
    paused = !paused;
    flow.classList.toggle('is-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    const label = paused ? 'Harekete devam et' : 'Hareketi duraklat';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) flow.classList.toggle('is-offscreen', !entry.isIntersecting);
    }, {threshold: 0});
    observer.observe(flow);
  }
})();
