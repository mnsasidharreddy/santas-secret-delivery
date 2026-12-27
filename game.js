// ===== Edit your details here =====
const CREDITS = { name: 'Mr. Naga Sasidhar Reddy Munnam', university: 'SRM University AP', course: 'MBA 1st year' };

// ===== Helpers =====
const $ = id => document.getElementById(id);
const canvas = $('c'), ctx = canvas.getContext('2d');
const rand = (a, b) => a + Math.random() * (b - a);
const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
const safe = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const campus = new Image(); campus.src = 'assets/campus.jpg';
let player = '', phase = 'menu';

function screen(html, buttons = [], cls = '') {
  $('ui').innerHTML = `<section class="card ${cls}">${html}<div></div></section>`;
  buttons.forEach(([label, action]) => {
    const b = document.createElement('button');
    b.textContent = label; b.onclick = action;
    $('ui').firstChild.lastChild.append(b);
  });
}

// ===== Menu screens =====
function menu() {
  phase = 'menu'; stopNight(); current = null; document.body.classList.remove('playing');
  screen(`<h1>Santa's Secret Delivery</h1>    <input id="name" maxlength="16" placeholder="Your name" size="24" aria-label="Your name" value="${safe(player)}">`,
    [['Start game', enter], ['Credits', credits]]);
}
function enter() {
  player = $('name').value.trim();
  if (!player) { $('name').placeholder = 'Enter your name first'; $('name').focus(); return; }
  chooser();
}
function chooser() {
  stopNight(); phase = 'menu';
  document.body.classList.remove('playing');
  screen(`<h2>${safe(player)}, choose a game</h2><div class="games"></div>`, [['Back', menu]], 'wide');
  GAMES.forEach(([name, play, how], i) => {
    const b = document.createElement('button');
    b.textContent = name; b.onclick = () => { HELP[i] = how; intro(i, play); };
    document.querySelector('.games').append(b);
  });
}
const HELP = {};
const GAMES = [
  ['Midnight Santa', () => start(), '<li>Deliver to five sleeping children before sunrise.</li><li>Click or touch a house. Move the mouse or your finger to shine the torch, and click things to read clues.</li><li>Gift room button: pick one gift. Then click the sock (small gift) or the floor box (big gift).</li>'],
  ['Snow Path', () => snowPath(), '<li>Walk to every house, one neighbouring square at a time, by clicking or touching it.</li><li>You cannot step on your footprints or on trees.</li><li>Restart level button: try the same level again.</li>'],
  ['Sock It to Me', () => catchGifts(), '<li>Move the mouse or slide your finger to move the sock.</li><li>Catch gifts and dodge bombs. Three bombs end the game.</li>'],
  ['Snowman Peekaboo', () => snowballs(), '<li>Click or touch the snowman before he moves. Space also throws at the last pointer position.</li><li>Catch him 12 times in 30 seconds.</li>'],
  ['Chimney Drop', () => chimneyDrop(), '<li>Press Space, click or touch to drop a gift.</li><li>Drop it straight into the chimney. Score 6 in 40 seconds.</li>'],
  ['Sky-High Sleigh', () => sleighFlight(), '<li>Press Space to fly up (you can also hold the screen).</li><li>Fly as far as you can without touching a tree or cloud.</li>'],
  ['Frosty Skyscraper', () => stackSnow(), '<li>Press Space, click or touch the pad to drop a block.</li><li>Only the overlapping part stays. A complete miss ends the game.</li>'],
  ['Twinkle Recall', () => lightMemory(), '<li>Watch the lights, then click or touch them in the same order.</li><li>It continues until you make a mistake.</li>'],
  ['Present Pairs', () => giftPairs(), '<li>Click or touch two cards to turn them over.</li><li>Find all pairs. Next level button: play a bigger board.</li>'],
  ['Jingle Jigsaw', () => campusPuzzle(), '<li>Click or touch a piece to lift it, then another to swap them.</li><li>Rebuild the whole picture.</li>']
];
let current = null;
function intro(game, play) {
  current = game;
  screen(`<h2>How to play</h2><ul class="left">${HELP[game]}</ul>`, [['OK, start', () => { document.body.classList.add('playing'); play(); }]]);
}
// "How to play" from the top bar: pauses the night while it is open
function help() {
  if (current === null || $('help').innerHTML) return;
  const opened = Date.now();
  $('help').innerHTML = `<section class="card"><h2>How to play</h2><ul class="left">${HELP[current]}</ul><button>Close</button></section>`;
  $('help').querySelector('button').onclick = () => { if (startedAt) startedAt += Date.now() - opened; $('help').innerHTML = ''; };
}
function credits() {
  screen(`<h2>Credits</h2><p>Games created by<br><b>${CREDITS.name}</b><br>${CREDITS.course}, ${CREDITS.university}</p>
    <h2>With thanks</h2><p>SRM University AP <br>and<br>UIC (Unstop Igniters Club SRM AP)<br>for conducting the <b>Coding in Christmas</b> competition on Unstop.</p>`, [['Back', menu]]);
}

// ===== Drawing =====
const snow = Array.from({ length: 220 }, () => ({ x: Math.random(), y: Math.random(), r: rand(1, 3) }));
// Layers cut from the photo's own lights, so each glow matches the real shape
const glows = [0, 1, 2].map(i => Object.assign(new Image(), { src: `assets/glow${i}.webp` }));
function box(x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }
function dot(x, y, r, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function draw(t) {
  const W = innerWidth, H = innerHeight;
  const d = devicePixelRatio || 1;
  if (canvas.width !== Math.round(W * d) || canvas.height !== Math.round(H * d)) { canvas.width = W * d; canvas.height = H * d; }
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.imageSmoothingQuality = 'high';
  const k = Math.max(W / 1672, H / 941), ox = (W - 1672 * k) / 2, oy = (H - 941 * k) / 2;
  box(0, 0, W, H, '#14204a');
  if (campus.complete && campus.naturalWidth) ctx.drawImage(campus, ox, oy, 1672 * k, 941 * k);
  ctx.globalCompositeOperation = 'lighter';
  glows.forEach((g, i) => {
    ctx.globalAlpha = (.35 + .35 * Math.sin(t / (420 + i * 130) + i * 2)) * (typeof dawn === 'function' ? 1 - dawn() : 1);
    if (g.complete && g.naturalWidth) ctx.drawImage(g, ox, oy, 1672 * k, 941 * k);
  });
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  snow.forEach(f => {
    const depth = f.r / 3;
    f.y = (f.y + .0004 + depth * depth * .002) % 1;
    const x = (f.x * W + Math.sin(t / (1400 - depth * 600) + f.x * 40) * 25 * depth + t * .012 * depth) % W, size = 2 + depth * depth * 11;
    ctx.globalAlpha = .35 + depth * .55; ctx.drawImage(flake.naturalWidth ? flake : soft, x, f.y * H, size, size);
  });
  ctx.globalAlpha = 1;
  // night sky, then the sunrise
  const day = typeof dawn === 'function' ? dawn() : 0;
  if (startedAt) box(0, 0, W, H, `rgba(5,8,40,${.6 * (1 - elapsed())})`);
  box(0, 0, W, H, `rgba(255,214,160,${day * .35})`);
}

$('bulbs').innerHTML = Array.from({ length: 24 }, (_, i) => `<i style="color:${['#ff4d5e', '#ffd36b', '#4dff9a', '#6bc6ff'][i % 4]};animation-delay:${i % 5 * .2}s"></i>`).join('');
function loop(t) { tick(); draw(t); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
const soft = document.createElement('canvas'); soft.width = soft.height = 32;
const sc = soft.getContext('2d'), fade = sc.createRadialGradient(16, 16, 0, 16, 16, 16);
fade.addColorStop(0, '#fff'); fade.addColorStop(.4, '#fffd'); fade.addColorStop(1, '#fff0'); sc.fillStyle = fade; sc.fillRect(0, 0, 32, 32);
const flake = new Image(); flake.src = 'assets/snowflake.png';
$('how').onclick = help;
$('exit').onclick = () => { $('help').innerHTML = ''; current = null; player ? chooser() : menu(); };
// goo effect on buttons starts where the pointer is
addEventListener('pointermove', e => {
  const b = e.target.closest('button'); if (!b) return;
  const r = b.getBoundingClientRect();
  b.style.setProperty('--mx', e.clientX - r.left + 'px'); b.style.setProperty('--my', e.clientY - r.top + 'px');
});
menu();
