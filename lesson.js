// Small helpers for the lessons: copy buttons, and choices that show one answer at a time.
for (const box of document.querySelectorAll('.cmd')) {
  const button = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Copy' });
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(box.querySelector('code').textContent); button.textContent = 'Copied'; } catch { button.textContent = 'Select it to copy'; }
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
  box.append(button);
}
for (const set of document.querySelectorAll('[data-tabs]')) {
  const name = set.dataset.tabs, panels = document.querySelectorAll(`[data-panel^="${name}:"]`);
  const show = () => { const value = set.querySelector('input:checked').value; for (const p of panels) p.hidden = p.dataset.panel !== `${name}:${value}`; };
  document.documentElement.classList.add('has-tabs');
  set.addEventListener('change', show); show();
}
