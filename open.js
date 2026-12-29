// Shows what the app does for each service, from the same data the app uses.
import { stack } from './stack.js';
const root = document.getElementById('open-app');
const make = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };
const order = ['jellyfin', 'immich', 'navidrome', 'homeassistant', 'open-webui', 'nginx', 'tailscale'];
const apps = [...order.map((id) => stack.find((a) => a.id === id)), ...stack.filter((a) => !order.includes(a.id))];
const select = make('select', { id: 'which-app' }, ...apps.map((a) => make('option', { value: a.id, textContent: a.name })));
const facts = make('dl', { className: 'facts-list' }), file = make('pre', { tabIndex: 0 }), says = make('p', { className: 'says' }), learn = make('a', { target: '_blank', rel: 'noreferrer' });
function draw() {
  const a = apps.find((x) => x.id === select.value);
  says.textContent = `${a.does}.`;
  facts.replaceChildren(...a.facts.flatMap((f) => [make('dt', { textContent: f.what }), make('dd', { textContent: f.text })]));
  file.textContent = a.yaml;
  learn.href = a.learn; learn.textContent = `Read how ${a.name}'s makers install it`;
}
select.addEventListener('change', draw);
root.replaceChildren(
  make('div', { className: 'plain-side' }, make('label', { htmlFor: 'which-app', textContent: 'Pick an app' }), select, says, facts, learn),
  make('div', { className: 'file-side' }, make('h3', { textContent: 'The same thing, as Docker reads it' }), file, make('div', { className: 'cmd' }, make('pre', { tabIndex: 0 }, make('code', { textContent: 'docker compose up -d' })))));
draw();
