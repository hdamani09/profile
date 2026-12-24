import { CARDS, CONS } from './data.js';
import { VIZ, VIZ_TITLE } from './viz.js';
import { twin } from './twin.js';
import { soundtrack } from './sound.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad2 = n => String(n).padStart(2, '0');
const desktop = () => innerWidth > 1000;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ data */
const CLIENT = {
  acc: { name: 'Bristol Myers Squibb', tag: 'Accenture', bg: '#251d35', place: 'Bengaluru', yrs: '2018–21' },
  axis: { name: 'Axis Bank', tag: 'BCG', bg: '#34141d', place: 'Mumbai · Varanasi', yrs: '2021–22' },
  bmw: { name: 'BMW', tag: 'BCG', bg: '#0f2038', place: 'Munich · Porto · Prague', yrs: '2022–23' },
  lumen: { name: 'Lumen', tag: 'BCG', bg: '#0f2b2a', place: 'Bengaluru · US team', yrs: '2023' },
  idfc: { name: 'IDFC First Bank', tag: 'BCG', bg: '#33190f', place: 'Mumbai, BKC', yrs: '2024' },
  ms: { name: 'Marks & Spencer', tag: 'BCG', bg: '#17261c', place: 'London · Bengaluru', yrs: '2025' },
};
const ALL = Object.keys(VIZ); // 23 deliveries in journey order
const PICKS = ALL; // every delivery appears in the reel
const cli = k => CLIENT[k.split('_')[0]];

// postcard line icons, viewBox 0 0 100 70
const IC = {
  temple: 'M0 64h100M6 58h88M12 52h76M30 52V30h40v22M34 30L50 4l16 26M50 4V0M42 52V40h16v12M72 52V36h14v16M76 36l3-8 3 8',
  school: 'M14 66V34h72v32M8 34L50 16l42 18M50 16V2M50 2h16v8H50M44 66V50h12v16M22 42h12v8H22zM66 42h12v8H66z',
  cap: 'M14 30L50 14l36 16-36 16zM28 37v14c14 9 30 9 44 0V37M86 30v18M84 50h4',
  dome: 'M8 66V38h84v28M38 38V28h24v10M36 28c2-16 26-16 28 0M50 12V5M16 38v28M28 38v28M72 38v28M84 38v28M8 66h84',
  db: 'M30 16c0-8 40-8 40 0v38c0 8-40 8-40 0zM30 16c0 8 40 8 40 0M30 29c0 8 40 8 40 0M30 42c0 8 40 8 40 0',
  sealink: 'M0 54h100M30 54V8M70 54V8M30 12L6 54M30 12l24 42M30 24L16 54M30 24l14 30M70 12L46 54M70 12l24 42M70 24L56 54M70 24l14 30M0 62q6-4 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0',
  home: 'M14 66V34l36-24 36 24v32M40 66V46h20v20M22 40h12v10H22zM66 40h12v10H66z',
  frauen: 'M20 66V26h20v40M60 66V26h20v40M20 26c0-18 20-18 20 0M60 26c0-18 20-18 20 0M30 10V4M70 10V4M40 44h20v22M46 66V54h8v12M26 34h8M66 34h8',
  bridge: 'M0 22h100M6 66C20 6 80 6 94 66M18 22v10M30 22v-0M50 22v-6M70 22v0M82 22v10M0 66h100M0 60q6-3 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0',
  spires: 'M14 66V34l8-28 8 28v32M44 66V30l12-26 12 26v36M30 66V46h14M68 66V46h20v20M74 46l4-10 4 10M56 30v-8',
  bigben: 'M40 66V22h20v44M38 22h24M40 22l10-18 10 18M50 36m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M50 32v4l3 2M0 66V52h28v14M72 66V48h28v18M0 66h100',
  globe: 'M50 6a30 30 0 1 0 .1 0M20 36h60M50 6c-14 16-14 44 0 60M50 6c14 16 14 44 0 60M26 20h48M26 52h48',
  laptop: 'M22 16h56v34H22zM12 58h76l-6-8H18zM44 54h12',
  tower: 'M36 66V10h28v56M36 10l14-8 14 8M42 18h6M52 18h6M42 28h6M52 28h6M42 38h6M52 38h6M42 48h6M52 48h6M46 66V56h8v10',
};
const PC = (city, meta, stamp, ic, col, x, y, r, img) => ({ city, meta, stamp, ic, col, x, y, r, img });
const JOURNEY = [
  { place: 'Varanasi <span>·</span> 2014', q: 'It started in the world’s oldest living city: Army Public School, <em>CBSE science</em>, and a 12th grade result that opened the next door.', who: 'Army Public School', sub: 'Class XII · Physics, Chemistry, Maths', b: '85.4%', bs: 'Board exams', bg: '#14121a',
    scene: { img: 'aps-stencil', fit: 'contain', ty: -9, mfit: 'contain', mpos: '50% 100%', mty: 15, stripe: ['#f4c27a', '#ff5533'] },
    cards: [PC('Varanasi', 'India', 'VNS<br>2014', 'temple', '#f4c27a', 8, 20, -8), PC('Class of 2014', 'Army Public School', 'XII<br>CBSE', 'school', '#efe3cf', 74, 60, 6)] },
  { place: 'Bengaluru <span>·</span> 2014–2018', q: 'Moved south for a Bachelor of Engineering in <em>Computer Science</em> at JSSATE, and stayed in the city for the next seven years.', who: 'JSSATE Bengaluru', sub: 'B.E. Computer Science', b: '76.86%', bs: 'First class, distinction', bg: '#221e29',
    scene: { img: 'jss-stencil', mpos: '30% 50%', stripe: ['#a8d5b5', '#ff5533'] },
    cards: [PC('Bengaluru', 'India', 'BLR<br>2014', 'dome', '#a8d5b5', 72, 16, 7), PC('JSSATE', 'Computer Science', 'B.E.<br>2018', 'cap', '#efe3cf', 10, 58, -6)] },
  { place: 'Accenture <span>·</span> 2018–2021', q: 'Three years on Bristol Myers Squibb’s enterprise data lake: <em>configurable Spark services</em> that let other teams build pipelines without writing code.', who: 'Senior Data Engineer', sub: 'Associate → Analyst → Senior Analyst', b: '140+', bs: 'Tenant teams', bg: '#1d1426',
    scene: { img: 'bms-stencil', mpos: '4% 50%', stripe: ['#be2bbb', '#7a1fa2', '#ff5533'] },
    cards: [PC('Data lake', 'Scala · Spark · AWS Glue', '7+<br>modules', 'db', '#f2ede4', 9, 18, -7), PC('Bengaluru', 'Accenture · 3 years', 'BLR<br>2018', 'tower', '#d9e6f2', 75, 58, 8)] },
  { place: 'BCG <span>·</span> Axis Bank <span>·</span> 2021', q: 'Joined Boston Consulting Group as a Data Engineer during COVID, building Axis Bank’s feature store <em>from home in Varanasi</em>, then on-site in Mumbai.', who: 'Data Engineer · BCG', sub: 'Varanasi · Mumbai', b: '2,000+', bs: 'Features built', bg: '#24121b',
    scene: { img: 'axis-stencil', mpos: '28% 50%', stripe: ['#ae275f', '#97144d', '#f2ede4'] },
    cards: [PC('Varanasi', 'Remote · COVID', 'WFH<br>2021', 'home', '#f4c27a', 7, 16, -5), PC('Mumbai', 'India', 'BOM<br>2022', 'sealink', '#f7a58b', 74, 58, 6)] },
  { place: 'BMW <span>·</span> 2022–2023', q: 'Led a hybrid team on a <em>global stock initiative</em> across Munich, Porto and Prague.', who: 'Lead engineer · BMW', sub: 'Munich · Porto · Prague', b: '20+', bs: 'Countries', bg: '#13203a',
    scene: { img: 'bmw-m4-wide', stripe: ['#5bb5ec', '#22398c', '#e8312c'], fit: 'contain', mimg: 'bmw-m4-stencil' },
    cards: [PC('München', '', 'MUC<br>2022', 'frauen', '#a9c4e8', 5, 14, -7, 'munich'), PC('Porto', '', 'OPO<br>2023', 'bridge', '#f2d38a', 76, 16, 7, 'porto'), PC('Praha', '', 'PRG<br>2023', 'spires', '#e8c1a0', 9, 58, -4, 'prague')] },
  { place: 'Lumen <span>·</span> 2023', q: 'Architected a <em>GenAI platform on Azure</em> for a US telecom, built to cut B2B churn with personalised outreach.', who: 'Solution Architect · Product Lead', sub: 'Bengaluru · US team', b: 'Azure', bs: 'Built end to end', bg: '#0f2b2a',
    scene: { img: 'lumen-stencil', tx: 17, mpos: '66% 50%', stripe: ['#38c6f4', '#0075c9', '#f2ede4'] },
    cards: [PC('US team', 'Lumen · Azure · GenAI', 'USA<br>2023', 'globe', '#c8d4ff', 8, 18, -6), PC('Bengaluru', 'Hybrid', 'BLR<br>2023', 'dome', '#a8d5b5', 74, 58, 6)] },
  { place: 'IDFC First Bank <span>·</span> 2024', q: 'Led data engineering on-site in Mumbai, <em>analysing 150,000 calls a month</em> with LLMs.', who: 'Data Engineering Lead · IDFC First Bank', sub: 'Mumbai, BKC · on-site', b: '150k+', bs: 'Calls a month', bg: '#2a1a16',
    scene: { img: 'idfc-stencil', tx: -17, mpos: '40% 50%', stripe: ['#e04a4f', '#9c1d26', '#f2ede4'] },
    cards: [PC('Mumbai, BKC', 'IDFC First Bank', 'BOM<br>2024', 'sealink', '#f7a58b', 8, 18, -6), PC('Call analytics', 'Airflow · LLMs · AWS', 'LLM<br>2024', 'db', '#efe3cf', 74, 58, 6)] },
  { place: 'Marks &amp; Spencer <span>·</span> 2025', q: 'Promoted to <em>Data Engineering Manager</em>, then flew to London to shape the roadmap for a loyalty programme of 20 million customers.', who: 'DE Manager / Project Lead', sub: 'London · Bengaluru', b: '20M', bs: 'Customers', bg: '#14201a',
    scene: { img: 'ms-stencil', ty: -23, mfit: 'contain', mpos: '50% 88%', stripe: ['#9fd3a3', '#0a7e3e', '#f2ede4'] },
    cards: [PC('London', 'UK', 'LHR<br>2025', 'bigben', '#e7a9a1', 74, 58, 7), PC('Bengaluru', 'Hybrid', 'BLR<br>2025', 'dome', '#a8d5b5', 9, 60, -7)] },
  { place: 'InvestingChannel <span>·</span> Now', q: 'Today I oversee <em>Data and AI Engineering</em> at InvestingChannel, working remotely with teams across India and the US.', who: 'Data &amp; AI Engineering', sub: 'Remote · since May 2025', b: 'Now', bs: 'Since May 2025', bg: '#14121a',
    scene: { img: 'ic-stencil', fit: 'contain', pos: '50% 94%', mfit: 'contain', mpos: '50% 90%', stripe: ['#e3d6f5', '#ff5533'] },
    cards: [PC('Remote', 'India ⇄ United States', 'IN·US<br>2025', 'laptop', '#e3d6f5', 9, 16, -6), PC('Everywhere', 'Data &amp; AI', 'NOW', 'globe', '#f4c27a', 75, 14, 6)] },
];

/* ------------------------------------------------------------------ render */
function splitWords() {
  $$('.split').forEach(el => {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) frag.append(t); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.append(s) } });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
  });
}

function renderJourney() {
  $('#jTot').textContent = pad2(JOURNEY.length);
  $('#jText').innerHTML = JOURNEY.map((c, i) => `<article class="jt" data-i="${i}"><p class="jt__place">${c.place}</p><p class="jt__q">“${c.q}”</p><p class="jt__who">${c.who}<span>${c.sub}</span></p><div class="jt__badge"><b>${c.b}</b><small>${c.bs}</small></div></article>`).join('');
  const MPOS = [[4, 12], [54, 14], [3, 81]];
  $('#jCards').innerHTML = JOURNEY.map((c, i) => c.cards.map((p, k) => p.img
    ? `<div class="pc pc--photo" data-i="${i}" style="--x:${p.x}%;--y:${p.y}%;--mx:${MPOS[k][0]}%;--my:${MPOS[k][1]}%;--r:${p.r}deg"><img src="assets/photos/${p.img}.jpg?v=2" alt="" loading="lazy"><div class="stamp">${p.stamp}</div><div class="pc__cap"><h4>${p.city}</h4></div></div>`
    : `<div class="pc" data-i="${i}" style="--x:${p.x}%;--y:${p.y}%;--mx:${MPOS[k][0]}%;--my:${MPOS[k][1]}%;background:${p.col};--r:${p.r}deg"><div class="stamp">${p.stamp}</div><h4>${p.city}</h4><p>${p.meta}</p><svg class="ic" viewBox="0 0 100 70" fill="none" stroke="#1b1820" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[p.ic]}"/></svg></div>`).join('')).join('');
  $('#jDots').innerHTML = JOURNEY.map(() => '<i></i>').join('');
  const src = (n, photo) => `assets/bg/${n}.${photo ? 'jpg' : 'webp'}?v=5`;
  $('#jBg').innerHTML = JOURNEY.map((c, i) => { const S = c.scene; if (!S) return '';
    return `<div class="jbg ${S.photo ? 'jbg--photo' : 'jbg--stencil'}${S.fit === 'contain' ? ' jbg--contain' : ''}${S.mfit === 'contain' ? ' jbg--mcontain' : ''}" data-i="${i}" style="--shc:${c.bg};--tx:${S.tx || 0}%;--ty:${S.ty || 0}%;--mty:${S.mty || 0}%;--mpos:${S.mpos || '50% 50%'};--pos:${S.pos || '50% 50%'}">`
      + `<div class="jbg__imgs"><picture>${S.mimg ? `<source media="(max-width: 720px)" srcset="${src(S.mimg)}">` : ''}<img src="${src(S.img, S.photo)}" alt="" decoding="async"></picture></div>`
      + `<div class="jbg__shade"></div><div class="jbg__stripe">${(S.stripe || []).map(col => `<i style="background:${col}"></i>`).join('')}</div>`
      + (S.credit ? `<p class="jbg__credit${S.creditD ? ' jbg__credit--d' : ''}">${S.credit}</p>` : '') + '</div>' }).join('');
}

/* chapter background scene: the drawing fades in and slowly pans out, then holds still */
const SCENES = new Map();
function sceneOn(i) {
  const g = document.querySelector(`.jbg[data-i="${i}"]`); if (!g) return;
  const im = g.querySelector('img'), photo = g.classList.contains('jbg--photo');
  SCENES.get(i)?.kill();
  gsap.set(g, { visibility: 'visible' });
  const tl = gsap.timeline()
    .fromTo(g, { opacity: 0 }, { opacity: 1, duration: .8, ease: 'power2.out' }, 0)
    .fromTo(im, { opacity: 1, scale: photo ? 1.24 : 1.14 }, { scale: photo ? 1.06 : 1, duration: 3.8, ease: 'power3.out' }, 0);
  SCENES.set(i, tl);
}
function sceneOff(i) {
  const g = document.querySelector(`.jbg[data-i="${i}"]`); if (!g) return;
  const tl = SCENES.get(i);
  gsap.to(g, { opacity: 0, duration: .45, ease: 'power2.in', overwrite: true, onComplete: () => { tl?.kill(); SCENES.delete(i); gsap.set(g, { visibility: 'hidden' }) } });
}

function renderEvents() {
  const items = ALL.map(k => { const c = CARDS[k], C = cli(k); return `<li class="event"><b>${c.h}</b><span>${C.name} · ${C.place} · ${C.yrs}</span></li>` });
  items.push('<li class="event"><b>And 20+ countries in one initiative</b><span>BMW global stock asset</span></li>');
  $('#events').innerHTML = items.join('');
}

function renderReel() {
  $('#rTot').textContent = pad2(PICKS.length);
  $('#reel').innerHTML = PICKS.map((k, i) => { const c = CARDS[k], C = cli(k); return `<article class="rc" data-k="${k}" data-bg="${C.bg}" tabindex="0" role="button" aria-label="${c.h}: open details">
    <span class="rc__n" aria-hidden="true">${pad2(i + 1)}</span>
    <div class="rc__shot"><i></i><i></i><i></i>${VIZ[k]()}</div>
    <div class="rc__info"><div class="rc__k">${C.name}${C.tag === 'Accenture' ? ' · Accenture' : ''} · ${C.yrs}</div><h3 class="rc__name">${c.h}</h3><p class="rc__sum">${shorten(c.d)}</p><div class="rc__big">${c.big}<small>${c.bl}</small></div><span class="rc__go">View delivery ↗</span></div></article>` }).join('');
}
const shorten = s => { const m = s.match(/^.{60,170}?[.,:;](\s|$)/); return m ? m[0].trim().replace(/[,:;]$/, '.') : s };

function renderStack() {
  // honeycomb: one cluster per section; real logos where Simple Icons has them, coded tiles otherwise
  const HEX = [
    { n: 'Languages', c: '#14a39a', cols: 3, t: [['Python', 'python'], ['Scala', 'scala'], ['SQL', 0, 'SQL'], ['JavaScript', 'javascript'], ['HTML5', 'html5'], ['Bash', 'gnubash']] },
    { n: 'Data processing', c: '#e2a52b', cols: 4, t: [['Spark', 'apachespark'], ['Kafka', 'apachekafka'], ['Airflow', 'apacheairflow'], ['Databricks', 'databricks'], ['Hadoop · HDFS', 'apachehadoop'], ['Hive', 'apachehive'], ['Impala', 'cloudera']] },
    { n: 'AWS', c: '#ff7a2e', cols: 4, t: [['S3', 0, 'S3'], ['Glue', 0, 'GLUE'], ['Athena', 0, 'ATH'], ['Redshift', 0, 'RS'], ['Lambda', 0, 'λ'], ['RDS', 0, 'RDS'], ['Step Functions', 0, 'SFN'], ['SageMaker', 0, 'SM'], ['QuickSight', 0, 'QS'], ['Bedrock', 0, 'BR']] },
    { n: 'Azure', c: '#2f7fe0', cols: 3, t: [['Azure DevOps', 0, 'ADO'], ['Data Factory', 0, 'ADF'], ['Function App', 0, 'FN'], ['Web App', 0, 'WEB'], ['ADLS', 0, 'ADLS'], ['Container Registry', 0, 'ACR']] },
    { n: 'GenAI & ML', c: '#7b5cd6', cols: 3, t: [['OpenAI', 0, 'AI'], ['LangChain', 'langchain'], ['LangGraph', 'langgraph'], ['CrewAI', 'crewai'], ['FAISS', 'meta'], ['MLflow', 'mlflow']] },
    { n: 'DevOps & backend', c: '#d24f78', cols: 4, t: [['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['Terraform', 'terraform'], ['Jenkins', 'jenkins'], ['Git', 'git'], ['FastAPI', 'fastapi'], ['NGINX', 'nginx'], ['MongoDB', 'mongodb'], ['Redis', 'redis']] },
    { n: 'Observability', c: '#2f9e5a', cols: 2, t: [['Prometheus', 'prometheus'], ['Grafana', 'grafana'], ['Jaeger', 'jaeger']] },
  ];
  window.__HEX = HEX;
  const belt = [...CONS[0].s, ...CONS[7].s.map(x => x + ' industry')].map((x, i) => `<span class="${i % 2 ? 'b-f' : 'b-s'}">${x}</span><b>✦</b>`).join('');
  $('#belt').innerHTML = `<div class="belt__seq">${belt}</div><div class="belt__seq">${belt}</div>`;
}


/* one connected honeycomb: each section is a block of columns on a shared lattice; gaps are filled with tinted blanks */
function layoutHex() {
  const grid = $('#hexgrid'), HEX = window.__HEX; if (!grid || !HEX) return;
  const Wc = grid.clientWidth;
  if (Wc < 720) return layoutHexBands(grid, HEX, Wc);
  const w = clamp(Wc / 17, 54, 88), g = 6, h = w * 1.1547, dx = w + g, dy = h * .75 + g;
  let rows = 3; for (; rows < 14; rows++) { const cols = HEX.reduce((t, s) => t + Math.ceil(s.t.length / rows), 0); if (cols * dx + dx / 2 <= Wc) break }
  let col0 = 0, html = '', labels = '';
  HEX.forEach((sec, si) => {
    const cols = Math.ceil(sec.t.length / rows);
    for (let k = 0; k < cols * rows; k++) {
      const c = col0 + Math.floor(k / rows), r = k % rows, x = c * dx + (r % 2) * dx / 2, y = r * dy, it = sec.t[k];
      html += it ? `<div class="hx" data-s="${si}" style="--c:${sec.c};left:${x}px;top:${y}px" tabindex="0"><div class="hx__b"><div class="hx__i">${it[1] ? `<img src="assets/logos/${it[1]}.svg" alt="" loading="lazy">` : `<b>${it[2]}</b>`}</div></div><span class="hx__t">${it[0]}</span></div>`
                 : `<div class="hx hx--fill" data-s="${si}" style="--c:${sec.c};left:${x}px;top:${y}px"><div class="hx__b"><div class="hx__i"></div></div></div>`;
    }
    const lx = col0 * dx, up = si % 2 === 0;
    labels += `<div class="hl ${up ? 'hl--up' : 'hl--down'}" data-s="${si}" style="--c:${sec.c};left:${lx}px;${up ? 'top:-34px' : `top:${(rows - 1) * dy + h + 12}px`}"><i></i>${sec.n}<small>${sec.t.length}</small></div>`;
    col0 += cols;
  });
  const totalW = col0 * dx + dx / 2 - g, totalH = (rows - 1) * dy + h;
  grid.innerHTML = `<div class="hexgrid__in" style="width:${totalW}px;height:${totalH}px;--w:${w}px">${html}${labels}</div>`;
  const inner = grid.firstChild;
  if (matchMedia('(hover: none)').matches) return;
  inner.addEventListener('pointerover', e => { const el = e.target.closest('[data-s]'); if (!el) return; inner.dataset.focus = el.dataset.s;
    inner.querySelectorAll('[data-s]').forEach(n => n.classList.toggle('in', n.dataset.s === el.dataset.s)) });
  inner.addEventListener('pointerleave', () => { delete inner.dataset.focus });
}

// narrow screens: one connected lattice, each section fills whole rows (a colour band); names shown as a legend
const SHORT = { 'JavaScript': 'JS', 'Hadoop · HDFS': 'HDFS', 'Databricks': 'DBRX', 'Step Functions': 'STEP FN', 'SageMaker': 'SAGE MAKER', 'QuickSight': 'QUICK SIGHT',
  'Azure DevOps': 'AZ DEVOPS', 'Data Factory': 'DATA FACTORY', 'Function App': 'FUNC APP', 'Container Registry': 'ACR', 'LangChain': 'LANG CHAIN', 'LangGraph': 'LANG GRAPH',
  'Kubernetes': 'K8S', 'Terraform': 'TERRA FORM', 'Prometheus': 'PROM', 'MongoDB': 'MONGO', 'Airflow': 'AIR FLOW', 'Redshift': 'RED SHIFT' };
function layoutHexBands(grid, HEX, Wc) {
  const C = Wc < 420 ? 6 : 8, g = 5, w = (Wc - g * C) / (C + .5), h = w * 1.1547, dx = w + g, dy = h * .75 + g;
  let row0 = 0, html = '';
  HEX.forEach((sec, si) => {
    const rows = Math.ceil(sec.t.length / C);
    for (let k = 0; k < rows * C; k++) {
      const r = row0 + Math.floor(k / C), c = k % C, x = c * dx + (r % 2) * dx / 2, y = r * dy, it = sec.t[k];
      html += it ? `<div class="hx" data-s="${si}" style="--c:${sec.c};left:${x}px;top:${y}px" tabindex="0"><div class="hx__b"><div class="hx__i"><b class="hx__txt">${(SHORT[it[0]] || it[0]).toUpperCase()}</b></div></div><span class="hx__t">${it[0]}</span></div>`
                 : `<div class="hx hx--fill" data-s="${si}" style="--c:${sec.c};left:${x}px;top:${y}px"><div class="hx__b"><div class="hx__i"></div></div></div>`;
    }
    row0 += rows;
  });
  const legend = HEX.map((s, si) => `<span class="hl hl--leg" data-s="${si}" style="--c:${s.c}"><i></i>${s.n}<small>${s.t.length}</small></span>`).join('');
  grid.innerHTML = `<div class="hex__legend">${legend}</div><div class="hexgrid__in" style="width:${C * dx + dx / 2 - g}px;height:${(row0 - 1) * dy + h}px;--w:${w}px">${html}</div>`;
  const inner = grid.querySelector('.hexgrid__in');
  if (matchMedia('(hover: none)').matches) return;
  grid.addEventListener('pointerover', e => { const el = e.target.closest('[data-s]'); if (!el) return; inner.dataset.focus = el.dataset.s;
    grid.querySelectorAll('[data-s]').forEach(n => n.classList.toggle('in', n.dataset.s === el.dataset.s)) });
  grid.addEventListener('pointerleave', () => { delete inner.dataset.focus; grid.querySelectorAll('.in').forEach(n => n.classList.remove('in')) });
}

/* skyline illustration: the cities of the journey, left to right */
function renderSkyline() {
  const ink = '#2a2238';
  const L = [];
  const lab = (x, t) => `<text x="${x}" y="246" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="700" font-size="8.5" letter-spacing="1.6" fill="${ink}" opacity=".75">${t}</text>`;
  // Varanasi: ghats + shikhara
  L.push(`<g><rect x="6" y="196" width="74" height="6" fill="#e7b88a"/><rect x="12" y="190" width="62" height="6" fill="#efc79b"/><rect x="18" y="184" width="50" height="6" fill="#e7b88a"/><path d="M28 184v-34h30v34z" fill="#f09a5b"/><path d="M30 150l13-38 13 38z" fill="#e2683f"/><path d="M43 112v-8" stroke="${ink}" stroke-width="1.5"/><path d="M43 104l8 3-8 3" fill="#e2683f"/><path d="M60 184v-20h12v20z" fill="#f5b27a"/><path d="M60 164l6-12 6 12z" fill="#e2683f"/>${lab(43, 'VARANASI')}</g>`);
  // Bengaluru: Vidhana Soudha-ish
  L.push(`<g><path d="M90 202v-40h76v40z" fill="#d9cdb7"/><path d="M114 162v-12h28v12z" fill="#cfc1a8"/><path d="M112 150c3-24 29-24 32 0z" fill="#b9d8c0"/><path d="M128 128v-8" stroke="${ink}" stroke-width="1.5"/>${[96, 106, 116, 126, 136, 146, 156].map(x => `<rect x="${x}" y="170" width="4" height="32" fill="#bfae92"/>`).join('')}<path d="M86 202c0-10 8-14 12-6 4-12 14-8 12 6z" fill="#7fb38c"/>${lab(128, 'BENGALURU')}</g>`);
  // Mumbai: sea link
  L.push(`<g stroke="${ink}" stroke-width="1"><path d="M172 196h80" stroke-width="3" stroke="#6c6a7e"/><path d="M196 196v-62M228 196v-62" stroke-width="3.5" stroke="#4d4a60"/>${[0, 1, 2, 3].map(i => `<path d="M196 ${140 + i * 8}L${176 + i * 3} 196M196 ${140 + i * 8}L${216 - i * 3} 196M228 ${140 + i * 8}L${208 + i * 3} 196M228 ${140 + i * 8}L${248 - i * 3} 196" opacity=".55"/>`).join('')}</g>${lab(212, 'MUMBAI')}`);
  // Munich: Frauenkirche
  L.push(`<g><path d="M262 202v-30h52v30z" fill="#c78b6b"/><path d="M270 172v-46h14v46zM292 172v-46h14v46z" fill="#b5735a"/><path d="M270 126c0-16 14-16 14 0zM292 126c0-16 14-16 14 0z" fill="#5f8f6e"/><path d="M277 112v-6M299 112v-6" stroke="${ink}" stroke-width="1.4"/>${lab(288, 'MÜNCHEN')}</g>`);
  // Porto: Dom Luís arch + houses
  L.push(`<g><path d="M328 202v-22h10v22zM338 202v-28h10v28zM348 202v-18h10v18z" fill="#f2c96b"/><path d="M338 174h10" stroke="#e2683f" stroke-width="3"/><path d="M360 160h52" stroke="#4d4a60" stroke-width="3"/><path d="M362 202c8-56 40-56 48 0" fill="none" stroke="#4d4a60" stroke-width="3"/>${[372, 386, 400].map(x => `<path d="M${x} 160v${x === 386 ? 4 : 10}" stroke="#4d4a60" stroke-width="1.5"/>`).join('')}${lab(372, 'PORTO')}</g>`);
  // Prague: spires
  L.push(`<g fill="#7d6f8f"><path d="M424 202v-40l6-26 6 26v40zM446 202v-50l9-34 9 34v50zM470 202v-30l5-18 5 18v30z"/><path d="M436 202v-22h10v22zM464 202v-16h6v16z" fill="#988aa8"/>${lab(452, 'PRAHA')}</g>`);
  // London: Big Ben + bus
  L.push(`<g><path d="M504 202v-70h16v70z" fill="#c9a46a"/><path d="M502 132h20l-10-24z" fill="#5d5470"/><circle cx="512" cy="146" r="5" fill="#f6efe2" stroke="${ink}" stroke-width="1"/><rect x="526" y="182" width="28" height="18" rx="3" fill="#d4423b"/><rect x="529" y="186" width="22" height="5" fill="#f6efe2" opacity=".8"/><circle cx="532" cy="201" r="2.6" fill="${ink}"/><circle cx="548" cy="201" r="2.6" fill="${ink}"/>${lab(526, 'LONDON')}</g>`);
  $('#skyline').innerHTML = `<svg viewBox="0 0 560 266" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9b8"/><stop offset=".7" stop-color="#fbe9d6"/><stop offset="1" stop-color="#f6efe2"/></linearGradient>
  <path id="fl" d="M30 96 C120 40 200 120 280 70 S440 30 540 84"/></defs>
  <rect width="560" height="266" fill="url(#sk)"/><circle cx="440" cy="70" r="30" fill="#ffb98a" opacity=".7"/>
  <path d="M0 120q40-20 80-6t90-4 100 8 110-10 100 6 80-4v120H0z" fill="#f3dcc4" opacity=".7"/>
  <use href="#fl" fill="none" stroke="${ink}" stroke-width="1" stroke-dasharray="3 5" opacity=".35"/>
  <g><path d="M-9 0l18 0M-3-1l-5-7h3l7 7M-3 1l-5 7h3l7-7M7 0l-4-3" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" fill="none"/><animateMotion dur="14s" repeatCount="indefinite" rotate="auto"><mpath href="#fl"/></animateMotion></g>
  ${L.join('')}
  <rect y="202" width="560" height="64" fill="#e9dccb"/><path d="M0 214h560" stroke="#d8c7b0" stroke-width="1"/>
  ${L.length ? '' : ''}</svg>`;
  // labels were drawn inside the groups but sit below ground; lift the ground under them
  $('#skyline svg').append(...$$('#skyline text'));
}

/* ------------------------------------------------------------------ canvases */
function orbCanvas() {
  const cv = $('#orbc'); if (!cv) return; const g = cv.getContext('2d');
  let W, H, dpr, on = true, t0 = performance.now();
  const P = Array.from({ length: 240 }, (_, i) => ({ r: .14 + Math.pow(Math.random(), .8) * .34, a: Math.random() * 6.283, s: (.12 + Math.random() * .25) * (Math.random() < .5 ? 1 : -1), z: Math.random(), acc: Math.random() < .12 }));
  const pk = Array.from({ length: 14 }, () => ({ a: Math.random() * 6.283, u: Math.random(), s: .15 + Math.random() * .3 }));
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr };
  size(); addEventListener('resize', size);
  new IntersectionObserver(e => on = e[0].isIntersecting).observe(cv);
  const draw = now => {
    requestAnimationFrame(draw); if (!on || !W) return;
    const t = (now - t0) / 1000, cx = W / 2, cy = H / 2, R = W;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    // orbits
    g.strokeStyle = 'rgba(242,237,228,.07)'; g.lineWidth = 1;
    for (let k = 1; k <= 5; k++) { g.beginPath(); g.ellipse(cx, cy, R * (.1 + k * .075), R * (.1 + k * .075) * .42, -.35, 0, 6.283); g.stroke() }
    // core
    const cg = g.createRadialGradient(cx, cy, 0, cx, cy, R * .16); cg.addColorStop(0, 'rgba(255,120,80,.95)'); cg.addColorStop(.35, 'rgba(255,85,51,.45)'); cg.addColorStop(1, 'rgba(255,85,51,0)');
    g.fillStyle = cg; g.beginPath(); g.arc(cx, cy, R * .16, 0, 6.283); g.fill();
    // particles on tilted orbits
    const ca = Math.cos(-.35), sa = Math.sin(-.35);
    for (const p of P) {
      const a = p.a + t * p.s * (.5 / p.r) * .35, ex = Math.cos(a) * p.r * R, ey = Math.sin(a) * p.r * R * .42;
      const x = cx + ex * ca - ey * sa, y = cy + ex * sa + ey * ca, front = Math.sin(a) > 0;
      g.fillStyle = p.acc ? `rgba(255,110,70,${front ? .95 : .4})` : `rgba(242,237,228,${(front ? .75 : .22) * (.5 + p.z * .5)})`;
      const rr = (p.acc ? 2.2 : 1.2 + p.z) * (front ? 1 : .7); g.beginPath(); g.arc(x, y, rr, 0, 6.283); g.fill();
    }
    // packets streaming into the core
    for (const q of pk) {
      q.u -= q.s / 60; if (q.u < 0) { q.u = 1; q.a = Math.random() * 6.283 }
      const r = q.u * R * .5, x = cx + Math.cos(q.a) * r, y = cy + Math.sin(q.a) * r;
      g.strokeStyle = `rgba(255,140,100,${.6 * (1 - q.u)})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(cx + Math.cos(q.a) * (r + R * .05), cy + Math.sin(q.a) * (r + R * .05)); g.stroke();
    }
  };
  requestAnimationFrame(draw);
}

function flowCanvas() {
  const cv = $('#flowc'); if (!cv) return; const g = cv.getContext('2d');
  let W, H, dpr, on = false;
  const lines = Array.from({ length: 34 }, (_, i) => ({ y: i / 33, amp: 20 + Math.random() * 60, f: .6 + Math.random() * 1.4, ph: Math.random() * 6, sp: .02 + Math.random() * .05, d: Array.from({ length: 6 }, () => Math.random()), acc: Math.random() < .18 }));
  const size = () => { dpr = Math.min(1.5, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr };
  size(); addEventListener('resize', size);
  new IntersectionObserver(e => on = e[0].isIntersecting).observe(cv);
  const yAt = (l, x, t) => l.y * H * 1.1 - H * .05 + Math.sin(x / W * 6.283 * l.f + l.ph + t * .3) * l.amp;
  const draw = now => {
    requestAnimationFrame(draw); if (!on || !W) return; const t = now / 1000;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    for (const l of lines) {
      g.strokeStyle = l.acc ? 'rgba(255,85,51,.28)' : 'rgba(242,237,228,.07)'; g.lineWidth = 1; g.beginPath();
      for (let x = 0; x <= W; x += 16) { const y = yAt(l, x, t); x ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke();
      for (const d of l.d) { const x = ((d + t * l.sp) % 1) * W, y = yAt(l, x, t); g.fillStyle = l.acc ? 'rgba(255,110,70,.9)' : 'rgba(242,237,228,.5)'; g.beginPath(); g.arc(x, y, l.acc ? 2 : 1.3, 0, 6.283); g.fill() }
    }
  };
  requestAnimationFrame(draw);
}

/* ------------------------------------------------------------------ delivery window */
const pw = $('#pwin'); let pwK = null, lenis = null;
function openDelivery(k) {
  pwK = k; const c = CARDS[k], C = cli(k), i = ALL.indexOf(k);
  $('#pwF').textContent = `${VIZ_TITLE[k] || k} · ${i + 1} of ${ALL.length}`;
  $('#pwK').textContent = `${C.name} · ${C.place} · ${C.yrs}`;
  $('#pwT').textContent = c.h; $('#pwD').textContent = c.d; $('#pwB').textContent = c.big; $('#pwBl').textContent = c.bl;
  $('#pwC').innerHTML = (c.chips || []).map(x => `<li>${x}</li>`).join('');
  $('#pwV').innerHTML = VIZ[k]();
  if (pw.hidden) { pw.hidden = false; lenis?.stop(); gsap.fromTo('.pwin__box', { y: 40, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .45, ease: 'power3.out' }); $('.pwin__close').focus() }
}
function closeDelivery() { if (pw.hidden) return; pw.hidden = true; lenis?.start(); const el = $(`.rc[data-k="${pwK}"]`); el?.focus({ preventScroll: true }) }
function stepDelivery(d) { openDelivery(ALL[(ALL.indexOf(pwK) + d + ALL.length) % ALL.length]) }
function wireDelivery() {
  const bar = $('.pwin__bar'), mk = (t, l, f) => { const b = document.createElement('button'); b.className = 'pwin__close'; b.textContent = t; b.setAttribute('aria-label', l); b.onclick = f; return b };
  bar.insertBefore(mk('←', 'Previous delivery', () => stepDelivery(-1)), $('.pwin__close')); bar.insertBefore(mk('→', 'Next delivery', () => stepDelivery(1)), $$('.pwin__close').pop());
  $$('.pwin__close').pop().onclick = closeDelivery;
  pw.addEventListener('click', e => { if (e.target === pw) closeDelivery() });
  addEventListener('keydown', e => { if (pw.hidden) return; if (e.key === 'Escape') closeDelivery(); if (e.key === 'ArrowRight') stepDelivery(1); if (e.key === 'ArrowLeft') stepDelivery(-1) });
  $('#reel').addEventListener('click', e => { const c = e.target.closest('.rc'); if (c) openDelivery(c.dataset.k) });
  $('#reel').addEventListener('keydown', e => { const c = e.target.closest('.rc'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDelivery(c.dataset.k) } });
}

/* ------------------------------------------------------------------ motion */
function motion() {
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  if (!REDUCED) {
    lenis = new Lenis({ lerp: .1, wheelMultiplier: 1 }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  // anchor links
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); const el = id === '#top' ? document.body : $(id); if (!el) return; e.preventDefault();
    document.body.classList.remove('menu-open'); $('.burger').setAttribute('aria-expanded', 'false');
    lenis ? lenis.scrollTo(id === '#top' ? 0 : el, { duration: 1.4 }) : el.scrollIntoView({ behavior: 'smooth' });
  }));

  // intro entrance

  const mm = gsap.matchMedia();
  // hero sequence runs on every screen size (desktop and phones)
  mm.add('(min-width: 0px)', () => {
    // hero: the full-bleed photo closes into a circle, scans into the AI twin, marquee rows slide behind it
    const fr = $('#frame'), shade = $('.hero__shade'), rings = $$('.hero__ring');
    // signature: each pen stroke draws in turn, timed by its length
    const sigP = $$('#sig path'), lens = sigP.map(p => p.getTotalLength()), Ltot = lens.reduce((a, b) => a + b, 0);
    sigP.forEach((p, i) => { p.style.strokeDasharray = `${lens[i]} ${lens[i] + 10}`; p.style.strokeDashoffset = lens[i] });
    const drawSig = k => { let acc = 0; const at = k * Ltot; sigP.forEach((p, i) => { const f = clamp((at - acc) / lens[i], 0, 1); p.style.strokeDashoffset = lens[i] * (1 - f); p.style.visibility = f > 0 ? 'visible' : 'hidden'; acc += lens[i] }) };
    // phones (portrait) get a bigger circle than desktop
    const PORT = innerWidth <= 1000 && innerHeight > innerWidth, CR = PORT ? .42 : .31, CY = PORT ? .42 : .5; TW?.set({ cr: CR, cy: CY });
    $('.hero__sig').style.top = (CY * 100 + 2) + '%'; $('.rows').style.top = CY * 100 + '%';
    rings.forEach(r => { r.style.width = (2 * Math.min(innerWidth, innerHeight) * CR + (r.classList.contains('hero__ring--dash') ? 110 : 28)) + 'px'; r.style.top = CY * 100 + '%' });
    const heroUpd = p => {
      const a = clamp(p / .55, 0, 1), e = a * a * (3 - 2 * a), big = Math.max(innerWidth, innerHeight) * 1.25, small = Math.min(innerWidth, innerHeight) * CR;
      const b = clamp((p - .8) / .2, 0, 1), sc = 1 - b * .1;
      fr.style.clipPath = `circle(${(big + (small - big) * e).toFixed(1)}px at 50% ${CY * 100}%)`; fr.style.transform = `scale(${sc})`;
      shade.style.opacity = 1 - clamp(a * 1.7, 0, 1);
      TW?.set({ a: e, scan: clamp((p - .38) / .4, 0, 1) });
      rings.forEach(r => { r.style.opacity = clamp((a - .85) / .15, 0, 1); r.style.transform = `translate(-50%,-50%) scale(${sc})` });
      drawSig(clamp((p - .6) / .32, 0, 1));
    };
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=170%', pin: true, scrub: .6, anticipatePin: 1, refreshPriority: 3, onUpdate: s => heroUpd(s.progress), onRefresh: s => heroUpd(s.progress) } });
    tl.to('.hero__intro', { y: -80, opacity: 0, duration: .25, ease: 'none' }, 0)
      .to('.hero__badges, .hero__scroll', { opacity: 0, duration: .12 }, 0)
      .to('.rows', { opacity: 1, duration: .2 }, .3)
      .fromTo('.row--serif span', { xPercent: 0 }, { xPercent: -30, duration: 1, ease: 'none' }, 0)
      .fromTo('.row--sans span', { xPercent: -30 }, { xPercent: 0, duration: 1, ease: 'none' }, 0);
    heroUpd(0);

  });
  mm.add('(min-width: 1001px)', () => {
    // work reel: vertical scroll drives the track sideways
    const track = $('#reel'), cards = $$('.rc'), dist = () => track.scrollWidth - innerWidth;
    const reel = $('.reel'); let lastBg = '';
    const upd = () => {
      const mid = innerWidth / 2; let best = 0, bd = 1e9;
      cards.forEach((c, i) => { const r = c.getBoundingClientRect(), cxp = r.left + r.width / 2, d = cxp - mid; c.style.setProperty('--ry', clamp(-d / innerWidth * 34, -26, 26).toFixed(2) + 'deg'); if (Math.abs(d) < bd) { bd = Math.abs(d); best = i }
        const idle = Math.abs(d) > innerWidth * .9; if (idle !== c._idle) { c._idle = idle; c.classList.toggle('idle', idle); const sv = c.querySelector('svg'); idle ? sv?.pauseAnimations?.() : sv?.unpauseAnimations?.() } });
      cards.forEach((c, i) => c.classList.toggle('on', i === best));
      $('#rNow').textContent = pad2(best + 1);
      const bg = cards[best].dataset.bg; if (bg !== lastBg) { lastBg = bg; reel.style.backgroundColor = bg }
    };
    gsap.to(track, { x: () => -dist(), ease: 'none', onUpdate() { $('#rBar').style.width = this.progress() * 100 + '%'; upd() }, scrollTrigger: { trigger: reel, start: 'top top', end: () => '+=' + dist() * .65, pin: true, scrub: .5, invalidateOnRefresh: true, refreshPriority: 1, onRefresh: upd } });
    gsap.to('.reel__head', { opacity: 0, y: -30, ease: 'none', scrollTrigger: { trigger: reel, start: 'top top', end: '+=' + innerWidth * .35, scrub: true } });
    upd();
    return () => { cards.forEach(c => c.style.removeProperty('--ry')); reel.style.backgroundColor = '' };
  });
  mm.add('(max-width: 1000px)', () => {
    const track = $('#reel'), cards = $$('.rc'), reel = $('.reel');
    const upd = () => { const mid = innerWidth / 2; let best = 0, bd = 1e9; cards.forEach((c, i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i } }); cards.forEach((c, i) => c.classList.toggle('on', i === best)); $('#rNow').textContent = pad2(best + 1); $('#rBar').style.width = ((best + 1) / cards.length * 100) + '%'; reel.style.backgroundColor = cards[best].dataset.bg };
    track.addEventListener('scroll', upd, { passive: true }); upd();
    return () => track.removeEventListener('scroll', upd);
  });

  // word-by-word reveals
  $$('.split').forEach(el => {
    const w = $$('.w', el);
    gsap.fromTo(w, { opacity: .12 }, { opacity: 1, stagger: .08, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: true } });
  });
  // fades
  ScrollTrigger.batch('.reveal', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .9, stagger: .08, ease: 'power3.out' }) });
  // counters
  $$('[data-count]').forEach(el => { const n = +el.dataset.count, suf = el.dataset.suffix || ''; ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: n, duration: 1.6, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) + suf }) } }) });

  // nav colour follows the section under it, and marks the current link
  const J = $('.journey'); let cur = -1;
  const secs = $$('[data-theme]'), nav = $('#nav'), links = $$('.nav__links a');
  function navTheme() {
    let theme = 'dark', id = '';
    for (const s of secs) { const r = s.getBoundingClientRect(); if (r.top <= 36 && r.bottom > 36) { theme = s === J ? (JOURNEY[cur]?.light ? 'light' : 'dark') : s.dataset.theme; id = s.id } }
    nav.classList.toggle('on-light', theme === 'light');
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
  }
  window.__navTheme = navTheme;

  // journey: pinned chapters
  const texts = $$('.jt'), pcs = $$('.pc'), dots = $$('#jDots i'), N = JOURNEY.length;
  const go = i => {
    if (i === cur) return; const prev = cur; cur = i; const ch = JOURNEY[i];
    gsap.to(J, { backgroundColor: ch.bg, duration: .7, ease: 'power2.out' }); J.classList.toggle('is-light', !!ch.light);
    if (prev >= 0) gsap.to(texts[prev], { opacity: 0, y: i > prev ? -30 : 30, duration: .35, ease: 'power2.in', onComplete: () => gsap.set(texts[prev], { visibility: 'hidden' }) });
    gsap.fromTo(texts[i], { opacity: 0, y: prev < 0 ? 0 : (i > prev ? 40 : -40), visibility: 'visible' }, { opacity: 1, y: 0, duration: .6, delay: prev < 0 ? 0 : .2, ease: 'power3.out', overwrite: true });
    pcs.forEach(p => { const mine = +p.dataset.i === i, r = parseFloat(p.style.getPropertyValue('--r'));
      if (mine) gsap.fromTo(p, { opacity: 0, scale: .8, rotation: r - 12, yPercent: 30 }, { opacity: 1, scale: 1, rotation: r, yPercent: 0, duration: .8, delay: .1 + Math.random() * .15, ease: 'back.out(1.4)', overwrite: true });
      else if (+p.dataset.i === prev) gsap.to(p, { opacity: 0, scale: .9, yPercent: i > prev ? -40 : 40, duration: .4, ease: 'power2.in', overwrite: true });
    });
    if (prev >= 0) sceneOff(prev); sceneOn(i);
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    $('#jNum').textContent = pad2(i + 1); navTheme();
  };
  ScrollTrigger.create({ trigger: J, start: 'top top', end: () => '+=' + innerHeight * N * .75, pin: true, refreshPriority: 2, onUpdate: s => go(Math.min(N - 1, Math.floor(s.progress * N * .9999))), onRefresh: s => go(Math.min(N - 1, Math.floor(s.progress * N * .9999))) });
  go(0);

  const seqs = [...document.querySelectorAll('.belt__seq')]; let bOff = 0, bOn = false;
  if (seqs.length) { new IntersectionObserver(e => bOn = e[0].isIntersecting).observe(document.querySelector('.belt'));
    gsap.ticker.add((t, dt) => { if (!bOn) return; const w = seqs[0].offsetWidth; if (!w) return; bOff -= dt * .045; if (bOff <= -w) bOff += w;
      seqs[0].style.transform = `translate3d(${bOff.toFixed(1)}px,0,0)`; seqs[1].style.transform = `translate3d(${(bOff + w).toFixed(1)}px,0,0)` }) }
  ScrollTrigger.addEventListener('refresh', navTheme);
  (lenis ? lenis.on.bind(lenis, 'scroll') : f => addEventListener('scroll', f, { passive: true }))(navTheme);
  navTheme();

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ------------------------------------------------------------------ chrome */
function chrome() {
  const b = $('.burger'); b.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); b.setAttribute('aria-expanded', o); $('#menu').setAttribute('aria-hidden', !o) });
  const cur = $('.cursor'); if (!cur || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur.classList.toggle('big', !!e.target.closest('a,button,.rc')); cur.classList.toggle('off', !!e.target.closest('.hero') && !e.target.closest('a,button')) }, { passive: true });
  gsap.ticker.add(() => { x += (tx - x) * .22; y += (ty - y) * .22; cur.style.transform = `translate(${x}px,${y}px)` });
}

/* ------------------------------------------------------------------ boot */
/* ------------------------------------------------------------------ background track: starts on the first interaction (browsers require one) */
function sound() {
  const SND = soundtrack(), btn = $('#snd'); let pref = localStorage.getItem('snd') !== 'off';
  btn.classList.toggle('on', pref);
  const ui = () => { btn.classList.toggle('on', SND.on); btn.setAttribute('aria-pressed', SND.on) };
  const first = e => { if (e.target.closest && e.target.closest('#snd')) return; if (pref && !SND.on) { SND.start(); ui() } EV.forEach(t => removeEventListener(t, first, true)) };
  const EV = ['pointerdown', 'pointerup', 'keydown', 'touchend', 'click']; EV.forEach(t => addEventListener(t, first, true));
  btn.addEventListener('click', () => { if (SND.on) { SND.stop(); pref = false } else { SND.start(); pref = true } localStorage.setItem('snd', pref ? 'on' : 'off'); ui() });
  const depth = () => SND.depth(clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight), 0, 1));
  lenis ? lenis.on('scroll', depth) : addEventListener('scroll', depth, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden && SND.on) { SND.stop(); sound._resume = true } else if (!document.hidden && sound._resume) { sound._resume = false; SND.start(); ui() } });
  window.__snd = SND;
  return { SND, ui, pref: () => pref, set: v => { pref = v; localStorage.setItem('snd', v ? 'on' : 'off') } };
}

/* ------------------------------------------------------------------ boot: loader, then the photo scans into its digital twin */
let TW = null;
function makeTwin() {
  TW = twin($('#twin'), 'assets/hero-photo.jpg?v=3', { ai: 'assets/hero-ai.jpg?v=3', focus: [.617, .3125] });
  if (!TW) return;
  $('#frame').classList.add('gl');
  const hero = $('.hero'), cv = $('#twin');
  hero.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); TW.lens((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, true) });
  hero.addEventListener('pointerleave', () => TW.lens(.5, .5, false));
  window.__twin = TW;
}
function boot(S) {
  const ld = $('#loader'), n = $('#ldN'), bar = $('#ldBar');
  const o = { v: 0 }; lenis?.stop(); scrollTo(0, 0);
  const minT = gsap.to(o, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => { n.textContent = Math.round(o.v); bar.style.width = o.v + '%' } });
  const reveal = () => {
    gsap.timeline()
      .to(ld, { yPercent: -100, duration: .9, ease: 'power4.inOut', onComplete: () => { ld.remove(); lenis?.start() } })
      .from('#frame', { scale: 1.08, duration: 1.6, ease: 'power3.out' }, .3)
      .from('.hero__intro > *', { y: 40, opacity: 0, duration: 1, stagger: .09, ease: 'power3.out' }, .55)
      .from('.hero__badges, .hero__scroll', { opacity: 0, duration: 1 }, 1.1)
      .add(() => TW?.enable(), 1.2);
  };
  Promise.all([TW ? TW.ready : 1, document.fonts?.ready, new Promise(r => minT.eventCallback('onComplete', r))]).then(() => {
    // sound is on by default: play straight away if the browser allows it, otherwise one click to enter with sound
    if (S.pref() && S.SND.allowed()) { S.SND.start(); S.ui() }
    reveal();
  });
}

splitWords(); renderJourney(); renderReel(); renderStack(); renderSkyline(); layoutHex(); addEventListener('resize', () => { clearTimeout(layoutHex._t); layoutHex._t = setTimeout(layoutHex, 200) });
if (matchMedia('(hover: none)').matches) { const h = document.querySelector('.hex__hint'); if (h) h.textContent = 'Tap a tool to see its name' }
wireDelivery(); chrome(); makeTwin(); motion(); flowCanvas(); boot(sound());
window.__v4 = { openDelivery, JOURNEY };
