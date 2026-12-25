import { BRANDS } from '../data/brands.js?v=34';
import { EXTRA_LOGOS } from '../data/logos.js?v=3';
import { PLACES } from '../data/geo.js?v=9';
import { T, LANGS, DEFAULT_LANG, CONTACT } from '../data/i18n.js?v=14';

/* ───────────────────────── стан ───────────────────────── */
const store = {
  get(k, d) { try { return localStorage.getItem(k) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* приватний режим */ } }
};

let lang = LANGS.includes(store.get('lang', '')) ? store.get('lang', '') : DEFAULT_LANG;
const t = () => T[lang];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const root = document.getElementById('app');

/* ───────────────────────── графіка ───────────────────────── */
const SHAPES = {
  wine: 'M34,12 L34,64 C34,73 18,85 18,104 L18,224 Q18,233 27,233 L53,233 Q62,233 62,224 L62,104 C62,85 46,73 46,64 L46,12 Z',
  sparkling: 'M33,12 L33,58 C33,71 13,88 13,118 L13,223 Q13,233 23,233 L57,233 Q67,233 67,223 L67,118 C67,88 47,71 47,58 L47,12 Z',
  spirits: 'M29,18 L29,60 C29,69 15,77 15,97 L15,223 Q15,232 24,232 L56,232 Q65,232 65,223 L65,97 C65,77 51,69 51,60 L51,18 Z'
};

let uid = 0;
function bottleSVG(cat, glass, cap, labelColor, text, onLight) {
  const id = 'g' + (++uid);
  const d = SHAPES[cat] || SHAPES.wine;
  const wide = cat === 'sparkling';
  const lx = wide ? 18 : 22, lw = wide ? 44 : 36;
  // На світлій смузі обведення і етикетка інвертуються, інакше вони зливаються з тлом.
  const edge = onLight ? '#221010' : '#FFFDFA';
  const edgeOp = onLight ? '.22' : '.16';
  const label = onLight ? '#221010' : labelColor;
  const labelInk = onLight ? '#FFFDFA' : '#221010';
  return `<svg viewBox="0 0 80 244" role="img" aria-label="${esc(text)}" focusable="false">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#000" stop-opacity=".55"/>
        <stop offset=".28" stop-color="${glass}"/>
        <stop offset=".46" stop-color="#FFF" stop-opacity=".22"/>
        <stop offset=".62" stop-color="${glass}"/>
        <stop offset="1" stop-color="#000" stop-opacity=".6"/>
      </linearGradient>
    </defs>
    <path d="${d}" fill="${glass}"/>
    <path d="${d}" fill="url(#${id})"/>
    <path d="${d}" fill="none" stroke="${edge}" stroke-opacity="${edgeOp}" stroke-width="1"/>
    <rect x="${cat === 'spirits' ? 27 : 32}" y="10" width="${cat === 'spirits' ? 26 : 16}" height="${cat === 'spirits' ? 14 : 18}" rx="1.5" fill="${cap}"/>
    <rect x="${lx}" y="150" width="${lw}" height="56" fill="${label}" fill-opacity=".93"/>
    <rect x="${lx + 4}" y="162" width="${lw - 8}" height="1" fill="${labelInk}" fill-opacity=".35"/>
    <rect x="${lx + 4}" y="192" width="${lw - 8}" height="1" fill="${labelInk}" fill-opacity=".35"/>
    <text x="40" y="180" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="9" fill="${labelInk}" fill-opacity=".85">${esc(text)}</text>
  </svg>`;
}

const ICONS = {
  truck: '<svg class="why__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><path d="M1.5 5.5h12v10h-12z"/><path d="M13.5 9h4l3 3.2v3.3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  glass: '<svg class="why__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><path d="M7 2.5h10l-1 7a4 4 0 0 1-8 0z"/><path d="M12 13.5V20"/><path d="M8 20.5h8"/></svg>',
  handshake: '<svg class="why__ico" viewBox="31 83 450 369" fill="currentColor" aria-hidden="true"><path d="M256,416c-13.1,0-30.02-7.25-37.87-12.42-9.51-6.25-57.26-42.15-96.98-75.41-6.61-5.55-16.45-15.83-25.96-25.77-7.06-7.36-13.46-14.12-16.77-16.92-4.5-3.8-5.06-10.54-1.26-15.04,3.78-4.52,10.5-5.1,15.04-1.26,3.63,3.07,10.69,10.39,18.41,18.45,8.7,9.09,18.56,19.37,24.26,24.17,40.55,33.96,87.51,68.99,95,73.92,6.25,4.14,19.03,8.94,26.13,8.94,9.98,0,10.9-2.56,11.31-3.63,1.22-3.35,4.01-5.87,7.49-6.72,3.43-.83,7.1.09,9.75,2.47,4.25,3.88,8.98,3.14,12.25,1.9,6.76-2.62,11.95-9.34,12.59-16.34.38-4.05,3.03-7.55,6.83-8.98,3.8-1.41,8.09-.6,11.07,2.18,2.67,2.47,9.79,3.07,16.62-.38,2.69-1.34,8.9-5.23,8.17-12.01-.45-4.14,1.56-8.17,5.14-10.3,3.56-2.13,8.06-1.98,11.52.38,3.14,2.2,8.92,1.05,13.14-2.58,2.88-2.45,7.13-7.81,3.18-16.02-8-16.64-43.56-45.4-74.92-70.76-17.34-14.02-33.81-27.35-46.02-38.81-3.11,1.26-5.46,2.3-7.47,3.2-5.55,2.5-9.24,4.03-16.02,5.08-16.43,21.8-38.49,29.44-62.66,21.46-9.64-3.18-16.13-10.01-18.33-19.22-5.12-21.65,14.7-51.18,29.29-65.77,38.34-38.36,65.17-52.76,114.09-30.89,41.98,18.79,84.05,33.49,84.48,33.64,5.57,1.94,8.49,8.02,6.57,13.59-1.94,5.57-7.98,8.51-13.59,6.57-.43-.15-43.35-15.15-86.19-34.3-37.76-16.87-55.64-8.19-90.3,26.5-14.57,14.57-25.81,36.37-23.57,45.74.32,1.37.92,2.79,4.25,3.9,10.43,3.5,26.05,5.42,41.13-17.13,1.77-2.65,4.63-4.35,7.81-4.67,7.19-.73,8.98-1.54,14.31-3.93,3.5-1.56,7.94-3.56,15.13-6.17,3.86-1.39,8.23-.45,11.16,2.5,11.67,11.67,29.97,26.47,49.34,42.13,34.73,28.1,70.68,57.17,80.73,78.12,7.08,14.7,3.71,31-8.53,41.47-7.23,6.21-15.98,9.22-24.47,8.77-3.07,7.7-9.26,14.29-17.81,18.6-8.75,4.39-18.37,5.65-26.77,3.86-4.52,9.17-12.5,16.75-22.21,20.5-8.21,3.2-16.75,3.18-24.26.26-5.61,4.71-13.7,7.13-24.21,7.13h0Z"/><path d="M213.33,160h-96c-5.89,0-10.67-4.78-10.67-10.67s4.78-10.67,10.67-10.67h96c5.89,0,10.67,4.78,10.67,10.67s-4.78,10.67-10.67,10.67Z"/><path d="M395.5,330.28c-3.43,0-6.81-1.66-8.87-4.71-3.29-4.89-1.98-11.52,2.9-14.81l31.19-20.95c4.89-3.33,11.5-1.98,14.81,2.9,3.29,4.89,1.98,11.52-2.9,14.81l-31.19,20.95c-1.83,1.24-3.9,1.81-5.93,1.81Z"/><path d="M362.67,362.67c-2.3,0-4.65-.75-6.59-2.28-11.24-8.87-59.61-59.29-65.09-65-4.07-4.25-3.95-11.01.32-15.08,4.25-4.1,11.01-3.95,15.08.32,21.12,22.02,55.27,56.98,62.91,63,4.63,3.65,5.42,10.37,1.77,14.98-2.13,2.67-5.27,4.07-8.41,4.07Z"/><path d="M320,384c-2.33,0-4.69-.77-6.66-2.33-15.83-12.67-54.14-54.04-54.53-54.44-3.99-4.33-3.69-11.09.64-15.08,4.35-3.97,11.07-3.71,15.08.64,7.25,7.89,39.36,42.01,52.14,52.22,4.59,3.67,5.33,10.39,1.66,15-2.11,2.6-5.23,3.99-8.34,3.99Z"/><path d="M277.33,405.33c-2.43,0-4.86-.83-6.87-2.52-15.72-13.27-45.5-44.84-54.25-54.21-4.01-4.31-3.8-11.05.51-15.08,4.29-4.03,11.05-3.8,15.08.51,6.08,6.51,37.21,39.64,52.42,52.46,4.5,3.8,5.08,10.52,1.28,15.04-2.11,2.5-5.14,3.8-8.17,3.8Z"/><line fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="23" x1="118.51" y1="149.33" x2="84.31" y2="272.06"/><line fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="23" x1="384.81" y1="172.67" x2="435.07" y2="291.65"/></svg>',
  globe: '<svg class="why__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.4 2.4 3.8 5.6 3.8 9s-1.4 6.6-3.8 9c-2.4-2.4-3.8-5.6-3.8-9s1.4-6.6 3.8-9z"/></svg>',
  arrow: '<svg viewBox="0 0 24 10" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 5h22M17 1l5 4-5 4"/></svg>',
  back: '<svg viewBox="0 0 24 10" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true" width="18" height="8"><path d="M24 5H2M7 1 2 5l5 4"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2m0 2a8 8 0 1 1-4.1 14.9l-.4-.2-2.6.7.7-2.5-.3-.4A8 8 0 0 1 12 4m-3.3 4c-.2 0-.5 0-.7.4-.3.4-.9.9-.9 2.1s.9 2.4 1 2.6c.2.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.7s1.5-.6 1.7-1.2c.2-.6.2-1.1.1-1.2l-.6-.3-1.6-.8c-.2 0-.4-.1-.6.2l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4 0-.5.1-.7l.5-.5.3-.6v-.5l-.8-1.9c-.2-.4-.4-.4-.6-.4z"/></svg>',
  tg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.8 19c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.4-5 9-8.1c.4-.3-.1-.5-.6-.2L6.7 12.6 2 11.1c-1-.3-1-1 .2-1.5l18.3-7c.9-.3 1.6.2 1.4 1.7"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9V7.2c0-.8.2-1.2 1.4-1.2H17V3h-2.6C11.3 3 10.3 4.5 10.3 7v2H8v3h2.3v9h3.7v-9h2.6l.4-3z"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true" width="16" height="16"><path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4"/><path d="M9 13h6M9 16.5h6"/></svg>'
};

/* ───────────────────────── логотип ───────────────────────── */
const LOGO = 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/logo.svg';
const MARK = 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/logo-mark.svg';
const brandmark = () => `<a class="brandmark" href="#home" aria-label="${esc(t().company)}">
  <img class="brandmark__mark" src="${MARK}" alt="" width="650" height="212">
  <span class="brandmark__text">${esc(t().company)}</span>
</a>`;

/* ───────────────────────── каркас сторінки ───────────────────────── */
const waLink = (msg) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
const tgLink = () => `https://t.me/${CONTACT.telegram}`;
const NAV_TARGETS = ['#about', '#map', '#brands', '#contacts'];
/* Реальний рух (наливання напою) у ролику триває аж до ~19.7с — далі в файлі
   вшитий застиглий кадр для старого варіанту з логотипом, який нам не потрібен.
   Перший прохід показуємо повністю (весь ролик, з усім наливанням), а далі
   крутимо по колу тільки сам момент наливання/бризок (TAIL_START → INTRO_END),
   лого при цьому з'являється один раз і більше не зникає. */
const INTRO_END = 19.7;
const TAIL_START = 16.9;

function gate() {
  const g = t().gate;
  return `<div class="gate" id="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
    <div class="gate__box">
      <img class="gate__logo" src="${LOGO}" alt="${esc(t().company)}" width="805" height="362">
      <h1 id="gate-title">${esc(g.title)}</h1>
      <p class="gate__sub">${esc(g.sub)}</p>
      <label class="gate__remember"><input type="checkbox" id="gate-remember" checked> ${esc(g.remember)}</label>
      <div class="gate__actions">
        <button class="btn btn--primary" id="gate-yes">${esc(g.yes)}</button>
        <button class="btn btn--ghost" id="gate-no">${esc(g.no)}</button>
      </div>
      <p class="gate__note">${esc(g.note)}</p>
    </div>
  </div>`;
}

function topbar() {
  const n = t().nav;
  return `<header class="topbar" id="topbar">
    ${brandmark()}
    <span class="topbar__spacer"></span>
    <div class="langs" role="group" aria-label="Language">
      ${LANGS.map((l) => `<button data-lang="${l}" aria-current="${l === lang}">${l.toUpperCase()}</button>`).join('')}
    </div>
    <a class="btn btn--ghost" href="#contacts" data-cta>${esc(n.cta)}</a>
    <button class="menu-btn" id="menu-open" aria-haspopup="dialog">
      <span class="menu-btn__bars" aria-hidden="true"><i></i><i></i></span>${esc(n.menu)}
    </button>
  </header>`;
}

function menu() {
  const n = t().nav;
  return `<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="${esc(n.menu)}" hidden>
    <div class="menu__top">
      ${brandmark()}
      <span class="topbar__spacer"></span>
      <div class="langs" role="group" aria-label="Language">
        ${LANGS.map((l) => `<button data-lang="${l}" aria-current="${l === lang}">${l.toUpperCase()}</button>`).join('')}
      </div>
      <button class="menu-btn" id="menu-close">${esc(n.close)}<span class="menu-btn__bars" aria-hidden="true"><i></i><i></i></span></button>
    </div>
    <nav class="menu__nav">
      ${n.items.map((it, i) => `<a class="menu__link" href="${NAV_TARGETS[i]}" data-menu-link><sup>0${i + 1}</sup>${esc(it)}</a>`).join('')}
      <a class="menu__link" href="#contacts" data-menu-link><sup>05</sup>${esc(n.cta)}</a>
    </nav>
    <div class="menu__foot">
      <div class="menu__contacts">
        <a href="tel:${CONTACT.phoneHref}">${esc(CONTACT.phone)}</a>
        <a href="${waLink(t().nav.cta)}" target="_blank" rel="noopener">WhatsApp</a>
        <a href="${tgLink()}" target="_blank" rel="noopener">Telegram</a>
      </div>
      <div class="socials">
        <a href="https://instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.ig}</a>
        <a href="https://facebook.com/${CONTACT.instagram}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.fb}</a>
        <a href="${tgLink()}" target="_blank" rel="noopener" aria-label="Telegram">${ICONS.tg}</a>
      </div>
    </div>
  </div>`;
}

/* ───────────────────────── збільшення пляшки по кліку (фото + весь текст) ───────────────────────── */
function imgzoom() {
  return `<div class="imgzoom" id="imgzoom" role="dialog" aria-modal="true" aria-label="Zoom" hidden>
    <div class="imgzoom__box">
      <button class="imgzoom__close" id="imgzoom-close" aria-label="Close">&times;</button>
      <span class="imgzoom__shot"><img id="imgzoom-img" src="" alt=""></span>
      <div class="imgzoom__info" id="imgzoom-info"></div>
    </div>
  </div>`;
}

function footer() {
  const f = t().footer;
  const n = t().nav;
  return `<footer class="footer">
    <div class="wrap">
      <div class="footer__row footer__row--top">
        <img class="footer__logo" src="${LOGO}" alt="${esc(t().company)}" width="805" height="362">
        <nav class="footer__nav">
          ${n.items.map((it, i) => `<a href="${NAV_TARGETS[i]}">${esc(it)}</a>`).join('')}
        </nav>
        <div class="menu__contacts">
          <a href="tel:${CONTACT.phoneHref}">${esc(CONTACT.phone)}</a>
          <span>${esc(f.addr)}</span>
        </div>
      </div>
      <p class="footer__small">${esc(f.resp)}</p>
      <div class="footer__row">
        <p class="footer__demo">${esc(f.demo)}</p>
        <p class="footer__demo">${esc(f.rights)}</p>
      </div>
    </div>
  </footer>`;
}



/* Логотип бренда для смуги. Поки це типографське накреслення:
   у кожного бренда свій стиль, щоб ряд читався як логотипи, а не як список.
   Щойно з'явиться справжній файл — підставляється <img>. */
function brandMark(b) {
  if (b.logo) return `<img class="bmark bmark--img" style="--mh:${b.h || 1}" src="${b.logo}" alt="${esc(b.name)}">`;
  return `<span class="bmark bmark--${b.logoStyle}">${esc(b.name)}</span>`;
}

/* ───────────────────────── головна ───────────────────────── */
function home() {
  const d = t();
  // Смуга логотипів під hero: ряд повторюється, щоб стрічка читалась заповненою.
  const strip = [...BRANDS.filter((b) => !b.hideFromStrip), ...EXTRA_LOGOS];
  const marks = Array.from({ length: 2 }, () => strip.map(brandMark).join('')).join('');

  return `
  <section class="hero" id="home">
    <div class="hero__bg">
      <video class="hero__video" poster="https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/hero-bare-poster.jpg" autoplay muted playsinline loop preload="metadata">
        <source src="https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/hero-bare-hq.webm" type="video/webm">
        <source src="https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/hero-bare-hq.mp4" type="video/mp4">
      </video>
      <img class="hero__logo" src="https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/hero-logo.png"
           srcset="https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/hero-logo.png 1x, https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/hero-logo%402x.png 2x"
           alt="${esc(d.company)}">
    </div>
    <div class="hero__wrap">
      <h1 class="display hero__title">${d.hero.headline.map(esc).join('<br>')}</h1>
      <div class="hero__actions">
        <a class="btn btn--primary btn--uniform" href="#contacts">${esc(d.nav.cta)}</a>
        <a class="btn btn--ghost btn--uniform" href="#brands">${esc(d.hero.cta2)}</a>
      </div>
      <div class="hero__scroll"><i></i>${esc(d.hero.scroll)}</div>
    </div>
  </section>

  <section class="logostrip" aria-label="${esc(d.strip.aria)}">
    <div class="marquee">
      <div class="marquee__track">
        <div class="marquee__row">${marks}</div>
        <div class="marquee__row" aria-hidden="true">${marks}</div>
      </div>
    </div>
  </section>

  <section class="band" id="about">
    <div class="wrap rise">
      <p class="about-statement">${d.about.statement.map((s) => s.hl ? `<span class="hl">${esc(s.t)}</span>` : esc(s.t)).join('')}</p>
    </div>
  </section>

  <section class="band" id="why">
    <div class="wrap rise">
      <h3 class="why__title">${esc(d.why.title)}</h3>
      <div class="why">
        ${d.why.items.map((it, i) => `
          <div class="why__item">
            ${[ICONS.glass, ICONS.handshake, ICONS.globe, ICONS.truck][i]}
            <h3>${esc(it.t)}</h3>
            <p>${esc(it.d)}</p>
          </div>`).join('')}
      </div>
      <div class="why__foot">
        <a class="btn btn--ghost" href="#contacts">${esc(d.why.cta)}</a>
      </div>
    </div>
  </section>

  <section class="band band--light" id="map">
    <div class="wrap rise">
      <div class="map__wrap">
        <div class="map__text">
          <h2 class="display map__title">${d.map.titleLines.map((line, i) =>
            i === 0 ? `<span class="hl">${esc(line)}</span>` : esc(line)
          ).join('<br>')}</h2>
          <p class="map__lead">${esc(d.map.lead)}</p>
        </div>
        <div class="worldmap">
          <img class="globe-img" src="https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/globus-wine.svg" alt="">
          ${PLACES.map((p) => `
            <div class="geopin" style="left:${p.pin.x}%;top:${p.pin.y}%">
              <button class="geopin__head" type="button" aria-expanded="false">
                <span class="geopin__label">${esc(p.label[lang])}</span>
                <span class="geopin__plus" aria-hidden="true"></span>
              </button>
              <div class="geopin__body"><div class="geopin__body-in">${esc(d.map.pinPlaceholder)}</div></div>
            </div>`).join('')}
        </div>
      </div>
      <ul class="geolist">
        ${PLACES.map((p) => `<li class="geolist--${p.role}"><b>${esc(p.label[lang])}</b></li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="band band--light" id="brands">
    <div class="wrap rise">
      <h2 class="display sec-title sec-title--xl">${esc(d.brands.title)}</h2>
      <p class="lead" style="margin-top:20px">${esc(d.brands.lead)}</p>
      <div class="brands">
        ${BRANDS.map((b) => `
          <a class="bcard" href="#brand-${b.id}">
            <span class="bcard__shot">${b.photo
              ? `<img src="${b.photo}" alt="${esc(b.name)}">`
              : bottleSVG(b.cat, b.glass, b.cap, b.label, b.name.split(' ')[0], true)}</span>
            <span class="bcard__body">
              <h3 class="bcard__name">${esc(b.name)}</h3>
              <span class="bcard__tag">${esc(b.tagline[lang])}</span>
              <span class="bcard__go btn btn--uniform">${esc(d.brands.open)}</span>
            </span>
          </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="band" id="contacts">
    <div class="wrap contact rise">
      <div>
        <h2 class="display sec-title sec-title--xl">${esc(d.form.title)}</h2>
        <p class="copyline" style="margin-top:20px">
          <code id="phone-text">${esc(CONTACT.phone)}</code>
          <button class="copybtn" id="copy-phone" type="button">copy</button>
        </p>
        <p class="copyline" style="margin-top:10px"><span>${esc(d.footer.addr)}</span></p>
      </div>
      <div>
        <form id="lead-form" novalidate>
          <div class="field"><input id="f-name" name="name" autocomplete="name" required><label for="f-name">${esc(d.form.name)}</label></div>
          <div class="field"><input id="f-place" name="place" autocomplete="organization" required><label for="f-place">${esc(d.form.place)}</label></div>
          <div class="field"><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required><label for="f-phone">${esc(d.form.phone)}</label></div>
          <button class="btn btn--primary btn--wide" type="submit">${esc(d.form.submit)}</button>
          <p class="form__status" id="form-status" role="status"></p>
        </form>
      </div>
    </div>
  </section>`;
}

/* ── сторінка бренду (єдиний шаблон) ── */
function brandPage(b) {
  const d = t();
  const p = d.brandPage;
  const i = BRANDS.indexOf(b);
  const next = BRANDS[(i + 1) % BRANDS.length];
  return `
  <section class="bhero${b.heroPhoto ? ' bhero--photo' : ''}">
    ${b.heroPhoto ? `<div class="bhero__bg"><img src="${b.heroPhoto}" alt=""></div>` : ''}
    <div class="bhero__wrap">
      <div>
        <a class="back" href="#brands">${ICONS.back} ${esc(p.back)}</a>
        <h1 class="display bhero__name">${esc(b.name)}</h1>
        <p class="bhero__tag">${esc(b.tagline[lang])}</p>
      </div>
      ${b.heroPhoto ? '' : `<div class="bhero__shot">${bottleSVG(b.cat, b.glass, b.cap, b.label, b.name.split(' ')[0])}</div>`}
    </div>
  </section>

  <section class="band">
    <div class="wrap rise">
      <div class="story">${b.story[lang].map((x) => `<p>${esc(x)}</p>`).join('')}</div>
    </div>
  </section>

  <section class="band band--light band--white">
    <div class="wrap rise">
      ${b.lines.map((ln) => `
        <div class="line">
          <div class="line__head"><h3>${esc(ln.name)}</h3></div>
          <div class="bottles">
            ${ln.items.map((it) => `
              <article class="bottle"${it.shotWidth ? ` style="grid-template-columns:${it.shotWidth}px 1fr"` : ''}>
                <span class="bottle__shot"${it.shotHeight ? ` style="height:${it.shotHeight}px"` : ''}>${it.photo
                  ? `<img src="${it.photo}" alt="${esc(it.name)}" class="is-zoomable" data-zoom="${it.photo}" tabindex="0" role="button" aria-label="${esc(it.name)}">`
                  : bottleSVG(b.cat, it.color, b.cap, b.label, it.name.split(' ').pop())}</span>
                <div>
                  <h4>${esc(it.name)}</h4>
                  <p class="bottle__kind">${esc(it.kind[lang])}</p>
                  <ul class="spec">
                    <li><em>${esc(p.abv)}</em><b>${it.abv.toFixed(1)}%</b></li>
                    <li><em>${esc(p.vol)}</em><b>${it.vol} ml${it.volExtra ? `, ${esc(it.volExtra)}` : ''}</b></li>
                  </ul>
                  ${it.desc
                    ? `<p class="bottle__desc">${esc(it.desc[lang])}</p>`
                    : `<ul class="spec" style="margin-top:10px;display:grid;gap:6px">
                    <li><em>${esc(p.taste)}</em>${esc(it.taste[lang])}</li>
                    <li><em>${esc(p.pair)}</em>${esc(it.pair[lang])}</li>
                  </ul>`}
                </div>
              </article>`).join('')}
          </div>
        </div>`).join('')}
    </div>
  </section>

  <section class="band">
    <div class="wrap rise">
      <div class="brandcta">
        <h3>${esc(b.name)}</h3>
        <p>${esc(p.ctaLead)}</p>
        <div class="brandcta__actions">
          <a class="btn btn--primary btn--uniform" href="#contacts">${esc(p.price)}</a>
          <a class="btn btn--ghost btn--uniform" href="assets/${b.id}.pdf" target="_blank" rel="noopener">${ICONS.pdf} ${esc(p.pdf)}</a>
          <a class="btn btn--ghost btn--next" href="#brand-${next.id}">${esc(p.next)}: ${esc(next.name)} ${ICONS.arrow}</a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ───────────────────────── рендер і маршрут ───────────────────────── */
function parseRoute() {
  const h = (location.hash || '').replace(/^#/, '');
  if (h.startsWith('brand-')) {
    const b = BRANDS.find((x) => x.id === h.slice(6));
    if (b) return { type: 'brand', brand: b };
  }
  return { type: 'home', anchor: h };
}

let painted = '';

function render(force) {
  const route = parseRoute();
  const key = lang + '|' + (route.type === 'brand' ? route.brand.id : 'home');

  if (!force && key === painted) {           // та сама сторінка — лише прокрутка до якоря
    if (route.anchor) {
      const el = document.getElementById(route.anchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  document.documentElement.lang = t().html;
  document.title = `${t().company} — ${t().hero.kicker}`;
  root.innerHTML = topbar() + menu() + imgzoom() +
    `<main id="main">${route.type === 'brand' ? brandPage(route.brand) : home()}</main>` + footer() +
    `<a class="fab" href="${waLink(t().nav.cta)}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONS.wa}</a>`;
  painted = key;
  bind();
  reveal();
  if (route.type === 'brand') {
    window.scrollTo(0, 0);
  } else if (route.anchor) {
    const el = document.getElementById(route.anchor);
    if (el) el.scrollIntoView({ block: 'start' });
  } else {
    window.scrollTo(0, 0);
  }
}

function bind() {
  // Перший прохід відео грає повністю (весь ролик, з усім наливанням). Щойно
  // досягає INTRO_END (межа перед вшитим застиглим кадром), один раз вмикаємо
  // лого назавжди і далі крутимо по колу лише сам момент наливання
  // (TAIL_START → INTRO_END). Рахуємо за часом відео, а не таймером:
  // буферизація не зіб'є момент. Атрибут loop на <video> лишається як підстраховка.
  const heroVideo = root.querySelector('.hero__video');
  if (heroVideo) {
    const hero = heroVideo.closest('.hero');
    let logoShown = false;
    heroVideo.addEventListener('timeupdate', () => {
      if (heroVideo.currentTime >= INTRO_END) {
        if (!logoShown) { logoShown = true; hero.classList.add('hero--logo'); }
        heroVideo.currentTime = TAIL_START;
      }
    });
    heroVideo.play().catch(() => {});
  }

  // шпильки на глобусі: клік на + розкриває/згортає плашку
  root.querySelectorAll('.geopin__head').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pin = btn.closest('.geopin');
      const open = !pin.classList.contains('is-open');
      pin.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // мова
  root.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      store.set('lang', lang);
      render(true);
    });
  });

  // меню
  const m = document.getElementById('menu');
  const open = document.getElementById('menu-open');
  const close = document.getElementById('menu-close');
  const toggle = (on) => {
    document.body.style.overflow = on ? 'hidden' : '';
    if (on) {
      m.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('is-open')));
      close.focus();
    } else {
      m.classList.remove('is-open');
      open.focus();
      setTimeout(() => { if (!m.classList.contains('is-open')) m.hidden = true; }, 350);
    }
  };
  open.addEventListener('click', () => toggle(true));
  close.addEventListener('click', () => toggle(false));
  m.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => toggle(false)));
  closeMenu = () => { if (!m.hidden) toggle(false); };

  // збільшення пляшки по кліку — фото плюс увесь текст картки (назва, специфікація, опис)
  const zoomEl = document.getElementById('imgzoom');
  if (zoomEl) {
    const zoomImg = document.getElementById('imgzoom-img');
    const zoomInfo = document.getElementById('imgzoom-info');
    const zoomClose = document.getElementById('imgzoom-close');
    const openZoom = (img) => {
      zoomImg.src = img.dataset.zoom;
      zoomImg.alt = img.alt || '';
      const info = img.closest('.bottle')?.querySelector(':scope > div');
      zoomInfo.innerHTML = info ? info.innerHTML : '';
      zoomEl.hidden = false;
      document.body.style.overflow = 'hidden';
      zoomClose.focus();
    };
    const hideZoom = () => {
      zoomEl.hidden = true;
      zoomImg.src = '';
      zoomInfo.innerHTML = '';
      document.body.style.overflow = '';
    };
    root.querySelectorAll('[data-zoom]').forEach((img) => {
      img.addEventListener('click', () => openZoom(img));
      img.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZoom(img); } });
    });
    zoomClose.addEventListener('click', hideZoom);
    zoomEl.addEventListener('click', (e) => { if (e.target === zoomEl) hideZoom(); });
    closeZoom = () => { if (!zoomEl.hidden) hideZoom(); };
  }

  // форма: без бекенда. У продакшені — POST на свій ендпойнт або Telegram Bot API.
  const form = document.getElementById('lead-form');
  if (form) {
    const status = document.getElementById('form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (!data.name.trim() || !data.place.trim() || !data.phone.trim()) {
        status.textContent = t().form.err;
        status.className = 'form__status is-err';
        return;
      }
      status.textContent = t().form.sending;
      status.className = 'form__status';
      setTimeout(() => {
        status.textContent = t().form.ok;
        status.className = 'form__status is-ok';
        form.reset();
      }, 600);
    });
  }

  // копіювання телефону
  const copy = document.getElementById('copy-phone');
  if (copy) {
    copy.addEventListener('click', async () => {
      const text = CONTACT.phone;
      try {
        await navigator.clipboard.writeText(text);
        copy.textContent = 'ok';
      } catch {
        const r = document.createRange();
        r.selectNodeContents(document.getElementById('phone-text'));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        copy.textContent = '↑';
      }
      setTimeout(() => { copy.textContent = 'copy'; }, 1800);
    });
  }

  onScroll();
}

let closeMenu = () => {};
let closeZoom = () => {};
function onScroll() {
  const bar = document.getElementById('topbar');
  if (bar) bar.classList.toggle('is-solid', window.scrollY > 40);
}

function reveal() {
  const items = root.querySelectorAll('.rise');
  if (!('IntersectionObserver' in window)) { items.forEach((i) => i.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((i) => io.observe(i));
}

/* ───────────────────────── 18+ ───────────────────────── */
function ageGate(done) {
  if (store.get('age-ok') === '1') { done(); return; }
  const host = document.createElement('div');
  host.innerHTML = gate();
  document.body.appendChild(host);
  const box = host.querySelector('.gate');
  document.body.style.overflow = 'hidden';
  host.querySelector('#gate-yes').addEventListener('click', () => {
    if (host.querySelector('#gate-remember').checked) store.set('age-ok', '1');
    host.remove();
    document.body.style.overflow = '';
    done();
  });
  host.querySelector('#gate-no').addEventListener('click', () => {
    box.querySelector('.gate__box').innerHTML =
      `<p class="gate__sub">${esc(t().gate.denied)}</p><p class="gate__note">${esc(t().gate.note)}</p>`;
  });
}

/* ───────────────────────── старт ───────────────────────── */
document.documentElement.classList.add('js');
render();
window.addEventListener('hashchange', () => render());
window.addEventListener('scroll', onScroll, { passive: true });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeZoom(); closeMenu(); } });
ageGate(() => {});
