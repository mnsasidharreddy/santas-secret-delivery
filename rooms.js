// ===== One Night in the Village =====
const svg = (body, box = '0 0 60 60') => `<svg viewBox="${box}">${body}</svg>`;
const line = (d, color, w = 4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const circle = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const shape = (d, color) => `<path d="${d}" fill="${color}"/>`;

// [name, big gift?, drawing]
const GIFTS = {
  globe: ['Globe', true, circle(30, 25, 20, '#3b8ed0') + shape('M18 14l14-3 4 10-10 8-9-5zM34 30l10 2-6 10z', '#57a85a') + line('M30 46v8M18 55h24', '#c99a4b')],
  cycle: ['Cycle', true, line('M14 44L26 24h16l6 20M26 24l8 20H14M38 16h8', '#e0455e') + [14, 48].map(x => `<circle cx="${x}" cy="44" r="11" fill="none" stroke="#333" stroke-width="4"/>`).join('')],
  art: ['Art box', false, shape('M6 20h48v32H6z', '#a86b3c') + ['#e0455e', '#ffd36b', '#3b8ed0', '#57a85a'].map((c, i) => circle(15 + i * 10, 36, 4, c)).join('')],
  lamp: ['Night lamp', false, shape('M16 28l8-20h12l8 20z', '#ffd36b') + line('M30 28v22M18 52h24', '#7a4a2e', 5)],
  scope: ['Telescope', true, line('M12 30L46 12', '#56608f', 11) + line('M29 24l-13 30M29 24l13 30M29 24v30', '#7a4a2e')],
  drum: ['Drum', true, shape('M10 22h40v26H10z', '#c2334d') + '<ellipse cx="30" cy="22" rx="20" ry="7" fill="#fff6da"/>' + line('M12 8l20 14M48 8L28 22', '#a86b3c', 3)],
  robot: ['Robot', false, shape('M16 8h28v20H16zM12 32h36v22H12z', '#9aa6b8') + circle(24, 18, 4, '#e0455e') + circle(36, 18, 4, '#e0455e')],
  ball: ['Football', false, circle(30, 32, 22, '#fff') + shape('M30 20l11 8-4 13H23l-4-13z', '#222')]
};
// Every child has their own room colour and three belongings: [drawing, what Santa notices]
const KIDS = [
  { name: 'Meera', gift: 'globe', wall: '#285a74', skin: '#c98d62', items: [
    [shape('M4 22h38l14 8v4l-14 8H4z', '#bfe6f0') + shape('M14 36h24l-4 4H18z', '#7a4a2e') + line('M26 36V24l10 9z', '#fff', 2), 'A ship in a bottle. A tag reads "Papa built this before he sailed."'],
    [shape('M32 56C6 40 6 8 32 8s26 32 0 48z', '#f4b6a0') + line('M32 54V10M32 54L18 14M32 54l14-40', '#c2735c', 2), 'A seashell from a port far away. She holds it to her ear at night.'],
    [shape('M4 6h52v48H4z', '#fff6da') + line('M10 40q14-30 24-8t18-14', '#c2334d', 2) + circle(52, 18, 5, '#c2334d'), 'A hand-drawn sea chart. "Where is Papa today?" is written at the bottom.']] },
  { name: 'Arjun', gift: 'cycle', wall: '#7a5230', skin: '#a86b45', items: [
    [shape('M6 14h48v36H6z', '#eee8d8') + line('M12 22h36M12 30h16M12 38h16M34 30h14v12H34z', '#555', 2), 'A bundle of newspapers. He delivers them before school.'],
    [shape('M8 16h34v22q2 8 14 10v10H8z', '#6b4630') + circle(30, 52, 6, '#222') + line('M8 58h48', '#ddd', 3), 'A shoe with a hole right through the sole. It is a long walk.'],
    [`<circle cx="30" cy="30" r="24" fill="none" stroke="#222" stroke-width="6"/>` + line('M30 8v44M8 30h44M15 15l30 30M45 15L15 45', '#bbb', 2), 'An old wheel he found. He spins it and pretends to ride.']] },
  { name: 'Sofia', gift: 'art', wall: '#6d4b86', skin: '#f1c29c', items: [
    [line('M8 46q10-36 22-12t24-20', '#fff', 3) + circle(18, 16, 7, '#ffd36b') + line('M6 54h48', '#8fd3ff'), 'Chalk drawings all over the floor, because there is no paper.'],
    [shape('M14 22h30l-4 34H18z', '#dfe8f5') + line('M22 26L14 6M32 26l4-22M38 28L52 10', '#a86b3c') + circle(14, 6, 5, '#e0455e') + circle(36, 5, 5, '#3b8ed0'), 'Brushes made from twigs and her own hair ribbon.'],
    [shape('M30 4Q62 30 30 56Q-2 30 30 4z', '#e8843c') + line('M30 8v46M30 24l12-8M30 36l-13-9', '#7a3d12', 2), 'A leaf, carefully painted with beetroot juice.']] },
  { name: 'Kofi', gift: 'lamp', wall: '#2f5948', skin: '#7a4a2e', items: [
    [shape('M22 30h16v26H22z', '#fff6da') + shape('M30 8q10 12 0 20q-10-8 0-20z', '#ffb53c') + line('M14 57h32', '#c99a4b'), 'A candle burnt almost to nothing.'],
    [line('M8 12v34M17 12v34M26 12v34M35 12v34M3 40L40 18M46 12v34M55 12v34', '#eee', 3), 'Scratch marks by the pillow. He counts until the power returns.'],
    [circle(30, 40, 16, '#b07b4a') + circle(30, 20, 13, '#b07b4a') + circle(18, 10, 6, '#b07b4a') + circle(42, 10, 6, '#b07b4a') + circle(25, 18, 2, '#111') + circle(35, 18, 2, '#111'), 'A teddy placed facing the door, "to keep watch in the dark".']] },
  { name: 'Noah', gift: 'scope', wall: '#232c5e', skin: '#e0a87c', items: [
    [line('M10 46L48 14', '#c99a4b', 12) + circle(49, 13, 7, '#222'), 'A cardboard tube with a marble taped at one end.'],
    [circle(30, 30, 25, '#e8e6d8') + circle(22, 22, 6, '#bab7a6') + circle(38, 36, 8, '#bab7a6') + circle(22, 42, 3, '#bab7a6'), 'A moon chart with a new drawing for every night this month.'],
    [shape('M30 4l7 18h19L41 34l6 20-17-12-17 12 6-20L4 22h19z', '#ffe27a'), 'Glow stars on the ceiling, arranged exactly like the real sky.']] }
];
const NIGHT = 300; // seconds from 10 PM to 6 AM
let startedAt = 0, homes = [], sack = null, gifts = {};

const elapsed = () => Math.min(1, (Date.now() - startedAt) / 1000 / NIGHT);
const dawn = () => startedAt ? Math.max(0, (elapsed() - .8) * 5) : 0;
function stopNight() { startedAt = 0; $('clock').innerHTML = ''; document.body.classList.remove('morning'); }
function tick() {
  if (!startedAt || phase !== 'night' || $('help').innerHTML) return;
  const t = elapsed(), left = Math.ceil(NIGHT * (1 - t));
  $('clock').innerHTML = svg(circle(30, 30, 28, '#14204a') + `<circle cx="30" cy="30" r="24" fill="none" stroke="${t > .8 ? '#ff5a5a' : '#ffd36b'}" stroke-width="6" stroke-dasharray="${150.8 * (1 - t)} 151" transform="rotate(-90 30 30)"/>` + line(`M30 30L${30 + Math.sin(t * 6.283) * 21} ${30 - Math.cos(t * 6.283) * 21}`, '#fff', 3) + circle(30, 30, 3, '#fff')) + `<b>${left / 60 | 0}:${String(left % 60).padStart(2, '0')}</b><br>till sunrise`;
  moveMoon(t);
  if (t >= 1) morning();
}
// the moon crosses the bedroom window in an upside-down U
function moveMoon(t) {
  const m = $('moon'); if (!m) return;
  m.setAttribute('cx', 285 + 100 * t); m.setAttribute('cy', 100 - Math.sin(Math.PI * t) * 60);
  $('sky').setAttribute('fill', `hsl(${225 + 150 * Math.max(0, t - .7)},55%,${14 + 45 * t * t}%)`);
}
let santa = svg(shape('M14 90h14v-20H14zM34 90h14v-20H34z', '#222') + shape('M8 74q2-38 23-38t23 38z', '#c2334d') + shape('M8 68h46v8H8z', '#fff') + circle(31, 26, 13, '#f1c29c') + shape('M17 28q14 34 28 0q-14 10-28 0z', '#fff') + shape('M17 19Q30-8 52 10L45 19z', '#c2334d') + shape('M16 16h30v6H16z', '#fff') + circle(53, 11, 5, '#fff') + circle(26, 24, 2, '#222') + circle(36, 24, 2, '#222'), '0 0 62 90');

function start() {
  homes = shuffle(KIDS); sack = null; gifts = {}; startedAt = Date.now(); phase = 'night'; village();
}
function scene(title, body, buttons) {
  screen(`<h2>${title}</h2>${body}`, buttons, 'wide');
}
function houseArt(wall, lit = '#ffd36b') {
    const pane = x => `<rect x="${x}" y="62" width="24" height="24" fill="${lit}" stroke="#f4efe2" stroke-width="3"/><path d="M${x + 12} 62v24M${x} 74h24" stroke="#f4efe2" stroke-width="2"/><rect x="${x - 3}" y="86" width="30" height="5" fill="#fff"/>`;
    return `<svg viewBox="0 0 140 126"><defs><pattern id="brick" width="16" height="10" patternUnits="userSpaceOnUse"><path d="M0 0h16M0 5h16M4 0v5M12 5v5" stroke="#0005" fill="none"/></pattern><linearGradient id="side"><stop stop-color="#fff3"/><stop offset="1" stop-color="#0007"/></linearGradient></defs>
      <rect x="98" y="12" width="14" height="34" fill="#8a3b32"/><rect x="95" y="9" width="20" height="6" fill="#fff"/>
      ${['', 'url(#brick)', 'url(#side)'].map(f => `<rect x="18" y="50" width="104" height="66" fill="${f || wall}"/>`).join('')}
      <path d="M6 56L70 8l64 48z" fill="#3b2a35"/><path d="M6 56L70 8l64 48-9 2-55-40-55 40z" fill="#fff"/><path d="M20 55l4 11 4-11M42 55l3 8 3-8M96 55l3 9 3-9M114 55l4 12 4-12" fill="#dff1ff"/>
      ${pane(28)}${pane(88)}<path d="M60 116V78q10-12 20 0v38z" fill="#4a2a1c"/><circle cx="70" cy="84" r="7" fill="none" stroke="#2f8f57" stroke-width="4"/><circle cx="70" cy="91" r="2.5" fill="#e0455e"/><circle cx="76" cy="100" r="2" fill="#ffd36b"/>
      <path d="M0 118q35-10 70-2t70-1v11H0z" fill="#fff"/></svg>`;
}
function village() {
  const house = (k, i) => {
    const lit = k.name in gifts ? '#2a2f45' : '#ffd36b';
    return `<button class="home" data-i="${i}" ${k.name in gifts ? 'disabled' : ''}>${houseArt(k.wall, lit)}${k.name}${k.name in gifts ? ' (done)' : ''}</button>`;
  };
  scene(`${safe(player)}, pick a house`, `<div class="village">${homes.map(house).join('')}<div class="santa">${santa}</div></div><p>In your sack: <b>${sack ? GIFTS[sack][0] : 'nothing'}</b></p>`,
    [['Gift room', inventory], ['End the night', morning]]);
  document.querySelectorAll('.home').forEach(b => { b.onclick = () => room(homes[+b.dataset.i]); });
}
function inventory() {
  const left = Object.keys(GIFTS).filter(id => !Object.values(gifts).includes(id));
  scene('Gift room', `<p>One of each. Tap a gift to carry it.</p><div class="shelf">${left.map(id => `<button class="gift ${id === sack ? 'chosen' : ''}" data-id="${id}">${svg(GIFTS[id][2])}${GIFTS[id][0]}<small>${GIFTS[id][1] ? 'big' : 'fits a sock'}</small></button>`).join('')}</div>`, [['Back to village', village]]);
  document.querySelectorAll('.gift').forEach(b => { b.onclick = () => { sack = b.dataset.id; village(); }; });
}
function room(kid) {
  const at = (x, y, w, body, attrs) => `<g transform="translate(${x} ${y}) scale(${w / 60})" ${attrs}><rect width="60" height="60" fill="transparent"/>${body}</g>`;
  const spots = shuffle([[30, 28], [30, 135], [495, 28]]);
  const art = shape('M0 0h600v240H0z', kid.wall) + shape('M0 240h600v100H0z', '#4d3326') + [265, 290, 315].map(y => line(`M0 ${y}H600`, '#0004', 2)).join('') + shape('M0 0h600v240H0z', 'url(#shade)') +
    '<rect id="sky" x="270" y="20" width="130" height="105"/><circle id="moon" r="13" fill="#fff3c4"/>' + line('M270 20h130v105H270zM335 20v105M270 72h130', '#e8dcc4', 6) + shape('M255 12h28q-4 70-28 125zM415 12h-28q4 70 28 125z', '#c2334d') +
    shape('M150 190h310v85H150z', '#c2334d') + shape('M140 150h22v135h-22z', '#7a4a2e') + shape('M165 178h80v32h-80z', '#f4efe2') +
    circle(212, 178, 26, kid.skin) + shape('M185 176q4-34 44-24q14 8 9 22q-24-18-53 2z', '#2b1b12') + line('M198 182q6 5 11 0M218 182q6 5 11 0', '#3a2418', 2) +
    shape('M235 200q100-35 225 0v75H235z', '#1f6b52') + line('M255 225q90-25 190 0M250 250q90-20 200 0', '#0003', 5) + 
    [[14, 114, 118], [14, 222, 118], [478, 114, 112]].map(([x, y, w]) => shape(`M${x} ${y}h${w}v9h-${w}zM${x + 8} ${y + 9}h6l12 0-18 18zM${x + w - 8} ${y + 9}h-18l18 18z`, '#9a6a42')).join('') +
    shape('M505 165h88v110h-88z', '#6b4630') + [170, 205, 240].map(y => [0, 1, 2, 3, 4, 5, 6].map(i => shape(`M${511 + i * 11} ${y + i % 3 * 3}h8v${28 - i % 3 * 3}h-8z`, ['#e0455e', '#ffd36b', '#3b8ed0', '#57a85a'][(i + y) % 4])).join('') + line(`M505 ${y + 30}h88`, '#c99a4b', 5)).join('') +
    kid.items.map(([draw], i) => at(...spots[i], 85, draw, `class="obj" data-i="${i}" tabindex="0" role="button" aria-label="clue ${i + 1}"`)).join('') +
    at(440, 180, 60, shape('M18 0h24v36q0 20-24 20Q0 54 6 42l12-8z', '#e0455e') + shape('M16 0h28v9H16z', '#fff'), 'class="obj drop" data-size="small" tabindex="0" role="button" aria-label="sock"') +
    at(45, 235, 85, line('M5 12h50v40H5z', '#fff8', 2), 'class="obj drop" data-size="big" tabindex="0" role="button" aria-label="floor beside the bed"');
  scene(`${kid.name}'s bedroom`, `<div class="room">${svg('<defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#0007"/><stop offset="1" stop-color="#0000"/></linearGradient><radialGradient id="beam"><stop offset=".45" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="torch"><rect width="600" height="340" fill="#fff"/><rect x="270" y="20" width="130" height="105" fill="#000"/><circle id="light" cx="212" cy="178" r="100" fill="url(#beam)"/></mask></defs>' + art + '<rect width="600" height="340" fill="#02030cee" mask="url(#torch)" pointer-events="none"/>' + [0, 1, 2].map(i => `<text x="250" y="170" fill="#fff" font-size="${18 + i * 6}" opacity="0">z<animate attributeName="opacity" values="0;1;0" dur="3s" begin="${i}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;45 -55" dur="3s" begin="${i}s" repeatCount="indefinite"/></text>`).join(''), '0 0 600 340')}</div>
    <p id="clue" aria-live="polite">Tap the things in the room. ${sack ? `You carry the ${GIFTS[sack][0]}.` : 'Your sack is empty.'}</p>`, [['Back to village', village], ['Gift room', inventory]]);
  const picture = document.querySelector('.room svg');
  picture.onpointermove = picture.onpointerdown = e => {
    const r = picture.getBoundingClientRect();
    $('light').setAttribute('cx', (e.clientX - r.left) * 600 / r.width); $('light').setAttribute('cy', (e.clientY - r.top) * 340 / r.height);
  };
  moveMoon(elapsed());
  document.querySelectorAll('.obj').forEach(g => {
    g.onclick = () => {
      if (!g.dataset.size) { $('clue').textContent = kid.items[+g.dataset.i][1]; return; }
      if (!sack) { $('clue').textContent = 'Your sack is empty. Visit the gift room first.'; return; }
      if ((GIFTS[sack][1] ? 'big' : 'small') !== g.dataset.size) { $('clue').textContent = GIFTS[sack][1] ? 'Too big for the sock. Put it beside the bed.' : 'This small gift belongs in the sock.'; return; }
      gifts[kid.name] = sack; sack = null;
      Object.keys(gifts).length === homes.length ? morning() : village();
    };
    g.onkeydown = e => { if (e.key === 'Enter') g.onclick(); };
  });
}
function morning() {
  if (phase !== 'night') return;
  phase = 'end'; startedAt = Date.now() - NIGHT * 1000; $('clock').innerHTML = ''; document.body.classList.add('morning');
  const happy = homes.filter(k => gifts[k.name] === k.gift).length;
  const child = k => {
    const id = gifts[k.name], glad = id === k.gift;
    return `<div class="kid ${glad ? '' : 'sad'}">${svg(shape('M20 100q2-40 25-40t25 40z', k.wall) + circle(45, 36, 26, '#2b1b12') + circle(45, 40, 22, k.skin) + circle(37, 37, 3, '#111') + circle(53, 37, 3, '#111') + line(glad ? 'M35 48q10 12 20 0' : 'M35 55q10-11 20 0', '#5a1f1f', 3) + (glad ? '' : line('M36 43v11M54 43v11', '#3aa0ff', 3)) + (id ? `<g transform="translate(24 62) scale(.7)">${GIFTS[id][2]}</g>` : ''), '0 0 90 100')}
      <b>${k.name}</b><br>${glad ? 'is overjoyed' : id ? `got a ${GIFTS[id][0]}, wished for a ${GIFTS[k.gift][0]}` : 'found nothing'}</div>`;
  };
  scene(`Good morning, ${safe(player)}`, `<p>${happy} of 5 children are smiling.</p><div class="kids">${homes.map(child).join('')}</div>`, [['Play again', start], ['All games', chooser]]);
}

// Optional real pictures: any assets/<name>.png replaces the drawing
for (const id of [...Object.keys(GIFTS), 'santa']) {
  const img = new Image();
  img.onload = () => {
    if (id === 'santa') santa = `<svg viewBox="0 0 62 90"><image href="${img.src}" width="62" height="90"/></svg>`;
    else GIFTS[id][2] = `<image href="assets/${id}.png" width="60" height="60"/>`;
  };
  img.src = `assets/${id}.png`;
}
