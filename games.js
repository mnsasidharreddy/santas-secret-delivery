// ===== Snow Path =====
const near = (a, b, n) => Math.abs(a % n - b % n) + Math.abs((a / n | 0) - (b / n | 0)) === 1;
const PRINTS = '<svg viewBox="0 0 60 60" fill="#8ba6c8"><ellipse cx="22" cy="38" rx="7" ry="11"/><circle cx="22" cy="53" r="5"/><ellipse cx="39" cy="18" rx="7" ry="11"/><circle cx="39" cy="33" r="5"/></svg>';
const TREE = '<svg viewBox="0 0 60 60"><path d="M26 46h8v12h-8z" fill="#6b4630"/><path d="M30 2l15 20h-7l13 17H9l13-17h-7z" fill="#1f6b52"/><path d="M30 2l8 11-8-3-8 3z" fill="#fff"/></svg>';
const HOUSE = light => `<svg viewBox="0 0 60 60"><path d="M12 30h36v26H12z" fill="#a4483a"/><path d="M5 32L30 8l25 24z" fill="#fff"/><path d="M18 38h10v10H18z" fill="${light}"/><path d="M34 40h9v16h-9z" fill="#3a2418"/></svg>`;

function snowPath(level = 0) {
  let walk;
  do {
    walk = [0];
    for (;;) {
      const options = [...Array(25).keys()].filter(i => near(i, walk.at(-1), 5) && !walk.includes(i));
      if (!options.length) break;
      walk.push(shuffle(options)[0]);
    }
  } while (walk.length < 17);
  const houses = shuffle(walk.slice(4)).slice(0, 4 + level);
  const trees = shuffle([...Array(25).keys()].filter(i => !walk.includes(i))).slice(0, 4);
  let path = [0];
  const show = () => {
    phase = 'mini';
    const tile = i => i === path.at(-1) ? santa : trees.includes(i) ? TREE : houses.includes(i) ? HOUSE(path.includes(i) ? '#ffd36b' : '#333') : path.includes(i) ? PRINTS : '';
    screen(`<h2>Snow Path ${level + 1} of 3</h2><div class="grid">${Array.from({ length: 25 }, (_, i) => `<button class="tile" data-i="${i}" aria-label="square ${i + 1}">${tile(i)}</button>`).join('')}</div>`, [['Restart level', () => { path = [0]; show(); }]]);
    document.querySelectorAll('.tile').forEach(b => {
      b.onclick = () => {
        const i = +b.dataset.i;
        if (!near(i, path.at(-1), 5) || path.includes(i) || trees.includes(i)) return;
        path.push(i);
        if (houses.every(h => path.includes(h))) screen('<h2>Every house is glowing!</h2>', [[level < 2 ? 'Next level' : 'Play again', () => snowPath((level + 1) % 3)]]);
        else show();
      };
    });
  };
  show();
}
