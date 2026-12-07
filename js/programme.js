/* =====================================================================
   THE PROGRAMME · families, love story, backstage archive, reply ticket,
   curtain call, sharing, QR code
   ===================================================================== */
window.PROGRAMME = (function () {
  const A = window.ART, D = window.WGT_DATA, C = window.WGT_CONFIG;
  const $ = (q, el = document) => el.querySelector(q);

  const shareUrl = () => C.publicUrl || location.href.split("#")[0];
  const shareText = (lang) => lang === "ur"
    ? `آپ مدعو ہیں: دی گرینڈ ویڈنگ پروڈکشن · ایان اور زویا · لاہور، مارچ ۲۰۲۷۔ اپنا ٹکٹ کھولیں: ${shareUrl()}`
    : `You are invited to The Grand Wedding Production · Ayaan & Zoya · Lahore, March 2027. Open your theatre ticket: ${shareUrl()}`;

  const backBtn = (lang) => `<button class="ov-back" type="button" data-back><span aria-hidden="true">‹</span> ${D.t[lang].back_stage}</button>`;

  /* ---------------- Programme menu (a playbill) ---------------- */
  function programme(lang) {
    const T = D.t[lang];
    const row = (route, num, label, extra = "") => `<li><button type="button" data-go="${route}"><span class="pb-num">${num}</span><span class="pb-label">${label}</span><span class="pb-dots" aria-hidden="true"></span><span class="pb-extra">${extra}</span></button></li>`;
    const acts = D.events.map((e) => { const d = window.CARDS.fmtDate(e.date, lang); return row(`act/${e.id}`, e.act, `${e.name} <span lang="ur" class="pb-ur">${e.ur}</span>`, `${d.day} ${lang === "ur" ? "مارچ" : "Mar"}`); }).join("");
    return `<div class="playbill" tabindex="-1">
      <button class="pb-close" type="button" data-back aria-label="${T.back_stage}">✕</button>
      <p class="pb-kicker">The Grand Theatre · Lahore</p>
      <h2 class="pb-title">${T.programme}</h2>
      <p class="pb-sub">The Grand Wedding Production · Seven Acts of One Celebration</p>
      <ol class="pb-list">
        ${row("prologue", "✦", T.prologue)}
        ${row("families", "✦", T.families)}
        ${row("story", "✦", T.story)}
        ${acts}
        ${row("archive", "✦", T.archive)}
        ${row("rsvp", "✦", T.rsvp)}
        ${row("finale", "✦", T.finale)}
      </ol>
      <button class="pb-replay" type="button" data-replay>↺ ${T.replay}</button>
    </div>`;
  }

  /* ---------------- The Families (programme booklet) ---------------- */
  function families(lang) {
    const c = D.couple, ur = lang === "ur";
    return `${backBtn(lang)}
    <div class="booklet">
      <div class="bk-cover" aria-hidden="true"><div class="bk-cover-in">${A.svg(A.monogram(100, 100, 70), "bk-mono", "0 0 200 200", "xMidYMid meet")}<p>The Company</p><small>A programme for honoured guests</small></div></div>
      <div class="bk-pages">
        <section class="bk-page">
          <p class="bk-kicker">${ur ? "دولہا کا خاندان" : "The House of Malik"}</p>
          <h3>${c.groomParents[lang]}</h3>
          <p>${ur ? "اپنے صاحبزادے" : "request the pleasure of your company at the wedding of their son"}</p>
          <p class="bk-name">${c.groom[lang]}</p>
          <p class="bk-role">${ur ? "بطور دولہا" : "as The Groom"}</p>
        </section>
        <div class="bk-spine" aria-hidden="true">${A.svg(A.monogram(60, 60, 44), "", "0 0 120 120", "xMidYMid meet")}</div>
        <section class="bk-page">
          <p class="bk-kicker">${ur ? "دلہن کا خاندان" : "The House of Ahmed"}</p>
          <h3>${c.brideParents[lang]}</h3>
          <p>${ur ? "اپنی صاحبزادی" : "joyfully announce the marriage of their daughter"}</p>
          <p class="bk-name">${c.bride[lang]}</p>
          <p class="bk-role">${ur ? "بطور دلہن" : "as The Bride"}</p>
        </section>
      </div>
      <div class="bk-joint">
        <p class="bk-bism">${D.t[lang].bismillah}</p>
        <p dir="auto">${ur
          ? "ملک اور احمد خاندان دلی مسرت کے ساتھ آپ کو ایک جشن کے سات حصوں میں مدعو کرتے ہیں۔ آپ کی موجودگی ہمارے لیے باعثِ عزت اور آپ کی دعائیں ہمارا سب سے قیمتی تحفہ ہوں گی۔"
          : "Together, the Malik and Ahmed families invite you to seven acts of one celebration. Your presence would honour us, and your prayers will be the most treasured gift of all."}</p>
        <p class="bk-sign">${ur ? "منجانب: ملک و احمد خاندان" : "With warm regards, the Malik & Ahmed families"}</p>
      </div>
    </div>`;
  }

  /* ---------------- A Love Story ---------------- */
  const storyPages = [
    { k: "Act of Chance · 2021", h: "The Last Copy of Faiz", p: "It began at the Lahore book fair, between two crowded stalls and one last copy of Faiz. Zoya reached for it first; Ayaan insisted she keep it. A week later she returned it, with a note tucked inside the cover." },
    { k: "Letters & Chai · 2022 – 2024", h: "Sundays, Always", p: "The note became letters, the letters became long walks by the canal, and every Sunday there was chai at a small dhaba near Anarkali, where the waiter learned their order long before they admitted anything." },
    { k: "The Proposal · 2025", h: "By the Fountains", p: "On a winter evening at the old Mughal gardens, with both families waiting quietly by the fountains, Ayaan asked the question he had carried for years. Zoya said yes before he could finish the sentence." }
  ];
  function story(lang) {
    const ur = lang === "ur";
    const portraits = [["Ayaan", "#14245a"], ["Zoya", "#5e0f1f"]].map(([n, c]) => `<figure class="portrait"><div class="pf-frame">${A.svg(`<rect width="160" height="200" fill="${c}"/><circle cx="80" cy="78" r="30" fill="#f4ead5" opacity=".22"/><path d="M28,200 C30,140 130,140 132,200Z" fill="#f4ead5" opacity=".22"/><rect width="160" height="200" fill="url(#p-damask)"/>`, "", "0 0 160 200", "xMidYMid slice")}</div><figcaption>${n}<small>${ur ? "تصویر جلد" : "Portrait to come"}</small></figcaption></figure>`).join("");
    const scenery = A.svg(`<rect width="1200" height="300" fill="#0d1a3f"/>${[...Array(40)].map((_, i) => `<circle cx="${(i * 97) % 1200}" cy="${(i * 53) % 120}" r="1.3" fill="#fff" opacity=".6"/>`).join("")}
      <path d="M0,220 Q600,160 1200,220 V300 H0Z" fill="#1a1030"/>
      ${[120, 330, 870, 1080].map((x, i) => `<path d="M${x - 70},240 L${x},190 L${x + 70},240Z" fill="${["#a8572f", "#5e0f1f", "#1f6b4a", "#a8572f"][i]}"/><rect x="${x - 60}" y="240" width="120" height="50" fill="#2a1406"/>${[0, 1, 2, 3].map((k) => `<rect x="${x - 50 + k * 26}" y="250" width="18" height="26" fill="${["#f2a71b", "#d8381f", "#f4ead5", "#2a8fb5"][k]}"/>`).join("")}${A.lantern(x, 190, 215, 0.6)}`).join("")}
      <g transform="translate(560 168)"><circle cx="0" cy="0" r="12" fill="#f4ead5" opacity=".9"/><path d="M-16,90 L-12,16 H12 L16,90Z" fill="#f4ead5" opacity=".9"/></g>
      <g transform="translate(640 172)"><circle cx="0" cy="0" r="12" fill="#f4ead5" opacity=".9"/><path d="M-22,90 C-22,40 -14,16 0,16 C14,16 22,40 22,90Z" fill="#f4ead5" opacity=".9"/></g>
      <rect x="582" y="196" width="34" height="22" fill="#d8381f" transform="rotate(-8 600 207)"/>
      ${A.garland(0, 30, 600, 20, 30, 18, ["#f2a71b", "#d8381f"], 6)}${A.garland(600, 20, 1200, 30, 30, 18, ["#d8381f", "#f2a71b"], 6)}`, "st-scene", "0 0 1200 300", "xMidYMid slice");
    return `${backBtn(lang)}
      <div class="story">
        <div class="st-scenery">${scenery}<p class="st-cap">${ur ? "منظر: لاہور کتاب میلہ، ایک شام" : "Scenery: an evening at the Lahore book fair"}</p></div>
        <div class="st-body">
          <div class="portraits">${portraits}${A.svg(A.monogram(60, 60, 50), "st-mono", "0 0 120 120", "xMidYMid meet")}</div>
          <div class="letter" id="letter">
            <p class="lt-to">My dearest guests,</p>
            ${storyPages.map((p, i) => `<article class="lt-page${i === 0 ? " is-on" : ""}" data-p="${i}" aria-hidden="${i ? "true" : "false"}"><p class="lt-k">${p.k}</p><h3>${p.h}</h3><p class="lt-p">${p.p}</p></article>`).join("")}
            <p class="lt-sign">With love, Ayaan &amp; Zoya</p>
            <div class="lt-nav"><button type="button" data-turn="-1" aria-label="Previous page">‹</button><span class="lt-count" aria-live="polite">1 / ${storyPages.length}</span><button type="button" data-turn="1" aria-label="Turn the page">›</button></div>
            ${ur ? `<p class="lt-note" lang="ur" dir="rtl">یہ کہانی نمونے کے طور پر لکھی گئی ہے۔</p>` : `<p class="lt-note">A fictional sample story for this demo invitation.</p>`}
          </div>
        </div>
      </div>`;
  }
  function bindStory(root) {
    let page = 0; const pages = root.querySelectorAll(".lt-page"), count = root.querySelector(".lt-count");
    root.querySelectorAll("[data-turn]").forEach((b) => b.addEventListener("click", () => {
      const next = Math.max(0, Math.min(pages.length - 1, page + Number(b.dataset.turn)));
      if (next === page) return;
      const dir = next > page ? "fwd" : "back";
      const cur = pages[page]; cur.classList.add(`turn-${dir}`);
      setTimeout(() => { cur.classList.remove("is-on", `turn-${dir}`); cur.setAttribute("aria-hidden", "true"); pages[next].classList.add("is-on", `in-${dir}`); pages[next].setAttribute("aria-hidden", "false"); setTimeout(() => pages[next].classList.remove(`in-${dir}`), 700); }, reduced() ? 0 : 520);
      page = next; count.textContent = `${page + 1} / ${pages.length}`;
    }));
  }

  /* ---------------- The Backstage Archive (gallery) ---------------- */
  function archive(lang) {
    const ur = lang === "ur";
    let bulbs = ""; for (let i = 0; i < 9; i++) bulbs += `<i style="--i:${i}"></i>`;
    return `${backBtn(lang)}
      <div class="archive">
        <header class="ar-head"><div class="ar-mirror"><div class="ar-bulbs">${bulbs}</div><h2>${D.t[lang].archive}</h2><p>${ur ? "پردے کے پیچھے کی یادیں۔ اصل تصاویر جلد شامل کی جائیں گی۔" : "Backstage memories and printed keepsakes. Illustrated placeholders until the real photographs arrive."}</p></div></header>
        <ul class="ar-wall">
          ${D.gallery.map((g, i) => `<li class="ar-item" style="--r:${[-3, 2, -1.5, 3, -2.5, 1.5, -3, 2][i]}deg"><button type="button" data-photo="${i}"><span class="ar-pin" aria-hidden="true"></span><span class="ar-frame"><img src="${g.src}" alt="${g.cap} (illustrated placeholder)" loading="lazy" decoding="async" width="600" height="450"></span><span class="ar-cap">${g.cap}<small>${g.note}</small></span></button></li>`).join("")}
        </ul>
      </div>`;
  }
  let lbIndex = 0, lbPrevFocus = null;
  function openLightbox(i) {
    const lb = $("#lightbox"); lbIndex = i; lbPrevFocus = document.activeElement;
    lb.innerHTML = `<button class="lb-close" type="button" aria-label="Close photograph">✕</button><button class="lb-nav lb-prev" type="button" aria-label="Previous photograph">‹</button>
      <figure class="lb-fig"><div class="lb-frame"><img alt="" draggable="false"></div><figcaption class="lb-cap"></figcaption></figure>
      <button class="lb-nav lb-next" type="button" aria-label="Next photograph">›</button>`;
    lb.hidden = false; requestAnimationFrame(() => lb.classList.add("is-open"));
    showPhoto(0);
    lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lb.querySelector(".lb-prev").addEventListener("click", () => showPhoto(-1));
    lb.querySelector(".lb-next").addEventListener("click", () => showPhoto(1));
    let x0 = null;
    lb.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
    lb.addEventListener("pointerup", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) showPhoto(e.clientX < x0 ? 1 : -1); x0 = null; });
    lb.addEventListener("pointercancel", () => { x0 = null; });
    lb.querySelector(".lb-close").focus();
  }
  function showPhoto(step) {
    const n = D.gallery.length; lbIndex = (lbIndex + step + n) % n;
    const g = D.gallery[lbIndex], lb = $("#lightbox"), img = lb.querySelector("img"), fig = lb.querySelector(".lb-fig");
    fig.classList.remove("swap-l", "swap-r"); void fig.offsetWidth; if (step) fig.classList.add(step > 0 ? "swap-l" : "swap-r");
    img.src = g.src; img.alt = `${g.cap} (illustrated placeholder)`;
    lb.querySelector(".lb-cap").innerHTML = `${g.cap}<small>${lbIndex + 1} / ${n} · ${g.note}</small>`;
  }
  function closeLightbox() {
    const lb = $("#lightbox"); lb.classList.remove("is-open"); setTimeout(() => { lb.hidden = true; lb.innerHTML = ""; }, 250);
    if (lbPrevFocus) lbPrevFocus.focus();
  }

  /* ---------------- The Reply Ticket (RSVP) ---------------- */
  function rsvp(lang) {
    const ur = lang === "ur", T = D.t[lang];
    const live = !!C.rsvpEndpoint;
    return `${backBtn(lang)}
      <div class="boxoffice">
        <div class="bo-window" aria-hidden="true"><span class="bo-sign">BOX OFFICE</span><div class="bo-glass"></div><div class="bo-slot"></div></div>
        <form class="reply-ticket" id="rsvp-form" novalidate>
          <div class="rt-stub" aria-hidden="true"><span>REPLY</span><span>Nº ${window.WGT_SERIAL || "0313-00000"}</span></div>
          <div class="rt-body">
            <h2>${T.rsvp}</h2>
            <p class="rt-sub">${ur ? "براہِ کرم یکم مارچ ۲۰۲۷ تک جواب دیں" : "Kindly reply by 1 March 2027"}</p>
            <label class="rt-field"><span>${ur ? "مہمان کا نام" : "Guest name"}</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <fieldset class="rt-field rt-attend"><legend>${ur ? "شرکت" : "Attendance"}</legend>
              <label><input type="radio" name="attending" value="yes" required> <span>${ur ? "خوشی سے شرکت کریں گے" : "Joyfully accepts"}</span></label>
              <label><input type="radio" name="attending" value="no"> <span>${ur ? "معذرت کے ساتھ" : "Regretfully declines"}</span></label>
            </fieldset>
            <div class="rt-field rt-guests"><span id="g-lbl">${ur ? "مہمانوں کی تعداد" : "Number of guests"}</span>
              <div class="stepper" role="group" aria-labelledby="g-lbl"><button type="button" data-step="-1" aria-label="Fewer guests">−</button><output name="guests" aria-live="polite">1</output><button type="button" data-step="1" aria-label="More guests">+</button></div></div>
            <fieldset class="rt-field rt-events"><legend>${ur ? "کن تقریبات میں شرکت کریں گے؟" : "Which acts will you attend?"}</legend>
              ${D.events.map((e) => `<label><input type="checkbox" name="events" value="${e.id}" checked><span>${e.act} · ${e.name}</span></label>`).join("")}
            </fieldset>
            <label class="rt-field"><span>${ur ? "پیغام (اختیاری)" : "A message for the couple (optional)"}</span><textarea name="message" rows="3" maxlength="500"></textarea></label>
            <p class="rt-err" role="alert" hidden></p>
            <button class="rt-submit" type="submit">${ur ? "اپنی نشست محفوظ کریں" : "Reserve my seat"}</button>
            <p class="rt-mode">${live ? (ur ? "آپ کا جواب محفوظ طریقے سے میزبانوں کو بھیجا جائے گا۔" : "Your reply will be sent to the hosts.") : (ur ? "پیش نظارہ: جواب صرف اسی ڈیوائس پر محفوظ ہوگا جب تک فارم سروس منسلک نہ ہو۔ میزبان تک پہنچانے کے لیے واٹس ایپ استعمال کریں۔" : "Preview mode: no form service is connected yet, so replies are kept on this device only. Use the WhatsApp button after reserving to send your reply to the family.")}</p>
          </div>
          <div class="rt-stamp" aria-hidden="true">RESERVED</div>
        </form>
        <div class="rt-done" id="rsvp-done" hidden tabindex="-1"></div>
      </div>`;
  }
  function bindRsvp(root, lang) {
    const form = root.querySelector("#rsvp-form"), out = form.querySelector("output"), err = form.querySelector(".rt-err");
    const ur = lang === "ur";
    form.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { out.value = Math.max(1, Math.min(10, Number(out.value) + Number(b.dataset.step))); }));
    form.querySelectorAll('input[name="attending"]').forEach((r) => r.addEventListener("change", () => {
      const no = form.attending.value === "no";
      form.querySelector(".rt-events").disabled = no; form.querySelector(".rt-guests").classList.toggle("is-off", no);
    }));
    form.addEventListener("submit", async (e) => {
      e.preventDefault(); err.hidden = true;
      const name = form.name.value.trim(), attending = form.attending.value;
      const events = [...form.querySelectorAll('input[name="events"]:checked')].map((i) => i.value);
      if (!name) return showErr(ur ? "براہِ کرم اپنا نام لکھیں۔" : "Please enter your name.", form.name);
      if (!attending) return showErr(ur ? "براہِ کرم شرکت کا انتخاب کریں۔" : "Please choose whether you can attend.", form.querySelector('input[name="attending"]'));
      if (attending === "yes" && !events.length) return showErr(ur ? "کم از کم ایک تقریب منتخب کریں۔" : "Please choose at least one act.", form.querySelector('input[name="events"]'));
      const reply = { name, attending, guests: attending === "yes" ? Number(out.value) : 0, events: attending === "yes" ? events : [], message: form.message.value.trim(), at: new Date().toISOString() };
      let sent = false;
      if (C.rsvpEndpoint) {
        try {
          const body = { ...reply, events: reply.events.join(", "), subject: `RSVP · ${name}` };
          if (C.rsvpAccessKey) body.access_key = C.rsvpAccessKey;
          const r = await fetch(C.rsvpEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
          sent = r.ok;
        } catch (_) { sent = false; }
      }
      try { localStorage.setItem("wgt-rsvp", JSON.stringify(reply)); } catch (_) {}
      form.classList.add("is-stamped");
      setTimeout(() => form.classList.add("is-posted"), reduced() ? 0 : 900);
      setTimeout(() => { form.hidden = true; root.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" }); showDone(reply, sent); }, reduced() ? 0 : 1700);
    });
    function showErr(msg, el) { err.textContent = msg; err.hidden = false; if (el) el.focus(); }
    function showDone(reply, sent) {
      const done = root.querySelector("#rsvp-done");
      const names = reply.events.map((id) => D.events.find((e) => e.id === id).name).join(", ");
      const text = `RSVP · The Grand Wedding Production\nName: ${reply.name}\n${reply.attending === "yes" ? `Attending: Yes (${reply.guests} guest${reply.guests > 1 ? "s" : ""})\nActs: ${names}` : "Attending: Regretfully declines"}${reply.message ? `\nMessage: ${reply.message}` : ""}`;
      const wa = `https://wa.me/${C.hostWhatsApp || ""}?text=${encodeURIComponent(text)}`;
      done.innerHTML = `<div class="rd-ticket">${A.svg(A.monogram(60, 60, 50), "rd-mono", "0 0 120 120", "xMidYMid meet")}
        <h3>${reply.attending === "yes" ? (ur ? "آپ کی نشست محفوظ ہے" : "Your seat is reserved") : (ur ? "آپ کا جواب موصول ہوا" : "Thank you for letting us know")}</h3>
        <p>${reply.attending === "yes" ? (ur ? `${reply.name}، ہم آپ کے منتظر ہیں۔` : `${reply.name}, we cannot wait to celebrate with you.`) : (ur ? `${reply.name}، آپ کی دعائیں ہمارے ساتھ ہیں۔` : `${reply.name}, you will be in our thoughts and our prayers will be with you.`)}</p>
        <p class="rd-mode">${sent ? (ur ? "آپ کا جواب میزبانوں کو بھیج دیا گیا ہے۔" : "Your reply has been sent to the hosts.") : (ur ? "یہ جواب ابھی صرف اس ڈیوائس پر محفوظ ہے۔ میزبانوں تک پہنچانے کے لیے واٹس ایپ پر بھیجیں۔" : "This reply is saved on this device only. Send it on WhatsApp so the family receives it.")}</p>
        <a class="rd-wa" href="${wa}" target="_blank" rel="noopener">${ur ? "واٹس ایپ پر جواب بھیجیں" : "Send my reply on WhatsApp"}</a>
        <button type="button" class="rd-again">${ur ? "جواب میں تبدیلی" : "Change my reply"}</button></div>`;
      done.hidden = false; done.focus();
      done.querySelector(".rd-again").addEventListener("click", () => { form.hidden = false; form.classList.remove("is-stamped", "is-posted"); done.hidden = true; form.name.focus(); });
    }
  }

  /* ---------------- Curtain Call (closing, sharing, QR) ---------------- */
  function qrSvg(text) {
    if (typeof qrcode !== "function") return "";
    const q = qrcode(0, "M"); q.addData(text); q.make();
    const n = q.getModuleCount(); let d = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c},${r}h1v1h-1z`;
    return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="QR code for the invitation link" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fbf3df"/><path d="${d}" fill="#14245a"/></svg>`;
  }
  function finale(lang) {
    const T = D.t[lang], ur = lang === "ur", url = shareUrl();
    const isLocal = /^(file:|http:\/\/(localhost|127\.|192\.168\.|10\.))/.test(url);
    return `<div class="finale">
      <p class="fn-kicker">${T.finale}</p>
      ${A.svg(A.monogram(60, 60, 54), "fn-mono", "0 0 120 120", "xMidYMid meet")}
      <h2 class="fn-names">${D.couple.groom[lang]} <span>&amp;</span> ${D.couple.bride[lang]}</h2>
      <p class="fn-closing" dir="auto">${T.closing}</p>
      <p class="fn-thanks">${ur ? "اس پیشکش کا حصہ بننے کا شکریہ۔ آپ کی نشست ہمیشہ آپ کی منتظر رہے گی۔" : "Thank you for being part of this production. Your seat will always be waiting."}</p>
      <div class="fn-share">
        <a class="fn-btn wa" href="https://wa.me/?text=${encodeURIComponent(shareText(lang))}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-3.6A8 8 0 1 1 8 19z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 8.5c0 3 2.5 6 6 6.5l1-1.6-2-1-1 .9c-1-.4-2.2-1.6-2.6-2.6l.9-1-1-2z" fill="currentColor"/></svg>${ur ? "واٹس ایپ پر بھیجیں" : "Share on WhatsApp"}</a>
        <button class="fn-btn" type="button" data-copy><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>${ur ? "لنک کاپی کریں" : "Copy invitation link"}</button>
        <button class="fn-btn" type="button" data-native hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6h14v-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>${ur ? "شیئر کریں" : "Share"}</button>
      </div>
      <figure class="fn-qr"><div class="qr-ticket">${qrSvg(url)}</div><figcaption>${ur ? "دعوت نامہ کھولنے کے لیے اسکین کریں" : "Scan to open the invitation"}<small>${url}</small>${isLocal ? `<em>${ur ? "یہ پیش نظارہ کا پتہ ہے۔ اشاعت کے بعد QR خود بخود عوامی لنک دکھائے گا۔" : "This is the local preview address. Once published, the QR code points to the public link automatically."}</em>` : ""}</figcaption></figure>
      <div class="fn-actions"><button class="fn-btn ghost" type="button" data-replay>↺ ${T.replay}</button><button class="fn-btn ghost" type="button" data-back>${T.back_stage}</button></div>
    </div>`;
  }
  function bindFinale(root, lang, toast) {
    root.querySelector("[data-copy]").addEventListener("click", async () => {
      const url = shareUrl(); let ok = false;
      try { await navigator.clipboard.writeText(url); ok = true; } catch (_) {
        const ta = document.createElement("textarea"); ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch (_) {} ta.remove();
      }
      toast(ok ? (lang === "ur" ? "لنک کاپی ہو گیا" : "Invitation link copied") : url);
    });
    const nb = root.querySelector("[data-native]");
    if (navigator.share) {
      nb.hidden = false;
      nb.addEventListener("click", () => navigator.share({ title: "The Grand Wedding Production", text: shareText(lang).replace(shareUrl(), "").trim(), url: shareUrl() }).catch(() => {}));
    }
  }

  const reduced = () => document.body.classList.contains("reduced-motion");

  return { programme, families, story, bindStory, archive, openLightbox, closeLightbox, showPhoto, rsvp, bindRsvp, finale, bindFinale, shareUrl, shareText };
})();
