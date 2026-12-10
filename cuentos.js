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
${o.saluda ? '<g class="cu-wavehand" transform="translate(9 -46)"><path d="M0 0l12-16" stroke="#E7B48C" stroke-width="5" stroke-linecap="round"/></g>' : '<path d="M9 -46l12 16" stroke="#E7B48C" stroke-width="5" stroke-linecap="round"/>'}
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
})();
