// Suggests a first set of services. Names, jobs and memory come from the app's own catalog.
import { stack } from './stack.js';
const form = document.getElementById('wants'), out = document.getElementById('suggestion');
const app = (id) => stack.find((a) => a.id === id);
const make = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const answers = { films: ['jellyfin'], photos: ['immich'], music: ['navidrome'], home: ['homeassistant'], ai: ['open-webui'], away: ['nginx', 'tailscale'] };
const why = {
  jellyfin: 'Free, with every feature included. The easiest one to learn on.', immich: 'The closest thing to Google Photos. Set up a second copy before you rely on it.',
  navidrome: 'Light and quick. Jellyfin can also play music, if you want one app fewer.', homeassistant: 'Works with thousands of brands. Give it an evening.',
  'open-webui': 'Good for simple questions. The smallest AI model needs about 6 GB of memory.', nginx: 'Puts all your apps on one page, with one address.', tailscale: 'Lets your own phone in from anywhere, without opening your router.',
};
function draw() {
  const wants = new FormData(form).getAll('want'), memory = Number(new FormData(form).get('memory'));
  if (!wants.length) return out.replaceChildren(make('p', { className: 'verdict', textContent: 'Tick at least one.' }));
  const ai = wants.includes('ai') && memory < 8;
  const ids = wants.filter((w) => w !== 'ai' || !ai).flatMap((w) => answers[w]), need = ids.reduce((n, id) => n + app(id).memoryMB, 0) / 1024;
  const room = memory * .6;
  const verdict = ai ? ids.length ? 'We left the AI out. It needs 8 GB or more.' : 'This computer is too small for AI. It needs 8 GB or more.' : need > room ? `That is a lot for ${memory} GB. Start with the first one and see how it feels.`
    : ids.length > 3 ? 'It will all fit. Still, install them one at a time.' : 'A good first set. It will run comfortably.';
  out.replaceChildren(make('p', { className: 'verdict', textContent: verdict }),
    ...(!ids.length ? [] : [make('ol', {}, ...ids.map((id) => make('li', {}, make('b', { textContent: app(id).name }), make('span', { textContent: why[id] })))),
    make('p', { className: 'fine', textContent: `Together they use roughly ${need.toFixed(1)} GB of memory. Windows or Linux needs some too.` })]));
}
form.addEventListener('change', draw);
form.addEventListener('submit', (e) => e.preventDefault());
draw();
