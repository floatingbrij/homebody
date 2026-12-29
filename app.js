import { drawRoom } from './house.js';
import { Spring, calm, centre, onArrive, play, rubber, toss } from './motion.js';

// The first app is the one Homebody suggests. The rest stay folded away until asked for.
const rooms = [
  { id: 'control', name: 'Attic', title: 'One address, and a way in', text: 'Puts all your apps on one page, lets your own phone in from anywhere, and warns you when something stops.', apps: [['nginx', 'one page that lists every app'], ['Tailscale', 'a private way in when you are out'], ['Uptime Kuma', 'alerts you when an app stops'], ['Dozzle', 'shows what each app is logging']] },
  { id: 'music', name: 'Music', title: 'Your music, on any phone', text: 'Like Spotify, but with music files you own.', apps: [['Navidrome', 'streams your collection']] },
  { id: 'cinema', name: 'Cinema', title: 'Your films, on any screen', text: 'Turns a folder of films into something like Netflix. You pick one player.', apps: [['Jellyfin', 'free, every feature included'], ['Plex', 'polished, free on home Wi-Fi'], ['Emby', 'tidy, but many parts are paid'], ['Seerr', 'lets family request films']] },
  { id: 'gallery', name: 'Gallery', title: 'Phone photos, kept at home', text: 'Your phone copies its photos here, so you don\'t rent space for them. On a Windows PC we set up from scratch, phones can\'t connect over Wi-Fi yet. We are fixing that first.', apps: [['Immich', 'backs up and finds people in photos']] },
  { id: 'study', name: 'Study', title: 'An AI that stays home', text: 'It runs on your computer. Nothing you type leaves the house.', apps: [['Open WebUI', 'a chat window for local AI models']] },
  { id: 'hall', name: 'Hallway', title: 'One app for every gadget', text: 'Lights, plugs, heating and cameras from different brands, together.', apps: [['Home Assistant', 'controls your devices'], ['ESPHome', 'programs ESP32 devices']] },
  { id: 'workshop', name: 'Basement', title: 'For big collections', text: 'Library tools that sort films, shows and music by themselves. If you\'re not sure, you don\'t need them.', apps: [['Radarr', 'organises films'], ['Sonarr', 'organises TV shows'], ['Lidarr', 'organises music'], ['Bazarr', 'finds subtitles'], ['Prowlarr', 'manages search sources'], ['qBittorrent', 'downloads torrents']] },
];
const STAGGER = 55; // ms between things that arrive as a group
const $ = (id) => document.getElementById(id);
const make = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const house = $('house'), note = $('note'), hint = $('hint'), cord = $('cord');
const doors = new Map(); // room id -> { room, node, light, swing, on }
const seen = new Set();  // rooms already opened by hand: their second visit skips the show
let current = null;

/* ---- Lamps. Light overshoots, then settles. A lamp that was knocked keeps swinging. ---- */
function setLight(door, on) {
  if (door.on === on) return;
  door.on = on;
  door.light.to(on ? 1 : 0);
  door.swing.to(0, door.swing.velocity + (on ? 58 : -34));
}
function tellLights() {
  const dark = [...doors.values()].filter((d) => !d.on).length, all = !dark;
  document.body.classList.toggle('all-lit', all);
  cord.setAttribute('aria-pressed', all);
  cord.setAttribute('aria-label', all ? 'Turn every light off' : 'Turn every light on');
  hint.textContent = all ? 'Every light is on. That\'s all 19 apps.' : `${dark} ${dark === 1 ? 'room' : 'rooms'} still dark.`;
}

/* ---- The card opens out of the room that was pressed. ---- */
const unfold = new Spring(1, (v) => { note.style.transform = v === 1 ? '' : `scale(${0.82 + 0.18 * v})`; note.style.opacity = Math.min(1, 0.25 + v); }, { stiffness: 420, damping: 36 });
const row = ([name, does]) => make('li', {}, make('b', { textContent: name }), ` ${does}`);

function open(room, byHand) {
  const door = doors.get(room.id), first = byHand && !seen.has(room.id);
  current = room.id;
  setLight(door, true);
  for (const [id, d] of doors) d.node.setAttribute('aria-pressed', id === current);

  const [pick, ...others] = room.apps;
  const list = make('ul', {}, row(pick));
  note.replaceChildren(make('h2', { textContent: room.title }), make('p', { textContent: room.text }), list);
  if (others.length) note.append(make('details', {}, make('summary', { textContent: `${others.length} more in this room` }), make('ul', {}, ...others.map(row))));
  if (!byHand) return;

  seen.add(room.id);
  tellLights();
  const from = centre(door.node), box = note.getBoundingClientRect();
  note.style.transformOrigin = `${from.x - box.left}px ${from.y - box.top}px`;
  unfold.value = Math.min(unfold.value, first ? 0 : 0.6);
  unfold.to(1);
  if (first) {
    toss(Object.assign(make('i', { className: 'spark' })), door.node, note, { duration: 380, lift: 70 });
    [...note.children].forEach((n, i) => play(n, [{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 240, delay: i * STAGGER, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
  }
  if (innerWidth <= 1240) note.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
}

for (const room of rooms) {
  const node = make('button', { type: 'button', className: `room ${room.id}`, onclick: () => open(room, true) }, drawRoom(room.id), make('span', { className: 'beam', textContent: room.name }));
  node.dataset.press = '0.965';
  const door = { room, node, on: false,
    light: new Spring(0, (v) => node.style.setProperty('--lit', Math.max(0, v).toFixed(3)), { stiffness: 260, damping: 15 }),
    swing: new Spring(0, (v) => node.style.setProperty('--swing', `${v.toFixed(2)}deg`), { stiffness: 46, damping: 2.6 }) };
  // Anticipation: the bulb warms while the finger is still down.
  node.addEventListener('pointerdown', () => { if (!door.on) door.light.to(0.22); });
  for (const end of ['pointerleave', 'pointercancel']) node.addEventListener(end, () => { if (!door.on) door.light.to(0); });
  doors.set(room.id, door); house.insertBefore(node, cord);
}

/* ---- The cord. It follows the hand, gives less the further it is pulled, and clicks once per pull. ---- */
{
  const LENGTH = 130, CLICK = 34, LIMIT = 46; // px of string, pull that switches, pull where it starts to resist
  const string = cord.querySelector('.string'), knob = cord.querySelector('.knob');
  const pull = new Spring(0, (v) => { string.style.transform = `scaleY(${(LENGTH + v) / LENGTH})`; knob.style.transform = `translateY(${v}px)`; }, { stiffness: 300, damping: 11 });
  const sway = new Spring(0, (v) => { cord.style.rotate = `${v}deg`; }, { stiffness: 60, damping: 3.4 });
  let start = null, clicked = false, waits = [];

  function switchAll() {
    const on = [...doors.values()].some((d) => !d.on);
    waits.forEach(clearTimeout);
    // From the top of the house down, so the light seems to fall through it.
    waits = [...doors.values()].map((d, i) => setTimeout(() => { setLight(d, on); if (i === doors.size - 1) tellLights(); }, calm.matches ? 0 : i * STAGGER));
  }
  cord.addEventListener('pointerdown', (e) => { cord.setPointerCapture(e.pointerId); start = { x: e.clientX, y: e.clientY }; clicked = false; pull.to(6); });
  cord.addEventListener('pointermove', (e) => {
    if (!start) return;
    const d = Math.max(0, e.clientY - start.y);
    pull.jump(d > LIMIT ? LIMIT + rubber(d - LIMIT, 46) : d);
    sway.jump(Math.max(-16, Math.min(16, (start.x - e.clientX) * 0.18)));
    if (d > CLICK && !clicked) { clicked = true; switchAll(); }
  });
  const release = (e) => {
    if (!start) return;
    const tapped = !clicked && e.type === 'pointerup' && Math.abs(e.clientY - start.y) < 8;
    start = null;
    if (tapped) tug(); else { pull.to(0); sway.to(0); }
  };
  const tug = () => { switchAll(); pull.to(0, 620); sway.to(0, 26); };
  cord.addEventListener('pointerup', release); cord.addEventListener('pointercancel', release);
  cord.addEventListener('click', (e) => { if (e.detail === 0) tug(); }); // keyboard and assistive tech
}

/* ---- Below ground ---- */
for (const row of document.querySelectorAll('[data-room]')) row.querySelector('.peek').append(drawRoom(row.dataset.room));
onArrive(document.querySelector('.last'), () => document.querySelector('.last').classList.add('lit'), 0.5);

setTimeout(() => { if (!current) open(rooms.find((r) => r.id === 'gallery')); }, 250);
