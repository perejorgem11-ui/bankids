// Bankids · Cuentos animados. Los dibujos son SVG hechos en código: pesan poco y funcionan sin internet.
// Cada cuento: id (se guarda como lección aprobada), o (ODS), t (título), d (resumen), esc (escenas), fin (escena de la pregunta), q, a, k (respuesta correcta), bien.
(function () {
  const css = `
#cust svg *,.cc svg *{transform-box:fill-box}
.cu-bob{animation:cuBob 2.2s ease-in-out infinite;transform-origin:50% 100%}
.cu-in{animation:cuIn 1.2s ease-out both}
.cu-drop{animation:cuDrop 1.5s ease-in infinite}
.cu-land{animation:cuLand .9s ease-in both}
.cu-pop{animation:cuPop .6s .9s both cubic-bezier(.3,1.6,.5,1);transform-origin:50% 50%}
.cu-wave{animation:cuWave 3s ease-in-out infinite}
.cu-jump{animation:cuJump 2.6s ease-in-out infinite;transform-origin:50% 50%}
.cu-blink{animation:cuBlink 1.4s ease-in-out infinite}
.cu-grow{animation:cuGrow 1.2s .3s ease-out both;transform-origin:50% 100%}
.cu-squash{animation:cuSq 2.6s ease-in-out infinite;transform-origin:50% 100%}
.cu-spin{animation:cuSpin 12s linear infinite;transform-origin:50% 50%}
.cu-wavehand{animation:cuHand .8s ease-in-out infinite alternate;transform-origin:0% 100%}
@keyframes cuBob{50%{transform:translateY(-6px)}}
@keyframes cuIn{from{transform:translateX(-160px)}}
@keyframes cuDrop{0%{transform:translateY(-70px);opacity:0}15%{opacity:1}75%{transform:translateY(0);opacity:1}100%{transform:translateY(0);opacity:0}}
@keyframes cuLand{from{transform:translateY(-70px)}70%{transform:translateY(4px)}}
@keyframes cuPop{from{transform:scale(0)}}
@keyframes cuWave{50%{transform:translateX(-16px)}}
@keyframes cuJump{0%,55%,100%{transform:translateY(0) rotate(0)}28%{transform:translateY(-38px) rotate(-30deg)}}
@keyframes cuBlink{50%{opacity:.2}}
@keyframes cuGrow{from{transform:scale(.2);opacity:0}}
@keyframes cuSq{0%,30%{transform:scale(1,1)}45%,85%{transform:scale(1.35,.5)}100%{transform:scale(1,1)}}
@keyframes cuSpin{to{transform:rotate(360deg)}}
@keyframes cuHand{to{transform:rotate(-25deg)}}
@media(prefers-reduced-motion:reduce){#cust *,.cc *{animation:none!important}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const OSC = '#10222F';
  const delay = s => s ? ` style="animation-delay:${s}s"` : '';
  const sc = (bg, inner) => `<svg viewBox="0 0 320 200" aria-hidden="true" focusable="false"><rect width="320" height="200" fill="${bg}"/>${inner}</svg>`;
  const nube = (x, y) => `<g fill="#fff" opacity=".9"><circle cx="${x}" cy="${y}" r="10"/><circle cx="${x + 12}" cy="${y - 5}" r="13"/><circle cx="${x + 26}" cy="${y}" r="10"/></g>`;
  const ola = (y, c, cls) => `<path class="${cls || 'cu-wave'}" d="M-20 ${y}q10-6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0v${200 - y}h-360z" fill="${c}"/>`;

  // Peti, la botella de PET
  const peti = (x, y, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.s || 1})"><g class="${o.c || ''}"${delay(o.d)}>
<rect x="-7" y="-66" width="14" height="9" rx="2.5" fill="#0A97D9"/>
<path d="M-9 -57h18l7 12v41a4 4 0 0 1-4 4h-24a4 4 0 0 1-4-4v-41z" fill="#D4F1FA" stroke="#0A97D9" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="-16" y="-19" width="32" height="10" fill="#56C02B"/>
<circle cx="-6" cy="-35" r="2.8" fill="${OSC}"/><circle cx="6" cy="-35" r="2.8" fill="${OSC}"/>
<circle cx="-11" cy="-29" r="2.6" fill="#FF8FA8" opacity=".7"/><circle cx="11" cy="-29" r="2.6" fill="#FF8FA8" opacity=".7"/>
<path d="${o.m === 'triste' ? 'M-5 -24q5-5 10 0' : 'M-6 -28q6 6 12 0'}" stroke="${OSC}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
</g></g>`;

  // Ana, la niña que recicla
  const ana = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.c || ''}">
<rect x="-9" y="-20" width="6" height="20" rx="3" fill="#19486A"/><rect x="3" y="-20" width="6" height="20" rx="3" fill="#19486A"/>
<path d="M-9 -46l-12 16" stroke="#E7B48C" stroke-width="5" stroke-linecap="round"/>
${o.saluda ? '<g transform="translate(9 -46)"><g class="cu-wavehand"><path d="M0 0l12-16" stroke="#E7B48C" stroke-width="5" stroke-linecap="round"/></g></g>' : '<path d="M9 -46l12 16" stroke="#E7B48C" stroke-width="5" stroke-linecap="round"/>'}
<path d="M-15 -18h30l-6-32h-18z" fill="#DD1367"/>
<circle cx="0" cy="-64" r="15" fill="#E7B48C"/>
<path d="M-15 -66a15 15 0 0 1 30 0q-8-8-15-6q-7-2-15 6z" fill="#4A2C1A"/><circle cx="16" cy="-72" r="6" fill="#4A2C1A"/>
<circle cx="-5" cy="-63" r="2.2" fill="${OSC}"/><circle cx="5" cy="-63" r="2.2" fill="${OSC}"/>
<path d="M-5 -57q5 4 10 0" stroke="${OSC}" stroke-width="2" fill="none" stroke-linecap="round"/>
</g></g>`;

  // Moni, la moneda
  const moni = (x, y, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.s || 1})"><g class="${o.c || ''}"${delay(o.d)}>
<circle r="13" fill="#FCC30B" stroke="#BF8B2E" stroke-width="2.5"/><circle r="8.5" fill="none" stroke="#FFE27A" stroke-width="2"/>
<circle cx="-4" cy="-2" r="1.8" fill="${OSC}"/><circle cx="4" cy="-2" r="1.8" fill="${OSC}"/>
<path d="M-4 3q4 3 8 0" stroke="${OSC}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
</g></g>`;

  const pez = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.c || ''}"${delay(o.d)}>
<path d="M-12 0q12-10 22 0q-10 10-22 0z" fill="${o.col || '#FD6925'}"/><path d="M-11 0l-9-7v14z" fill="${o.col || '#FD6925'}"/>
<circle cx="4" cy="-1.5" r="1.7" fill="${OSC}"/>${o.triste ? `<path d="M6 4q2-2 4 0" stroke="${OSC}" stroke-width="1.2" fill="none"/>` : ''}
</g></g>`;

  const bote = `<g transform="translate(104 168)">
<path d="M-40 -44q6-8 14-4" stroke="#8A6D3B" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="30" cy="-56" r="7" fill="#C5192D"/><path d="M30 -63v-5" stroke="#4C9F38" stroke-width="2"/>
<rect x="-28" y="-52" width="56" height="52" rx="4" fill="#8A94A3"/>
<path d="M-16 -44v36M0 -44v36M16 -44v36" stroke="#6B7684" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(36 -4) rotate(-78)"><rect x="0" y="0" width="64" height="9" rx="3" fill="#6B7684"/></g>
</g>`;

  const esc1 = sc('#DFF3FB', `${nube(30, 36)}${nube(210, 28)}
<rect y="168" width="200" height="32" fill="#A8D98A"/>
<svg x="196" y="140" width="124" height="60" viewBox="196 140 124 60" overflow="hidden"><rect x="196" y="160" width="124" height="40" fill="#0A97D9"/>${ola(164, '#26BDE2')}</svg>
${peti(108, 126, { m: 'triste', c: 'cu-bob', s: 1.1 })}${bote}
<path d="M252 178q8-10 16 0q-4 8-8 6q-4 4-8-6z" fill="#fff" opacity=".55"/>
${pez(290, 188, { triste: 1 })}`);

  const esc2 = sc('#FFF6DF', `<rect y="168" width="320" height="32" fill="#E9D5B0"/>
<rect x="160" y="140" width="90" height="30" rx="6" fill="#B9C3CF"/><rect x="168" y="140" width="74" height="10" rx="3" fill="#8A94A3"/>
<path d="M186 58h34v10h-8v14h-10v-14h-16z" fill="#8A94A3"/>
<circle class="cu-drop" cx="207" cy="96" r="3" fill="#26BDE2"/><circle class="cu-drop" cx="205" cy="96" r="3" fill="#26BDE2" style="animation-delay:.5s"/><circle class="cu-drop" cx="209" cy="96" r="3" fill="#26BDE2" style="animation-delay:1s"/>
${peti(206, 150, { c: 'cu-bob' })}
${ana(90, 170, { c: 'cu-in' })}
${peti(282, 170, { c: 'cu-squash', d: .4, s: .8 })}
<g class="cu-pop"><text x="282" y="96" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="20" fill="#FD6925">¡crunch!</text></g>`);

  const esc3 = sc('#E6F4EA', `${nube(200, 30)}
<rect y="168" width="320" height="32" fill="#A8D98A"/>
<rect x="24" y="86" width="120" height="82" fill="#fff" stroke="#3F7E44" stroke-width="3"/>
<path d="M14 90l70-44l70 44z" fill="#3F7E44"/>
<rect x="34" y="96" width="100" height="18" rx="4" fill="#FCC30B"/>
<text x="84" y="109" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="10" fill="#19486A">BANCO DE RECICLAJE</text>
<rect x="70" y="128" width="28" height="40" rx="3" fill="#19486A"/>
<rect x="36" y="124" width="24" height="20" rx="2" fill="#BDEBF7"/><rect x="108" y="124" width="24" height="20" rx="2" fill="#BDEBF7"/>
<rect x="252" y="88" width="6" height="70" fill="#8A94A3"/>
<rect x="236" y="64" width="44" height="24" rx="5" fill="${OSC}"/>
<g class="cu-pop"><text x="258" y="81" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="14" fill="#56C02B">4.0 kg</text></g>
<rect x="180" y="156" width="80" height="12" rx="3" fill="#19486A"/>
<g class="cu-land">
<path d="M196 156q-6-30 8-38h32q14 8 8 38z" fill="#4C9F38"/>
<rect x="206" y="108" width="8" height="10" rx="2" fill="#0A97D9"/><rect x="220" y="104" width="8" height="14" rx="2" fill="#0A97D9"/><rect x="232" y="108" width="8" height="10" rx="2" fill="#0A97D9"/>
<path d="M212 136l8-8l8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
</g>
${ana(296, 170, { saluda: 1 })}`);

  const franja = ['#E5243B', '#DDA63A', '#4C9F38', '#C5192D', '#FF3A21', '#26BDE2', '#FCC30B', '#A21942', '#FD6925', '#DD1367', '#FD9D24', '#BF8B2E', '#3F7E44', '#0A97D9', '#56C02B', '#00689D', '#19486A'].map((c, i) => `<rect x="${86 + i * 8.6}" y="170" width="8.6" height="6" fill="${c}"/>`).join('');

  const esc4 = sc('#EAF2F8', `${nube(20, 30)}${nube(250, 24)}
<rect x="80" y="76" width="160" height="104" rx="14" fill="#19486A"/>
<rect x="138" y="72" width="44" height="8" rx="4" fill="#0C2233"/>
<rect x="94" y="92" width="26" height="18" rx="4" fill="#FCC30B"/>
<text x="96" y="132" font-family="Baloo 2,Nunito,sans-serif" font-weight="700" font-size="12" fill="#BDEBF7">Mi ahorro</text>
<g class="cu-pop"><text x="96" y="158" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="26" fill="#FCC30B">$18.20</text></g>
${franja}
${moni(160, 58, { c: 'cu-drop' })}${moni(160, 58, { c: 'cu-drop', d: .5 })}${moni(160, 58, { c: 'cu-drop', d: 1 })}
${ana(282, 190, { saluda: 1 })}${peti(40, 190, { c: 'cu-bob', s: .8 })}`);

  const esc5 = sc('#DFF3FB', `<g transform="translate(272 38)"><g class="cu-spin"><path d="M0 -30v-10M0 30v10M-30 0h-10M30 0h10M-21 -21l-7-7M21 21l7 7M-21 21l-7 7M21 -21l7-7" stroke="#FCC30B" stroke-width="4" stroke-linecap="round"/></g><circle r="20" fill="#FCC30B"/></g>
${nube(150, 34)}
<path d="M0 150h130q10 20 0 50H0z" fill="#F3D9A4"/>
<svg x="128" y="140" width="192" height="60" viewBox="128 140 192 60" overflow="hidden"><rect x="128" y="152" width="192" height="48" fill="#0A97D9"/>${ola(156, '#26BDE2')}</svg>
${pez(196, 172, { c: 'cu-jump' })}${pez(262, 178, { c: 'cu-jump', d: .9, col: '#FCC30B' })}${pez(296, 166, { c: 'cu-jump', d: 1.6, col: '#DD1367' })}
<g transform="translate(64 166)"><g class="cu-grow">
<path d="M-30 -50l16-12h28l16 12l-9 16h-9v34h-40v-34h-9z" fill="#26BDE2" stroke="#0A97D9" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="-6" cy="-40" r="2.8" fill="${OSC}"/><circle cx="6" cy="-40" r="2.8" fill="${OSC}"/>
<path d="M-6 -33q6 6 12 0" stroke="${OSC}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<rect x="-12" y="-22" width="24" height="10" rx="2" fill="#56C02B"/>
</g></g>
<g class="cu-blink" fill="#FCC30B"><path d="M22 96l3 7l7 3l-7 3l-3 7l-3-7l-7-3l7-3z"/><path d="M104 108l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z" style="animation-delay:.6s"/></g>`);

  const fin = sc('#FFF6DF', `${nube(40, 34)}${nube(230, 30)}
<rect y="168" width="320" height="32" fill="#A8D98A"/>
${peti(100, 170, { c: 'cu-bob' })}${ana(170, 170, { saluda: 1 })}${moni(236, 140, { c: 'cu-bob', d: .4, s: 1.3 })}`);

  window.CUENTOS = [{
    id: 'c1', o: 14, t: 'El gran viaje de Peti',
    d: 'Una botella que casi termina en el mar descubre que puede convertirse en ahorro.',
    thumb: esc1,
    esc: [
      { svg: esc1, txt: '¡Hola! Soy Peti, una botella de PET. Me tiraron a la basura revuelta con cáscaras y comida… y casi me voy hasta el mar, donde viven los peces.' },
      { svg: esc2, txt: 'Entonces llegó Ana. Me sacó, me enjuagó con un chorrito de agua y me aplastó: ¡crunch! Limpia y aplastada valgo más y ocupo menos lugar.' },
      { svg: esc3, txt: 'Ana juntó una bolsa llena de botellas y la llevó al banco de reciclaje. Ahí nos pesaron en la báscula: ¡4 kilos!' },
      { svg: esc4, txt: 'Por cada kilo, Ana ganó dinero. Mi amiga Moni, la moneda, viajó directo a su cuenta de ahorro. ¡Su ahorro creció!' },
      { svg: esc5, txt: 'Y yo me convertí en una playera nueva. Como no llegué al mar, los peces siguen nadando felices. ¡Separar sí cambia las cosas!' }
    ],
    fin: { svg: fin },
    q: '¿Qué hizo Ana con Peti antes de llevarla al banco de reciclaje?',
    a: ['La tiró al río', 'La enjuagó y la aplastó', 'La guardó llena de refresco'],
    k: 1,
    bien: 'Una botella limpia y aplastada vale más y ocupa menos lugar.'
  }];

  // ---------- Personajes y objetos nuevos ----------
  const F = 'font-family="Baloo 2,Nunito,sans-serif" font-weight="800"';
  const txt = (x, y, t, sz, col, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" ${F} font-size="${sz}" fill="${col}">${t}</text>`;
  const pop = (inner, d) => `<g class="cu-pop"${d != null ? ` style="animation-delay:${d}s"` : ''}>${inner}</g>`;
  const suelo = (c, y = 168) => `<rect y="${y}" width="320" height="${200 - y}" fill="${c}"/>`;
  const nubeG = (x, y, c) => `<g fill="${c}"><circle cx="${x}" cy="${y}" r="12"/><circle cx="${x + 14}" cy="${y - 6}" r="15"/><circle cx="${x + 30}" cy="${y}" r="12"/><rect x="${x}" y="${y}" width="30" height="12"/></g>`;
  const sol = (x, y) => `<g transform="translate(${x} ${y})"><g class="cu-spin"><path d="M0 -26v-8M0 26v8M-26 0h-8M26 0h8M-18 -18l-6-6M18 18l6 6M-18 18l-6 6M18 -18l6-6" stroke="#FCC30B" stroke-width="4" stroke-linecap="round"/></g><circle r="17" fill="#FCC30B"/></g>`;
  const brillo = (x, y, d) => `<path class="cu-blink" d="M${x} ${y - 8}l2.5 5.5l5.5 2.5l-5.5 2.5l-2.5 5.5l-2.5-5.5l-5.5-2.5l5.5-2.5z" fill="#FCC30B"${delay(d)}/>`;
  const boca = (m, y, w = 5) => `<path d="${m === 'triste' ? `M-${w} ${y + 3}q${w} -4 ${w * 2} 0` : `M-${w} ${y}q${w} 4 ${w * 2} 0`}" stroke="${OSC}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const ojos = (y, dx = 5, r = 2.3) => `<circle cx="-${dx}" cy="${y}" r="${r}" fill="${OSC}"/><circle cx="${dx}" cy="${y}" r="${r}" fill="${OSC}"/>`;

  // Beto, el amigo de Ana
  const beto = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.c || ''}"${delay(o.d)}>
<rect x="-9" y="-20" width="6" height="20" rx="3" fill="#3F7E44"/><rect x="3" y="-20" width="6" height="20" rx="3" fill="#3F7E44"/>
<path d="M-9 -46l-12 16" stroke="#C68B59" stroke-width="5" stroke-linecap="round"/>
${o.saluda ? '<g transform="translate(9 -46)"><g class="cu-wavehand"><path d="M0 0l12-16" stroke="#C68B59" stroke-width="5" stroke-linecap="round"/></g></g>' : '<path d="M9 -46l12 16" stroke="#C68B59" stroke-width="5" stroke-linecap="round"/>'}
<path d="M-13 -18h26l-3-32h-20z" fill="#0A97D9"/><path d="M-6 -50l6 8l6-8" fill="#fff"/>
<circle cx="0" cy="-64" r="15" fill="#C68B59"/>
<path d="M-15 -64a15 15 0 0 1 30 0q-5-7-10-5q-5-6-10-1q-6-3-10 6z" fill="#2B1A10"/>
${ojos(-63, 5, 2.2)}${boca(o.m, -57)}
</g></g>`;

  // Carto, la caja de cartón
  const carto = (x, y, o = {}) => {
    const col = o.mojado ? '#8C6239' : '#C9955B', osc = o.mojado ? '#6B4626' : '#9C6B36';
    return `<g transform="translate(${x} ${y}) scale(${o.s || 1})"><g class="${o.c || ''}"${delay(o.d)}>
<path d="M-24 -40l-10-12h22l4 12zM24 -40l10-12h-22l-4 12z" fill="${osc}"/>
<rect x="-24" y="-40" width="48" height="40" rx="3" fill="${col}" stroke="${osc}" stroke-width="2"/>
<path d="M-24 -31h48" stroke="${osc}" stroke-width="1.5" opacity=".6"/>
${ojos(-21, 8, 2.6)}${boca(o.m, -14, 7)}
${o.mojado ? '<path d="M-16 0q-2 6 0 9M6 0q2 6 0 10M18 0q-1 5 0 7" stroke="#26BDE2" stroke-width="2.5" fill="none" stroke-linecap="round"/>' : ''}
</g></g>`;
  };
  const cartonPlano = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.c || ''}"${delay(o.d)}>
<rect x="-34" y="-10" width="68" height="10" rx="2" fill="#B98247"/><rect x="-32" y="-20" width="64" height="10" rx="2" fill="#C9955B"/><rect x="-30" y="-30" width="60" height="10" rx="2" fill="#B98247"/>
<path d="M-10 -30v30M10 -30v30" stroke="#FDF1D8" stroke-width="2.5"/>
${o.cara ? `<g transform="translate(0 -36)">${ojos(0, 7, 2.3)}${boca('', 4, 5)}</g>` : ''}
</g></g>`;

  // Lata, la lata de aluminio
  const lata = (x, y, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.s || 1})"><g class="${o.c || ''}"${delay(o.d)}>
<rect x="-14" y="-50" width="28" height="50" rx="5" fill="#D5DDE5" stroke="#8A94A3" stroke-width="2"/>
<ellipse cx="0" cy="-50" rx="14" ry="3.5" fill="#AEB8C2"/>
<rect x="-14" y="-22" width="28" height="13" fill="#E5243B"/><path d="M-11 -15q5-5 11 0t11 0" stroke="#fff" stroke-width="2" fill="none"/>
<path d="M-9 -45v14" stroke="#fff" stroke-width="2.5" opacity=".8" stroke-linecap="round"/>
${ojos(-38, 5, 2.4)}${boca(o.m, -32, 5)}
</g></g>`;

  // Gota, la gotita de agua
  const gota = (x, y, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.s || 1})"><g class="${o.c || ''}"${delay(o.d)}>
<path d="M0 -42C9 -28 18 -20 18 -10a18 18 0 0 1-36 0C-18 -20-9 -28 0 -42z" fill="${o.sucia ? '#8FA79A' : '#7FD4F0'}" stroke="${o.sucia ? '#5B6B4A' : '#0A97D9'}" stroke-width="2.5"/>
<path d="M-10 -14a10 10 0 0 1 4-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
${ojos(-10, 6, 2.4)}${boca(o.m, -3, 5)}
${o.sucia ? '<ellipse cx="7" cy="-24" rx="5" ry="3" fill="#4A4A2A" opacity=".6"/>' : ''}
</g></g>`;

  const monita = (x, y, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.s || 1})"><g class="${o.c || ''}"${delay(o.d)}>
<circle r="13" fill="#FCC30B" stroke="#BF8B2E" stroke-width="2.5"/><circle r="8.5" fill="none" stroke="#FFE27A" stroke-width="2"/>
${ojos(-2, 4, 1.8)}${o.m === 'triste' ? `<path d="M-4 5q4-3 8 0" stroke="${OSC}" stroke-width="1.6" fill="none" stroke-linecap="round"/>` : `<path d="M-4 3q4 3 8 0" stroke="${OSC}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}
</g></g>`;

  const banco = (titulo) => `<rect x="24" y="86" width="120" height="82" fill="#fff" stroke="#3F7E44" stroke-width="3"/>
<path d="M14 90l70-44l70 44z" fill="#3F7E44"/>
<rect x="34" y="96" width="100" height="18" rx="4" fill="#FCC30B"/>${txt(84, 109, titulo || 'BANCO DE RECICLAJE', 10, '#19486A')}
<rect x="70" y="128" width="28" height="40" rx="3" fill="#19486A"/>
<rect x="36" y="124" width="24" height="20" rx="2" fill="#BDEBF7"/><rect x="108" y="124" width="24" height="20" rx="2" fill="#BDEBF7"/>`;
  const bascula = (kg, carga) => `<rect x="252" y="88" width="6" height="70" fill="#8A94A3"/>
<rect x="232" y="64" width="52" height="24" rx="5" fill="${OSC}"/>${pop(txt(258, 81, kg, 14, '#56C02B'))}
<rect x="180" y="156" width="80" height="12" rx="3" fill="#19486A"/><g class="cu-land">${carga}</g>`;

  const cuaderno = (x, y, col, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.c || ''}"${delay(o.d)}><rect x="-11" y="-28" width="22" height="28" rx="2" fill="${col}"/><rect x="-6" y="-22" width="12" height="6" fill="#fff" opacity=".85"/><path d="M-11 -24h-3M-11 -18h-3M-11 -12h-3M-11 -6h-3" stroke="${OSC}" stroke-width="1.5"/></g></g>`;
  const lapiz = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.c || ''}"${delay(o.d)}><g transform="rotate(-30)"><rect x="-3" y="-30" width="6" height="26" fill="#FCC30B"/><path d="M-3 -4l3 6l3-6z" fill="#E7B48C"/><rect x="-3" y="-34" width="6" height="4" fill="#FF8FA8"/></g></g></g>`;
  const control = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.c || ''}"${delay(o.d)}><rect x="-18" y="-20" width="36" height="20" rx="9" fill="#19486A"/><path d="M-10 -13v7M-13.5 -9.5h7" stroke="#fff" stroke-width="2"/><circle cx="8" cy="-12" r="2.2" fill="#FCC30B"/><circle cx="12" cy="-8" r="2.2" fill="#E5243B"/></g></g>`;
  const dulce = (x, y, col, o = {}) => `<g transform="translate(${x} ${y - 8})"><g class="${o.c || ''}"${delay(o.d)}><path d="M-7 0l-8-7v14zM7 0l8-7v14z" fill="${col}"/><circle r="8" fill="${col}"/><path d="M-4 -3q4 7 8 0" stroke="#fff" stroke-width="1.5" fill="none"/></g></g>`;
  const corazon = (x, y, col) => `<path d="M${x} ${y + 6}l-8-8a4.8 4.8 0 0 1 8-5a4.8 4.8 0 0 1 8 5z" fill="${col}"/>`;
  const palomita = (x, y, col) => `<path d="M${x - 7} ${y}l5 5l9-10" stroke="${col}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const reciclar = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M-9 4l-3-6l6-10h6"/><path d="M3 -12l4 0l6 10"/><path d="M12 4l-3 6h-12"/><path d="M-1 -15l4 3l-4 3M13 1l-1 5l-5-1M-5 13l-4-3l4-3"/></g>`;
  const bici = (x, y, col) => `<g transform="translate(${x} ${y})" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="-26" cy="-16" r="16" stroke="${OSC}" stroke-width="4"/><circle cx="26" cy="-16" r="16" stroke="${OSC}" stroke-width="4"/><path d="M-26 -16L-6 -16L8 -36L-14 -36Z M8 -36L26 -16 M-6 -16L-14 -36" stroke="${col}" stroke-width="5"/><path d="M-20 -42h12M8 -36l3-10h8" stroke="${OSC}" stroke-width="4"/></g>`;
  const alcancia = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.c || ''}">
<path d="M-40 -34q-10-4-8 6" stroke="#DD1367" stroke-width="2.5" fill="none"/>
<rect x="-26" y="-8" width="10" height="14" rx="3" fill="#DD1367"/><rect x="14" y="-8" width="10" height="14" rx="3" fill="#DD1367"/>
<ellipse cx="0" cy="-30" rx="40" ry="30" fill="#FF8FA8" stroke="#DD1367" stroke-width="2.5"/>
<path d="M14 -56l8-12l6 12z" fill="#FF8FA8" stroke="#DD1367" stroke-width="2"/>
<circle cx="38" cy="-32" r="11" fill="#FFB3C4" stroke="#DD1367" stroke-width="2"/><circle cx="35" cy="-33" r="2" fill="#DD1367"/><circle cx="41" cy="-33" r="2" fill="#DD1367"/>
<circle cx="20" cy="-40" r="3" fill="${OSC}"/><rect x="-12" y="-62" width="24" height="5" rx="2.5" fill="#8E1F4E"/>
</g></g>`;
  const rio = (x, y, w, h, agua, ola2) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden"><rect x="${x}" y="${y + 6}" width="${w}" height="${h}" fill="${agua}"/>${ola(y + 8, ola2)}</svg>`;
  const arbol = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-30" width="8" height="30" fill="#8A6D3B"/><circle cx="0" cy="-42" r="20" fill="#56C02B"/><circle cx="-12" cy="-34" r="12" fill="#4C9F38"/></g>`;
  const lluvia = Array.from({ length: 14 }, (_, i) => `<path class="cu-drop" d="M${18 + i * 22} ${58 + (i % 3) * 14}l-3 9" stroke="#0A97D9" stroke-width="2.5" stroke-linecap="round" style="animation-delay:${(i % 5) * 0.3}s"/>`).join('');

  // ---------- Cuento 2: Carto ----------
  const c2 = [
    sc('#DFF3FB', `${sol(272, 40)}${nube(40, 34)}${suelo('#A8D98A')}
${carto(100, 168, { c: 'cu-bob' })}
${cuaderno(190, 150, '#0A97D9', { c: 'cu-grow' })}${cuaderno(222, 150, '#DD1367', { c: 'cu-grow', d: .5 })}${carto(260, 150, { c: 'cu-grow', d: 1, s: .45 })}
${txt(225, 176, 'cuadernos y cajas nuevas', 10, '#3F7E44')}`),
    sc('#C9D6E2', `${nubeG(30, 34, '#8A94A3')}${nubeG(150, 26, '#7B8794')}${nubeG(250, 38, '#8A94A3')}${lluvia}
${suelo('#8FBF78')}<ellipse cx="160" cy="174" rx="56" ry="7" fill="#7FB5D9"/>
${carto(160, 168, { mojado: 1, m: 'triste', c: 'cu-bob' })}`),
    sc('#FFF6DF', `${suelo('#E9D5B0')}
<path d="M140 74l84-22l84 22z" fill="#A0522D"/><rect x="150" y="74" width="6" height="94" fill="#8A6D3B"/><rect x="294" y="74" width="6" height="94" fill="#8A6D3B"/>
${cartonPlano(225, 168, { c: 'cu-land', cara: 1 })}
${beto(100, 170, { saluda: 1 })}
<g transform="translate(36 168)"><rect x="-16" y="-30" width="32" height="30" rx="3" fill="#8A94A3"/><g transform="rotate(-18)"><rect x="-14" y="-44" width="30" height="16" rx="2" fill="#D9A066"/><circle cx="2" cy="-36" r="4" fill="#8E5A2B" opacity=".8"/></g></g>
${txt(36, 190, 'basura', 10, '#6B7684')}`),
    sc('#E6F4EA', `${nube(200, 26)}${suelo('#A8D98A')}${banco()}
${bascula('6.0 kg', `<g transform="translate(220 156)"><rect x="-30" y="-10" width="60" height="10" rx="2" fill="#B98247"/><rect x="-28" y="-20" width="56" height="10" rx="2" fill="#C9955B"/><rect x="-26" y="-30" width="52" height="10" rx="2" fill="#B98247"/><path d="M-8 -30v30M8 -30v30" stroke="#FDF1D8" stroke-width="2.5"/></g>`)}
${monita(190, 40, { c: 'cu-drop' })}${monita(214, 40, { c: 'cu-drop', d: .6 })}
${beto(300, 170, { saluda: 1 })}`)
  ];
  const c2fin = sc('#FFF6DF', `${nube(40, 30)}${suelo('#A8D98A')}${carto(110, 168, { c: 'cu-bob' })}${beto(190, 170, { saluda: 1 })}${monita(250, 130, { c: 'cu-bob', d: .4, s: 1.3 })}`);

  // ---------- Cuento 3: Lata ----------
  const c3 = [
    sc('#DFF3FB', `${sol(40, 40)}${nube(200, 30)}${suelo('#A8D98A')}${arbol(282, 168, 1.2)}
<path d="M70 158h150l14 14H56z" fill="#fff"/><path d="M80 158l-10 14M110 158l-6 14M140 158v14M170 158l6 14M200 158l10 14" stroke="#E5243B" stroke-width="5"/>
${lata(140, 160, { c: 'cu-bob' })}${ana(220, 196, { saluda: 1 })}`),
    sc('#FFF6DF', `${suelo('#E9D5B0')}
<g transform="translate(240 168)"><path d="M-30 -70h60l-6 70h-48z" fill="#FCC30B"/><rect x="-34" y="-78" width="68" height="10" rx="3" fill="#DDA63A"/>${reciclar(0, -36, 1.3)}</g>
${lata(150, 168, { c: 'cu-squash' })}${ana(70, 170)}
${pop(txt(150, 92, '¡crac!', 18, '#E5243B'))}`),
    sc('#FFF0E0', `${suelo('#D9CBB5')}
<rect x="20" y="88" width="110" height="80" fill="#8A94A3"/><rect x="96" y="44" width="18" height="44" fill="#6B7684"/>
<rect x="38" y="112" width="40" height="30" rx="4" fill="#FD6925" class="cu-blink"/>${lata(58, 140, { s: .6 })}
${txt(75, 160, 'FÁBRICA', 10, '#fff')}
<rect x="170" y="70" width="130" height="94" rx="10" fill="#fff" stroke="#E3E9EE" stroke-width="2"/>
${txt(235, 88, 'Energía para hacer una lata', 10, '#19486A')}
<g transform="translate(205 150)"><rect class="cu-grow" x="-14" y="-50" width="28" height="50" rx="3" fill="#E5243B"/></g>
<g transform="translate(265 150)"><rect class="cu-grow" x="-14" y="-3" width="28" height="3" rx="1.5" fill="#56C02B"/></g>
${txt(205, 160, 'nueva', 10, '#E5243B')}${txt(265, 160, 'reciclada', 10, '#3F7E44')}
${pop(txt(265, 136, '−95 %', 16, '#3F7E44'))}`),
    sc('#EAF2F8', `${suelo('#A8D98A')}
<g transform="translate(160 100)"><g class="cu-spin"><circle r="62" fill="none" stroke="#E3E9EE" stroke-width="10"/>
<path d="M0 -62a62 62 0 0 1 54 31" stroke="#E5243B" stroke-width="10" fill="none"/><path d="M54 31a62 62 0 0 1-108 0" stroke="#FCC30B" stroke-width="10" fill="none"/><path d="M-54 31a62 62 0 0 1 48-92" stroke="#0A97D9" stroke-width="10" fill="none"/><path d="M60 22l-6 14l-14-4z" fill="#E5243B"/></g></g>
${lata(160, 132, { c: 'cu-bob' })}${brillo(132, 82)}${brillo(190, 74, .5)}
${pop(txt(160, 188, '¡otra vez!', 16, '#19486A'))}`)
  ];
  const c3fin = sc('#DFF3FB', `${nube(40, 30)}${suelo('#A8D98A')}${lata(110, 168, { c: 'cu-bob' })}${ana(180, 170, { saluda: 1 })}${lata(240, 168, { c: 'cu-bob', d: .5, s: .8 })}`);

  // ---------- Cuento 4: Gota ----------
  const c4 = [
    sc('#DFF3FB', `${sol(272, 36)}${nube(40, 30)}<rect y="120" width="320" height="30" fill="#A8D98A"/>${arbol(40, 132, .8)}${arbol(270, 132, .9)}
${rio(0, 140, 320, 60, '#0A97D9', '#26BDE2')}
${gota(160, 168, { c: 'cu-bob' })}${pez(90, 186, { c: 'cu-jump' })}${pez(240, 184, { c: 'cu-jump', d: 1.1, col: '#FCC30B' })}`),
    sc('#FFF6DF', `<rect x="0" y="100" width="320" height="16" fill="#B9C3CF"/><rect x="0" y="116" width="320" height="84" fill="#E9D5B0"/>
<rect x="110" y="96" width="100" height="10" rx="3" fill="#8A94A3"/>
<g transform="translate(184 50) rotate(-28)"><ellipse cx="0" cy="0" rx="24" ry="8" fill="#3B3B3B"/><rect x="22" y="-3" width="40" height="6" rx="3" fill="#3B3B3B"/></g>
<path d="M162 62q-2 18-2 36" stroke="#DDA63A" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle class="cu-drop" cx="160" cy="100" r="3" fill="#DDA63A"/><circle class="cu-drop" cx="160" cy="100" r="3" fill="#DDA63A" style="animation-delay:.7s"/>
<path d="M160 106v40q0 10 10 10h60" stroke="#8A94A3" stroke-width="12" fill="none" stroke-linejoin="round"/>
<rect class="cu-blink" x="194" y="150" width="22" height="12" rx="6" fill="#B7791F"/>
${pop(txt(206, 186, '¡tapado!', 16, '#C5192D'))}
${gota(272, 190, { m: 'triste', s: .8 })}`),
    sc('#D7E3E8', `${nubeG(40, 30, '#B9C3CF')}<rect y="120" width="320" height="30" fill="#9DB88A"/>
${rio(0, 140, 320, 60, '#5E8FA0', '#6F9FAF')}
<ellipse cx="160" cy="152" rx="110" ry="9" fill="#3A3A2A" opacity=".7"/><ellipse cx="140" cy="150" rx="40" ry="3" fill="#A21942" opacity=".35"/><ellipse cx="190" cy="153" rx="30" ry="2.5" fill="#26BDE2" opacity=".35"/>
${gota(160, 176, { sucia: 1, m: 'triste', c: 'cu-bob' })}${pez(90, 186, { triste: 1, col: '#C9A27A' })}${pez(250, 188, { triste: 1, col: '#C9A27A' })}`),
    sc('#E6F4EA', `${suelo('#E9D5B0')}
${ana(70, 170)}
<g transform="translate(150 168)"><path d="M-11 -46h22l6 10v32a4 4 0 0 1-4 4h-26a4 4 0 0 1-4-4v-32z" fill="#F5D46B" stroke="#BF8B2E" stroke-width="2.5"/><rect x="-7" y="-54" width="14" height="8" rx="2" fill="#3F7E44"/>${txt(0, -14, 'ACEITE', 8, '#8A5A12')}</g>
<path d="M140 92h20l-7 14h-6z" fill="#8A94A3"/>
<circle class="cu-drop" cx="150" cy="112" r="2.6" fill="#DDA63A"/>
<path d="M186 140h40" stroke="#19486A" stroke-width="3" stroke-dasharray="5 5"/><path d="M226 134l8 6l-8 6" fill="none" stroke="#19486A" stroke-width="3"/>
${rio(246, 120, 74, 80, '#0A97D9', '#26BDE2')}${gota(283, 164, { c: 'cu-bob', s: .8 })}${brillo(262, 112)}${brillo(306, 104, .6)}`)
  ];
  const c4fin = sc('#DFF3FB', `${nube(40, 30)}${suelo('#A8D98A')}${rio(176, 140, 144, 60, '#0A97D9', '#26BDE2')}${ana(110, 170, { saluda: 1 })}${gota(230, 172, { c: 'cu-bob' })}${pez(290, 186, { c: 'cu-jump' })}`);

  // ---------- Cuento 5: Bici ----------
  const c5 = [
    sc('#FFF6DF', `${suelo('#B9C3CF')}
<rect x="130" y="40" width="180" height="128" fill="#F4E3C8"/><rect x="144" y="58" width="152" height="96" rx="4" fill="#D8EEF7" stroke="#8A6D3B" stroke-width="4"/>
${bici(220, 146, '#E5243B')}
${pop(`<rect x="246" y="66" width="44" height="22" rx="5" fill="#FCC30B"/>${txt(268, 82, '$200', 14, '#19486A')}`)}
${ana(70, 170)}<g class="cu-pop" style="animation-delay:1.4s"><circle cx="116" cy="62" r="17" fill="#fff"/><circle cx="96" cy="84" r="4" fill="#fff"/>${txt(116, 67, '¡Wow!', 12, '#DD1367')}</g>`),
    sc('#EAF2F8', `${suelo('#A8D98A')}
<g transform="translate(60 100)"><rect x="-44" y="-40" width="88" height="76" rx="6" fill="#fff" stroke="#E3E9EE" stroke-width="2"/><rect x="-44" y="-40" width="88" height="16" rx="6" fill="#19486A"/>${txt(0, -28, 'SEMANAS', 9, '#fff')}
${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<g transform="translate(${-30 + (i % 4) * 20} ${-10 + Math.floor(i / 4) * 24})"><rect x="-8" y="-8" width="16" height="16" rx="3" fill="#F1F6FA"/>${i < 5 ? `<g class="cu-pop" style="animation-delay:${0.3 + i * 0.3}s">${palomita(0, 0, '#3F7E44')}</g>` : ''}</g>`).join('')}</g>
${alcancia(175, 162)}
${monita(175, 70, { c: 'cu-drop' })}${pop(txt(200, 72, '$20', 14, '#BF8B2E'), .2)}
${ana(282, 170, { saluda: 1 })}`),
    sc('#FFFDF6', `<rect x="20" y="164" width="270" height="3" fill="#B9C3CF"/>
${Array.from({ length: 10 }, (_, i) => `<g class="cu-grow" style="animation-delay:${i * 0.18}s">${Array.from({ length: i + 1 }, (_, j) => `<ellipse cx="${38 + i * 25}" cy="${158 - j * 7}" rx="10" ry="4" fill="#FCC30B" stroke="#BF8B2E" stroke-width="1.5"/>`).join('')}</g>${txt(38 + i * 25, 180, String(i + 1), 10, '#4D6273')}`).join('')}
${txt(150, 196, 'semanas', 10, '#4D6273')}
${pop(`<rect x="40" y="26" width="110" height="34" rx="8" fill="#19486A"/>${txt(95, 50, '$200', 22, '#FCC30B')}`, 2)}
${monita(290, 60, { c: 'cu-bob', s: 1.2 })}`),
    sc('#DFF3FB', `${sol(272, 36)}${nube(40, 30)}<rect y="160" width="320" height="40" fill="#8A94A3"/><path d="M0 182h320" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>
<g class="cu-in">${bici(150, 176, '#E5243B')}${ana(190, 176, { saluda: 1 })}</g>
${brillo(100, 110)}${brillo(222, 96, .5)}${alcancia(262, 156)}`)
  ];
  const c5fin = sc('#FFF6DF', `${nube(40, 30)}${suelo('#A8D98A')}${bici(110, 168, '#E5243B')}${ana(175, 170, { saluda: 1 })}${alcancia(250, 162)}`);

  // ---------- Cuento 6: Moni y la cooperativa ----------
  const coop = `<g transform="translate(110 168)">
<rect x="-84" y="-12" width="168" height="12" fill="#19486A"/><rect x="-76" y="-22" width="152" height="10" fill="#19486A"/>
${['#E5243B', '#FCC30B', '#4C9F38', '#26BDE2', '#FD6925'].map((c, i) => `<rect x="${-64 + i * 28}" y="-80" width="16" height="58" rx="3" fill="${c}"/>`).join('')}
<rect x="-80" y="-90" width="160" height="10" fill="#19486A"/><path d="M-88 -90l88-40l88 40z" fill="#19486A"/>
${txt(0, -98, 'COOPERATIVA', 11, '#fff')}
<g transform="translate(0 -130)"><g class="cu-grow"><path d="M0 0v-14" stroke="#4C9F38" stroke-width="3"/><path d="M0 -10q-12-8-16 0q10 6 16 0zM0 -12q12-10 16-2q-10 6-16 2z" fill="#56C02B"/></g></g></g>`;
  const c6 = [
    sc('#EFE6DA', `<rect x="60" y="60" width="200" height="108" rx="6" fill="#B98A5A"/><rect x="72" y="72" width="176" height="40" rx="4" fill="#8E6438"/>
<rect x="72" y="120" width="176" height="40" rx="4" fill="#A87A4C"/><rect x="146" y="136" width="28" height="7" rx="3.5" fill="#5E3D1E"/>
${monita(160, 98, { m: 'triste', c: 'cu-bob' })}
${['ENE', 'FEB', 'MAR'].map((m, i) => `<g class="cu-drop" style="animation-delay:${i * 0.5}s"><rect x="${92 + i * 50}" y="16" width="34" height="28" rx="3" fill="#fff" stroke="#E3E9EE"/><rect x="${92 + i * 50}" y="16" width="34" height="9" rx="3" fill="#E5243B"/>${txt(109 + i * 50, 39, m, 10, '#19486A')}</g>`).join('')}
${suelo('#D9CBB5')}`),
    sc('#EAF2F8', `${nube(220, 28)}${suelo('#A8D98A')}${coop}${ana(270, 170, { saluda: 1 })}${monita(244, 128, { c: 'cu-bob' })}`),
    sc('#19486A', `${monita(96, 108, { s: 2.4, c: 'cu-bob' })}
${[0, 1, 2].map(i => `<g class="cu-pop" style="animation-delay:${0.5 + i * 0.7}s">${monita(190 + i * 40, 104, { s: .7 })}${txt(190 + i * 40, 136, 'mes ' + (i + 1), 11, '#BDEBF7')}</g>`).join('')}
${pop(txt(230, 60, '+ interés', 18, '#FCC30B'), 2.6)}`),
    sc('#DFF3FB', `${sol(272, 36)}${suelo('#A8D98A')}
${monita(90, 120, { s: 1.8, c: 'cu-bob' })}${monita(50, 150, { s: .8, c: 'cu-bob', d: .3 })}${monita(130, 152, { s: .8, c: 'cu-bob', d: .6 })}${monita(70, 82, { s: .7, c: 'cu-bob', d: .9 })}${monita(118, 80, { s: .7, c: 'cu-bob', d: 1.2 })}
<g transform="translate(230 168)"><path d="M-20 0l-4-24h48l-4 24z" fill="#FD6925"/><g class="cu-grow"><path d="M0 -24v-50" stroke="#4C9F38" stroke-width="4"/><path d="M0 -50q-24-14-30 2q18 10 30-2zM0 -62q24-16 30 0q-18 10-30 0zM0 -40q20-8 24 4q-14 6-24-4z" fill="#56C02B"/></g></g>`)
  ];
  const c6fin = sc('#EAF2F8', `${nube(40, 30)}${suelo('#A8D98A')}${monita(110, 130, { c: 'cu-bob', s: 1.6 })}${ana(185, 170, { saluda: 1 })}${monita(250, 140, { c: 'cu-bob', d: .4, s: .8 })}`);

  // ---------- Cuento 7: Beto en la tienda ----------
  const repisas = `<rect x="120" y="30" width="190" height="138" fill="#F4E3C8"/><rect x="120" y="84" width="190" height="6" fill="#8A6D3B"/><rect x="120" y="138" width="190" height="6" fill="#8A6D3B"/>`;
  const frasco = (lleno) => `<g transform="translate(232 168)"><rect x="-34" y="-86" width="68" height="86" rx="12" fill="#D8EEF7" stroke="#0A97D9" stroke-width="3"/>
<g transform="translate(0 -4)"><rect class="cu-grow" x="-28" y="-${lleno}" width="56" height="${lleno}" rx="8" fill="#FCC30B"/></g>
<rect x="-38" y="-96" width="76" height="12" rx="4" fill="#0A97D9"/><rect x="-26" y="-64" width="52" height="16" rx="4" fill="#fff"/>${txt(0, -52, 'Meta', 10, '#19486A')}</g>`;
  const c7 = [
    sc('#FFF6DF', `${suelo('#E9D5B0')}${repisas}
${control(160, 84)}${control(206, 84)}${dulce(250, 84, '#DD1367')}${dulce(280, 84, '#26BDE2')}
${cuaderno(150, 138, '#0A97D9')}${cuaderno(176, 138, '#56C02B')}${lapiz(214, 138)}${dulce(262, 138, '#FD6925')}
${beto(60, 170, { c: 'cu-in', saluda: 1 })}`),
    sc('#FFFDF6', `${suelo('#E9D5B0')}
<rect x="18" y="64" width="134" height="104" rx="10" fill="#E4F1EA" stroke="#3F7E44" stroke-width="3"/>${palomita(36, 50, '#3F7E44')}${txt(94, 56, 'NECESITO', 14, '#3F7E44')}
<rect x="168" y="64" width="134" height="104" rx="10" fill="#FBE4EE" stroke="#DD1367" stroke-width="3"/>${corazon(186, 46, '#DD1367')}${txt(242, 56, 'QUIERO', 14, '#DD1367')}
<g class="cu-land">${cuaderno(60, 150, '#0A97D9')}${lapiz(96, 150)}</g>
<g class="cu-land" style="animation-delay:.6s">${cuaderno(128, 150, '#56C02B')}</g>
<g class="cu-land" style="animation-delay:1s">${control(212, 150)}${dulce(268, 150, '#FD6925')}</g>`),
    sc('#FFF6DF', `${suelo('#E9D5B0')}${beto(80, 170)}${cuaderno(104, 150, '#0A97D9', { c: 'cu-pop' })}
${frasco(36)}${monita(232, 40, { c: 'cu-drop' })}${monita(232, 40, { c: 'cu-drop', d: .7 })}
<g transform="translate(290 70)">${control(0, 0, { c: 'cu-bob' })}</g>`),
    sc('#DFF3FB', `${sol(40, 36)}${suelo('#A8D98A')}${beto(80, 170, { saluda: 1 })}${ana(140, 170, { saluda: 1 })}
${frasco(60)}<g transform="translate(232 54)">${control(0, 0, { c: 'cu-bob' })}</g>${brillo(280, 60)}${brillo(186, 70, .5)}`)
  ];
  const c7fin = sc('#FFF6DF', `${nube(40, 30)}${suelo('#E9D5B0')}${beto(110, 170, { saluda: 1 })}${cuaderno(150, 168, '#0A97D9')}${frasco(48)}`);

  const mk = (id, o, t, d, esc, txts, fin, q, a, k, bien) => ({ id, o, t, d, thumb: esc[0], esc: esc.map((svg, i) => ({ svg, txt: txts[i] })), fin: { svg: fin }, q, a, k, bien });
  window.CUENTOS.push(
    mk('c2', 12, 'Carto y el día de lluvia', 'Una caja de cartón aprende por qué debe llegar seca y limpia.', c2, [
      '¡Hola! Soy Carto, una caja de cartón. Del cartón reciclado se hacen cuadernos, cajas nuevas y papel para tus tareas.',
      'Un día me dejaron en el patio y empezó a llover. ¡Quedé todo aguado! Mojado me rompo y la recicladora ya no me quiere.',
      'Beto aprendió el truco: guardar el cartón bajo techo, desarmarlo para que ocupe poco y no mezclarlo con comida. La caja de pizza con grasa va a la basura.',
      'En el banco de reciclaje recibieron el cartón seco y limpio. ¡Valió más y Beto ganó más para su ahorro!'
    ], c2fin, '¿Dónde hay que guardar el cartón para reciclarlo?', ['En el patio, aunque llueva', 'Bajo techo, seco y limpio', 'Junto con restos de comida'], 1, 'El cartón seco y limpio vale más y sí se puede reciclar.'),
    mk('c3', 13, 'La vuelta infinita de Lata', 'Una lata de aluminio que se recicla una y otra vez.', c3, [
      '¡Qué tal! Soy Lata, una lata de aluminio. Cuando se acaba el refresco, mi aventura apenas empieza.',
      'Ana me echó al bote de reciclables. Antes me apachurró para que ocupara menos lugar: ¡crac!',
      'En la fábrica me derritieron para hacer una lata nueva. Hacerme otra vez gasta cerca de 95 % menos energía que hacer una lata desde cero.',
      'En unas semanas regresé a la tienda como lata nueva. ¡Y puedo dar esta vuelta muchas, muchas veces!'
    ], c3fin, '¿Cuánta energía se ahorra al reciclar una lata de aluminio?', ['Casi nada', 'La mitad', 'Casi toda, cerca del 95 %'], 2, 'Reciclar aluminio ahorra casi toda la energía. ¡Cada lata cuenta!'),
    mk('c4', 6, 'Gota y el aceite tramposo', 'Una gotita de agua descubre adónde va el aceite que se tira al fregadero.', c4, [
      '¡Hola! Soy Gota, una gotita de agua. Vivo en el río y me encanta que esté limpio para los peces.',
      'Un día alguien tiró el aceite de cocinar al fregadero. El aceite se pegó en el tubo y lo tapó como un tapón de grasa.',
      'El aceite que pasó llegó hasta mi río. Un poquito de aceite ensucia muchísima agua y los peces sufren.',
      'Ana sabe qué hacer: deja enfriar el aceite, lo guarda en una botella con tapa y lo lleva al banco de reciclaje. ¡Y el río sigue limpio!'
    ], c4fin, '¿Qué hacemos con el aceite de cocina usado?', ['Tirarlo al fregadero', 'Guardarlo frío en una botella con tapa y llevarlo al acopio', 'Echarlo en el jardín'], 1, 'Guardado en una botella, el aceite ya no ensucia el agua.'),
    mk('c5', 8, 'Ana y la bici de sus sueños', 'Poquito y seguido: así se junta para algo grande.', c5, [
      'Ana vio una bici preciosa en la tienda. Costaba $200. «¡Es muchísimo dinero!», pensó.',
      'Su abuelo le dio una idea: «Guarda $20 cada semana, aunque parezca poquito». Y así lo hizo, semana tras semana.',
      'Semana 1: $20. Semana 2: $40. Semana 5: $100… ¡En la semana 10 ya tenía $200!',
      'Ana compró su bici con su propio ahorro. Ahorrar es como hacerle un regalo a tu yo del futuro.'
    ], c5fin, 'Si guardas $20 cada semana, ¿cuánto juntas en 10 semanas?', ['$30', '$200', '$2,000'], 1, '20 por 10 son 200. ¡Poquito y seguido se vuelve mucho!'),
    mk('c6', 8, 'Moni y el secreto de la cooperativa', 'Por qué el dinero guardado en tu cuenta crece un poquito cada mes.', c6, [
      'Moni vivía guardada en un cajón. Pasaban los meses… y seguía siendo una sola moneda.',
      'Un día Ana llevó a Moni a su cuenta en la cooperativa aliada. Ahí el dinero está seguro.',
      'Cada mes, la cooperativa le paga a Ana un poquito por guardar su dinero con ellos. Ese pago se llama interés o rendimiento.',
      'Moni ya no está sola: mes con mes el ahorro de Ana crece, como una plantita que riegas.'
    ], c6fin, 'Si tu cuenta da interés, tu dinero guardado…', ['crece un poco cada mes', 'se queda igual siempre', 'se hace más chico'], 0, 'El interés hace que tu ahorro crezca solito, mes con mes.'),
    mk('c7', 12, 'Beto en la tienda', '¿Lo necesito o lo quiero? Un truco para gastar bien.', c7, [
      'Beto fue a la tienda con dinero de su ahorro. ¡Había videojuegos, dulces y muchas cosas más!',
      'Ana le enseñó un truco: una necesidad es algo que de verdad te hace falta, como los útiles de la escuela. Un deseo es algo que te gustaría tener.',
      'Beto compró primero su cuaderno. Lo que le sobró lo guardó en su meta para el videojuego.',
      'Primero lo que necesitas, luego tus metas. ¡Así no te falta lo importante y también cumples tus sueños!'
    ], c7fin, '¿Cuál de estas cosas es una necesidad?', ['Un videojuego nuevo', 'Útiles para la escuela', 'Dulces'], 1, 'Los útiles te hacen falta para la escuela: son una necesidad.')
  );
})();
