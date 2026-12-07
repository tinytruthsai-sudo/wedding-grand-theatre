/* =====================================================================
   SEVEN INDIVIDUAL INVITATION CARDS · each its own printed design
   ===================================================================== */
window.CARDS = (function () {
  const A = window.ART, D = window.WGT_DATA;

  const pad = (n) => String(n).padStart(2, "0");
  function toUTCStamp(date, hm) {
    // PKT = UTC+5, no daylight saving
    const [y, m, d] = date.split("-").map(Number), [hh, mm] = hm.split(":").map(Number);
    const t = new Date(Date.UTC(y, m - 1, d, hh - 5, mm));
    return `${t.getUTCFullYear()}${pad(t.getUTCMonth() + 1)}${pad(t.getUTCDate())}T${pad(t.getUTCHours())}${pad(t.getUTCMinutes())}00Z`;
  }
  function fmtTime(hm, lang) {
    let [h, m] = hm.split(":").map(Number);
    const pm = h >= 12; const h12 = ((h + 11) % 12) + 1;
    if (lang === "ur") return `${h12}:${pad(m)} ${pm ? "بجے شام" : "بجے صبح"}`;
    return `${h12}:${pad(m)} ${pm ? "PM" : "AM"}`;
  }
  function fmtDate(date, lang) {
    const [y, m, d] = date.split("-").map(Number);
    const wd = new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
    const months = { en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], ur: ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"] };
    return { weekday: D.weekdays[lang][wd], text: `${d} ${months[lang][m - 1]} ${y}`, day: d, wd: D.weekdays.en[wd] };
  }
  function googleCal(ev) {
    const c = D.couple;
    const p = new URLSearchParams({
      action: "TEMPLATE",
      text: `${ev.name} · ${c.groom.en} & ${c.bride.en}`,
      dates: `${toUTCStamp(ev.date, ev.start)}/${toUTCStamp(ev.date, ev.end)}`,
      details: `${ev.msg.en}\nDress code: ${ev.dress.en}\nThe Grand Wedding Production · Act ${ev.act}`,
      location: ev.venue, ctz: "Asia/Karachi"
    });
    return `https://calendar.google.com/calendar/render?${p.toString()}`;
  }
  function ics(ev) {
    const c = D.couple, esc = (s) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Grand Theatre//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      `UID:${ev.id}-2027-ayaan-zoya@wedding-grand-theatre`, `DTSTAMP:${toUTCStamp("2026-12-01", "05:00")}`,
      `DTSTART:${toUTCStamp(ev.date, ev.start)}`, `DTEND:${toUTCStamp(ev.date, ev.end)}`,
      `SUMMARY:${esc(`${ev.name} · ${c.groom.en} & ${c.bride.en}`)}`, `LOCATION:${esc(ev.venue)}`,
      `DESCRIPTION:${esc(`${ev.msg.en}\nDress code: ${ev.dress.en}`)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  }
  function downloadIcs(ev) {
    const blob = new Blob([ics(ev)], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `${ev.id}-ayaan-zoya-2027.ics`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const mapUrl = (ev) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.venue)}`;

  /* ---------- per-card ornaments ---------- */
  const s = (inner, vb, cls) => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${inner}</svg>`;
  const orn = {
    dholki: () => s(`<g transform="translate(-300 -420) scale(1)">${""}</g>
      <ellipse cx="100" cy="92" rx="70" ry="10" fill="#000" opacity=".25"/>
      <path d="M40,38 C70,28 130,28 160,38 V82 C130,92 70,92 40,82Z" fill="url(#g-wood)"/>
      <path d="M55,35 V86 M80,32 V89 M100,31 V90 M120,32 V89 M145,35 V86" stroke="#f2a71b" stroke-width="5" opacity=".8"/>
      <polyline points="44,42 156,52 44,62 156,72 44,82" fill="none" stroke="#efdcb0" stroke-width="2"/>
      <ellipse cx="40" cy="60" rx="9" ry="24" fill="#d9c49a" stroke="#3d1d0a" stroke-width="3"/><ellipse cx="160" cy="60" rx="10" ry="24" fill="#ead9b5" stroke="#3d1d0a" stroke-width="3"/>
      <path d="M120,4 L162,40 M76,6 L42,42" stroke="#7a4318" stroke-width="4" stroke-linecap="round"/>`, "0 0 200 110", "c-illus"),
    mayun: () => {
      let c = ""; for (let i = 0; i < 6; i++) c += A.marigold(20 + (i % 3) * 22, 20 + Math.floor(i / 3) * 22 + (i % 3) * 6, 12, i % 2 ? "#f39a12" : "#e4572e");
      c += A.leaf(70, 20, 30, 20, "#2e7d32") + A.leaf(20, 70, 30, 80, "#2e7d32");
      return ["tl", "tr", "bl", "br"].map((k) => s(c, "0 0 100 100", `c-corner ${k}`)).join("");
    },
    mehndi: () => {
      let p = `<path pathLength="1" d="M10,40 ${[...Array(9)].map((_, i) => `Q${30 + i * 40},${i % 2 ? 62 : 18} ${50 + i * 40},40`).join(" ")}"/>`;
      for (let i = 0; i < 9; i++) { const x = 30 + i * 40, y = i % 2 ? 56 : 24, d = i % 2 ? 1 : -1; p += `<path pathLength="1" d="M${x},${y} q-7,${d * 10} 0,${d * 16} q7,${-d * 6} 0,${-d * 16}"/><circle pathLength="1" cx="${x}" cy="${y + d * 22}" r="2.2"/>`; }
      p += `<circle pathLength="1" cx="200" cy="40" r="13"/><circle pathLength="1" cx="200" cy="40" r="6"/>${[...Array(8)].map((_, i) => `<path pathLength="1" d="M200,27 q5,-9 0,-14 q-5,5 0,14" transform="rotate(${i * 45} 200 40)"/>`).join("")}`;
      return s(`<g fill="none" stroke="#f0b35a" stroke-width="1.8" stroke-linecap="round" class="henna-line">${p}</g>`, "0 0 400 80", "c-henna");
    },
    nikah: () => s(`<path d="M60,40 C80,20 100,20 120,40" fill="none" stroke="#c9a96a" stroke-width="1.5"/>
      ${A.rose(90, 30, 10, "#fffdf8", "#e3d3bf")}${A.leaf(70, 34, 18, 200, "#9aa983")}${A.leaf(110, 34, 18, -20, "#9aa983")}${A.rose(72, 40, 6, "#fffdf8", "#e3d3bf")}${A.rose(108, 40, 6, "#fffdf8", "#e3d3bf")}
      <circle cx="40" cy="40" r="2" fill="#c9a96a"/><circle cx="140" cy="40" r="2" fill="#c9a96a"/><path d="M0,40 H34 M146,40 H180" stroke="#c9a96a"/>`, "0 0 180 60", "c-sprig"),
    baraat: () => s(`<path d="M0,170 V110 H40 V80 C40,50 70,40 80,30 C90,40 120,50 120,80 V110 H140 V70 C140,30 190,10 200,0 C210,10 260,30 260,70 V110 H280 V80 C280,50 310,40 320,30 C330,40 360,50 360,80 V110 H400 V170Z" fill="url(#g-gold)"/>
      <path d="M150,170 V110 C150,80 180,62 200,52 C220,62 250,80 250,110 V170Z" fill="#5e0f1f"/>
      ${[...Array(9)].map((_, i) => `<circle cx="${160 + i * 10}" cy="${108 - Math.sin((i / 8) * Math.PI) * 50}" r="2.6" fill="#fff1c1" class="chase" style="--d:${i % 3}"/>`).join("")}`, "0 0 400 170", "c-gate"),
    walima: () => s(`${[...Array(15)].map((_, i) => { const a = Math.PI + (i / 14) * Math.PI; return `<line x1="150" y1="100" x2="${150 + Math.cos(a) * 140}" y2="${100 + Math.sin(a) * 90}" stroke="#d9bf8a" stroke-width="${i % 2 ? 1 : 2}"/>`; }).join("")}
      <path d="M10,100 A140,90 0 0 1 290,100" fill="none" stroke="#d9bf8a" stroke-width="2"/><path d="M60,100 A90,58 0 0 1 240,100" fill="#0b1433" stroke="#d9bf8a" stroke-width="2"/>
      <path d="M150,60 l6,18 18,0 -14,11 6,18 -16,-11 -16,11 6,-18 -14,-11 18,0z" fill="#d9bf8a" transform="translate(0 -6) scale(1)"/>`, "0 0 300 104", "c-fan"),
    qawwali: () => s(`${A.lantern(30, 0, 70, 1, "url(#g-brass)", "#ffcf7a", { sway: false })}`, "0 0 60 130", "c-lamp l") + s(`${A.lantern(30, 0, 70, 1, "url(#g-brass)", "#ffcf7a", { sway: false })}`, "0 0 60 130", "c-lamp r")
  };

  function render(ev, lang) {
    const T = D.t[lang], d = fmtDate(ev.date, lang);
    const title = `${T.act} ${ev.act}`;
    const ornament = orn[ev.id] ? orn[ev.id]() : "";
    const details = `
      <dl class="c-details">
        <div><dt>${T.date}</dt><dd><span class="c-wd">${d.weekday}</span> ${d.text}</dd></div>
        <div><dt>${T.time}</dt><dd>${fmtTime(ev.start, lang)} <small>PKT</small></dd></div>
        <div><dt>${T.venue}</dt><dd>${ev.venue}</dd></div>
        <div><dt>${T.dress}</dt><dd>${ev.dress[lang]}</dd></div>
      </dl>`;
    const actions = `
      <div class="c-actions">
        <a class="c-btn" href="${googleCal(ev)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5" stroke="currentColor" stroke-width="1.6"/></svg>${T.cal_g}</a>
        <button class="c-btn" type="button" data-ics="${ev.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>${T.cal_ics}</button>
        <a class="c-btn" href="${mapUrl(ev)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.2" fill="currentColor"/></svg>${T.map}</a>
      </div>
      <p class="c-note">${lang === "ur" ? "مقام کا نقشہ عارضی ہے، اصل پتہ جلد شامل کیا جائے گا۔" : "Map link is a placeholder until the final venue address is confirmed."}</p>`;
    const msg = `<p class="c-msg" dir="auto">${ev.msg[lang]}</p>`;
    const head = `<p class="c-act">${title}</p><h2 id="card-title" class="c-title">${ev.name}</h2><p class="c-ur" lang="ur" dir="rtl">${ev.ur}</p>`;
    const couple = `<p class="c-couple">${D.couple.groom[lang]} <span>&amp;</span> ${D.couple.bride[lang]}</p>`;
    const close = `<button class="c-close" type="button" data-close aria-label="${T.back_stage}"><span aria-hidden="true">✕</span><span class="c-close-t">${T.back_stage}</span></button>`;

    const layouts = {
      dholki: `<div class="c-inner">${ornament}<div class="c-stamp">${title}</div>${head.replace(`<p class="c-act">${title}</p>`, "")}<p class="c-tag">${ev.tag}</p>${msg}${couple}${details}${actions}</div>`,
      mayun: `${ornament}<div class="c-inner">${head}<div class="c-divider"><i></i><i></i><i></i></div>${msg}${couple}${details}${actions}</div>`,
      mehndi: `<div class="c-inner"><div class="c-arch-top">${head}</div>${ornament}${msg}${couple}${details}${actions}</div>`,
      nikah: `<div class="c-inner">${ornament}<p class="c-basmala">${lang === "ur" ? "بسم اللہ الرحمن الرحیم" : "In the name of Allah, the Most Gracious, the Most Merciful"}</p>${head}${msg}${couple}${details}${actions}</div>`,
      baraat: `${ornament}<div class="c-inner"><div class="c-shimmer" aria-hidden="true"></div>${head}<p class="c-tag">${ev.tag}</p>${msg}${couple}${details}${actions}</div>`,
      walima: `<div class="c-inner">${ornament}${head}<p class="c-tag">${lang === "ur" ? "میزبان: ملک خاندان" : "Hosted by the Malik family"}</p>${msg}${couple}${details}${actions}</div>`,
      qawwali: `<div class="c-inner">${ornament}<p class="c-prog">${lang === "ur" ? "پروگرام · شامِ محفل" : "Programme · An Evening Mehfil"}</p><p class="c-ur-big" lang="ur" dir="rtl">${ev.ur}</p><h2 id="card-title" class="c-title">${ev.name}</h2><p class="c-act">${title}</p>${msg}${couple}${details}${actions}</div>`
    };
    return `${close}<article class="inv-card card-${ev.id}" lang="${lang === "ur" ? "ur" : "en"}">${layouts[ev.id]}</article>`;
  }

  return { render, googleCal, downloadIcs, mapUrl, fmtDate, fmtTime, toUTCStamp };
})();
