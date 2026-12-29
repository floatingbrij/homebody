// The fire drill: break the computer, then see what comes back. An illustration, not a real restore.
import { pictures } from './pictures.js';
import { Spring, calm, play, toss } from './motion.js';

const $ = (id) => document.getElementById(id);
const wall = $('wall'), go = $('break'), says = $('drill-says'), scene = $('drill-scene'), box = $('box'), pc = $('pc');
const choices = [...document.querySelectorAll('input[name=copies]')];
const wait = (ms) => new Promise((done) => setTimeout(done, calm.matches ? 0 : ms));
const total = pictures.length;

const frames = pictures.map(({ svg }) => {
  const frame = document.createElement('div');
  frame.className = 'frame';
  frame.innerHTML = svg;
  wall.append(frame);
  return frame;
});
const light = new Spring(1, (v) => scene.style.setProperty('--light', Math.max(0, v).toFixed(3)), { stiffness: 120, damping: 13 });
const hasCopy = () => choices.find((c) => c.checked).value === 'two';
let run = 0; // a newer press makes an older drill stop where it is
let state = 'ready';

function show(next, words, button) {
  state = next;
  scene.dataset.state = next;
  says.textContent = words;
  if (button) go.textContent = button;
}
function reset() {
  run++;
  frames.forEach((f) => f.classList.remove('empty'));
  light.to(1);
  show('ready', `${total} photos on the wall. ${hasCopy() ? 'A second copy is in the box.' : 'There is no other copy.'}`, 'Break the computer');
}

async function drill() {
  const mine = ++run, copy = hasCopy();
  show('broken', 'The computer died. Its photos went with it.', 'Start again');
  play(pc, [{ translate: '0 0' }, { translate: '-5px 0' }, { translate: '5px 0' }, { translate: '-3px 0' }, { translate: '0 0' }], { duration: 260 });
  light.to(0);
  for (const f of [...frames].reverse()) { f.classList.add('empty'); await wait(45); if (mine !== run) return; }
  await wait(1100);
  if (mine !== run) return;
  if (!copy) return show('lost', `0 of ${total} came back. One computer is one copy.`, 'Put them back');

  show('restoring', 'Bringing them back from the box.');
  light.to(.55);
  let back = 0;
  const landed = frames.map(async (f, i) => {
    await wait(i * 130);
    if (mine !== run) return;
    const flying = document.createElement('div');
    flying.className = 'flying';
    flying.dataset.size = 84;
    flying.innerHTML = pictures[i].svg;
    await toss(flying, box, f, { duration: 560, lift: 70 });
    if (mine !== run) return;
    f.classList.remove('empty');
    back++;
    says.textContent = `${back} of ${total} back on the wall.`;
  });
  await Promise.all(landed);
  if (mine !== run) return;
  light.to(1);
  show('passed', `All ${total} came back. That copy works.`, 'Break it again');
}

go.addEventListener('click', () => (['ready', 'passed'].includes(state) ? drill() : reset()));
for (const c of choices) c.addEventListener('change', reset);
reset();
