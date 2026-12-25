// By-country view counter in the footer. Counts one visit per browser per day (a date in localStorage,
// no cookies). The Worker at /api/views keeps only a total per country: no IPs are stored.
// Visit /profile/?me=1 once on your own devices to stop them being counted.
const strip = document.getElementById('seen');
const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const API = (LOCAL ? 'http://localhost:8787' : '') + '/api/views?page=profile';

if (strip && (LOCAL || location.hostname.endsWith('harshitdamani.com'))) {
  const qs = new URLSearchParams(location.search);
  try { if (qs.get('me') === '1') localStorage.setItem('hd_me', '1'); if (qs.get('me') === '0') localStorage.removeItem('hd_me'); } catch {}
  const today = new Date().toISOString().slice(0, 10);
  let count = false;
  try { count = localStorage.getItem('hd_me') !== '1' && localStorage.getItem('hd_seen') !== today; } catch {}

  fetch(API, count ? { method: 'POST' } : {})
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(d => { if (count && d.counted) try { localStorage.setItem('hd_seen', today) } catch {} ; if (d.total > 0) show(d) })
    .catch(() => {}); // no counter yet, or over the daily free limit: the strip simply stays hidden
}

function show({ total, countries, you }) {
  const names = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;
  const name = c => c === 'ZZ' ? 'Elsewhere' : (names?.of(c) || c);
  const fmt = n => n.toLocaleString('en');
  const real = countries.filter(([c]) => c !== 'ZZ');
  const one = countries.map(([c, n]) =>
    `<span class="seen__it${c === you ? ' seen__it--you' : ''}"><span class="seen__cc">${c === 'ZZ' ? '··' : c}</span><span class="b-s">${name(c)}</span><span class="b-f">${fmt(n)}</span>${c === you ? '<em>you</em>' : ''}</span><b>✦</b>`).join('');
  // repeat short lists so the band is always longer than the screen
  const seq = one.repeat(Math.max(1, Math.ceil(16 / countries.length)));

  document.getElementById('seenRow').innerHTML = `<div class="seen__seq">${seq}</div><div class="seen__seq">${seq}</div>`;
  const N = document.getElementById('seenN'), C = document.getElementById('seenC');
  N.textContent = fmt(total); C.textContent = real.length;
  document.getElementById('seenWord').textContent = real.length === 1 ? 'country' : 'countries';
  strip.hidden = false;

  const g = window.gsap, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.ScrollTrigger?.refresh();
  if (!g) return;

  // numbers count up the first time the strip comes into view
  if (!reduced) {
    const o = { n: 0, c: 0 }; N.textContent = '0'; C.textContent = '0';
    new IntersectionObserver((e, io) => { if (!e[0].isIntersecting) return; io.disconnect();
      g.to(o, { n: total, c: real.length, duration: 2, ease: 'power3.out', onUpdate: () => { N.textContent = fmt(Math.round(o.n)); C.textContent = Math.round(o.c) } });
    }, { threshold: .4 }).observe(strip);
  }

  // slow scrolling band, same motion as the stack belt but running the other way
  const seqs = [...strip.querySelectorAll('.seen__seq')]; let off = 0, on = false;
  new IntersectionObserver(e => on = e[0].isIntersecting).observe(strip);
  if (!reduced) g.ticker.add((t, dt) => { if (!on) return; const w = seqs[0].offsetWidth; if (!w) return;
    off += dt * .035; if (off >= w) off -= w;
    seqs[0].style.transform = `translate3d(${(off - w).toFixed(1)}px,0,0)`; seqs[1].style.transform = `translate3d(${off.toFixed(1)}px,0,0)` });
}
