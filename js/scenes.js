/* =====================================================================
   THE SEVEN PERFORMANCES + PROLOGUE
   Each scene is a set of painted cut-paper layers: bd (backdrop, flown),
   wings (side flats), mid (set pieces, revolve), front (props, revolve).
   All share viewBox 0 0 1200 800. Safe zone for phones: x 300–900.
   ===================================================================== */
window.SCENES = (function () {
  const A = window.ART, f = A.f;

  const stars = (n, seed, h = 560, w = 1200, op = 0.8) => {
    const r = A.rng(seed); let s = "";
    for (let i = 0; i < n; i++) s += `<circle class="${i % 5 ? "" : "twinkle"}" style="animation-delay:${f(r() * 4)}s" cx="${f(r() * w)}" cy="${f(r() * h)}" r="${f(r() * 1.8 + 0.4)}" fill="#fff" opacity="${f(r() * op + 0.15)}"/>`;
    return s;
  };
  const petals = (n, seed, colors, cls = "drift") => {
    const r = A.rng(seed); let s = "";
    for (let i = 0; i < n; i++) {
      const x = f(r() * 900 + 150), y = f(r() * 200 - 60), c = colors[i % colors.length];
      s += `<path class="${cls}" style="--x:${f((r() - 0.3) * 400)}px;--r:${f(r() * 720 - 360)}deg;animation-delay:${f(-r() * 10)}s;animation-duration:${f(7 + r() * 6)}s" d="M${x},${y} q6,-8 12,0 q-6,10 -12,0z" fill="${c}"/>`;
    }
    return `<g class="petals">${s}</g>`;
  };
  const sideFlats = (fill, trim, extra = "") => `
    <path d="M0,0 H190 L210,40 V800 H0Z" fill="${fill}"/><path d="M190,0 L210,40 V800" fill="none" stroke="${trim}" stroke-width="6"/>
    <path d="M1200,0 H1010 L990,40 V800 H1200Z" fill="${fill}"/><path d="M1010,0 L990,40 V800" fill="none" stroke="${trim}" stroke-width="6"/>${extra}`;

  /* ================= PROLOGUE: THE GRAND STAGE ================= */
  function skyline(base, seed, fill, lit) {
    const r = A.rng(seed); let s = "", wins = "";
    let x = -20;
    while (x < 1220) {
      const kind = r();
      if (kind < 0.28) { // minaret
        const h = 140 + r() * 120, w = 16 + r() * 8;
        s += `<rect x="${f(x)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" fill="${fill}"/><rect x="${f(x - 5)}" y="${f(base - h * 0.7)}" width="${f(w + 10)}" height="7" fill="${fill}"/><path d="${A.onionDome(x + w / 2, base - h, w + 8, 30)}" fill="${fill}"/><line x1="${f(x + w / 2)}" y1="${f(base - h - 30)}" x2="${f(x + w / 2)}" y2="${f(base - h - 44)}" stroke="${fill}" stroke-width="2"/>`;
        x += w + 20 + r() * 30;
      } else if (kind < 0.6) { // domed hall
        const w = 110 + r() * 90, h = 70 + r() * 60;
        s += `<rect x="${f(x)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" fill="${fill}"/><path d="${A.onionDome(x + w / 2, base - h, w * 0.6, w * 0.5)}" fill="${fill}"/><line x1="${f(x + w / 2)}" y1="${f(base - h - w * 0.5)}" x2="${f(x + w / 2)}" y2="${f(base - h - w * 0.5 - 16)}" stroke="${fill}" stroke-width="2.5"/>`;
        for (let i = 0; i < 3; i++) wins += `<path d="${A.archPath(x + w * (0.2 + i * 0.25) - 6, base - h * 0.62, 12, 22)}" fill="${lit}" class="${r() > 0.5 ? "twinkle" : ""}" opacity=".85"/>`;
        x += w + 10 + r() * 40;
      } else { // haveli block with jharokha
        const w = 80 + r() * 70, h = 90 + r() * 90;
        s += `<rect x="${f(x)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" fill="${fill}"/><rect x="${f(x - 4)}" y="${f(base - h)}" width="${f(w + 8)}" height="6" fill="${fill}"/>`;
        for (let yy = base - h + 20; yy < base - 20; yy += 34) for (let xx = x + 12; xx < x + w - 14; xx += 26) if (r() > 0.45) wins += `<rect x="${f(xx)}" y="${f(yy)}" width="10" height="15" rx="5" fill="${lit}" opacity="${f(0.5 + r() * 0.5)}"/>`;
        x += w + r() * 30;
      }
    }
    return s + wins;
  }

  const prologue = {
    id: "prologue", light: "#ffd28a", beam: "rgba(255,214,150,.22)",
    bd: () => `<defs><linearGradient id="pr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b22"/><stop offset=".55" stop-color="#13265e"/><stop offset=".85" stop-color="#3a2a5a"/><stop offset="1" stop-color="#6a3a3a"/></linearGradient></defs>
      <rect width="1200" height="800" fill="url(#pr-sky)"/>${stars(90, 3, 420)}
      <circle cx="930" cy="130" r="80" fill="url(#g-glow-cool)" opacity=".5"/><circle cx="930" cy="130" r="30" fill="#f4ead5"/>
      <g opacity=".95">${skyline(560, 21, "#1c2b5f", "#f2a71b")}</g>
      <g>${skyline(620, 44, "#0e1838", "#ffcf7a")}</g>`,
    wings: () => sideFlats("#2a0610", "url(#g-brass)", `
      <path d="${A.archPath(40, 220, 120, 260)}" fill="#120207"/><path d="${A.archPath(40, 220, 120, 260)}" fill="url(#p-jaali)"/>
      <path d="${A.archPath(1040, 220, 120, 260)}" fill="#120207"/><path d="${A.archPath(1040, 220, 120, 260)}" fill="url(#p-jaali)"/>
      ${A.lantern(100, 0, 150, 1.1)}${A.lantern(1100, 0, 150, 1.1)}`),
    mid: () => {
      const banner = `M392,124 H808 V420 L600,470 L392,420 Z`;
      return `<g class="banner">
        <line x1="420" y1="-10" x2="420" y2="114" stroke="#c9a86a" stroke-width="2.5"/><line x1="780" y1="-10" x2="780" y2="114" stroke="#c9a86a" stroke-width="2.5"/>
        <path d="${banner}" fill="url(#g-velvet)"/>
        <path d="${banner}" fill="url(#p-damask)"/>
        <path d="M404,132 H796 V412 L600,458 L404,412 Z" fill="none" stroke="url(#g-gold)" stroke-width="3"/>
        <path d="M414,142 H786 V404 L600,446 L414,404 Z" fill="none" stroke="#e9c983" stroke-width="1" stroke-dasharray="6 4"/>
        <rect x="372" y="108" width="456" height="16" rx="8" fill="url(#g-brass-h)"/><circle cx="372" cy="116" r="11" fill="url(#g-brass)"/><circle cx="828" cy="116" r="11" fill="url(#g-brass)"/>
        ${A.monogram(600, 192, 46)}
        <g class="names" filter="url(#f-emboss)">
          <text id="pr-groom" x="600" y="292" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="46" fill="url(#g-gold)">Ayaan Malik</text>
          <text x="600" y="340" text-anchor="middle" font-family="Pinyon Script" font-size="48" fill="#f6dc9a">&amp;</text>
          <text id="pr-bride" x="600" y="392" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="46" fill="url(#g-gold)">Zoya Ahmed</text>
        </g>
        ${A.tassel(600, 468, 40, "#d8381f", "swing", 0)}${A.tassel(404, 418, 30, "#d8381f", "swing", 0.5)}${A.tassel(796, 418, 30, "#d8381f", "swing", 0.9)}
      </g>
      ${A.urn(316, 690, 1.05, A.bouquet(316, 568, 1.2, ["#d8381f", "#f2a71b", "#f4ead5", "#e0307a"], 5, "breathe"))}
      ${A.urn(884, 690, 1.05, A.bouquet(884, 568, 1.2, ["#f2a71b", "#d8381f", "#f4ead5", "#e0307a"], 9, "breathe"))}`;
    },
    front: () => {
      // The Central Stage Clock — digits are written by app.js
      const win = [{ x: 384, w: 112, k: "d" }, { x: 508, w: 92, k: "h" }, { x: 612, w: 92, k: "m" }, { x: 716, w: 100, k: "s" }];
      let windows = "", gears = "";
      win.forEach((w, i) => {
        windows += `<clipPath id="cw-${w.k}"><rect x="${w.x}" y="532" width="${w.w}" height="66" rx="4"/></clipPath>
          <rect x="${w.x - 4}" y="528" width="${w.w + 8}" height="74" rx="6" fill="url(#g-brass)"/>
          <rect x="${w.x}" y="532" width="${w.w}" height="66" rx="4" fill="#0a0f24"/>
          <g clip-path="url(#cw-${w.k})" class="clock-drum" data-k="${w.k}" data-cx="${w.x + w.w / 2}"><text x="${w.x + w.w / 2}" y="583" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="48" fill="#f6dc9a">00</text></g>
          <rect x="${w.x}" y="532" width="${w.w}" height="66" rx="4" fill="url(#ck-glass)"/>
          <line x1="${w.x}" y1="565" x2="${w.x + w.w}" y2="565" stroke="#000" stroke-opacity=".5"/>
          <text class="ck-label" data-k="${w.k}" x="${w.x + w.w / 2}" y="626" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="17" letter-spacing="2" fill="#f4ead5"></text>`;
      });
      const gear = (cx, cy, r, cls) => {
        let t = ""; for (let i = 0; i < 12; i++) t += `<rect x="${f(cx - 3)}" y="${f(cy - r - 5)}" width="6" height="8" fill="url(#g-brass)" transform="rotate(${i * 30} ${cx} ${cy})"/>`;
        return `<g class="${cls}" style="transform-origin:${cx}px ${cy}px">${t}<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#g-brass)"/><circle cx="${cx}" cy="${cy}" r="${r * 0.35}" fill="#3d2508"/></g>`;
      };
      gears = gear(372, 512, 16, "gear") + gear(400, 498, 10, "gear rev") + gear(828, 512, 16, "gear rev") + gear(800, 498, 10, "gear");
      return `<defs><linearGradient id="ck-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
        <linearGradient id="ck-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a60"/><stop offset="1" stop-color="#0a1233"/></linearGradient></defs>
        <g class="stage-clock">
          <path d="M350,506 Q600,452 850,506 L862,520 H338Z" fill="url(#g-brass)"/>
          <rect x="344" y="514" width="512" height="130" rx="10" fill="url(#ck-body)" stroke="url(#g-brass)" stroke-width="6"/>
          <rect x="356" y="606" width="488" height="30" fill="#5e0f1f" opacity=".7"/>
          ${windows}
          <text class="ck-title" x="600" y="497" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="15" letter-spacing="4" fill="#3d2508">UNTIL THE BARAAT</text>
          <rect x="330" y="644" width="540" height="14" rx="4" fill="url(#g-brass)"/><rect x="360" y="658" width="24" height="26" fill="url(#g-brass)"/><rect x="816" y="658" width="24" height="26" fill="url(#g-brass)"/>
          ${gears}
          <g class="clock-ended" opacity="0"><rect x="356" y="530" width="488" height="104" rx="6" fill="#0a0f24"/><text class="ck-risen" x="600" y="590" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="26" fill="#f6dc9a"></text></g>
        </g>`;
    }
  };

  /* ================= ACT I · DHOLKI ================= */
  function dhol(cx, cy) {
    const L = cx - 140, R = cx + 140, top = (x) => cy - 62 - 12 * Math.sin(Math.PI * (x - L) / (R - L)), bot = (x) => cy + 62 + 12 * Math.sin(Math.PI * (x - L) / (R - L));
    let bands = "";
    [[cx - 92, "#d8381f"], [cx - 60, "#f2a71b"], [cx, "#1f6b4a"], [cx + 60, "#f2a71b"], [cx + 92, "#d8381f"]].forEach(([x, c], i) => {
      const w = i === 2 ? 26 : 10;
      bands += `<path d="M${f(x - w / 2)},${f(top(x - w / 2))} L${f(x + w / 2)},${f(top(x + w / 2))} L${f(x + w / 2)},${f(bot(x + w / 2))} L${f(x - w / 2)},${f(bot(x - w / 2))}Z" fill="${c}" opacity=".9"/>`;
      if (i === 2) for (let y = cy - 54; y < cy + 60; y += 16) bands += `<path d="M${x},${y} l6,6 -6,6 -6,-6z" fill="#f6dc9a"/>`;
    });
    let rope = "", rings = "", pts = [];
    for (let i = 0; i < 9; i++) { const y = cy - 52 + i * 13; pts.push(`${i % 2 ? R - 10 : L + 10},${y}`); }
    rope = `<polyline points="${pts.join(" ")}" fill="none" stroke="#efdcb0" stroke-width="3.2" stroke-linejoin="round"/>`;
    for (let i = 0; i < 8; i++) { const y = cy - 46 + i * 13; rings += `<ellipse cx="${i % 2 ? R - 40 : L + 40}" cy="${y}" rx="5" ry="7" fill="none" stroke="url(#g-brass)" stroke-width="3"/>`; }
    return `<g class="dhol">
      <ellipse cx="${cx}" cy="${cy + 86}" rx="200" ry="22" fill="#000" opacity=".35"/>
      <path d="M${L},${cy - 62} C${cx - 60},${cy - 82} ${cx + 60},${cy - 82} ${R},${cy - 62} L${R},${cy + 62} C${cx + 60},${cy + 82} ${cx - 60},${cy + 82} ${L},${cy + 62}Z" fill="url(#g-wood)"/>
      ${bands}
      <path d="M${L},${cy - 62} C${cx - 60},${cy - 82} ${cx + 60},${cy - 82} ${R},${cy - 62}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="5"/>
      ${rope}${rings}
      <ellipse cx="${L}" cy="${cy}" rx="22" ry="66" fill="#3d1d0a"/><ellipse cx="${L}" cy="${cy}" rx="16" ry="60" fill="#d9c49a"/>
      <ellipse cx="${R}" cy="${cy}" rx="26" ry="66" fill="#3d1d0a"/><ellipse cx="${R}" cy="${cy}" rx="21" ry="60" fill="#ead9b5"/><ellipse cx="${R}" cy="${cy}" rx="21" ry="60" fill="none" stroke="#a9741f" stroke-width="3"/><ellipse cx="${R + 1}" cy="${cy}" rx="8" ry="22" fill="#2a1a10" opacity=".85"/>
      <ellipse class="hit" cx="${R}" cy="${cy}" rx="21" ry="60" fill="#fff6d0" opacity="0"/>
    </g>`;
  }
  function stick(x1, y1, x2, y2, cls) {
    return `<g class="${cls}" style="transform-origin:${x1}px ${y1}px"><path d="M${x1},${y1} L${x2},${y2}" stroke="#7a4318" stroke-width="7" stroke-linecap="round"/><path d="M${x1},${y1} L${f(x1 + (x2 - x1) * 0.25)},${f(y1 + (y2 - y1) * 0.25)}" stroke="#d8381f" stroke-width="9" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="8" fill="#a9541f"/></g>`;
  }
  const dholki = {
    id: "dholki", light: "#ffb347", beam: "rgba(255,170,80,.25)",
    bd: () => {
      let phul = "";
      for (let x = 210; x < 1000; x += 36) phul += `<path d="M${x},96 l18,-18 18,18 -18,18z" fill="${(x / 36) % 3 < 1 ? "#f2a71b" : (x / 36) % 3 < 2 ? "#e0307a" : "#2e8b57"}"/><path d="M${x + 9},96 l9,-9 9,9 -9,9z" fill="#5e0f1f"/>`;
      let lights = "";
      for (let i = 0; i <= 30; i++) { const t = i / 30, x = 160 + t * 880, y = 150 + Math.sin(t * Math.PI) * 70; lights += `<circle class="twinkle" style="animation-delay:${f(i * 0.13)}s" cx="${f(x)}" cy="${f(y)}" r="4" fill="#ffd27a"/>`; }
      return `<defs><linearGradient id="dh-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0812"/><stop offset="1" stop-color="#6b1a1e"/></linearGradient>
        <radialGradient id="dh-arch" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#ffc066"/><stop offset=".55" stop-color="#c2561f"/><stop offset="1" stop-color="#4a0c18"/></radialGradient></defs>
        <rect width="1200" height="800" fill="url(#dh-wall)"/><rect width="1200" height="800" fill="url(#p-damask)"/>
        <path d="${A.archPath(450, 170, 300, 470)}" fill="url(#g-copper)"/><path d="${A.archPath(466, 186, 268, 454)}" fill="url(#dh-arch)" class="pulse-slow"/>
        <path d="${A.archPath(250, 270, 170, 370)}" fill="url(#g-copper)"/><path d="${A.archPath(262, 282, 146, 358)}" fill="#2a0610"/><path d="${A.archPath(262, 282, 146, 358)}" fill="url(#p-jaali)"/>
        <path d="${A.archPath(780, 270, 170, 370)}" fill="url(#g-copper)"/><path d="${A.archPath(792, 282, 146, 358)}" fill="#2a0610"/><path d="${A.archPath(792, 282, 146, 358)}" fill="url(#p-jaali)"/>
        <path d="M180,60 Q600,150 1020,60 L1020,120 Q600,210 180,120Z" fill="#7a1428"/>
        <clipPath id="dh-band"><path d="M180,60 Q600,150 1020,60 L1020,120 Q600,210 180,120Z"/></clipPath>
        <g clip-path="url(#dh-band)" transform="translate(0 20)">${phul}</g>
        <path d="M180,60 Q600,150 1020,60 M180,120 Q600,210 1020,120" fill="none" stroke="#f2a71b" stroke-width="3"/>
        ${lights}`;
    },
    wings: () => sideFlats("#3d1d0a", "url(#g-copper)", `
      ${[60, 130].map((x) => `<rect x="${x}" y="60" width="22" height="740" fill="url(#g-wood)"/><circle cx="${x + 11}" cy="${200}" r="9" fill="url(#g-brass)"/>`).join("")}
      ${[1050, 1120].map((x) => `<rect x="${x}" y="60" width="22" height="740" fill="url(#g-wood)"/><circle cx="${x + 11}" cy="${200}" r="9" fill="url(#g-brass)"/>`).join("")}`),
    mid: () => {
      let laris = "";
      [300, 360, 420, 480, 720, 780, 840, 900].forEach((x, i) => { laris += A.lari(x, 0, 150 + ((i * 53) % 130), { dur: 3.5 + (i % 3), delay: -i * 0.4 }); });
      return `${laris}
        ${A.tassel(540, 0, 120, "#e0307a", "swing", 0.1)}${A.tassel(660, 0, 120, "#2e8b57", "swing", 0.7)}
        <path d="M270,560 H930 V640 H270Z" fill="#4a0c18"/><path d="M270,560 H930" stroke="url(#g-copper)" stroke-width="6"/>
        ${A.bolster(330, 572, 120, 44, "#7a1428")}${A.bolster(870, 572, 120, 44, "#7a1428")}
        ${A.cushion(280, 600, 210, 52, "#a8572f", "#f2a71b", "#f2a71b")}${A.cushion(710, 600, 210, 52, "#a8572f", "#f2a71b", "#f2a71b")}`;
    },
    front: () => `<ellipse cx="600" cy="694" rx="250" ry="34" fill="#5e0f1f"/><ellipse cx="600" cy="694" rx="236" ry="28" fill="none" stroke="#f2a71b" stroke-width="3" stroke-dasharray="10 6"/>
      ${dhol(600, 600)}
      ${stick(690, 436, 744, 548, "stick s1")}${stick(500, 440, 466, 556, "stick s2")}
      ${A.bangles(388, 712, ["#d8381f", "#f2a71b", "#2e8b57", "#e0307a", "#f6dc9a"], 9, 26)}
      ${A.bangles(812, 712, ["#f6dc9a", "#e0307a", "#2a8fb5", "#d8381f"], 8, 24)}
      ${A.diya(330, 760, 1, 0)}${A.diya(450, 772, 0.9, 0.4)}${A.diya(750, 772, 0.9, 0.8)}${A.diya(870, 760, 1, 1.2)}
      ${petals(12, 77, ["#f39a12", "#d8381f", "#ffcc3d"])}`
  };

  /* ================= ACT II · MAYUN ================= */
  const mayun = {
    id: "mayun", light: "#ffd54a", beam: "rgba(255,226,120,.28)",
    bd: () => {
      const r = A.rng(8); let trees = "";
      [[90, 380], [250, 330], [960, 330], [1120, 390], [420, 420], [800, 420]].forEach(([x, y], i) => {
        trees += `<rect x="${x - 8}" y="${y}" width="16" height="${640 - y}" fill="#5a3a12"/>`;
        for (let k = 0; k < 7; k++) trees += `<circle cx="${f(x + (r() - 0.5) * 120)}" cy="${f(y - r() * 90)}" r="${f(44 + r() * 30)}" fill="${["#6f8f2a", "#88a431", "#5c7a24"][k % 3]}" opacity=".95"/>`;
      });
      let hedgeF = ""; for (let x = 0; x < 1200; x += 22) hedgeF += `<circle cx="${x}" cy="${560 + (x % 3) * 8}" r="5" fill="${x % 44 ? "#ffd23d" : "#fff3c4"}"/>`;
      return `<defs><linearGradient id="my-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe8a3"/><stop offset=".6" stop-color="#f7c843"/><stop offset="1" stop-color="#e09a12"/></linearGradient></defs>
        <rect width="1200" height="800" fill="url(#my-sky)"/>
        <circle cx="600" cy="300" r="230" fill="url(#g-glow)" class="pulse-slow"/>
        ${trees}<path d="M0,540 Q300,500 600,540 T1200,540 V640 H0Z" fill="#3f6b2a"/>${hedgeF}`;
    },
    wings: () => {
      const banana = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0,0 C40,-60 120,-90 220,-80 C140,-50 70,-20 0,0Z" fill="#3f7a2a"/><path d="M0,0 C70,-40 140,-70 220,-80" stroke="#a7c957" stroke-width="3" fill="none"/></g>`;
      return `${banana(0, 700, -60, 1.6)}${banana(20, 500, -30, 1.3)}${banana(-20, 300, -10, 1.2)}${banana(1200, 700, -120, 1.6)}<g transform="translate(1200 0) scale(-1 1)">${banana(20, 500, -30, 1.3)}${banana(-20, 300, -10, 1.2)}</g>`;
    },
    mid: () => {
      let scal = "", tass = "", laris = "";
      for (let x = 300; x < 900; x += 40) { scal += `<path d="M${x},250 a20,22 0 0 0 40,0" fill="#e8a80f" stroke="#2e7d32" stroke-width="3"/>`; tass += A.tassel(x + 20, 270, 22, "#2e7d32", "swing", (x % 7) * 0.2); }
      [330, 400, 470, 730, 800, 870].forEach((x, i) => { laris += A.lari(x, 262, 360 + ((i * 41) % 90), { dur: 4 + (i % 2), delay: -i * 0.6, colors: ["#f39a12", "#ffcc3d"] }); });
      return `<g class="canopy" style="transform-origin:600px 80px">
          <path d="M300,250 L330,190 Q600,70 870,190 L900,250Z" fill="#ffcf2e"/>
          ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${600 + (i - 2.5) * 100},${250} Q${600 + (i - 2.5) * 40},${110} 600,84" stroke="#e09a12" stroke-width="12" fill="none" opacity=".6"/>`).join("")}
          <path d="M300,250 L330,190 Q600,70 870,190 L900,250Z" fill="none" stroke="#2e7d32" stroke-width="4"/>
          ${scal}${tass}<circle cx="600" cy="82" r="12" fill="url(#g-brass)"/>
        </g>
        ${[318, 882].map((x) => `<rect x="${x - 8}" y="240" width="16" height="430" fill="url(#g-brass-h)"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => A.marigold(x, 270 + k * 50, 9)).join("")}`).join("")}
        ${laris}
        <g class="swing-seat" style="transform-origin:600px 250px">
          <line x1="540" y1="250" x2="530" y2="520" stroke="#7a4a14" stroke-width="4"/><line x1="660" y1="250" x2="670" y2="520" stroke="#7a4a14" stroke-width="4"/>
          ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => A.marigold(540 - k, 266 + k * 26, 8) + A.marigold(660 + k, 266 + k * 26, 8)).join("")}
          <rect x="500" y="516" width="200" height="20" rx="6" fill="url(#g-wood)"/><rect x="510" y="496" width="180" height="24" rx="12" fill="#ffd23d"/><rect x="520" y="502" width="160" height="12" rx="6" fill="none" stroke="#2e7d32" stroke-width="2" stroke-dasharray="4 3"/>
          ${A.garland(500, 530, 700, 530, 10, 10, ["#f39a12", "#fff3c4"], 7)}
        </g>`;
    },
    front: () => {
      const bloomPot = (x, seed) => { const r = A.rng(seed); let fl = ""; for (let i = 0; i < 7; i++) fl += A.flower(x + (r() - 0.5) * 80, 590 - r() * 70, 16 + r() * 8, ["#ffcc3d", "#f39a12", "#fff3c4"][i % 3], "#b85d07", 8, "bloom", `animation-delay:${f(0.3 + i * 0.35)}s`); return `<path d="M${x - 40},700 L${x + 40},700 L${x + 52},630 L${x - 52},630Z" fill="url(#g-copper)"/><rect x="${x - 56}" y="622" width="112" height="12" rx="4" fill="url(#g-brass)"/>${A.leaf(x - 20, 630, 50, -120)}${A.leaf(x + 20, 630, 50, -60)}${A.leaf(x, 630, 44, -90, "#5c7a24")}${fl}`; };
      const bowl = (x, y) => `<path d="M${x - 34},${y} Q${x},${y + 40} ${x + 34},${y}Z" fill="url(#g-brass)"/><ellipse cx="${x}" cy="${y}" rx="34" ry="8" fill="#8a6326"/><path d="M${x - 28},${y} Q${x},${y - 22} ${x + 28},${y}Z" fill="#f2b01e"/><path d="M${x - 14},${y - 6} q6,-6 14,-2" stroke="#ffe08a" stroke-width="3" fill="none"/>`;
      const gajra = (x, y) => { let s = ""; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; s += `<circle cx="${f(x + Math.cos(a) * 22)}" cy="${f(y + Math.sin(a) * 8)}" r="4.6" fill="#fffaf0" stroke="#e6dccb"/>`; } return s; };
      return `<rect x="470" y="690" width="260" height="22" fill="url(#g-wood)"/><rect x="484" y="712" width="14" height="40" fill="#5a2e12"/><rect x="702" y="712" width="14" height="40" fill="#5a2e12"/>
        <ellipse cx="600" cy="684" rx="170" ry="34" fill="url(#g-brass)"/><ellipse cx="600" cy="680" rx="150" ry="26" fill="#c99a4b"/><ellipse cx="600" cy="680" rx="150" ry="26" fill="none" stroke="#fff3c4" stroke-opacity=".5" stroke-width="2"/>
        <g class="glint"><ellipse cx="560" cy="668" rx="40" ry="5" fill="#fff" opacity=".5"/></g>
        ${bowl(530, 676)}${bowl(668, 676)}${gajra(600, 690)}${A.diya(600, 676, 0.75, 0.3)}
        ${[[470, 676], [736, 690], [500, 698], [700, 664]].map(([x, y]) => A.flower(x, y, 9, "#d8381f", "#ffcc3d", 6)).join("")}
        ${bloomPot(340, 3)}${bloomPot(860, 4)}
        ${A.cushion(250, 724, 180, 46, "#ffd23d", "#2e7d32", "#2e7d32")}${A.cushion(770, 724, 180, 46, "#ffd23d", "#2e7d32", "#2e7d32")}
        ${petals(16, 31, ["#ffcc3d", "#f39a12", "#fff3c4"], "fall")}`;
    }
  };

  /* ================= ACT III · MEHNDI ================= */
  function feather(cx, cy, a, len) {
    const rad = (a * Math.PI) / 180, ex = cx + Math.cos(rad) * len, ey = cy + Math.sin(rad) * len;
    return `<line x1="${cx}" y1="${cy}" x2="${f(ex)}" y2="${f(ey)}" stroke="#7fbf6a" stroke-width="2" opacity=".7"/>
      <g transform="translate(${f(ex)} ${f(ey)}) rotate(${a + 90})"><ellipse rx="34" ry="50" fill="#0f6b5c"/><ellipse rx="27" ry="40" fill="#1fa37a"/><ellipse ry="28" rx="19" cy="4" fill="#d9b36c"/><ellipse ry="22" rx="14" cy="6" fill="#0e8fa8"/><ellipse ry="13" rx="9" cy="8" fill="#1a1f6e"/></g>`;
  }
  function mandala(cx, cy, R, cls) {
    let p = "";
    for (let i = 0; i < 12; i++) p += `<path pathLength="1" d="M${cx},${cy - R * 0.35} C${f(cx + R * 0.22)},${f(cy - R * 0.6)} ${f(cx + R * 0.12)},${f(cy - R * 0.95)} ${cx},${cy - R} C${f(cx - R * 0.12)},${f(cy - R * 0.95)} ${f(cx - R * 0.22)},${f(cy - R * 0.6)} ${cx},${cy - R * 0.35}" transform="rotate(${i * 30} ${cx} ${cy})"/>`;
    for (let i = 0; i < 24; i++) p += `<path pathLength="1" d="M${cx},${cy - R * 1.04} q5,-10 0,-18 q-5,8 0,18" transform="rotate(${i * 15} ${cx} ${cy})"/>`;
    return `<g class="${cls}" fill="none" stroke="#f0b35a" stroke-width="2.4" stroke-linecap="round">
      <circle pathLength="1" cx="${cx}" cy="${cy}" r="${f(R * 0.3)}"/><circle pathLength="1" cx="${cx}" cy="${cy}" r="${f(R * 0.18)}"/><circle pathLength="1" cx="${cx}" cy="${cy}" r="${f(R * 1.02)}"/>${p}
      <path pathLength="1" d="M${cx - R * 0.1},${cy} a${R * 0.1},${R * 0.1} 0 1 0 ${R * 0.2},0 a${R * 0.1},${R * 0.1} 0 1 0 ${-R * 0.2},0"/></g>`;
  }
  function umbrella(cx, cy, R, colors, delay) {
    let segs = "";
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a1 = (i / n) * Math.PI * 2, a2 = ((i + 1) / n) * Math.PI * 2;
      segs += `<path d="M0,0 L${f(Math.cos(a1) * R)},${f(Math.sin(a1) * R)} A${R},${R} 0 0 1 ${f(Math.cos(a2) * R)},${f(Math.sin(a2) * R)}Z" fill="${colors[i % colors.length]}"/>`;
      const am = (a1 + a2) / 2;
      segs += `<circle cx="${f(Math.cos(am) * R * 0.7)}" cy="${f(Math.sin(am) * R * 0.7)}" r="${f(R * 0.06)}" fill="#f6dc9a"/>`;
    }
    let fringe = "";
    for (let i = 0; i < 16; i++) { const a = Math.PI * (i / 15); const x = cx - Math.cos(a) * R, y = cy + Math.sin(a) * R * 0.42; fringe += A.tassel(f(x), f(y), 26, colors[i % colors.length], "swing", i * 0.15); }
    return `<line x1="${cx}" y1="-10" x2="${cx}" y2="${cy}" stroke="#d9b36c" stroke-width="2"/>
      <g transform="translate(${cx} ${cy}) scale(1 .42)"><circle r="${R + 6}" fill="url(#g-brass)"/><g class="spin" style="animation-delay:${delay}s">${segs}</g><circle r="${R * 0.12}" fill="url(#g-brass)"/></g>${fringe}`;
  }
  const mehndi = {
    id: "mehndi", light: "#2bd3c6", beam: "rgba(240,80,160,.25)",
    bd: () => {
      let fan = "";
      for (let i = 0; i < 15; i++) fan += feather(600, 600, 192 + i * 11.2, 330 + (i % 2) * 26);
      return `<defs><linearGradient id="mh-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03202c"/><stop offset=".7" stop-color="#064a5a"/><stop offset="1" stop-color="#0a5a5a"/></linearGradient></defs>
        <rect width="1200" height="800" fill="url(#mh-wall)"/><rect width="1200" height="800" fill="url(#p-damask)"/>
        <g class="fan-open">${fan}</g>
        <path d="M0,0 C120,60 200,240 250,640 L0,640Z" fill="#a0155a"/><path d="M1200,0 C1080,60 1000,240 950,640 L1200,640Z" fill="#a0155a"/>
        <path d="M0,0 C120,60 200,240 250,640" fill="none" stroke="#f0b35a" stroke-width="4"/><path d="M1200,0 C1080,60 1000,240 950,640" fill="none" stroke="#f0b35a" stroke-width="4"/>
        ${mandala(352, 330, 64, "henna h1")}${mandala(848, 330, 64, "henna h2")}`;
    },
    wings: () => {
      let s = "";
      const cols = ["#e0307a", "#f2a71b", "#1fa37a", "#ff6f61", "#2a8fb5"];
      for (let x = 20; x < 200; x += 30) for (let k = 0; k < 12; k++) s += `<circle cx="${x}" cy="${40 + k * 55}" r="11" fill="${cols[(x / 30 + k) % 5 | 0]}"/>`;
      for (let x = 1010; x < 1200; x += 30) for (let k = 0; k < 12; k++) s += `<circle cx="${x}" cy="${40 + k * 55}" r="11" fill="${cols[(x / 30 + k) % 5 | 0]}"/>`;
      return `<g class="sway-slow" style="transform-origin:100px 0px">${s}</g>`;
    },
    mid: () => `${umbrella(420, 120, 82, ["#e0307a", "#f2a71b", "#1fa37a"], 0)}${umbrella(600, 78, 100, ["#2a8fb5", "#ff6f61", "#f6dc9a"], -2)}${umbrella(780, 120, 82, ["#1fa37a", "#e0307a", "#f2a71b"], -4)}
      ${A.lantern(320, 0, 250, 1, "url(#g-brass)", "#ff9ec7")}${A.lantern(880, 0, 250, 1, "url(#g-brass)", "#9ee7ff")}
      <rect x="440" y="560" width="320" height="40" fill="url(#g-wood)"/><rect x="440" y="556" width="320" height="8" fill="url(#g-brass-h)"/>
      <path d="M460,560 V470 Q600,420 740,470 V560Z" fill="#a0155a"/><path d="M470,556 V476 Q600,432 730,476 V556" fill="none" stroke="#f0b35a" stroke-width="3" stroke-dasharray="6 4"/>
      ${A.cushion(460, 520, 120, 40, "#1fa37a", "#f6dc9a", "#e0307a")}${A.cushion(620, 520, 120, 40, "#ff6f61", "#f6dc9a", "#1fa37a")}
      ${A.bolster(600, 512, 140, 34, "#f2a71b", "#a0155a")}
      ${A.garland(440, 580, 760, 580, 14, 14, ["#e0307a", "#f2a71b", "#fff3c4"], 7)}`,
    front: () => {
      let platform = "";
      for (let i = 0; i < 16; i++) platform += `<path d="M600,712 L${f(600 + Math.cos((i / 16) * Math.PI * 2) * 250)},${f(712 + Math.sin((i / 16) * Math.PI * 2) * 52)}" stroke="#f0b35a" stroke-opacity=".5" stroke-width="2"/>`;
      const stand = (x, cols) => `<rect x="${x - 4}" y="590" width="8" height="120" fill="url(#g-brass-h)"/><ellipse cx="${x}" cy="712" rx="30" ry="8" fill="url(#g-brass)"/>${A.bangles(x, 690, cols, 14, 20)}`;
      return `<g class="dance-floor"><ellipse cx="600" cy="712" rx="262" ry="56" fill="url(#g-brass)"/><ellipse cx="600" cy="712" rx="252" ry="50" fill="#0a5a5a"/>${platform}
        <ellipse cx="600" cy="712" rx="170" ry="34" fill="none" stroke="#e0307a" stroke-width="5"/><ellipse cx="600" cy="712" rx="90" ry="18" fill="#a0155a"/><ellipse cx="600" cy="712" rx="40" ry="8" fill="#f2a71b"/></g>
        ${stand(372, ["#e0307a", "#f2a71b", "#1fa37a", "#2a8fb5"])}${stand(828, ["#ff6f61", "#f6dc9a", "#1fa37a", "#e0307a"])}
        <ellipse cx="470" cy="762" rx="56" ry="12" fill="url(#g-brass)"/>${[0, 1, 2].map((i) => `<path d="M${450 + i * 18},${758} l8,-46 l8,46z" fill="#6b3818" stroke="#f0b35a" stroke-width="1"/>`).join("")}
        ${A.candle(744, 772, 24, { w: 10, delay: 0.5 })}${A.candle(770, 772, 34, { w: 10, delay: 1.1 })}
        ${petals(10, 55, ["#e0307a", "#f2a71b", "#1fa37a"])}`;
    }
  };

  /* ================= ACT IV · NIKAH ================= */
  const nikah = {
    id: "nikah", light: "#fff3da", beam: "rgba(255,250,235,.35)",
    bd: () => `<defs><linearGradient id="nk-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe4cd"/><stop offset="1" stop-color="#d9c8a6"/></linearGradient>
        <linearGradient id="nk-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf5" stop-opacity=".85"/><stop offset="1" stop-color="#fffdf5" stop-opacity="0"/></linearGradient>
        <radialGradient id="nk-win" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f3e7c8"/></radialGradient></defs>
      <rect width="1200" height="800" fill="url(#nk-wall)"/>
      ${[60, 250, 830, 1020].map((x) => `<rect x="${x}" y="120" width="120" height="420" fill="none" stroke="#c9a96a" stroke-width="2"/><rect x="${x + 12}" y="132" width="96" height="396" fill="none" stroke="#c9a96a" stroke-width=".8"/>`).join("")}
      <path d="${A.archPath(470, 90, 260, 470)}" fill="#c9a96a"/><path d="${A.archPath(482, 102, 236, 458)}" fill="url(#nk-win)"/>
      <path d="M600,102 V560 M482,300 H718 M482,430 H718" stroke="#c9a96a" stroke-width="3"/>
      <g class="rays"><path d="M500,140 L300,800 L520,800 L560,140Z" fill="url(#nk-ray)" opacity=".45"/><path d="M600,120 L560,800 L760,800 L650,120Z" fill="url(#nk-ray)" opacity=".5"/><path d="M690,150 L840,800 L980,800 L720,150Z" fill="url(#nk-ray)" opacity=".35"/></g>
      <rect y="560" width="1200" height="80" fill="#e6d7b8"/><path d="M0,560 H1200" stroke="#c9a96a" stroke-width="3"/>`,
    wings: () => `${[0, 1, 2].map((i) => `<path d="M${-20 + i * 40},0 C${90 + i * 30},200 ${30 + i * 40},500 ${150 + i * 20},800 L-20,800Z" fill="#fbf6ea" opacity="${0.55 - i * 0.1}"/>`).join("")}
      ${[0, 1, 2].map((i) => `<path d="M${1220 - i * 40},0 C${1110 - i * 30},200 ${1170 - i * 40},500 ${1050 - i * 20},800 L1220,800Z" fill="#fbf6ea" opacity="${0.55 - i * 0.1}"/>`).join("")}
      <path d="M0,0 Q600,120 1200,0 V30 Q600,160 0,30Z" fill="#f8f1e3" opacity=".8"/><path d="M0,30 Q600,160 1200,30" fill="none" stroke="#c9a96a" stroke-width="2"/>`,
    mid: () => {
      let roses = "";
      for (let i = 0; i <= 44; i++) {
        const a = Math.PI + (i / 44) * Math.PI, x = 600 + Math.cos(a) * 230, y = 640 + Math.sin(a) * 300;
        roses += A.leaf(x, y, 26, (a * 180) / Math.PI + (i % 2 ? 40 : -40), "#7d8f62");
        roses += `<g class="reveal" style="animation-delay:${f(0.6 + i * 0.04)}s;transform-origin:${f(x)}px ${f(y)}px">${A.rose(x, y, 13 + (i % 3) * 3, i % 4 ? "#fbf7ef" : "#f3dfd6")}</g>`;
      }
      const chair = (x) => `<g><ellipse cx="${x}" cy="520" rx="38" ry="50" fill="url(#g-gold)"/><ellipse cx="${x}" cy="520" rx="30" ry="42" fill="#f6efe2"/><rect x="${x - 40}" y="568" width="80" height="22" rx="8" fill="#f6efe2" stroke="#c9a96a" stroke-width="3"/><path d="M${x - 34},590 l-6,56 M${x + 34},590 l6,56" stroke="#c9a96a" stroke-width="5"/></g>`;
      const hydrangea = (x) => `<rect x="${x - 5}" y="480" width="10" height="170" fill="url(#g-brass-h)"/><ellipse cx="${x}" cy="650" rx="30" ry="7" fill="url(#g-brass)"/>${A.bouquet(x, 470, 1.25, ["#fbf7ef", "#f3e9dc", "#ffffff"], x, "reveal")}`;
      return `<path d="M370,640 A230,300 0 0 1 830,640" fill="none" stroke="#c9a96a" stroke-width="6"/>
        <path d="M410,640 V470 Q600,380 790,470 V640" fill="#fffdf6" opacity=".45"/>
        ${roses}${chair(548)}${chair(652)}
        <rect x="586" y="600" width="28" height="44" fill="#f6efe2" stroke="#c9a96a"/><path d="M590,600 C584,570 616,570 610,600Z" fill="#fff"/>${A.flower(600, 572, 12, "#ffffff", "#e7d3a4", 6)}
        ${hydrangea(316)}${hydrangea(884)}`;
    },
    front: () => `${A.candle(330, 760, 70, { glass: true, delay: 0.2 })}${A.candle(410, 772, 48, { glass: true, delay: 0.9 })}${A.candle(790, 772, 48, { glass: true, delay: 0.5 })}${A.candle(870, 760, 70, { glass: true, delay: 1.3 })}
      ${[[480, 760], [720, 760], [560, 780], [640, 780]].map(([x, y], i) => `<g class="reveal" style="animation-delay:${1.6 + i * 0.25}s;transform-origin:${x}px ${y}px">${A.flower(x, y, 16, "#ffffff", "#e7d3a4", 6)}${A.leaf(x - 10, y + 6, 24, 160, "#7d8f62")}${A.leaf(x + 10, y + 6, 24, 20, "#7d8f62")}</g>`).join("")}
      <g class="sheer sheer-l"><path d="M-40,0 H620 C560,260 640,520 600,820 H-40Z" fill="#fffdf6" opacity=".82"/><path d="M80,0 C60,300 140,560 100,820 M240,0 C220,300 300,560 260,820 M420,0 C400,300 480,560 440,820" stroke="#e6d7b8" stroke-width="3" fill="none"/></g>
      <g class="sheer sheer-r"><path d="M1240,0 H580 C640,260 560,520 600,820 H1240Z" fill="#fffdf6" opacity=".82"/><path d="M1120,0 C1140,300 1060,560 1100,820 M960,0 C980,300 900,560 940,820 M780,0 C800,300 720,560 760,820" stroke="#e6d7b8" stroke-width="3" fill="none"/></g>`
  };

  /* ================= ACT V · BARAAT ================= */
  function person(x, base, opts = {}) {
    const { item = "", c = "url(#g-gold)", turban = "#d8381f", s = 1, phase = 0 } = opts;
    const S = (n) => f(n * s);
    let it = "";
    if (item === "dhol") it = `<g><rect x="${f(x - 28 * s)}" y="${f(base - 96 * s)}" width="${S(56)}" height="${S(40)}" rx="${S(6)}" fill="#a8572f"/><ellipse cx="${f(x - 28 * s)}" cy="${f(base - 76 * s)}" rx="${S(7)}" ry="${S(20)}" fill="#ead9b5"/><ellipse cx="${f(x + 28 * s)}" cy="${f(base - 76 * s)}" rx="${S(7)}" ry="${S(20)}" fill="#ead9b5"/><path d="M${f(x - 20 * s)},${f(base - 92 * s)} l${S(40)},${S(32)} M${f(x + 20 * s)},${f(base - 92 * s)} l${S(-40)},${S(32)}" stroke="#f6dc9a" stroke-width="${S(2)}"/><g class="beat" style="transform-origin:${f(x + 26 * s)}px ${f(base - 110 * s)}px"><line x1="${f(x + 26 * s)}" y1="${f(base - 110 * s)}" x2="${f(x + 46 * s)}" y2="${f(base - 82 * s)}" stroke="#3d1d0a" stroke-width="${S(4)}" stroke-linecap="round"/></g></g>`;
    if (item === "torch") it = `<g><line x1="${f(x + 22 * s)}" y1="${f(base - 60 * s)}" x2="${f(x + 26 * s)}" y2="${f(base - 190 * s)}" stroke="#6b3818" stroke-width="${S(5)}"/><path d="M${f(x + 16 * s)},${f(base - 190 * s)} h${S(20)} l${S(-4)},${S(12)} h${S(-12)}z" fill="url(#g-brass)"/>${A.glow(x + 26 * s, base - 206 * s, 46 * s, "glow pulse")}${A.flame(x + 26 * s, base - 190 * s, 1.8 * s)}</g>`;
    if (item === "petals") it = `<g><path d="M${f(x + 14 * s)},${f(base - 110 * s)} q${S(20)},${S(-6)} ${S(34)},${S(4)} l${S(-6)},${S(14)} h${S(-24)}z" fill="url(#g-brass)"/>${[0, 1, 2, 3].map((i) => `<circle class="toss" style="animation-delay:${i * 0.3}s" cx="${f(x + (30 + i * 6) * s)}" cy="${f(base - 118 * s)}" r="${S(4)}" fill="${["#d8381f", "#f2a71b", "#fff3c4", "#e0307a"][i]}"/>`).join("")}</g>`;
    return `<g class="walker" style="animation-delay:${phase}s">
      <path d="M${f(x - 9 * s)},${f(base - 40 * s)} l${S(-3)},${S(40)} h${S(9)} l${S(3)},${S(-40)}z M${f(x + 3 * s)},${f(base - 40 * s)} l${S(3)},${S(40)} h${S(9)} l${S(-3)},${S(-40)}z" fill="#3d1d0a"/>
      <path d="M${f(x - 20 * s)},${f(base - 128 * s)} L${f(x + 20 * s)},${f(base - 128 * s)} L${f(x + 32 * s)},${f(base - 40 * s)} L${f(x - 32 * s)},${f(base - 40 * s)}Z" fill="${c}"/>
      <path d="M${x},${f(base - 128 * s)} V${f(base - 42 * s)}" stroke="#5e0f1f" stroke-width="${S(2)}" stroke-dasharray="${S(3)} ${S(5)}"/>
      <path d="M${f(x - 20 * s)},${f(base - 124 * s)} q${S(-14)},${S(30)} ${S(-6)},${S(56)} M${f(x + 20 * s)},${f(base - 124 * s)} q${S(10)},${S(30)} ${S(4)},${S(56)}" stroke="${c}" stroke-width="${S(9)}" fill="none" stroke-linecap="round"/>
      <circle cx="${x}" cy="${f(base - 142 * s)}" r="${S(13)}" fill="#c98a5a"/>
      <path d="M${f(x - 15 * s)},${f(base - 146 * s)} Q${x},${f(base - 176 * s)} ${f(x + 15 * s)},${f(base - 146 * s)}Z" fill="${turban}"/><path d="M${f(x + 6 * s)},${f(base - 162 * s)} q${S(10)},${S(-14)} ${S(18)},${S(-4)}" stroke="${turban}" stroke-width="${S(4)}" fill="none"/>
      ${it}</g>`;
  }
  function groomOnHorse(x, base, s = 1) {
    const T = (px, py) => `${f(x + px * s)},${f(base - (176 - py) * s)}`;
    const body = `M${T(40, 75)} C${T(40, 58)} ${T(60, 52)} ${T(90, 55)} L${T(140, 55)} C${T(150, 50)} ${T(160, 38)} ${T(170, 18)} C${T(174, 10)} ${T(182, 6)} ${T(188, 10)} L${T(196, 16)} C${T(204, 24)} ${T(212, 34)} ${T(216, 44)} C${T(218, 50)} ${T(212, 54)} ${T(206, 50)} L${T(194, 42)} C${T(188, 52)} ${T(180, 64)} ${T(172, 80)} C${T(168, 92)} ${T(164, 100)} ${T(160, 108)} L${T(162, 140)} L${T(158, 176)} L${T(150, 176)} L${T(152, 140)} L${T(146, 110)} L${T(130, 112)} L${T(100, 112)} L${T(70, 110)} L${T(66, 140)} L${T(68, 176)} L${T(60, 176)} L${T(58, 140)} L${T(52, 112)} C${T(46, 106)} ${T(42, 96)} ${T(40, 85)} Z`;
    const legs2 = `M${T(80, 110)} L${T(84, 176)} L${T(91, 176)} L${T(90, 110)}Z M${T(132, 110)} L${T(138, 176)} L${T(145, 176)} L${T(140, 110)}Z`;
    const tail = `M${T(42, 72)} C${T(20, 80)} ${T(14, 110)} ${T(20, 140)} C${T(26, 120)} ${T(30, 100)} ${T(44, 86)} Z`;
    let sehra = "";
    for (let i = 0; i < 7; i++) sehra += `<line x1="${f(x + (96 + i * 4) * s)}" y1="${f(base - (176 - -6) * s)}" x2="${f(x + (96 + i * 4) * s)}" y2="${f(base - (176 - 22) * s)}" stroke="#fff3c4" stroke-width="${f(1.6 * s)}" stroke-dasharray="${f(2 * s)} ${f(2 * s)}"/>`;
    return `<g class="walker horse" style="animation-delay:.2s">
      <path d="${tail}" fill="#e9dcc0"/><path d="${legs2}" fill="#d9ccb0"/><path d="${body}" fill="#f4ead5" stroke="#b09a72" stroke-width="${f(1.2 * s)}"/>
      <path d="M${T(178, 4)} l${f(2 * s)},${f(-14 * s)} l${f(6 * s)},${f(12 * s)}z" fill="#f4ead5"/>
      <path d="M${T(184, 2)} q${f(-4 * s)},${f(-26 * s)} ${f(10 * s)},${f(-36 * s)} q${f(-2 * s)},${f(16 * s)} ${f(-4 * s)},${f(34 * s)}z" fill="#d8381f"/>
      <path d="M${T(176, 22)} L${T(200, 46)}" stroke="#d8381f" stroke-width="${f(4 * s)}"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${f(x + (150 + i * 5) * s)}" cy="${f(base - (176 - (40 + i * 7)) * s)}" r="${f(4 * s)}" fill="${i % 2 ? "#f2a71b" : "#d8381f"}"/>`).join("")}
      <path d="M${T(70, 52)} H${T(140, 52).split(",")[0]} V${f(base - (176 - 96) * s)} H${f(x + 70 * s)}Z" fill="#7a1428"/>
      <path d="M${T(70, 96)} H${f(x + 140 * s)}" stroke="url(#g-gold)" stroke-width="${f(5 * s)}" stroke-dasharray="${f(4 * s)} ${f(3 * s)}"/>
      <path d="M${T(88, 52)} L${T(84, 0)} L${T(112, 0)} L${T(120, 52)}Z" fill="#f4ead5" stroke="#c9a96a"/>
      <path d="M${T(84, 10)} L${T(112, 10)}" stroke="url(#g-gold)" stroke-width="${f(3 * s)}"/>
      <circle cx="${f(x + 100 * s)}" cy="${f(base - (176 - -12) * s)}" r="${f(12 * s)}" fill="#c98a5a"/>
      <path d="M${T(86, -14)} Q${T(100, -44)} ${T(114, -14)}Z" fill="#d8381f"/><path d="M${T(100, -36)} q${f(4 * s)},${f(-18 * s)} ${f(14 * s)},${f(-20 * s)}" stroke="url(#g-gold)" stroke-width="${f(3 * s)}" fill="none"/>
      ${sehra}
      <path d="M${T(116, 18)} l${f(30 * s)},${f(10 * s)}" stroke="#f4ead5" stroke-width="${f(6 * s)}" stroke-linecap="round"/>
    </g>`;
  }
  const baraat = {
    id: "baraat", light: "#ff6a3d", beam: "rgba(255,190,120,.3)",
    bd: () => {
      let bulbs = "";
      for (let i = 0; i <= 26; i++) {
        const t = i / 26, a = Math.PI + t * Math.PI;
        const x = 600 + Math.cos(a) * 140, y = 330 + Math.sin(a) * 150 * (t < 0.5 ? 1 : 1);
        bulbs += `<circle class="chase" style="--d:${i % 3}" cx="${f(x)}" cy="${f(y)}" r="5"/>`;
      }
      for (let y = 340; y < 640; y += 22) bulbs += `<circle class="chase" style="--d:${(y / 22) % 3 | 0}" cx="460" cy="${y}" r="5"/><circle class="chase" style="--d:${(y / 22) % 3 | 0}" cx="740" cy="${y}" r="5"/>`;
      const chhatri = (x, y, s) => `<rect x="${x - 26 * s}" y="${y}" width="${52 * s}" height="${8 * s}" fill="url(#g-brass)"/><rect x="${x - 22 * s}" y="${y + 8 * s}" width="${6 * s}" height="${34 * s}" fill="url(#g-brass)"/><rect x="${x + 16 * s}" y="${y + 8 * s}" width="${6 * s}" height="${34 * s}" fill="url(#g-brass)"/><path d="${A.onionDome(x, y, 50 * s, 44 * s)}" fill="url(#g-gold)"/>`;
      return `<defs><linearGradient id="br-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e0309"/><stop offset=".6" stop-color="#5e0f1f"/><stop offset="1" stop-color="#8a1a14"/></linearGradient>
          <radialGradient id="br-gate" cx=".5" cy=".85" r=".8"><stop offset="0" stop-color="#fff1c1"/><stop offset=".35" stop-color="#ff9a3d"/><stop offset=".8" stop-color="#a0211a"/><stop offset="1" stop-color="#3a0610"/></radialGradient></defs>
        <rect width="1200" height="800" fill="url(#br-wall)"/>${stars(60, 99, 220, 1200, 0.6)}
        <rect x="370" y="150" width="460" height="490" fill="#7a1428"/><rect x="370" y="150" width="460" height="490" fill="url(#p-damask)"/>
        <rect x="370" y="150" width="460" height="490" fill="none" stroke="url(#g-gold)" stroke-width="10"/><rect x="390" y="170" width="420" height="470" fill="none" stroke="#f6dc9a" stroke-width="2" stroke-dasharray="10 6"/>
        ${chhatri(420, 100, 1)}${chhatri(600, 80, 1.5)}${chhatri(780, 100, 1)}
        <path d="${A.archPath(450, 180, 300, 460, 0.4)}" fill="url(#g-gold)"/><path d="${A.archPath(468, 198, 264, 442, 0.4)}" fill="url(#br-gate)" class="pulse-slow"/>
        <path d="M600,640 L560,420 H640Z" fill="#fff3c4" opacity=".25"/>
        ${bulbs}`;
    },
    wings: () => sideFlats("#8a1a14", "url(#g-gold)", `
      <path d="M0,0 C80,120 160,300 200,640 L0,640Z" fill="#a0211a"/><path d="M1200,0 C1120,120 1040,300 1000,640 L1200,640Z" fill="#a0211a"/>
      <path d="M0,0 C80,120 160,300 200,640 M1200,0 C1120,120 1040,300 1000,640" stroke="url(#g-gold)" stroke-width="8" fill="none"/>
      ${A.lantern(110, 0, 300, 1.2)}${A.lantern(1090, 0, 300, 1.2)}`),
    mid: () => {
      let swags = "";
      [[180, 420], [420, 780], [780, 1020]].forEach(([a, b], i) => {
        swags += `<path d="M${a},0 Q${(a + b) / 2},${150 + i % 2 * 20} ${b},0Z" fill="#a0211a"/><path d="M${a},0 Q${(a + b) / 2},${150 + i % 2 * 20} ${b},0" fill="none" stroke="url(#g-gold)" stroke-width="6"/>`;
        swags += A.garland(a + 10, 10, b - 10, 10, 60 + (i % 2) * 10, 16, ["#d8381f", "#f2a71b", "#fff3c4"], 7);
      });
      let path = "", edge = "";
      for (let i = 0; i < 9; i++) {
        const t = i / 8, y = 650 + t * 150, hw = 60 + t * 120;
        edge += A.flower(600 - hw - 10, y, 10 + t * 8, "#d8381f", "#ffcc3d", 7) + A.flower(600 + hw + 10, y, 10 + t * 8, "#d8381f", "#ffcc3d", 7);
      }
      for (let i = 0; i < 4; i++) path += `<ellipse class="pool" style="--i:${i}" cx="600" cy="${670 + i * 38}" rx="${70 + i * 30}" ry="${10 + i * 4}" fill="url(#g-glow)"/>`;
      const throne = `<path d="M520,560 V470 Q600,410 680,470 V560Z" fill="url(#g-gold)"/><path d="M532,560 V478 Q600,428 668,478 V560Z" fill="#7a1428"/><rect x="510" y="550" width="180" height="30" rx="10" fill="#a0211a" stroke="url(#g-gold)" stroke-width="3"/><rect x="500" y="530" width="24" height="60" rx="8" fill="url(#g-gold)"/><rect x="676" y="530" width="24" height="60" rx="8" fill="url(#g-gold)"/><path d="M490,590 H710 V612 H490Z" fill="url(#g-brass)"/>`;
      return `${swags}${A.chandelier(400, 160, 0.72, { bulbs: 12, drop: 160 })}${A.chandelier(800, 160, 0.72, { bulbs: 12, drop: 160 })}
        ${throne}${A.bouquet(470, 560, 1.1, ["#d8381f", "#fff3c4", "#f2a71b"], 12)}${A.bouquet(730, 560, 1.1, ["#d8381f", "#fff3c4", "#f2a71b"], 13)}
        <path d="M540,640 L660,640 L780,800 L420,800Z" fill="#a0211a"/><path d="M552,640 L648,640 L760,800 L440,800Z" fill="#c22a1c"/>
        ${path}${edge}`;
    },
    front: () => `<g class="red-curtain rc-l"><path d="M-20,0 H640 C600,240 660,560 600,820 H-20Z" fill="url(#g-velvet)"/><path d="M100,0 V820 M260,0 V820 M420,0 V820" stroke="#2e0610" stroke-width="10" opacity=".5"/><path d="M-20,790 H620" stroke="url(#g-gold)" stroke-width="16"/></g>
      <g class="red-curtain rc-r"><path d="M1220,0 H560 C600,240 540,560 600,820 H1220Z" fill="url(#g-velvet)"/><path d="M1100,0 V820 M940,0 V820 M780,0 V820" stroke="#2e0610" stroke-width="10" opacity=".5"/><path d="M1220,790 H580" stroke="url(#g-gold)" stroke-width="16"/></g>
      <g class="procession">
        ${person(380, 784, { item: "petals", turban: "#f2a71b", s: 1, phase: 0.1 })}
        ${person(470, 784, { item: "torch", turban: "#d8381f", s: 1.02, phase: 0.35 })}
        ${groomOnHorse(500, 790, 1.05)}
        ${person(760, 784, { item: "torch", turban: "#f2a71b", s: 1.02, phase: 0.2 })}
        ${person(850, 784, { item: "dhol", turban: "#d8381f", s: 1.05, phase: 0 })}
      </g>
      <line x1="160" y1="792" x2="1040" y2="792" stroke="url(#g-brass-h)" stroke-width="4" opacity=".8"/>
      <g class="burst">${[...Array(18)].map((_, i) => `<line x1="600" y1="360" x2="${f(600 + Math.cos(i / 18 * Math.PI * 2) * 300)}" y2="${f(360 + Math.sin(i / 18 * Math.PI * 2) * 300)}" stroke="#ffe7a3" stroke-width="3" stroke-dasharray="4 18"/>`).join("")}</g>`
  };

  /* ================= ACT VI · WALIMA ================= */
  function walimaTable(id) {
    return `<g class="wt" data-t="${id}">
      <ellipse cx="0" cy="58" rx="76" ry="12" fill="#000" opacity=".3"/>
      <path d="M-70,0 C-74,30 -78,48 -74,58 H74 C78,48 74,30 70,0Z" fill="#f4ead5"/><path d="M-70,0 C-74,30 -78,48 -74,58 M70,0 C74,30 78,48 74,58" stroke="#d9bf8a" stroke-width="2" fill="none"/>
      <path d="M-40,2 C-42,30 -44,46 -42,58 M0,4 V58 M40,2 C42,30 44,46 42,58" stroke="#e5d6b4" stroke-width="2"/>
      <ellipse cx="0" cy="0" rx="70" ry="15" fill="#fffaf0"/><ellipse cx="0" cy="0" rx="70" ry="15" fill="none" stroke="#d9bf8a" stroke-width="2"/>
      <path d="M-4,0 L-8,-70 H8 L4,0Z" fill="#dfe9ff" fill-opacity=".35" stroke="#fff" stroke-opacity=".6"/>
      ${A.bouquet(0, -72, 0.8, ["#fbf7ef", "#f3dfd6", "#d9bf8a"], id * 7 + 1)}
      ${A.candle(-40, 0, 26, { w: 7, delay: id * 0.3 })}${A.candle(40, 0, 20, { w: 7, delay: id * 0.3 + 0.6 })}
    </g>`;
  }
  const walima = {
    id: "walima", light: "#bcd0ff", beam: "rgba(200,215,255,.22)",
    bd: () => `<defs><linearGradient id="wl-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a1c"/><stop offset="1" stop-color="#14245a"/></linearGradient>
        <linearGradient id="wl-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a4a"/><stop offset="1" stop-color="#2a3f86"/></linearGradient></defs>
      <rect width="1200" height="800" fill="url(#wl-wall)"/>
      ${[110, 290, 790, 970].map((x) => `<path d="${A.archPath(x, 140, 120, 400)}" fill="#d9bf8a"/><path d="${A.archPath(x + 8, 148, 104, 392)}" fill="url(#wl-win)"/><g clip-path="none">${stars(10, x, 380, 100, 0.9).replace(/cx="([\d.]+)"/g, (m, v) => `cx="${f(+v + x + 8)}"`).replace(/cy="([\d.]+)"/g, (m, v) => `cy="${f(+v + 160)}"`)}</g><path d="M${x + 60},148 V540 M${x + 8},340 H${x + 112}" stroke="#d9bf8a" stroke-width="3"/>`).join("")}
      ${[240, 420, 780, 960].map((x) => `<rect x="${x - 10}" y="120" width="20" height="440" fill="#a8572f" opacity=".7"/><rect x="${x - 16}" y="114" width="32" height="12" fill="#d9bf8a"/>`).join("")}
      <path d="${A.archPath(450, 160, 300, 400)}" fill="#d9bf8a"/><path d="${A.archPath(462, 172, 276, 388)}" fill="#0a1433"/><path d="${A.archPath(462, 172, 276, 388)}" fill="url(#p-damask)"/>
      <rect y="540" width="1200" height="100" fill="#0a1433"/><path d="M0,540 H1200" stroke="#d9bf8a" stroke-width="3"/>
      ${[...Array(24)].map((_, i) => `<rect x="${i * 50 + 10}" y="560" width="30" height="60" fill="none" stroke="#d9bf8a" stroke-opacity=".35"/>`).join("")}`,
    wings: () => {
      const drape = (flip) => `<g ${flip ? 'transform="translate(1200 0) scale(-1 1)"' : ""}><path d="M0,0 H240 C200,200 180,330 130,420 C180,520 210,680 220,800 H0Z" fill="url(#wl-drape)"/>${[40, 90, 140, 185].map((x, i) => `<path d="M${x},0 C${x - 10 - i * 8},200 ${x - 30 - i * 10},330 ${x - 40 - i * 10},420 C${x - 30 - i * 8},560 ${x - 10},700 ${x},800" stroke="#050a1c" stroke-width="10" fill="none" opacity=".45"/>`).join("")}<path d="M240,0 C200,200 180,330 130,420 C180,520 210,680 220,800" fill="none" stroke="#d9bf8a" stroke-width="4"/><path d="M96,404 q34,24 44,0 q12,32 -10,46" stroke="#d9bf8a" stroke-width="7" fill="none"/><circle cx="132" cy="452" r="9" fill="#d9bf8a"/></g>`;
      return `<defs><linearGradient id="wl-drape" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b1433"/><stop offset=".6" stop-color="#22397e"/><stop offset="1" stop-color="#14245a"/></linearGradient></defs>${drape(false)}${drape(true)}`;
    },
    mid: () => `<circle class="chand-halo" cx="600" cy="250" r="230" fill="url(#g-glow-cool)"/>${A.chandelier(600, 175, 1.3, { bulbs: 14, drop: 200, crystal: "#e8f0ff" })}
      <rect x="470" y="560" width="260" height="36" fill="#14245a" stroke="#d9bf8a" stroke-width="3"/><rect x="450" y="592" width="300" height="16" fill="#d9bf8a"/>
      ${A.bouquet(510, 556, 1, ["#fbf7ef", "#f3dfd6", "#d9bf8a"], 41)}${A.bouquet(690, 556, 1, ["#fbf7ef", "#f3dfd6", "#d9bf8a"], 42)}
      <path d="M560,560 V500 Q600,470 640,500 V560" fill="none" stroke="#d9bf8a" stroke-width="4"/>
      ${A.candle(340, 640, 90, { w: 10, delay: 0.4 })}${A.candle(860, 640, 90, { w: 10, delay: 1 })}
      <rect x="320" y="640" width="40" height="10" fill="#d9bf8a"/><rect x="840" y="640" width="40" height="10" fill="#d9bf8a"/>`,
    front: () => `<g class="carousel" id="wl-carousel">${[0, 1, 2, 3].map(walimaTable).join("")}</g>`
  };

  /* ================= ACT VII · QAWWALI ================= */
  const qawwali = {
    id: "qawwali", light: "#ffb45c", beam: "rgba(255,190,110,.26)",
    bd: () => `<defs><linearGradient id="qw-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a2e"/><stop offset="1" stop-color="#3a1240"/></linearGradient>
        <radialGradient id="qw-glow" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#ffb45c"/><stop offset=".6" stop-color="#8a3a3a"/><stop offset="1" stop-color="#2a0d34"/></radialGradient></defs>
      <rect width="1200" height="800" fill="url(#qw-wall)"/><rect width="1200" height="800" fill="url(#p-damask)"/>
      ${[[280, 210, 180, 400], [470, 150, 260, 460], [740, 210, 180, 400]].map(([x, y, w, h]) => `<path d="${A.cuspedArch(x - 10, y - 10, w + 20, h + 10)}" fill="url(#g-brass)"/><path d="${A.cuspedArch(x, y, w, h)}" fill="url(#qw-glow)" class="pulse-slow"/><path d="${A.cuspedArch(x, y, w, h)}" fill="url(#p-jaali)"/>`).join("")}
      ${A.garland(270, 200, 470, 150, 30, 12, ["#c2185b", "#fff3c4"], 7)}${A.garland(730, 150, 930, 200, 30, 12, ["#c2185b", "#fff3c4"], 7)}
      ${[200, 1000].map((x) => `<path d="${A.archPath(x - 40, 330, 80, 140)}" fill="#0d0620"/>${A.diya(x, 460, 0.9, x / 1000)}`).join("")}
      <rect y="600" width="1200" height="40" fill="#1d0b2a"/>`,
    wings: () => sideFlats("#2a0d34", "url(#g-brass)", `${[90, 1110].map((x) => `<rect x="${x - 26}" y="80" width="52" height="720" fill="#3a1240"/><rect x="${x - 26}" y="80" width="52" height="720" fill="url(#p-jaali)" opacity=".6"/><rect x="${x - 34}" y="70" width="68" height="18" fill="url(#g-brass)"/>`).join("")}`),
    mid: () => `${[[360, 170], [480, 230], [600, 150], [720, 230], [840, 170]].map(([x, y], i) => A.lantern(x, 0, y, 1.15, "url(#g-brass)", "#ffcf7a", { cls: "lantern ignite", delay: 0.5 + i * 0.45 })).join("")}`,
    front: () => {
      let border = "";
      for (let i = 0; i < 18; i++) { const t = i / 17, x = 380 + t * 440, y = 618; border += `<path d="M${f(x)},${y} l8,-6 8,6 -8,6z" fill="#f2a71b"/>`; }
      for (let i = 0; i < 22; i++) { const t = i / 21, x = 270 + t * 660; border += `<path d="M${f(x)},${786} l10,-7 10,7 -10,7z" fill="#f2a71b"/>`; }
      const harmonium = `<g><rect x="400" y="642" width="150" height="58" rx="4" fill="url(#g-wood)"/><rect x="410" y="632" width="130" height="14" fill="#f6efe2"/>${[...Array(10)].map((_, i) => `<rect x="${414 + i * 12.6}" y="632" width="6" height="8" fill="#1d0b2a"/>`).join("")}<path d="M400,700 l10,-8 10,8 10,-8 10,8 10,-8 10,8 10,-8 10,8 10,-8 10,8 10,-8 10,8 10,-8 10,8 10,-8" stroke="#c2185b" stroke-width="3" fill="none"/><rect x="406" y="650" width="138" height="6" fill="url(#g-brass-h)"/></g>`;
      const tabla = `<g><path d="M700,700 L706,640 H746 L752,700Z" fill="url(#g-wood)"/><ellipse cx="726" cy="640" rx="20" ry="6" fill="#ead9b5"/><ellipse cx="726" cy="640" rx="7" ry="2.5" fill="#1d0b2a"/>${[0, 1, 2, 3, 4].map((i) => `<line x1="${708 + i * 9}" y1="644" x2="${704 + i * 11}" y2="698" stroke="#ead9b5" stroke-width="1.4"/>`).join("")}
        <path d="M756,700 C752,660 818,660 814,700Z" fill="url(#g-brass)"/><ellipse cx="785" cy="668" rx="28" ry="7" fill="#ead9b5"/><ellipse cx="792" cy="668" rx="9" ry="3" fill="#1d0b2a"/></g>`;
      return `<path d="M370,610 H830 L940,800 H260Z" fill="#7a1428"/><path d="M392,626 H808 L904,786 H296Z" fill="#2a1a5e"/><path d="M420,640 H780 L860,770 H340Z" fill="#7a1428"/>
        <path d="M480,670 H720 L760,740 H440Z" fill="none" stroke="#f2a71b" stroke-width="3"/><path d="M600,660 l40,45 -40,45 -40,-45z" fill="#f2a71b" opacity=".6"/>${border}
        ${A.bolster(440, 612, 120, 40, "#c2185b", "#f2a71b")}${A.bolster(600, 606, 130, 42, "#2a1a5e", "#f2a71b")}${A.bolster(760, 612, 120, 40, "#c2185b", "#f2a71b")}
        ${harmonium}${tabla}
        ${[[330, 760], [870, 760]].map(([x, y], i) => `<path d="M${x - 16},${y} L${x + 16},${y} L${x + 22},${y - 44} L${x - 22},${y - 44}Z" fill="url(#g-brass)"/>${A.bouquet(x, y - 50, 1, ["#c2185b", "#fff3c4", "#e0307a"], 60 + i)}`).join("")}
        ${[...Array(10)].map((_, i) => `<path d="M${f(420 + i * 37)},${f(735 + (i % 3) * 14)} q5,-6 10,0 q-5,7 -10,0z" fill="#c2185b"/>`).join("")}
        <g class="austrian"><path d="M-20,0 H1220 V820 ${[...Array(12)].map((_, i) => `Q${1220 - i * 103 - 51},860 ${1220 - (i + 1) * 103},820`).join(" ")} Z" fill="#3a1240"/>
          ${[...Array(12)].map((_, i) => `<path d="M${f(1220 - i * 103 - 51)},0 V840" stroke="#1d0b2a" stroke-width="12" opacity=".45"/>`).join("")}
          <path d="M-20,820 ${[...Array(12)].map((_, i) => `Q${-20 + i * 103 + 51},860 ${-20 + (i + 1) * 103},820`).join(" ")}" fill="none" stroke="url(#g-brass-h)" stroke-width="8"/></g>`;
    }
  };

  const list = [prologue, dholki, mayun, mehndi, nikah, baraat, walima, qawwali];
  const byId = Object.fromEntries(list.map((s) => [s.id, s]));
  return { list, byId };
})();
