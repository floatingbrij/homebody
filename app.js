import { drawRoom } from './house.js';

const rooms = [
  { id: 'control', name: 'Attic', title: 'Know when something stops', text: 'These watch the other apps. You can skip them on day one.', apps: [['Uptime Kuma', 'alerts you when an app stops'], ['Dozzle', 'shows what each app is logging']] },
  { id: 'music', name: 'Music', title: 'Your music, on any phone', text: 'Like Spotify, but with music files you own.', apps: [['Navidrome', 'streams your collection']] },
  { id: 'cinema', name: 'Cinema', title: 'Your films, on any screen', text: 'Turns a folder of films into something like Netflix. You pick one player.', apps: [['Jellyfin', 'free, every feature included'], ['Plex', 'polished, free on home Wi-Fi'], ['Emby', 'tidy, but many parts are paid'], ['Seerr', 'lets family request films']] },
  { id: 'gallery', name: 'Gallery', title: 'Phone photos, kept at home', text: 'Your phone copies its photos here, so you don\'t rent space for them.', apps: [['Immich', 'backs up and finds people in photos']] },
  { id: 'study', name: 'Study', title: 'An AI that stays home', text: 'It runs on your computer. Nothing you type leaves the house.', apps: [['Open WebUI', 'a chat window for local AI models']] },
  { id: 'hall', name: 'Hallway', title: 'One app for every gadget', text: 'Lights, plugs, heating and cameras from different brands, together.', apps: [['Home Assistant', 'controls your devices'], ['ESPHome', 'programs ESP32 devices']] },
  { id: 'workshop', name: 'Basement', title: 'For big collections', text: 'Library tools that sort films, shows and music by themselves. If you\'re not sure, you don\'t need them.', apps: [['Radarr, Sonarr and Lidarr', 'organise films, TV and music'], ['Bazarr', 'finds subtitles'], ['Prowlarr', 'manages search sources'], ['qBittorrent', 'downloads torrents']] },
];
const make = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const house = document.getElementById('house'), note = document.getElementById('note'), hint = document.getElementById('hint');
const lit = new Set(), doors = new Map();

function open(room, byHand) {
  lit.add(room.id);
  for (const [id, d] of doors) { d.classList.toggle('lit', lit.has(id)); d.setAttribute('aria-pressed', id === room.id); }
  note.replaceChildren(make('h2', { textContent: room.title }), make('p', { textContent: room.text }),
    make('ul', {}, ...room.apps.map(([name, does]) => make('li', {}, make('b', { textContent: name }), ` ${does}`))));
  if (!byHand) return;
  if (innerWidth <= 1240) note.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const left = rooms.length - lit.size;
  hint.textContent = left ? `${left} ${left === 1 ? 'room' : 'rooms'} still dark.` : 'Every light is on. That\'s all 17 apps.';
  document.body.classList.toggle('all-lit', !left);
}
for (const room of rooms) {
  const door = make('button', { type: 'button', className: `room ${room.id}`, onclick: () => open(room, true) }, drawRoom(room.id), make('span', { className: 'beam', textContent: room.name }));
  doors.set(room.id, door); house.append(door);
}
setTimeout(() => { if (!lit.size) open(rooms[2]); }, 350);
