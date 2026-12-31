const glyphs = {
  play:'M6 4.5a1 1 0 0 1 1.5-.87L21 12 7.5 20.37A1 1 0 0 1 6 19.5Z',
  pause:'M6 4h4v16H6zM14 4h4v16h-4z',next:'M5 5l10 7-10 7zM19 5v14',
  lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
  menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5L5 19',
  arrow:'M4 12h16m-7-7 7 7-7 7',up:'M12 20V4M5 11l7-7 7 7',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
  slides:'M3 4h18M4 4v12h16V4M12 16v5M9 21l3-3 3 3M8 12l3-3 2 2 3-4',
  code:'M8 7l-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
  restart:'M3 11a9 9 0 1 1 2.5 7M3 4v7h7',
  trend:'M3 4v16h18M6 16q10-1 13-12',
  battery:'M2 6h17v12H2ZM22 10v4M11 9l-3 3h5l-3 3',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
  home:'M2 11l10-8 10 8m-17-2v12h14V9M10 21v-7h4v7',
  wind:'M3 8h10a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M4 16h9a3 3 0 1 1-3 3',
  swing:'M4 3h16M12 3l5 12m-5-10v5m-8 4q3 4 8 4M21 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  world:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20'
};
function icon(id,size=20) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${['play','pause'].includes(id)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[id]}"/></svg>`;
}

// Diagrams in the lesson covers are independent of the language.
function cover(index) {
  const axis='<path d="M53 163H354m-6-5 6 5-6 5M63 175V28m-5 6 5-6 5 6" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".6"/>';
  const dot=(x,y,color)=>`<circle cx="${x}" cy="${y}" r="5" fill="white" stroke="${color}" stroke-width="3"/>`;
  // Scale the exponential curve and its computed points to the cover.
  const curve=(x,y,w,h)=>Array.from({length:61},(_,i)=>
    (i?'L':'M')+(x+w*i/60).toFixed(2)+' '+(y-h*Math.expm1(i/40)).toFixed(2)).join('');
  const arts=[
    axis+`<path d="${curve(63,143,231,32)}" fill="none" stroke="#2162df" stroke-width="4"/>
      <path d="M63 143L140 127L217 103L294 67" fill="none" stroke="#e97530" stroke-width="3.4"/>
      <path d="M140 127V163M217 103V163M294 67V163" fill="none" stroke="#6381af" stroke-dasharray="4 5" stroke-width="1.6"/>
      ${dot(63,143,'#e97530')}${dot(140,127,'#e97530')}${dot(217,103,'#e97530')}${dot(294,67,'#e97530')}
      <text x="90" y="72">y′ = f(t, y)</text>`,
    axis+`<path d="${curve(100,141,200,30)}" stroke="#0a8f82" fill="none" stroke-width="4"/>
      <path d="M76 146.4l48-10.8M176 127.95l48-18.9M176 114.1l48-25M282 55l36-36.2" stroke="#008781" fill="none" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M100 141L200 101.625L300 36.94M100 141L200 118.5L300 36.94" fill="none" stroke="#62a8a0" stroke-width="1.6" stroke-dasharray="4 5"/>
      ${dot(100,141,'#078976')}${dot(200,118.5,'#0da08f')}${dot(200,101.625,'#0da08f')}${dot(300,36.94,'#078976')}
      <text x="93" y="110">k₁</text><text x="212" y="149">k₂</text><text x="156" y="84">k₃</text><text x="308" y="77">k₄</text>`,
    `<defs><radialGradient id="ball" cx=".28" cy=".24" r=".77"><stop stop-color="#ffdfa0"/><stop offset=".34" stop-color="#ffab40"/><stop offset=".86" stop-color="#ec7421"/><stop offset="1" stop-color="#c35617"/></radialGradient></defs>
     <path d="M200 24V181M91 115A142 142 0 0 0 309 115" fill="none" stroke="#b18b66" stroke-width="1.8" stroke-dasharray="5 5"/>
     <path d="M200 24L91 115M200 24L148 156M200 24L252 156" stroke="#bc824d" stroke-width="2" opacity=".51"/>
     ${[[-109,91,-.04],[-52,132,.08],[0,142,.16],[52,132,.25]].map(([x,y,o])=>`<circle cx="${200+x}" cy="${24+y}" r="14" fill="#eda550" opacity="${.28+o}"/>`).join('')}
     <path d="M200 24L309 115" stroke="#605447" stroke-width="3"/><path d="M200 81A57 57 0 0 0 244 61" fill="none" stroke="#b46521" stroke-width="2.3"/>
     <path d="M166 20h68" stroke="#735138" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="24" r="6" fill="#503a35"/>
     <circle cx="309" cy="115" r="17" fill="url(#ball)"/><text x="224" y="104">θ</text>`
  ];
  return `<svg aria-hidden="true" viewBox="0 0 400 192" class="graphic">${arts[index]}</svg>`;
}
