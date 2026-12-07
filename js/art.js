/* =====================================================================
   ART LIBRARY · hand-built SVG motifs for the miniature theatre.
   Every object here is drawn in code (no stock images, no emoji).
   ===================================================================== */
window.ART = (function () {
  const f = (n) => Math.round(n * 10) / 10;

  /* deterministic pseudo-random so scenes look identical on every load */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const svg = (inner, cls = "", vb = "0 0 1200 800", par = "xMidYMid slice") =>
    `<svg class="${cls}" viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true" focusable="false">${inner}</svg>`;

  /* ---------- architecture ---------- */
  // Mughal pointed arch (x,y = top-left of bounding box)
  function archPath(x, y, w, h, spring = 0.42) {
    const sy = y + h * spring;
    return `M${f(x)},${f(y + h)} L${f(x)},${f(sy)} C${f(x)},${f(y + h * 0.12)} ${f(x + w * 0.32)},${f(y + h * 0.04)} ${f(x + w / 2)},${f(y)} C${f(x + w * 0.68)},${f(y + h * 0.04)} ${f(x + w)},${f(y + h * 0.12)} ${f(x + w)},${f(sy)} L${f(x + w)},${f(y + h)} Z`;
  }
  // Cusped (multifoil) arch: semicircular top with small lobes
  function cuspedArch(x, y, w, h, lobes = 7) {
    const r = w / 2, cx = x + r, cy = y + r;
    let d = `M${f(x)},${f(y + h)} L${f(x)},${f(cy)} `;
    for (let i = 0; i < lobes; i++) {
      const a1 = Math.PI + (i / lobes) * Math.PI, a2 = Math.PI + ((i + 1) / lobes) * Math.PI;
      const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      const lr = (Math.PI * r / lobes) * 0.55;
      d += `A${f(lr)},${f(lr)} 0 0 1 ${f(x2)},${f(y2)} `;
    }
    return d + `L${f(x + w)},${f(y + h)} Z`;
  }
  function onionDome(x, y, w, h) {
    return `M${f(x - w / 2)},${f(y)} C${f(x - w / 2)},${f(y - h * 0.62)} ${f(x - w * 0.08)},${f(y - h * 0.66)} ${f(x)},${f(y - h)} C${f(x + w * 0.08)},${f(y - h * 0.66)} ${f(x + w / 2)},${f(y - h * 0.62)} ${f(x + w / 2)},${f(y)} Z`;
  }

  /* ---------- florals ---------- */
  function flower(x, y, r, c1, c2 = "#fff3c4", petals = 8, cls = "", style = "") {
    let p = "";
    for (let i = 0; i < petals; i++) {
      const a = (360 / petals) * i;
      p += `<ellipse cx="${f(x)}" cy="${f(y - r * 0.55)}" rx="${f(r * 0.36)}" ry="${f(r * 0.6)}" fill="${c1}" transform="rotate(${a} ${f(x)} ${f(y)})"/>`;
    }
    return `<g class="${cls}" style="${style}">${p}<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.3)}" fill="${c2}"/></g>`;
  }
  function marigold(x, y, r, c = "#f39a12", c2 = "#ffcc3d") {
    return `<g><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.78)}" fill="none" stroke="${c2}" stroke-width="${f(r * 0.28)}" stroke-dasharray="${f(r * 0.22)} ${f(r * 0.16)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.4)}" fill="${c2}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.16)}" fill="#b85d07"/></g>`;
  }
  function rose(x, y, r, c = "#f6efe4", c2 = "#e3d3bf") {
    return `<g><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/><path d="M${f(x - r * 0.55)},${f(y)} a${f(r * 0.55)},${f(r * 0.55)} 0 1 1 ${f(r * 0.9)},${f(r * 0.3)} a${f(r * 0.35)},${f(r * 0.35)} 0 1 1 ${f(-r * 0.5)},${f(-r * 0.35)}" fill="none" stroke="${c2}" stroke-width="${f(Math.max(1, r * 0.14))}" stroke-linecap="round"/></g>`;
  }
  function leaf(x, y, l, a, c = "#3f6b2a") {
    return `<path d="M0,0 Q${f(l * 0.5)},${f(-l * 0.3)} ${f(l)},0 Q${f(l * 0.5)},${f(l * 0.3)} 0,0Z" fill="${c}" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"/>`;
  }
  // vertical string of marigolds (a "lari") that sways
  function lari(x, y1, y2, opts = {}) {
    const { r = 9, colors = ["#f39a12", "#ffcc3d", "#e4572e"], cls = "sway", dur = 4, delay = 0, tassel = "#d8381f" } = opts;
    let s = `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#7a4a14" stroke-width="1.2"/>`;
    let i = 0;
    for (let y = y1 + r; y < y2; y += r * 1.75, i++) {
      s += marigold(x, y, r, colors[i % colors.length], i % 2 ? "#ffd75e" : "#ffe08a");
    }
    s += `<path d="M${x - 5},${y2} L${x + 5},${y2} L${x + 3},${y2 + 22} L${x - 3},${y2 + 22}Z" fill="${tassel}"/><circle cx="${x}" cy="${y2}" r="4" fill="#e9c983"/>`;
    return `<g class="${cls}" style="transform-origin:${x}px ${y1}px;animation-duration:${dur}s;animation-delay:${delay}s">${s}</g>`;
  }
  // swagged garland along a quadratic curve
  function garland(x1, y1, x2, y2, sag, n, colors, r = 9) {
    let s = `<path d="M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + sag * 2} ${x2},${y2}" fill="none" stroke="#5b6b2a" stroke-width="2"/>`;
    for (let i = 0; i <= n; i++) {
      const t = i / n, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag * 2;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
      s += marigold(x, y, r, colors[i % colors.length]);
    }
    return s;
  }

  /* ---------- light & objects ---------- */
  function flame(x, y, s = 1, delay = 0) {
    return `<g class="flicker" style="transform-origin:${f(x)}px ${f(y)}px;animation-delay:${delay}s"><ellipse cx="${f(x)}" cy="${f(y - 9 * s)}" rx="${f(4.2 * s)}" ry="${f(10 * s)}" fill="url(#g-flame)"/><ellipse cx="${f(x)}" cy="${f(y - 6 * s)}" rx="${f(1.8 * s)}" ry="${f(4 * s)}" fill="#fffef5"/></g>`;
  }
  function glow(x, y, r, cls = "glow", delay = 0, grad = "g-glow") {
    return `<circle class="${cls}" cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${grad})" style="animation-delay:${delay}s"/>`;
  }
  function diya(x, y, s = 1, delay = 0) {
    return `<g>${glow(x, y - 12 * s, 38 * s, "glow pulse", delay)}<path d="M${f(x - 22 * s)},${f(y - 6 * s)} Q${f(x)},${f(y + 14 * s)} ${f(x + 22 * s)},${f(y - 6 * s)} L${f(x + 30 * s)},${f(y - 10 * s)} Q${f(x + 22 * s)},${f(y - 2 * s)} ${f(x + 18 * s)},${f(y - 4 * s)} Z" fill="url(#g-brass)"/><path d="M${f(x - 22 * s)},${f(y - 6 * s)} Q${f(x)},${f(y - 1 * s)} ${f(x + 22 * s)},${f(y - 6 * s)}" fill="none" stroke="#5b3a10" stroke-width="${f(1.5 * s)}"/>${flame(x + 22 * s, y - 9 * s, s * 0.9, delay)}</g>`;
  }
  function tassel(x, y, len, c, cls = "swing", delay = 0) {
    return `<g class="${cls}" style="transform-origin:${f(x)}px ${f(y)}px;animation-delay:${delay}s"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + len * 0.4}" stroke="#e9c983" stroke-width="1.5"/><circle cx="${x}" cy="${f(y + len * 0.42)}" r="${f(len * 0.09)}" fill="#e9c983"/><path d="M${f(x - len * 0.1)},${f(y + len * 0.48)} L${f(x + len * 0.1)},${f(y + len * 0.48)} L${f(x + len * 0.16)},${f(y + len)} L${f(x - len * 0.16)},${f(y + len)} Z" fill="${c}"/></g>`;
  }
  function lantern(x, top, y, s, body = "url(#g-brass)", glass = "#ffcf7a", opts = {}) {
    const { cls = "lantern", delay = 0, sway = true } = opts;
    const w = 26 * s, h = 46 * s;
    return `<g class="${sway ? "sway-slow" : ""}" style="transform-origin:${x}px ${top}px;animation-delay:${-delay}s">
      <line x1="${x}" y1="${top}" x2="${x}" y2="${f(y - h / 2 - 10 * s)}" stroke="#a7834a" stroke-width="${f(1.6 * s)}" stroke-dasharray="${f(3 * s)} ${f(2 * s)}"/>
      <g class="${cls}" style="animation-delay:${delay}s">
        ${glow(x, y, 70 * s, "lglow", delay)}
        <path d="M${f(x - w * 0.35)},${f(y - h / 2)} L${f(x)},${f(y - h / 2 - 12 * s)} L${f(x + w * 0.35)},${f(y - h / 2)} Z" fill="${body}"/>
        <rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${f(w)}" height="${f(h)}" rx="${f(5 * s)}" fill="${glass}" class="lglass"/>
        <path d="M${f(x - w / 2)},${f(y - h / 2)} h${f(w)} M${f(x - w / 2)},${f(y)} h${f(w)} M${f(x)},${f(y - h / 2)} v${f(h)} M${f(x - w / 2)},${f(y + h / 2)} h${f(w)}" stroke="#6e4b1b" stroke-width="${f(2 * s)}"/>
        <rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${f(w)}" height="${f(h)}" rx="${f(5 * s)}" fill="url(#p-jaali)" opacity=".7"/>
        <rect x="${f(x - w * 0.6)}" y="${f(y + h / 2)}" width="${f(w * 1.2)}" height="${f(5 * s)}" fill="${body}"/>
        <path d="M${f(x - 4 * s)},${f(y + h / 2 + 5 * s)} L${f(x + 4 * s)},${f(y + h / 2 + 5 * s)} L${f(x)},${f(y + h / 2 + 16 * s)}Z" fill="${body}"/>
      </g></g>`;
  }
  function cushion(x, y, w, h, c1, c2 = "#e9c983", tasselC = "#e9c983") {
    return `<g><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(h * 0.45)}" fill="${c1}"/>
      <rect x="${f(x + 6)}" y="${f(y + 5)}" width="${f(w - 12)}" height="${f(h - 10)}" rx="${f(h * 0.35)}" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="5 3"/>
      <path d="M${f(x + w * 0.5 - 12)},${f(y + h / 2)} l12,-7 l12,7 l-12,7z" fill="${c2}"/>
      ${tassel(x + 2, y + h * 0.5, 16, tasselC, "swing", 0.2)}${tassel(x + w - 2, y + h * 0.5, 16, tasselC, "swing", 0.6)}</g>`;
  }
  function bolster(cx, cy, w, h, c1, band = "#e9c983") {
    return `<g><rect x="${f(cx - w / 2)}" y="${f(cy - h / 2)}" width="${f(w)}" height="${f(h)}" rx="${f(h / 2)}" fill="${c1}"/>
      <rect x="${f(cx - w / 2)}" y="${f(cy - h * 0.12)}" width="${f(w)}" height="${f(h * 0.24)}" fill="${band}" opacity=".85"/>
      <ellipse cx="${f(cx - w / 2 + h * 0.25)}" cy="${f(cy)}" rx="${f(h * 0.25)}" ry="${f(h / 2)}" fill="${band}"/>
      <ellipse cx="${f(cx + w / 2 - h * 0.25)}" cy="${f(cy)}" rx="${f(h * 0.25)}" ry="${f(h / 2)}" fill="${band}"/>
      <rect x="${f(cx - w / 2)}" y="${f(cy - h / 2)}" width="${f(w)}" height="${f(h * 0.3)}" rx="${f(h * 0.15)}" fill="#fff" opacity=".12"/></g>`;
  }
  function bangles(x, y, colors, n = 8, rx = 24) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const c = colors[i % colors.length], yy = y - i * 5.2;
      s += `<ellipse cx="${x}" cy="${f(yy)}" rx="${rx}" ry="${f(rx * 0.3)}" fill="none" stroke="${c}" stroke-width="4.5"/><ellipse cx="${x}" cy="${f(yy - 1)}" rx="${rx}" ry="${f(rx * 0.3)}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1" stroke-dasharray="2 5"/>`;
    }
    return `<g>${s}</g>`;
  }
  function candle(x, base, h, opts = {}) {
    const { w = 12, glass = false, delay = 0, c = "#f6efe2" } = opts;
    let s = glow(x, base - h - 10, 40, "glow pulse", delay);
    s += `<rect x="${f(x - w / 2)}" y="${f(base - h)}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${f(x - w / 2)}" y="${f(base - h)}" width="${f(w * 0.35)}" height="${h}" fill="#fff" opacity=".35"/>`;
    s += flame(x, base - h - 1, 0.9, delay);
    if (glass) s += `<path d="M${f(x - w * 1.5)},${base} C${f(x - w * 1.9)},${f(base - h * 0.6)} ${f(x - w * 0.9)},${f(base - h - 26)} ${f(x - w * 1.1)},${f(base - h - 34)} L${f(x + w * 1.1)},${f(base - h - 34)} C${f(x + w * 0.9)},${f(base - h - 26)} ${f(x + w * 1.9)},${f(base - h * 0.6)} ${f(x + w * 1.5)},${base} Z" fill="#dfe9ff" fill-opacity=".14" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>`;
    return `<g>${s}</g>`;
  }
  function chandelier(x, y, s = 1, opts = {}) {
    const { bulbs = 12, cls = "chand", crystal = "#dfe9ff", metal = "url(#g-brass)", drop = 60 } = opts;
    let out = `<line x1="${x}" y1="${y - drop}" x2="${x}" y2="${y}" stroke="#a7834a" stroke-width="${f(2 * s)}"/>`;
    out += `<g class="${cls}">`;
    const tiers = [{ r: 34, dy: 18 }, { r: 70, dy: 52 }, { r: 104, dy: 88 }];
    let bi = 0;
    tiers.forEach((t, ti) => {
      const ty = y + t.dy * s, rr = t.r * s;
      out += `<path d="M${x},${f(y + 6 * s)} Q${f(x - rr * 0.5)},${f(ty - 6 * s)} ${f(x - rr)},${f(ty)} M${x},${f(y + 6 * s)} Q${f(x + rr * 0.5)},${f(ty - 6 * s)} ${f(x + rr)},${f(ty)}" fill="none" stroke="${metal}" stroke-width="${f(2.4 * s)}"/><ellipse cx="${x}" cy="${f(ty)}" rx="${f(rr)}" ry="${f(rr * 0.22)}" fill="none" stroke="${metal}" stroke-width="${f(5 * s)}"/>`;
      // crystal drops hanging along front arc
      const nd = 7 + ti * 4;
      for (let i = 0; i < nd; i++) {
        const a = Math.PI * (i + 0.5) / nd;
        const dx = x - Math.cos(a) * rr, dy = ty + Math.sin(a) * rr * 0.22;
        out += `<path class="drop" style="animation-delay:${f((i * 0.37 + ti) % 3)}s" d="M${f(dx)},${f(dy)} l${f(-3 * s)},${f(9 * s)} l${f(3 * s)},${f(7 * s)} l${f(3 * s)},${f(-7 * s)}z" fill="${crystal}" opacity=".9"/>`;
      }
      const nb = Math.round(bulbs * (ti + 1) / 6);
      for (let i = 0; i < nb; i++) {
        const a = Math.PI * (i + 0.5) / nb;
        const bx = x - Math.cos(a) * rr, by = ty + Math.sin(a) * rr * 0.22 - 10 * s;
        out += `<g class="bulb" style="--i:${bi++}">${glow(bx, by, 26 * s, "bglow")}<rect x="${f(bx - 2.5 * s)}" y="${f(by)}" width="${f(5 * s)}" height="${f(10 * s)}" fill="#f6efe2"/><ellipse cx="${f(bx)}" cy="${f(by - 2 * s)}" rx="${f(2.6 * s)}" ry="${f(5 * s)}" fill="#fff6d0" class="bflame"/></g>`;
      }
    });
    out += `<rect x="${f(x - 4 * s)}" y="${y}" width="${f(8 * s)}" height="${f(100 * s)}" fill="${metal}"/><path d="M${x},${f(y + 100 * s)} l${f(-14 * s)},${f(18 * s)} l${f(14 * s)},${f(30 * s)} l${f(14 * s)},${f(-30 * s)}z" fill="${crystal}"/>`;
    out += `<circle cx="${x}" cy="${f(y + 6 * s)}" r="${f(9 * s)}" fill="${metal}"/>`;
    return out + `</g>`;
  }
  function urn(x, base, s, bloom) {
    return `<g><path d="M${f(x - 10 * s)},${base} L${f(x + 10 * s)},${base} L${f(x + 7 * s)},${f(base - 70 * s)} L${f(x - 7 * s)},${f(base - 70 * s)}Z" fill="url(#g-brass-h)"/>
      <rect x="${f(x - 18 * s)}" y="${f(base - 8 * s)}" width="${f(36 * s)}" height="${f(8 * s)}" fill="url(#g-brass)"/>
      <path d="M${f(x - 30 * s)},${f(base - 112 * s)} Q${f(x - 30 * s)},${f(base - 70 * s)} ${x},${f(base - 68 * s)} Q${f(x + 30 * s)},${f(base - 70 * s)} ${f(x + 30 * s)},${f(base - 112 * s)} Z" fill="url(#g-brass)"/>
      <ellipse cx="${x}" cy="${f(base - 112 * s)}" rx="${f(32 * s)}" ry="${f(6 * s)}" fill="#6e4b1b"/>${bloom}</g>`;
  }
  function bouquet(x, y, s, palette, seed = 1, cls = "") {
    const r = rng(seed);
    let out = "";
    for (let i = 0; i < 9; i++) out += leaf(x + (r() - 0.5) * 50 * s, y + (r() - 0.2) * 20 * s, 26 * s, r() * 360, i % 2 ? "#2f5a2a" : "#4b7a32");
    for (let i = 0; i < 11; i++) {
      const a = r() * Math.PI, d = r() * 34 * s;
      const fx = x + Math.cos(a) * d * 1.2 - 0 * s, fy = y - Math.sin(a) * d - 6 * s;
      const c = palette[i % palette.length];
      out += i % 3 === 0 ? rose(fx, fy, 9 * s, c, "rgba(0,0,0,.18)") : marigold(fx, fy, 8.5 * s, c, "#ffe7a3");
    }
    return `<g class="${cls}">${out}</g>`;
  }

  /* ---------- the couple's monogram ---------- */
  function monogram(cx, cy, r, opts = {}) {
    const { ring = "url(#g-brass)", field = "#5e0f1f", letters = "url(#g-gold)", id = "m" } = opts;
    let dots = "";
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      dots += `<circle cx="${f(cx + Math.cos(a) * r * 0.86)}" cy="${f(cy + Math.sin(a) * r * 0.86)}" r="${f(r * 0.035)}" fill="#f6dc9a"/>`;
    }
    return `<g class="monogram">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${ring}"/>
      <circle cx="${cx}" cy="${cy}" r="${f(r * 0.92)}" fill="${field}"/>${dots}
      <path d="${archPath(cx - r * 0.5, cy - r * 0.66, r, r * 1.2, 0.45)}" fill="none" stroke="#e9c983" stroke-width="${f(r * 0.03)}" opacity=".8"/>
      <text x="${f(cx - r * 0.2)}" y="${f(cy + r * 0.3)}" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="${f(r * 0.95)}" fill="${letters}">A</text>
      <text x="${f(cx + r * 0.24)}" y="${f(cy + r * 0.46)}" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="${f(r * 0.72)}" fill="${letters}" opacity=".95">Z</text>
      <path d="M${f(cx - r * 0.12)},${f(cy - r * 0.62)} l${f(r * 0.12)},${f(-r * 0.12)} l${f(r * 0.12)},${f(r * 0.12)} l${f(-r * 0.12)},${f(r * 0.12)}z" fill="#f6dc9a"/>
    </g>`;
  }

  /* ---------- the ticket ---------- */
  function ticketOutline(w = 640, h = 300, perf = 470) {
    // corner bites + perforation notches + small die-cut scallops on the short edges
    const c = 16, n = 14;
    let d = `M${c},0 L${perf - n},0 A${n},${n} 0 0 0 ${perf + n},0 L${w - c},0 A${c},${c} 0 0 0 ${w},${c} `;
    const sc = 10, steps = 12, span = (h - 2 * c) / steps;
    for (let i = 0; i < steps; i++) d += `L${w},${f(c + i * span + span / 2 - 5)} A5,5 0 0 0 ${w},${f(c + i * span + span / 2 + 5)} `;
    d += `L${w},${h - c} A${c},${c} 0 0 0 ${w - c},${h} L${perf + n},${h} A${n},${n} 0 0 0 ${perf - n},${h} L${c},${h} A${c},${c} 0 0 0 0,${h - c} `;
    for (let i = steps - 1; i >= 0; i--) d += `L0,${f(c + i * span + span / 2 + 5)} A5,5 0 0 0 0,${f(c + i * span + span / 2 - 5)} `;
    return d + `L0,${c} A${c},${c} 0 0 0 ${c},0 Z`;
  }
  function fleuron(x, y, s, rot) {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,0 C10,-2 18,4 20,14 C12,8 6,8 0,12 C4,6 4,3 0,0Z M0,0 C-2,10 4,18 14,20 C8,12 8,6 12,0 C6,4 3,4 0,0Z" fill="url(#g-gold)"/><circle r="2.4" fill="#8a6326"/></g>`;
  }
  function ticketFront(serial) {
    const out = ticketOutline();
    let perfDots = "";
    for (let y = 22; y < 282; y += 9) perfDots += `<circle cx="470" cy="${y}" r="1.8" fill="#6b4a22" opacity=".55"/>`;
    return svg(`
      <defs>
        <clipPath id="tk-clip"><path d="${out}"/></clipPath>
        <linearGradient id="tk-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3df"/><stop offset=".6" stop-color="#f1e3c3"/><stop offset="1" stop-color="#e6d2a7"/></linearGradient>
        <radialGradient id="tk-age" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#6b4a22" stop-opacity=".22"/></radialGradient>
      </defs>
      <g clip-path="url(#tk-clip)">
        <rect width="640" height="300" fill="url(#tk-paper)" filter="url(#f-paper)"/>
        <rect width="640" height="300" fill="url(#tk-age)"/>
        <rect x="470" width="170" height="300" fill="#5e0f1f" opacity=".07"/>
        <g class="stub-hole" opacity="0"><path d="M555,52 l6,13 14,1 -11,9 4,14 -13,-8 -13,8 4,-14 -11,-9 14,-1z" fill="#060a1a"/></g>
      </g>
      <path d="${out}" fill="none" stroke="#8a6326" stroke-width="1.4" opacity=".7"/>
      <rect x="18" y="18" width="438" height="264" rx="6" fill="none" stroke="url(#g-gold)" stroke-width="2.2"/>
      <rect x="25" y="25" width="424" height="250" rx="4" fill="none" stroke="#a9741f" stroke-width=".8" stroke-dasharray="1 3"/>
      ${fleuron(30, 30, 1, 0)}${fleuron(444, 30, 1, 90)}${fleuron(444, 270, 1, 180)}${fleuron(30, 270, 1, 270)}
      ${perfDots}
      <g transform="translate(0 0)">${monogram(98, 150, 58, { field: "#0d1a3f" })}</g>
      <g filter="url(#f-emboss)">
        <text x="306" y="74" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="21" letter-spacing="3" fill="url(#g-gold)">THE GRAND</text>
        <text x="306" y="106" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="22.5" letter-spacing="1" fill="url(#g-gold)">WEDDING PRODUCTION</text>
      </g>
      <path d="M216,122 h70 m40,0 h70" stroke="#a9741f" stroke-width="1"/><path d="M306,114 l8,8 -8,8 -8,-8z" fill="url(#g-gold)"/><circle cx="292" cy="122" r="2" fill="#a9741f"/><circle cx="320" cy="122" r="2" fill="#a9741f"/>
      <text x="306" y="154" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="20" fill="#4a2a12">One Celebration. A Lifetime of Memories.</text>
      <rect x="226" y="172" width="160" height="34" rx="3" fill="#5e0f1f"/><rect x="230" y="176" width="152" height="26" rx="2" fill="none" stroke="#e9c983" stroke-width="1"/>
      <text x="306" y="195.5" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="16" letter-spacing="5" fill="#f6dc9a">ADMIT ONE</text>
      <g class="tap-pulse"><text x="306" y="240" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="17" letter-spacing="3" fill="#7a1428">— TAP TO ENTER —</text></g>
      <text x="306" y="266" text-anchor="middle" font-family="Cormorant Garamond" font-size="13" letter-spacing="2" fill="#6b4a22">LAHORE · MARCH · MMXXVII</text>
      <g class="stub">
        <text transform="translate(500 150) rotate(-90)" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="15" letter-spacing="4" fill="#5e0f1f">ADMIT ONE</text>
        <circle cx="555" cy="70" r="22" fill="none" stroke="#a9741f" stroke-width="1" stroke-dasharray="2 3"/>
        <text x="560" y="128" text-anchor="middle" font-family="Cinzel" font-size="11" letter-spacing="2" fill="#6b4a22">SERIAL</text>
        <text x="560" y="150" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="15" fill="#2b1608">Nº ${serial}</text>
        <text x="560" y="182" text-anchor="middle" font-family="Cinzel" font-size="11" letter-spacing="2" fill="#6b4a22">ROYAL BOX</text>
        <text x="560" y="200" text-anchor="middle" font-family="Cinzel" font-size="11" letter-spacing="2" fill="#6b4a22">ROW A · SEAT 7</text>
        <path d="M530,226 h60" stroke="#a9741f"/>
        <text x="560" y="252" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="20" fill="url(#g-gold)" filter="url(#f-emboss)">A&amp;Z</text>
      </g>`, "tk-svg", "0 0 640 300", "xMidYMid meet");
  }
  function ticketStub(serial) {
    // the stub as its own piece (for the tear animation): mirrors the right part of the front
    return svg(`<defs><linearGradient id="st-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ead0"/><stop offset="1" stop-color="#e3cd9f"/></linearGradient></defs>
      <path d="M0,0 L156,0 A16,16 0 0 0 170,14 L170,286 A16,16 0 0 0 156,300 L0,300 Z" fill="url(#st-paper)" filter="url(#f-paper)"/>
      <path d="M85,52 l6,13 14,1 -11,9 4,14 -13,-8 -13,8 4,-14 -11,-9 14,-1z" fill="#060a1a"/>
      <text transform="translate(30 150) rotate(-90)" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="15" letter-spacing="4" fill="#5e0f1f">ADMIT ONE</text>
      <text x="90" y="150" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="15" fill="#2b1608">Nº ${serial}</text>
      <text x="90" y="200" text-anchor="middle" font-family="Cinzel" font-size="11" letter-spacing="2" fill="#6b4a22">ROW A · SEAT 7</text>`, "stub-svg", "0 0 170 300", "xMidYMid meet");
  }
  function ticketBack(serial) {
    let jag = "";
    for (let y = 300; y >= 0; y -= 10) jag += `L${170 + ((y / 10) % 2 ? 5 : -3)},${y} `;
    const shape = `M640,0 L640,300 ${jag} Z`;
    return svg(`<defs><linearGradient id="tb-paper" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1d47"/><stop offset="1" stop-color="#07102b"/></linearGradient></defs>
      <path d="${shape}" fill="url(#tb-paper)"/>
      <rect x="190" y="18" width="432" height="264" rx="6" fill="none" stroke="url(#g-gold)" stroke-width="2"/>
      <rect x="198" y="26" width="416" height="248" rx="4" fill="url(#p-damask)"/>
      <text x="406" y="80" text-anchor="middle" font-family="Cinzel" font-size="14" letter-spacing="6" fill="#e9c983">THE GRAND THEATRE</text>
      <text x="406" y="128" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="34" fill="url(#g-gold)" filter="url(#f-emboss)">Entrance Pass</text>
      <text x="406" y="164" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="19" fill="#f4ead5">Royal Box · Row A · Seat 7</text>
      <text x="406" y="196" text-anchor="middle" font-family="Cormorant Garamond" font-size="15" letter-spacing="1" fill="#cbb98f">Presented by the Malik &amp; Ahmed families</text>
      <g transform="translate(560 228) rotate(-12)"><circle r="34" fill="none" stroke="#d8381f" stroke-width="2.5"/><circle r="28" fill="none" stroke="#d8381f" stroke-width="1"/><text y="-4" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="10" letter-spacing="1" fill="#d8381f">VALIDATED</text><text y="12" text-anchor="middle" font-family="Cinzel" font-size="9" fill="#d8381f">Nº ${serial}</text></g>
      <text x="406" y="252" text-anchor="middle" font-family="Cinzel" font-size="12" letter-spacing="4" fill="#e9c983">THE HOUSE IS OPENING</text>`, "tk-svg", "0 0 640 300", "xMidYMid meet");
  }
  function punchTool() {
    return svg(`<g class="punch-lower"><path d="M70,96 C110,140 150,200 176,262 C180,272 170,278 164,270 C136,214 98,158 58,112 Z" fill="url(#g-brass-h)" stroke="#5b3a10" stroke-width="1.5"/><circle cx="66" cy="104" r="16" fill="url(#g-brass)" stroke="#5b3a10"/><rect x="22" y="94" width="52" height="16" rx="4" fill="url(#g-brass)" stroke="#5b3a10"/></g>
      <g class="punch-upper"><path d="M70,96 C120,120 176,170 214,226 C220,236 210,242 204,234 C170,186 118,140 62,114 Z" fill="url(#g-brass-h)" stroke="#5b3a10" stroke-width="1.5"/><rect x="18" y="72" width="56" height="18" rx="4" fill="url(#g-brass)" stroke="#5b3a10"/><path d="M34,90 l6,10 6,-10z" fill="#3d2508"/></g>
      <circle cx="66" cy="102" r="6" fill="#3d2508"/>`, "punch-svg", "0 0 240 290", "xMidYMid meet");
  }

  /* ---------- theatre facade for the camera move ---------- */
  function facade() {
    let bulbs = "", stars = "";
    const r = rng(11);
    for (let i = 0; i < 70; i++) stars += `<circle cx="${f(r() * 800)}" cy="${f(r() * 330)}" r="${f(r() * 1.6 + 0.3)}" fill="#fff" opacity="${f(r() * 0.7 + 0.2)}"/>`;
    for (let x = 178; x <= 622; x += 18) bulbs += `<circle class="mb" cx="${x}" cy="404" r="4.2" style="--d:${(x / 18) % 3}"/><circle class="mb" cx="${x}" cy="490" r="4.2" style="--d:${((x / 18) + 1) % 3}"/>`;
    for (let y = 422; y <= 472; y += 18) bulbs += `<circle class="mb" cx="170" cy="${y}" r="4.2" style="--d:${(y / 18) % 3}"/><circle class="mb" cx="630" cy="${y}" r="4.2" style="--d:${(y / 18) % 3}"/>`;
    let cols = "";
    [120, 210, 590, 680].forEach((x) => { cols += `<rect x="${x - 16}" y="520" width="32" height="330" fill="url(#g-brass-h)" opacity=".55"/><rect x="${x - 22}" y="508" width="44" height="14" fill="url(#g-brass)"/><rect x="${x - 22}" y="846" width="44" height="14" fill="url(#g-brass)"/>`; });
    return svg(`<defs><linearGradient id="fc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b22"/><stop offset=".6" stop-color="#14245a"/><stop offset="1" stop-color="#2a1a3a"/></linearGradient>
      <linearGradient id="fc-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0a16"/><stop offset="1" stop-color="#1d040b"/></linearGradient>
      <radialGradient id="fc-door" cx=".5" cy=".8" r=".7"><stop offset="0" stop-color="#ffe2a0"/><stop offset=".5" stop-color="#e2803a"/><stop offset="1" stop-color="#5e0f1f"/></radialGradient></defs>
      <rect width="800" height="1000" fill="url(#fc-sky)"/>${stars}
      <path d="${onionDome(400, 190, 220, 150)}" fill="url(#g-brass)" opacity=".9"/><line x1="400" y1="40" x2="400" y2="10" stroke="#e9c983" stroke-width="3"/>
      <path d="${onionDome(150, 290, 80, 70)}" fill="url(#g-brass)" opacity=".75"/><path d="${onionDome(650, 290, 80, 70)}" fill="url(#g-brass)" opacity=".75"/>
      <rect x="60" y="290" width="680" height="710" fill="url(#fc-wall)"/>
      <rect x="60" y="290" width="680" height="710" fill="url(#p-damask)"/>
      <path d="M40,290 H760 V318 H40Z" fill="url(#g-brass)"/><rect x="260" y="190" width="280" height="100" fill="url(#fc-wall)"/><path d="M250,190 H550 V204 H250Z" fill="url(#g-brass)"/>
      <rect x="160" y="394" width="480" height="106" rx="6" fill="#0b1433" stroke="url(#g-brass)" stroke-width="5"/>
      ${bulbs}
      <text x="400" y="438" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="20" letter-spacing="6" fill="#f6dc9a">TONIGHT · THE GRAND</text>
      <text x="400" y="474" text-anchor="middle" font-family="Cinzel Decorative" font-weight="700" font-size="26" fill="url(#g-gold)">Wedding Production</text>
      ${cols}
      <path d="${archPath(270, 560, 260, 300, 0.4)}" fill="url(#g-brass)"/>
      <path d="${archPath(284, 574, 232, 286, 0.4)}" fill="url(#fc-door)"/>
      <path d="${archPath(284, 574, 232, 286, 0.4)}" fill="url(#p-jaali)" opacity=".25"/>
      <clipPath id="fc-arch"><path d="${archPath(284, 574, 232, 286, 0.4)}"/></clipPath>
      <g clip-path="url(#fc-arch)">
        <g class="door door-l"><rect x="284" y="560" width="116" height="300" fill="url(#g-wood)"/><rect x="298" y="640" width="88" height="200" fill="none" stroke="url(#g-brass)" stroke-width="4"/><path d="M342,660 V820" stroke="url(#g-brass)" stroke-width="2"/><circle cx="388" cy="740" r="7" fill="url(#g-brass)"/></g>
        <g class="door door-r"><rect x="400" y="560" width="116" height="300" fill="url(#g-wood)"/><rect x="414" y="640" width="88" height="200" fill="none" stroke="url(#g-brass)" stroke-width="4"/><path d="M458,660 V820" stroke="url(#g-brass)" stroke-width="2"/><circle cx="412" cy="740" r="7" fill="url(#g-brass)"/></g>
      </g>
      <rect x="40" y="860" width="720" height="140" fill="#12040a"/><path d="M200,860 H600 L640,900 H160Z" fill="#5e0f1f"/><path d="M160,900 H640 L680,940 H120Z" fill="#46091a"/><path d="M120,940 H680 L720,1000 H80Z" fill="#33060f"/>
      <text x="400" y="352" text-anchor="middle" font-family="Cinzel" font-size="16" letter-spacing="10" fill="#e9c983">GRAND THEATRE · LAHORE</text>`, "facade-svg", "0 0 800 1000", "xMidYMid slice");
  }

  /* ---------- proscenium crown ---------- */
  function crown() {
    return svg(`<path d="M10,70 C60,70 80,36 130,40 C160,42 170,20 200,8 C230,20 240,42 270,40 C320,36 340,70 390,70 L390,82 L10,82Z" fill="url(#g-brass)" stroke="#5b3a10" stroke-width="1"/>
      <path d="M40,74 C80,72 100,50 140,52 M360,74 C320,72 300,50 260,52" fill="none" stroke="#fff3c4" stroke-opacity=".6" stroke-width="2"/>
      <circle cx="96" cy="58" r="5" fill="#d8381f"/><circle cx="304" cy="58" r="5" fill="#d8381f"/><circle cx="150" cy="46" r="4" fill="#2a8fb5"/><circle cx="250" cy="46" r="4" fill="#2a8fb5"/>
      ${monogram(200, 58, 46, { field: "#5e0f1f" })}`, "crown-svg", "0 0 400 110", "xMidYMid meet");
  }

  /* ---------- stage floor & turntable (persistent) ---------- */
  function floor() {
    let boards = "";
    for (let i = -16; i <= 16; i++) {
      const xb = 600 + i * 90, xt = 600 + i * 46;
      boards += `<line x1="${xt}" y1="612" x2="${xb}" y2="800" stroke="#1d0c03" stroke-opacity=".55" stroke-width="1.6"/>`;
    }
    [640, 676, 724, 790].forEach((y) => { boards += `<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="#1d0c03" stroke-opacity=".25"/>`; });
    let marks = "";
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      marks += `<rect x="${f(Math.cos(a) * 404 - 4)}" y="${f(Math.sin(a) * 404 - 12)}" width="8" height="${i % 4 ? 12 : 24}" fill="#e9c983" opacity=".75" transform="rotate(${f((a * 180) / Math.PI + 90)} ${f(Math.cos(a) * 404)} ${f(Math.sin(a) * 404)})"/>`;
    }
    return svg(`<defs><linearGradient id="fl-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1406"/><stop offset=".3" stop-color="#5a2e12"/><stop offset="1" stop-color="#3a1a07"/></linearGradient>
      <radialGradient id="fl-tt" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7a4318"/><stop offset=".85" stop-color="#4a230b"/><stop offset="1" stop-color="#2a1406"/></radialGradient></defs>
      <rect y="610" width="1200" height="190" fill="url(#fl-wood)"/>${boards}
      <g transform="translate(600 712) scale(1 .2)">
        <circle r="430" fill="url(#fl-tt)"/><circle r="430" fill="none" stroke="url(#g-brass-h)" stroke-width="18"/>
        <g class="tt-marks">${marks}</g>
        <circle r="300" fill="none" stroke="#e9c983" stroke-opacity=".25" stroke-width="4" stroke-dasharray="20 14"/>
      </g>
      <rect y="606" width="1200" height="8" fill="#000" opacity=".35"/>`, "floor-svg");
  }

  /* ---------- emblem icons (24x24, line art) ---------- */
  const icons = {
    prologue: `<path d="M4 20V9c0-3 3.5-6 8-6s8 3 8 6v11" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 20V11c2 1 3 3 5 3s3-2 5-3v9" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 5.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 7.6l2-.3z" fill="currentColor"/>`,
    dholki: `<ellipse cx="5" cy="13" rx="2.2" ry="5.4" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="19" cy="13" rx="2.2" ry="5.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 7.6C10 6.4 14 6.4 19 7.6M5 18.4c5 1.2 9 1.2 14 0M5 8l14 3M5 12l14 3M5 16l14-3M5 11l14-3" fill="none" stroke="currentColor" stroke-width="1"/><path d="M14 2l3 4M9 2.5L8 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
    mayun: `<circle cx="12" cy="12" r="3" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="1.4">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="12" cy="6" rx="2.2" ry="3.4" transform="rotate(${a} 12 12)"/>`).join("")}</g>`,
    mehndi: `<path d="M8 21v-6L5.5 10.5c-.6-1 .8-2 1.6-1.1L9 12V4.5c0-1.2 1.8-1.2 1.8 0V11V3.4c0-1.2 1.8-1.2 1.8 0V11V4.2c0-1.2 1.8-1.2 1.8 0V11.5V6.5c0-1.2 1.8-1.2 1.8 0V15l-1.8 6z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12.4" cy="15" r="1.6" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="12.4" cy="15" r=".5" fill="currentColor"/>`,
    nikah: `<path d="M4 21V11c0-4 3.6-7.5 8-8 4.4.5 8 4 8 8v10" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="14.5" r="2.8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="14" cy="14.5" r="2.8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 6.5l1 1-1 1-1-1z" fill="currentColor"/>`,
    baraat: `<path d="M3 21V10h18v11M7 21v-6a5 5 0 0 1 10 0v6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 10c0-2 1-3 2-3s2 1 2 3M14 10c0-2 1-3 2-3s2 1 2 3M9.5 10c0-3.5 1.2-5.5 2.5-6.5 1.3 1 2.5 3 2.5 6.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M12 2v1.6" stroke="currentColor" stroke-width="1.3"/>`,
    walima: `<path d="M12 2v4" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="7" r="1.4" fill="currentColor"/><path d="M4 11c2 2 5 3 8 3s6-1 8-3M7 16c1.5 1 3 1.4 5 1.4s3.5-.4 5-1.4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 8v9M4 11V9M20 11V9M7 16v-2M17 16v-2" stroke="currentColor" stroke-width="1.2"/><path d="M12 17.5l-1.2 2 1.2 2.2 1.2-2.2z" fill="currentColor"/>`,
    qawwali: `<path d="M12 1.5v3" stroke="currentColor" stroke-width="1.3"/><path d="M8.5 7.5L12 4.5l3.5 3z" fill="currentColor"/><rect x="7.5" y="7.5" width="9" height="11" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 13h9M12 7.5v11" stroke="currentColor" stroke-width="1"/><path d="M6.5 18.5h11M10.5 21h3" stroke="currentColor" stroke-width="1.5"/>`
  };

  return { f, rng, svg, archPath, cuspedArch, onionDome, flower, marigold, rose, leaf, lari, garland, flame, glow, diya, tassel, lantern, cushion, bolster, bangles, candle, chandelier, urn, bouquet, monogram, ticketFront, ticketStub, ticketBack, punchTool, facade, crown, floor, icons, fleuron };
})();
