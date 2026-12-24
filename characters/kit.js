// Spike-Effect style 2D stickman kit. Pure SVG, no deps.
// char(opts) -> SVG <g> string. Head centre at (0,0), head radius 100.
// Everything is drawn with one ink colour and thick round strokes, like the reference.
const INK = '#1c1612', SKIN = '#f3efe6', SKIN_SHADE = '#e2dccf';
const S = 10;          // outline width
const LIMB = 11;      // arm / leg stroke

function eyes(kind, brow) {
  const L = -34, R = 34, Y = -6;
  let e = '';
  if (kind === 'dot') e = `<ellipse cx="${L}" cy="${Y}" rx="7" ry="9" fill="${INK}"/><ellipse cx="${R}" cy="${Y}" rx="7" ry="9" fill="${INK}"/>`;
  if (kind === 'wide') e = [L, R].map(x => `<circle cx="${x}" cy="${Y}" r="20" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${Y + 2}" r="7" fill="${INK}"/>`).join('');
  if (kind === 'shock') e = [L, R].map(x => `<circle cx="${x}" cy="${Y}" r="22" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${Y}" r="5" fill="${INK}"/>`).join('');
  if (kind === 'half') e = [L, R].map(x => `<path d="M${x - 15} ${Y} h30" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${x - 13} ${Y} a13 11 0 0 0 26 0z" fill="${INK}"/>`).join('');
  if (kind === 'happy') e = [L, R].map(x => `<path d="M${x - 14} ${Y + 4} q14 -18 28 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`).join('');
  if (kind === 'shades') e = `<path d="M-96 -14 H96" stroke="${INK}" stroke-width="6"/><rect x="-66" y="-20" width="56" height="30" rx="10" fill="#111"/><rect x="10" y="-20" width="56" height="30" rx="10" fill="#111"/><circle cx="-36" cy="-6" r="4" fill="#ff2a2a"/><circle cx="40" cy="-6" r="4" fill="#ff2a2a"/>`;
  const b = {
    flat: [[-52, -36, -18, -36], [18, -36, 52, -36]],
    angry: [[-56, -44, -16, -28], [16, -28, 56, -44]],
    worried: [[-54, -30, -18, -42], [18, -42, 54, -30]],
    smug: [[-54, -36, -18, -38], [18, -44, 54, -34]],
    up: [[-54, -46, -18, -50], [18, -50, 54, -46]],
    none: []
  }[brow || 'flat'];
  return e + b.map(([a, c, d, f]) => `<path d="M${a} ${c} L${d} ${f}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`).join('');
}

function mouth(kind) {
  const m = {
    flat: `<path d="M-10 46 h20" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    smile: `<path d="M-18 40 q18 16 36 -2" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    smirk: `<path d="M-14 46 q20 6 32 -10" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    frown: `<path d="M-16 52 q16 -14 32 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    wavy: `<path d="M-18 48 q6 -10 12 0 t12 0 t12 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    open: `<ellipse cx="0" cy="48" rx="15" ry="20" fill="#7a1018" stroke="${INK}" stroke-width="6"/><ellipse cx="0" cy="58" rx="9" ry="6" fill="#e0505a"/>`,
    shout: `<path d="M-30 36 h60 v8 q-30 30 -60 0z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-22 44 v10 M-8 44 v14 M8 44 v14 M22 44 v10" stroke="${INK}" stroke-width="3"/>`,
    grin: `<path d="M-34 32 q34 40 68 0z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-30 38 h60" stroke="${INK}" stroke-width="3"/>`,
    tache: `<path d="M-22 40 q6 -10 11 0 q5 8 11 0 q6 -10 11 0 q5 8 11 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`
  };
  return m[kind || 'flat'];
}

const HAIR = {
  side: c => `<path d="M-98 -10 C-104 -86 -30 -118 30 -108 C86 -98 108 -50 100 6 C92 -30 70 -56 40 -64 C10 -72 -20 -58 -40 -66 C-60 -50 -82 -40 -98 -10Z" fill="${c}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><path d="M-10 -96 q30 8 50 32 M10 -104 q36 10 60 46" fill="none" stroke="${INK}" stroke-width="4" opacity=".6"/>`,
  bob: c => `<path d="M-112 60 C-130 -60 -60 -122 10 -118 C90 -114 132 -50 116 60 L96 64 C100 10 90 -30 60 -52 C20 -40 -30 -46 -70 -36 C-92 -10 -96 30 -92 64Z" fill="${c}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>`,
  grey: c => `<path d="M-100 10 C-110 -40 -90 -70 -70 -78 M100 10 C110 -40 90 -70 70 -78" fill="none" stroke="#8d8d8d" stroke-width="16" stroke-linecap="round"/>`,
  none: () => ''
};

const HAT = {
  police: c => `<g transform="translate(0 -84)"><path d="M-92 18 q92 26 184 0 l-8 16 q-84 20 -168 0z" fill="#111" stroke="${INK}" stroke-width="6"/><path d="M-96 14 C-104 -26 -60 -44 0 -44 C60 -44 104 -26 96 14 q-96 16 -192 0z" fill="#fbfbf8" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><path d="M-12 -6 l12 -14 l12 14 l-12 14z" fill="#d9a520" stroke="${INK}" stroke-width="3"/></g>`,
  cap: c => `<g transform="translate(0 -80)"><path d="M-96 18 C-96 -36 96 -36 96 18z" fill="${c}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><path d="M-96 18 q-40 4 -50 18 q70 4 146 -6z" fill="${c}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/></g>`,
  flat: c => `<g transform="translate(0 -78)"><path d="M-100 20 C-110 -26 70 -40 104 0 l6 22 q-106 -8 -216 0z" fill="${c}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><path d="M-60 -8 q60 -14 130 6" stroke="${INK}" stroke-width="3" fill="none" opacity=".5"/></g>`,
  none: () => ''
};

function torso(o) {
  const c = o.shirt || '#a9cbea';
  let t = `<path d="M-62 128 C-84 180 -90 280 -70 318 Q0 342 70 318 C90 280 84 180 62 128 Q0 112 -62 128Z" fill="${c}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>`;
  if (o.vest) t += `<path d="M-66 214 Q0 230 66 214 M-68 250 Q0 266 68 250" stroke="#c9ced2" stroke-width="10" fill="none"/><path d="M-66 214 Q0 230 66 214 M-68 250 Q0 266 68 250" stroke="#8b9196" stroke-width="2" fill="none"/>`;
  if (o.tie) t += `<path d="M-4 130 L4 130 L8 230 L0 244 L-8 230Z" fill="#c8202a" stroke="${INK}" stroke-width="3"/>`;
  if (o.buttons) t += [170, 210, 250].map(y => `<circle cx="10" cy="${y}" r="5" fill="${INK}"/>`).join('');
  if (o.belt) t += `<path d="M-50 132 L52 270" stroke="#2a2a2a" stroke-width="16" stroke-linecap="round"/>`;
  return t;
}

function limbs(o) {
  const arm = (pts) => `<polyline points="${pts}" fill="none" stroke="${INK}" stroke-width="${LIMB}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="${INK}"/>`;
  const P = o.arms || {
    down: [[-60, 150, -90, 230, -92, 300], [60, 150, 90, 230, 92, 300]],
    wave: [[-60, 150, -90, 230, -92, 300], [60, 150, 130, 90, 150, 10]],
    point: [[-60, 150, -90, 230, -92, 300], [60, 150, 140, 120, 220, 110]],
    hips: [[-60, 150, -110, 210, -62, 258], [60, 150, 110, 210, 62, 258]],
    shrug: [[-60, 150, -130, 160, -150, 100], [60, 150, 130, 160, 150, 100]],
    wheel: [[-60, 150, -70, 230, -20, 250], [60, 150, 70, 230, 20, 250]]
  }[o.pose || 'down'];
  const legs = o.seated ? '' : `<path d="M-28 318 L-30 600 M28 318 L30 600" stroke="${INK}" stroke-width="${LIMB}" stroke-linecap="round"/>`;
  return legs + P.map(a => { const n = a.length; return arm(a.join(' ')) + hand(a[n - 2], a[n - 1]); }).join('');
}

function char(o = {}) {
  const hair = HAIR[o.hair || 'side'](o.hairColor || '#8b5a2b');
  const hat = HAT[o.hat || 'none'](o.hatColor || '#3d5aa8');
  const head = `<path d="M0 -102 C60 -102 104 -58 104 2 C104 64 60 106 0 106 C-60 106 -104 64 -104 2 C-104 -58 -60 -102 0 -102Z" fill="${SKIN}" stroke="${INK}" stroke-width="${S}"/>` +
    `<path d="M-70 70 C-40 98 40 100 74 66 C50 104 -46 106 -70 70Z" fill="${SKIN_SHADE}" opacity=".7"/>`;
  const sweat = o.sweat ? `<path d="M78 -60 q-14 22 0 30 q14 -8 0 -30z" fill="#7fc4ff" stroke="${INK}" stroke-width="4"/>` : '';
  const extra = o.extra || '';
  return `<g>${limbs(o)}${torso(o)}${o.hair === 'bob' ? hair : ''}${head}${eyes(o.eyes || 'dot', o.brow)}${mouth(o.mouth)}${o.hair === 'bob' ? '' : hair}${hat}${sweat}${extra}</g>`;
}

if (typeof module !== 'undefined') module.exports = { char };

