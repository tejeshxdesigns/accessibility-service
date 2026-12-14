/* Shared by index.html (prototype) and design-system.html */
/* =========================================================
   ICONS (48×48 line icons)
   ========================================================= */
const P = {
  home:'<path d="M8 23 24 9l16 14M12 20v19h24V20"/>',
  apps:'<rect x="9" y="9" width="12" height="12"/><rect x="27" y="9" width="12" height="12"/><rect x="9" y="27" width="12" height="12"/><rect x="27" y="27" width="12" height="12"/>',
  nav:'<path d="M24 6 40 42 24 35 8 42Z"/>',
  radio:'<circle cx="24" cy="19" r="3"/><path d="M24 22v20M20 42h8M17 12a10 10 0 0 0 0 14M31 12a10 10 0 0 1 0 14M12 7a17 17 0 0 0 0 24M36 7a17 17 0 0 1 0 24"/>',
  sat:'<circle cx="24" cy="24" r="4"/><path d="M16 16a11 11 0 0 0 0 16M32 16a11 11 0 0 1 0 16M10 10a19 19 0 0 0 0 28M38 10a19 19 0 0 1 0 28"/>',
  phone:'<rect x="15" y="5" width="18" height="38" rx="2"/><path d="M21 9h6"/>',
  media:'<circle cx="16" cy="34" r="5"/><circle cx="34" cy="30" r="5"/><path d="M21 34V10l18-4v24"/>',
  project:'<rect x="9" y="9" width="30" height="30" rx="7"/><circle cx="24" cy="24" r="9"/><path d="M22 20l6 4-6 4z"/>',
  car:'<path d="M7 31v-7l5-9h24l5 9v7zM10 31v5h6v-5M32 31v5h6v-5M9 24h30"/><circle cx="14" cy="27.5" r="1.4"/><circle cx="34" cy="27.5" r="1.4"/>',
  charge:'<path d="M25 15h6a9 9 0 0 1 0 18h-6zM40 19h5M40 29h5M25 24c-7 0-7 12-17 12"/>',
  store:'<path d="M9 17h30l-2 25H11z"/><path d="M18 17v-4a6 6 0 0 1 12 0v4"/><rect x="18.5" y="23" width="5" height="5"/><rect x="25.5" y="23" width="5" height="5"/><rect x="18.5" y="30" width="5" height="5"/><rect x="25.5" y="30" width="5" height="5"/>',
  assist:'<path d="M8 12h32v20H21l-8 7v-7H8z"/><path d="M17 22h.01M24 22h.01M31 22h.01" stroke-width="3.5"/>',
  gear:'<circle cx="18" cy="24" r="5"/><circle cx="18" cy="24" r="10" stroke-dasharray="3.4 2.6" stroke-width="4.5"/><circle cx="37" cy="26" r="3"/><circle cx="37" cy="26" r="6.5" stroke-dasharray="2.6 2.2" stroke-width="3.5"/>',
  drive:'<path d="M14 27l3-8h14l3 8v5H14zM14 26h20"/><path d="M6 30c2 6 9 9 18 9s16-3 18-9"/>',
  a11y:'<circle cx="24" cy="24" r="17"/><circle cx="24" cy="15" r="2.6"/><path d="M15 20l9 2 9-2M24 22v8l-4 8M24 30l4 8"/>',
  legal:'<rect x="13" y="6" width="22" height="36"/><text x="24" y="31" font-size="19" text-anchor="middle" fill="currentColor" stroke="none" font-family="Arial">§</text>',
  search:'<circle cx="27" cy="22" r="10"/><path d="M34 29l8 8M5 17h9M5 23h7M5 29h9"/>',
  user:'<circle cx="24" cy="16" r="7"/><path d="M10 40v-4a8 8 0 0 1 8-8h12a8 8 0 0 1 8 8v4z"/>',
  wifi:'<path d="M7 19a24 24 0 0 1 34 0M12 25a16 16 0 0 1 24 0M17 31a9 9 0 0 1 14 0"/><circle cx="24" cy="37" r="1.6" fill="currentColor"/>',
  shield:'<path d="M24 6 38 11v11c0 10-6 17-14 20-8-3-14-10-14-20V11z"/><rect x="19" y="24" width="10" height="8"/><path d="M21 24v-3a3 3 0 0 1 6 0v3"/>',
  mic:'<rect x="19" y="5" width="10" height="21" rx="5"/><path d="M13 22a11 11 0 0 0 22 0M24 33v8M19 41h10"/>',
  bell:'<path d="M14 33V22a10 10 0 0 1 20 0v11l3 3H11zM21 40a3 3 0 0 0 6 0"/>',
  back:'<path d="M9 14h30v16H25"/><path d="M15 8 9 14l6 6" />',
  chev:'<path d="M17 9l15 15-15 15"/>',
  sr:'<circle cx="16" cy="15" r="6"/><path d="M5 41v-6a7 7 0 0 1 7-7h9a7 7 0 0 1 7 7v6z"/><path d="M34 17v13M39 11v25M44 19v9"/>',
  tap:'<path d="M20 27V11a3 3 0 0 1 6 0v11l8 2a4 4 0 0 1 3 5l-3 12H20l-7-9a3 3 0 0 1 4-4z"/><path d="M14 10a11 11 0 0 1 18 0"/>',
  swipe:'<path d="M20 29V13a3 3 0 0 1 6 0v11l8 2a4 4 0 0 1 3 5l-2 10H20l-7-9a3 3 0 0 1 4-4z"/><path d="M6 7h30M30 2l6 5-6 5"/>',
  scroll:'<rect x="10" y="5" width="28" height="38" rx="3"/><path d="M16 13h16M16 20h16M16 27h16M16 34h10"/><path d="M44 16v16M41 19l3-3 3 3M41 29l3 3 3-3"/>',
  check:'<circle cx="24" cy="24" r="17"/><path d="M16 24l6 6 11-12"/>',
  voice:'<circle cx="15" cy="16" r="6"/><path d="M4 42v-7a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v7z"/><path d="M31 20v6M36 10v26M41 16v14M46 21v4"/>',
  themes:'<path d="M30 6l12 12-14 14-12-12z"/><path d="M16 20l-6 6 12 12 6-6M10 26l-4 14 12-2M22 12l14 14"/>',
  roadside:'<circle cx="11" cy="8" r="1.6" fill="currentColor"/><path d="M11 14v14M8 14h3M8 28h6"/><path d="M42 12a7 7 0 0 1-9 9L19 35a4 4 0 1 1-6-6l14-14a7 7 0 0 1 9-9l-4 4 1 4 4 1z"/>',
  manual:'<path d="M6 10h14a4 4 0 0 1 4 4v28a3 3 0 0 0-3-3H6zM42 10H28a4 4 0 0 0-4 4v28a3 3 0 0 1 3-3h15z"/><circle cx="33" cy="17" r="1.4" fill="currentColor"/><path d="M33 22v10M31 32h4"/>',
  bt:'<rect x="9" y="6" width="30" height="36"/><path d="M18 18l12 12-6 5V13l6 5-12 12"/>',
  dkey:'<rect x="12" y="4" width="20" height="40" rx="3"/><circle cx="22" cy="18" r="4"/><path d="M22 22v12M22 27h3M22 31h3M36 16a8 8 0 0 1 0 14M40 12a14 14 0 0 1 0 22"/>',
  srApp:'<path d="M6 10h28v18H6zM10 34h18"/><path d="M26 32l6-5h5v14h-5l-6-5z" fill="currentColor"/><path d="M41 28a6 6 0 0 1 0 12M44 24a11 11 0 0 1 0 20"/>',
  chevL2:'<path d="M30 9 15 24l15 15"/>',
  recirc:'<path d="M5 33h38l-3-8-9-4H17l-7 5z"/><circle cx="14" cy="34" r="3"/><circle cx="34" cy="34" r="3"/><path d="M15 15a12 8 0 0 1 19-1"/><path d="M31 9l3 5-6 1"/>',
  seatHeat:'<path d="M12 6l3 24h15l5 12M15 30l-2 12"/><path d="M24 8c-2 3 2 5 0 8s2 5 0 8M31 8c-2 3 2 5 0 8s2 5 0 8"/>',
  seatVent:'<path d="M10 10l3 22h15l5 10M13 32l-2 10"/><circle cx="33" cy="14" r="2"/><path d="M33 12c-1-4 2-7 5-6s1 6-5 6zM35 14c4-1 7 2 6 5s-6 1-6-5zM33 16c1 4-2 7-5 6s-1-6 5-6zM31 14c-4 1-7-2-6-5s6-1 6 5z"/>',
  fan:'<circle cx="24" cy="24" r="2.5"/><path d="M24 21c-2-8 1-15 7-14s3 10-7 14zM27 24c8-2 15 1 14 7s-10 3-14-7zM24 27c2 8-1 15-7 14s-3-10 7-14zM21 24c-8 2-15-1-14-7s10-3 14 7z"/>',
  defrost:'<path d="M6 30a30 18 0 0 1 36 0l-3 6a26 14 0 0 0-30 0z"/><path d="M16 22c-2-3 2-5 0-8s2-5 0-8M24 21c-2-3 2-5 0-8s2-5 0-8M32 22c-2-3 2-5 0-8s2-5 0-8"/>',
  rearDef:'<rect x="6" y="10" width="30" height="22" rx="4"/><path d="M14 16c-2 2 2 4 0 6s2 4 0 6M21 16c-2 2 2 4 0 6s2 4 0 6M28 16c-2 2 2 4 0 6s2 4 0 6"/><path d="M10 38h22"/>',
};
P.chevL = '<path d="M30 9 15 24l15 15"/>';
const ico = (n, cls='') => `<svg class="ico ${cls}" viewBox="0 0 48 48" aria-hidden="true">${P[n]}</svg>`;

/* Porsche-style filled, colored icons */
const HEX = [[24,6],[39.6,15],[39.6,33],[24,42],[8.4,33],[8.4,15]];
const PP = {
  apps:'<g fill="#fff">'+[6,19,32].map(x=>[13,26].map(y=>`<rect x="${x}" y="${y}" width="10.5" height="10" rx="2"/>`).join('')).join('')+'</g>',
  nav:'<path d="M24 4 39 42 24 33Z" fill="#1565c0"/><path d="M24 4 9 42 24 33Z" fill="#42a5f5"/>',
  media:'<path d="M17 36V12l23-6v25" fill="none" stroke="#e53935" stroke-width="4.5" stroke-linejoin="round"/><circle cx="12" cy="36" r="6" fill="#e53935"/><circle cx="35" cy="31" r="6" fill="#c62828"/>',
  phone:'<path transform="translate(2 2) scale(1.85)" fill="#2fbf4a" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>',
  car:'<path d="M7 31v-7l5-10h24l5 10v7z" fill="#fff"/><rect x="8" y="30" width="8" height="7" rx="2" fill="#fff"/><rect x="32" y="30" width="8" height="7" rx="2" fill="#fff"/><path d="M14 17h20l3 7H11z" fill="#1b1f3e"/><circle cx="14" cy="27" r="2.3" fill="#1b1f3e"/><circle cx="34" cy="27" r="2.3" fill="#1b1f3e"/><path d="M19 28h10" stroke="#1b1f3e" stroke-width="2"/>',
  search:'<circle cx="28" cy="19" r="11" fill="none" stroke="#fff" stroke-width="3"/><path d="M20 27 8 40" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>',
  charge:'<rect x="18" y="3" width="12" height="5" rx="1.5" fill="#2e9e3a"/><rect x="12" y="7" width="24" height="37" rx="4" fill="#1f8a2c"/><rect x="12" y="7" width="13" height="37" rx="4" fill="#3ccf55" opacity=".55"/>',
  themes: HEX.map((p,i)=>{const q=HEX[(i+1)%6];return `<path d="M24 24L${p}L${q}Z" fill="${['#ff5a5f','#ffb23f','#ffe14d','#3ddc84','#3d8bfd','#a15cff'][i]}"/>`}).join('')
          + `<path d="M${HEX.map(p=>p.join(' ')).join('L')}Z" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="24" r="8" fill="#fff" opacity=".55"/>`,
  devices:'<rect x="15" y="5" width="18" height="38" rx="3" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M21 38h6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>',
  a11y:'<g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="19"/><path d="M14 19l10 2.5L34 19M24 21.5v8l-5 9M24 29.5l5 9"/></g><circle cx="24" cy="13.5" r="3" fill="#fff"/>',
};
const pico = (n, count) => `<svg viewBox="0 0 48 48" aria-hidden="true">${n==='notif'
  ? `<rect x="5" y="8" width="38" height="28" rx="4" fill="#fff"/><path d="M20 35.5h8l-4 5z" fill="#fff"/><text x="24" y="29" text-anchor="middle" font-size="19" font-weight="600" fill="#111" font-family="Arial">${count||''}</text>`
  : PP[n]}</svg>`;

/* Brand theme + brand-specific copy */
let BRAND = location.hash==='#porsche' ? 'porsche' : 'audi';
const COPY = {
  audi:{ cc:['Closed captions','Enable captions for supported content'], hc:['High contrast text','Improve readability by increasing the contrast'],
         mag:['Magnification','Tap three times to magnify screen'], sr:['Screen Reader','Enables spoken descriptions and screen control with touch gestures'],
         voice:['Voice Select','Controlling the screen with voice commands'], agree:'I agree' },
  porsche:{ cc:['Subtitles','Activate subtitles with supported content'], hc:['Text with high contrast','Improve reading by increasing contrast'],
         mag:['Magnifying glass','Enlarge content on the display by tapping three times'], sr:['Screen Reader','Read out content on the display'],
         voice:['Voice Select','Control contents with voice commands'], agree:'Confirm' },
};
const C = () => COPY[BRAND];

const toggle = on => `<span class="toggle ${on?'on':''}" aria-hidden="true"></span>`;

/* Brand: #porsche / #audi in the URL wins, then the last choice, then Audi */
(function(){
  if(location.hash==='#porsche' || location.hash==='#audi'){ BRAND = location.hash.slice(1); return; }
  try{ const s = localStorage.getItem('ia-brand'); if(s==='porsche' || s==='audi') BRAND = s; }catch(e){}
})();
function applyBrand(b){
  BRAND = b;
  document.body.classList.toggle('porsche', b==='porsche');
  document.querySelectorAll('[data-brand]').forEach(x=>x.setAttribute('aria-pressed', x.dataset.brand===b));
  document.querySelectorAll('a[data-keep-brand]').forEach(a=>{ a.hash = b==='porsche' ? 'porsche' : ''; });
  try{ localStorage.setItem('ia-brand', b); }catch(e){}
  try{ history.replaceState(null,'', b==='porsche' ? '#porsche' : location.pathname + location.search); }catch(e){ /* no URL to update (sandboxed preview) */ }
}
function initBrandSwitch(onChange){
  document.querySelectorAll('[data-brand]').forEach(x=>x.onclick=()=>{ applyBrand(x.dataset.brand); if(onChange) onChange(x.dataset.brand); });
  applyBrand(BRAND);
}
