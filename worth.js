// The honest sum. It is allowed to tell people not to bother.
import { play } from './motion.js';

const $ = (id) => document.getElementById(id);
const form = $('sums'), verdict = $('verdict'), why = $('why'), slip = $('slip'), mail = $('worth-mail');
// Starting points only. People are asked to put in their own numbers.
const money = { USD: { rate: .18, drive: 100, max: 60, start: 10, step: 1 }, EUR: { rate: .30, drive: 95, max: 60, start: 10, step: 1 }, GBP: { rate: .27, drive: 85, max: 60, start: 9, step: 1 }, INR: { rate: 8, drive: 7000, max: 5000, start: 650, step: 10 } };
const watts = { on: 5, laptop: 12, desktop: 50 };
const computers = { on: 'a computer that is always on', laptop: 'an old laptop', desktop: 'an old desktop' };

const field = (name) => form.elements[name];
const show = (n) => new Intl.NumberFormat(undefined, { style: 'currency', currency: field('currency').value, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(Math.round(n) || 0);
const number = (name) => Math.max(0, Number(field(name).value) || 0);

function judge() {
  const saved = number('pay') * 12, power = watts[field('computer').value] * 8.76 * number('rate');
  const drive = field('drive').value === 'have' ? 0 : number('price');
  const yearly = saved - power, months = yearly > 0 ? Math.ceil(drive / yearly * 12) : Infinity;
  const nobody = field('fixer').value === 'nobody';
  let head, text;
  if (nobody) [head, text] = ['Keep your subscription', 'Sooner or later something will stop, and somebody has to look at it. If that is nobody, your photos are safer where they are.'];
  else if (yearly <= 0) [head, text] = ['Not to save money', `Electricity would cost about ${show(power)} a year, and you pay ${show(saved)} now. Do it to keep your things private, or use a computer that is already on.`];
  else if (months > 36) [head, text] = ['Only if you\'d enjoy it', `It would take about ${Math.round(months / 12)} years to pay for itself. That is a hobby, and a good one, but it isn't a saving.`];
  else [head, text] = ['Yes, this could suit you', months ? `The second drive pays for itself in about ${months} ${months === 1 ? 'month' : 'months'}. After that you are ${show(yearly)} a year better off.` : `You already have the parts, so you'd be about ${show(yearly)} a year better off.`];
  return { saved, power, drive, yearly, head, text };
}

function update() {
  const s = judge();
  $('pay-now').textContent = `${show(number('pay'))} a month`;
  $('price-row').hidden = field('drive').value === 'have';
  if (verdict.textContent !== s.head) {
    verdict.textContent = s.head;
    play(verdict, [{ opacity: .2, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
  why.textContent = s.text;
  const first = s.yearly - s.drive;
  const say = (n) => (Math.round(n) < 0 ? `${show(-n)} worse off` : `${show(n)} better off`);
  slip.replaceChildren(...[['Subscriptions you stop', `${show(s.saved)} a year`], ['Extra electricity', `${show(s.power)} a year`], ['Second drive', s.drive ? `${show(s.drive)} once` : 'you have one'], ['First year', say(first)], ['Every year after', say(s.yearly)]].flatMap(([a, b]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = a; dd.textContent = b;
    return [dt, dd];
  }));
  const body = `I have ${computers[field('computer').value]}.\nThe sum on your site said: ${s.head}.\n\nWhat I want on it:\nMy version of Windows:\n`;
  mail.href = `mailto:brijesharun@gmail.com?subject=Homebody%20early%20access&body=${encodeURIComponent(body)}`;
}

function useCurrency() {
  const m = money[field('currency').value], pay = field('pay');
  Object.assign(pay, { max: m.max, step: m.step }); pay.value = m.start;
  field('rate').value = m.rate; field('price').value = m.drive;
}
form.addEventListener('input', (e) => { if (e.target.name === 'currency') useCurrency(); update(); });
form.addEventListener('submit', (e) => e.preventDefault());
useCurrency();
update();
