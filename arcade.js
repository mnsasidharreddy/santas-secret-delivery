// ===== Eight more games =====
const R = (a, b) => a + Math.random() * (b - a);
// Shared canvas engine: play(p, dt) moves and draws, tap(p) handles a click. Reach the goal before time runs out.
function arcade(title, goal, seconds, again, setup) {
  phase = 'mini';
  screen(`<h2>${title}</h2><p id="stat"></p><canvas class="play" width="600" height="400"></canvas>`, [], 'wide');
  const el = document.querySelector('.play'), c = el.getContext('2d');
  const g = { c, x: 300, y: 200, down: false, score: 0, over: false, lives: 0 };
  const stage = document.createElement('div'); stage.className = 'stage'; el.before(stage); stage.append(el);
  const pool = {}, used = new Set();
  g.sprite = (key, src, x, y, w, mirror) => {
    const img = pool[key] ||= Object.assign(new Image(), { src, className: 'sprite', alt: '' });
    if (!img.naturalWidth) return false;
    if (!img.isConnected) stage.append(img);
    Object.assign(img.style, { display: '', left: x / 6 + '%', top: y / 4 + '%', width: w / 6 + '%', transform: mirror ? 'scaleX(-1)' : '' });
    used.add(key); return img;
  };
  g.santa = (x, y, w, mirror) => g.sprite('santa', 'assets/santa-sleigh.gif', x, y, w, mirror);
  // assets/gift.gif first, then assets/gift.png, then the drawing
  g.gift = (key, x, y, size) => g.sprite(key, 'assets/gift.gif', x, y, size * 1.2) || present(c, x, y, size);
  document.activeElement?.blur();
  const game = setup(g);
  onSpace = game.space || game.tap || null;
  const point = e => { const r = el.getBoundingClientRect(); g.x = (e.clientX - r.left) * 600 / r.width; g.y = (e.clientY - r.top) * 400 / r.height; };
  el.onpointermove = point;
  el.onpointerdown = e => { point(e); g.down = true; game.tap?.(); };
  el.onpointerup = el.onpointerleave = () => { g.down = false; };
  let last = performance.now(), left = seconds;
  requestAnimationFrame(function frame(now) {
    if (!el.isConnected) return;
    const dt = Math.min(.04, Math.max(0, (now - last) / 1000)); last = now;
    if (!$('help').innerHTML) {
      left -= dt;
      const sky = c.createLinearGradient(0, 0, 0, 400); sky.addColorStop(0, '#0b1440'); sky.addColorStop(1, '#41609c');
      c.fillStyle = sky; c.fillRect(0, 0, 600, 400);
      for (let i = 0; i < 40; i++) disc(c, (i * 97 + now / 90) % 600, (i * 53 + now / 40) % 400, 1.5, '#fff9');
      used.clear();
      game.play(dt);
      for (const key in pool) if (!used.has(key)) pool[key].style.display = 'none';
      $('stat').textContent = `Score ${g.score}${goal ? ' of ' + goal : ''}${seconds ? '   Time ' + Math.max(0, Math.ceil(left)) : ''}${g.lives ? '   Lives ' + g.lives : ''}`;
      const won = goal && g.score >= goal;
      if (won || (seconds && left <= 0) || g.over) return screen(`<h2>${won ? 'You did it!' : 'Game over'}</h2><p>Score ${g.score}</p>`, [['Play again', again]]);
    }
    requestAnimationFrame(frame);
  });
}
function disc(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function rect(c, x, y, w, h, color) { c.fillStyle = color; c.fillRect(x, y, w, h); }
const pictures = {};
// draws assets/<name>.png when it is there
function picture(c, name, x, y, w, h) {
  const img = pictures[name] ||= Object.assign(new Image(), { src: `assets/${name}.png` });
  if (!img.naturalWidth) return false;
  c.drawImage(img, x, y, w, h); return true;
}
function reindeer(c, x, y) {
  rect(c, x - 16, y - 4, 32, 14, '#8a5a36'); rect(c, x - 13, y + 8, 4, 14, '#6b4228'); rect(c, x + 9, y + 8, 4, 14, '#6b4228');
  disc(c, x + 19, y - 11, 8, '#8a5a36'); disc(c, x + 27, y - 9, 3, '#ff3b4e');
  c.strokeStyle = '#c99a4b'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 17, y - 18); c.lineTo(x + 10, y - 31); c.moveTo(x + 14, y - 24); c.lineTo(x + 20, y - 30); c.stroke();
}
function present(c, x, y, s = 34, color = '#d63a55') {
  if (picture(c, 'gift', x - s * .6, y - s * .7, s * 1.2, s * 1.2)) return;
  const shine = c.createLinearGradient(x - s / 2, y, x + s / 2, y);
  shine.addColorStop(0, color); shine.addColorStop(.35, '#ff8a9c'); shine.addColorStop(1, '#6d1228');
  rect(c, x - s / 2, y - s / 3, s, s * .83, shine); rect(c, x - s * .57, y - s / 2, s * 1.14, s / 4, shine);
  rect(c, x - s / 12, y - s / 2, s / 6, s, '#ffd36b');
  c.strokeStyle = '#ffd36b'; c.lineWidth = s / 10;
  [-1, 1].forEach(d => { c.beginPath(); c.ellipse(x + d * s / 5, y - s * .63, s / 5, s / 9, d * .5, 0, 7); c.stroke(); });
}
function sock(c, x, y) {
  c.strokeStyle = '#c2334d'; c.lineWidth = 42; c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 30); c.lineTo(x + 28, y + 36); c.stroke();
  rect(c, x - 28, y - 22, 56, 18, '#fff'); disc(c, x + 30, y + 36, 14, '#1f6b52');
}
function bomb(c, x, y) {
  disc(c, x, y, 17, '#15151c'); disc(c, x - 6, y - 6, 5, '#777'); rect(c, x - 5, y - 23, 10, 8, '#444');
  disc(c, x + 7, y - 28, 4 + Math.random() * 3, '#ffb53c');
}
function cart(c, x, y, t) {
  disc(c, x + 2, y - 42, 15, '#f1c29c'); disc(c, x + 2, y - 30, 13, '#fff');
  c.fillStyle = '#c2334d'; c.beginPath(); c.moveTo(x - 14, y - 52); c.lineTo(x + 30, y - 68); c.lineTo(x + 17, y - 50); c.fill();
  disc(c, x + 30, y - 68, 6, '#fff'); disc(c, x - 4, y - 44, 2, '#000'); disc(c, x + 8, y - 44, 2, '#000');
  rect(c, x - 52, y - 24, 104, 36, '#8a4b2a'); rect(c, x - 56, y - 28, 112, 8, '#ffd36b'); present(c, x - 32, y - 40, 24, '#1f6b52');
  [-32, 32].forEach(d => {
    disc(c, x + d, y + 16, 15, '#222'); disc(c, x + d, y + 16, 9, '#c99a4b');
    c.strokeStyle = '#222'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + d - 9 * Math.cos(t), y + 16 - 9 * Math.sin(t)); c.lineTo(x + d + 9 * Math.cos(t), y + 16 + 9 * Math.sin(t)); c.stroke();
  });
}
function tree(c, x, y, h) { c.fillStyle = '#1f7a52'; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + h / 3, y); c.lineTo(x - h / 3, y); c.fill(); }
function snowman(c, x, y) { disc(c, x, y + 12, 22, '#fff'); disc(c, x, y - 18, 15, '#eef4ff'); disc(c, x - 5, y - 21, 2, '#000'); disc(c, x + 5, y - 21, 2, '#000'); rect(c, x - 12, y - 45, 24, 16, '#222'); rect(c, x - 16, y - 8, 32, 6, '#d63a55'); }

function catchGifts() {
  arcade('Sock It to Me', 0, 0, catchGifts, g => {
    let items = [], wait = 0, made = 0; g.lives = 3;
    return { play(dt) {
      if ((wait -= dt) < 0) { wait = Math.max(.35, .8 - g.score * .01); items.push({ id: 'g' + ++made, x: R(30, 570), y: -20, bomb: Math.random() < .25 }); }
      items = items.filter(i => {
        i.y += (170 + g.score * 4) * dt;
        i.bomb ? bomb(g.c, i.x, i.y) : g.gift(i.id, i.x, i.y, 34);
        if (i.y > 295 && i.y < 345 && Math.abs(i.x - g.x) < 32) { if (!i.bomb) g.score++; else if (!--g.lives) g.over = true; return false; }
        return i.y < 420;
      });
      g.c.save(); g.c.translate(g.x, 330); g.c.scale(.65, .65); sock(g.c, 0, 0); g.c.restore();
    } };
  });
}
function snowballs() {
  arcade('Snowman Peekaboo', 12, 30, snowballs, g => {
    // the house fills the right side, so the snowman only appears left of it
    const spawn = () => ({ x: R(40, 360), y: R(90, 340), t: R(1, 1.8) });
    let man = spawn();
    return {
      play(dt) {
        rect(g.c, 0, 370, 600, 30, '#fff'); rect(g.c, 430, 250, 140, 125, '#a4483a');
        g.c.fillStyle = '#fff'; g.c.beginPath(); g.c.moveTo(410, 258); g.c.lineTo(500, 175); g.c.lineTo(590, 258); g.c.fill();
        rect(g.c, 450, 275, 32, 32, '#ffd36b'); rect(g.c, 520, 275, 32, 32, '#ffd36b'); rect(g.c, 485, 320, 32, 55, '#3a2418');
        if ((man.t -= dt) < 0) man = spawn();
        snowman(g.c, man.x, man.y);
      },
      tap() { if (Math.hypot(man.x - g.x, man.y - g.y) < 45) { g.score++; man = spawn(); } }
    };
  });
}
function chimneyDrop() {
  arcade('Chimney Drop', 6, 40, chimneyDrop, g => {
    let house = 0, speed = 130, gift = null;
    const wall = Object.assign(new Image(), { src: 'data:image/svg+xml,' + encodeURIComponent(houseArt('#a4483a').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="378" ')) });
    return {
      play(dt) {
        house += speed * dt; if (house > 730) house = -40; // house = chimney position
        if (wall.naturalWidth) g.c.drawImage(wall, house - 126, 249, 168, 151);
        if (!g.santa(300, 55, 170, true)) g.gift('held', 300, 50, 36);
        if (gift !== null) {
          gift += 330 * dt; g.gift('falling', 300, gift, 34);
          if (gift > 275) { if (Math.abs(house - 300) < 28) { g.score++; speed += 25; } gift = null; }
        }
      },
      tap() { gift ??= 60; }
    };
  });
}
// points where a picture is not transparent, measured from its centre
function outline(img, width) {
  const w = width, h = Math.round(width * img.naturalHeight / img.naturalWidth);
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d'), points = [];
  c.drawImage(img, 0, 0, w, h);
  let data = null;
  try { data = c.getImageData(0, 0, w, h).data; } catch { /* blocked when opened as a local file */ }
  for (let x = 0; x < w; x += 3) for (let y = 0; y < h; y += 3) {
    const inside = data ? data[(y * w + x) * 4 + 3] > 60 : ((x / w - .5) / .42) ** 2 + ((y / h - .5) / .38) ** 2 <= 1;
    if (inside) points.push([x - w / 2, y - h / 2]);
  }
  return points;
}
function sleighFlight() {
  arcade('Sky-High Sleigh', 0, 0, sleighFlight, g => {
    let going = false, y = 200, v = 0, trees = [], wait = 0;
    let shape = null;
    const drawn = [];
    for (let px = -45; px <= 70; px += 5) for (let py = -26; py <= 20; py += 5) drawn.push([px, py]);
    return { space() { going = true; v = -230; }, play(dt) {
      if (!(going ||= g.down)) { g.c.fillStyle = '#fff'; g.c.font = '22px sans-serif'; g.c.fillText('Press space or hold to take off', 200, 120); dt = 0; }
      v += (g.down ? -500 : 400) * dt; v = Math.max(-220, Math.min(260, v)); y += v * dt;
      if ((wait -= dt) < 0) { wait = 1.8; trees.push({ x: 640, gap: R(110, 290), done: false }); }
      const img = g.santa(120, y, 130);
      if (!img) { reindeer(g.c, 165, y); rect(g.c, 75, y + 12, 60, 6, '#ffd36b'); rect(g.c, 80, y - 6, 45, 18, '#d63a55'); disc(g.c, 100, y - 16, 10, '#f1c29c'); disc(g.c, 96, y - 26, 7, '#d63a55'); present(g.c, 82, y - 14, 16); }
      if (img && !shape) shape = outline(img, 130);
      const body = (img ? shape : drawn).map(([px, py]) => [120 + px, y + py]);
      trees.forEach(t => {
        t.x -= 170 * dt;
        const top = t.gap + 75, h = 400 - top;
        rect(g.c, t.x - 22, 0, 44, t.gap - 75, '#7d8fb5'); tree(g.c, t.x, 400, h);
        if (body.some(([px, py]) => (py <= t.gap - 75 && Math.abs(px - t.x) <= 22) || (py >= top && Math.abs(px - t.x) <= (py - top) / 3))) g.over = true;
        if (!t.done && t.x < 40) { t.done = true; g.score++; }
      });
      if (body.some(([, py]) => py <= 0 || py >= 400)) g.over = true;
    } };
  });
}
function stackSnow() {
  arcade('Frosty Skyscraper', 0, 0, stackSnow, g => {
    const blocks = [{ x: 110, w: 380 }];
    let x = 0, dir = 1, view = 0;
    return {
      play(dt) {
        const w = blocks.at(-1).w;
        x += dir * (200 + g.score * 20) * dt; if (x < 0 || x > 600 - w) { dir *= -1; x = Math.max(0, Math.min(600 - w, x)); }
        // the view climbs one block at a time from the third block
        view += (Math.max(0, blocks.length - 3) * 34 - view) * Math.min(1, dt * 8);
        const drop = view;
        blocks.forEach((b, i) => rect(g.c, b.x, 370 - i * 34 + drop, b.w, 32, i % 2 ? '#dbe8f7' : '#fff'));
        rect(g.c, x, 370 - blocks.length * 34 + drop, w, 32, '#8fd3ff');
      },
      tap() {
        const b = blocks.at(-1), from = Math.max(x, b.x), w = Math.min(x, b.x) + b.w - from;
        if (w <= 0) g.over = true; else { blocks.push({ x: from, w }); g.score++; }
      }
    };
  });
}
function lightMemory() {
  phase = 'mini';
  const colors = ['#ff4d5e', '#ffd36b', '#4dff9a', '#6bc6ff'], seq = [];
  let step = 0, ready = false;
  screen(`<h2>Twinkle Recall</h2><p id="stat"></p><div class="bulbs">${colors.map((c, i) => `<button class="bulb" data-i="${i}" style="--c:${c}" aria-label="light ${i + 1}"></button>`).join('')}</div>`);
  const all = [...document.querySelectorAll('.bulb')];
  const flash = b => { b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 350); };
  const next = () => {
    ready = false; step = 0; seq.push(R(0, 4) | 0); $('stat').textContent = `Watch, then repeat. Round ${seq.length}`;
    seq.forEach((n, i) => setTimeout(() => flash(all[n]), 800 + i * 600));
    setTimeout(() => { ready = true; }, 800 + seq.length * 600);
  };
  all.forEach(b => { b.onclick = () => {
    if (!ready) return;
    flash(b);
    if (+b.dataset.i !== seq[step]) return screen(`<h2>The lights fizzled out!</h2><p>You remembered ${seq.length - 1} in a row.</p>`, [['Play again', lightMemory]]);
    if (++step === seq.length) next();
  }; });
  next();
}
// Turn over two cards to find the pairs. Each level adds more.
function giftPairs(level = 0) {
  phase = 'mini';
  const icons = [...Object.values(GIFTS).map(x => svg(x[2])), TREE, HOUSE('#ffd36b'), santa, PRINTS];
  const pairs = 6 + level * 2, cards = shuffle([...icons.keys()].slice(0, pairs).flatMap(i => [i, i]));
  let open = [], found = 0;
  screen(`<h2>Present Pairs: level ${level + 1}</h2><div class="cards" style="--cols:${[4, 4, 5, 6][level]}">${cards.map((n, i) => `<button class="mem" data-i="${i}" aria-label="card ${i + 1}"></button>`).join('')}</div>`, [], 'wide');
  document.querySelectorAll('.mem').forEach(b => { b.onclick = () => {
    if (open.length === 2 || b.innerHTML) return;
    b.innerHTML = icons[cards[b.dataset.i]]; b.dataset.n = cards[b.dataset.i]; open.push(b);
    if (open.length < 2) return;
    if (open[0].dataset.n === b.dataset.n) {
      open = [];
      if (++found === pairs) setTimeout(() => screen('<h2>All matched!</h2>', [[level < 3 ? 'Next level' : 'Play again', () => giftPairs(level < 3 ? level + 1 : 0)]]), 700);
    } else setTimeout(() => { open.forEach(o => { o.innerHTML = ''; }); open = []; }, 800);
  }; });
}
// Swap tiles to rebuild the campus picture
function campusPuzzle() {
  phase = 'mini';
  const order = shuffle([...Array(9).keys()]);
  let first = null;
  const show = () => {
    if (order.every((v, i) => v === i)) return screen('<h2>Campus restored!</h2><img class="full" src="assets/campus.jpg" alt="Campus at Christmas">', [['Play again', campusPuzzle]]);
    screen(`<h2>Jingle Jigsaw</h2><div class="puzzle">${order.map((v, i) => `<button class="piece" data-i="${i}" aria-label="piece ${i + 1}" style="background-position:${(v % 3) * 50}% ${(v / 3 | 0) * 50}%"></button>`).join('')}</div>`, [], 'wide');
    document.querySelectorAll('.piece').forEach(b => { b.onclick = () => {
      const i = +b.dataset.i;
      if (first === null) { first = i; b.classList.add('chosen'); return; }
      const moved = [first, i];
      [order[first], order[i]] = [order[i], order[first]]; first = null;
      show();
      moved.forEach(n => document.querySelector(`.piece[data-i="${n}"]`)?.classList.add('land'));
    }; });
  };
  show();
}

let onSpace = null;
addEventListener('keydown', e => {
  if (e.code === 'Space' && document.querySelector('.play') && onSpace) { e.preventDefault(); if (!e.repeat) onSpace(); }
});
