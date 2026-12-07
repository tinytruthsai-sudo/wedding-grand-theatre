/* =====================================================================
   THE WEDDING GRAND THEATRE · stage manager
   Opening sequence, revolving stage, live clock, music, routing, i18n.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.ART, S = window.SCENES, D = window.WGT_DATA, C = window.WGT_CONFIG, P = window.PROGRAMME, K = window.CARDS;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const body = document.body;

  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => mq.matches;
  const syncMotion = () => body.classList.toggle("reduced-motion", reduced());
  syncMotion(); mq.addEventListener && mq.addEventListener("change", syncMotion);

  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
  const state = { lang: store.get("wgt-lang") === "ur" ? "ur" : "en", cur: -1, busy: false, phase: "intro", overlay: null, pendingRoute: null, introToken: 0, lastFocus: null, musicWanted: false };
  const T = () => D.t[state.lang];
  const wait = (ms, token) => new Promise((res, rej) => setTimeout(() => (token !== undefined && token !== state.introToken ? rej("skip") : res()), ms));
  const play = (el, frames, opts) => (el && el.animate ? el.animate(frames, Object.assign({ fill: "both", easing: "cubic-bezier(.6,.05,.3,1)" }, opts)) : { finished: Promise.resolve(), cancel() {} });

  /* ------------------------------------------------------------------
     BUILD PERSISTENT PIECES
  ------------------------------------------------------------------ */
  function serial() {
    let s = store.get("wgt-serial");
    if (!s) { s = `0313-${String(Math.floor(10000 + Math.random() * 89999))}`; store.set("wgt-serial", s); }
    window.WGT_SERIAL = s;
    return s;
  }
  const SERIAL = serial();

  function buildIntro() {
    $("#ticket-front").innerHTML = A.ticketFront(SERIAL) + `<span class="stub-piece" aria-hidden="true">${A.ticketStub(SERIAL)}</span>`;
    $("#ticket-back").innerHTML = A.ticketBack(SERIAL);
    $("#punch").innerHTML = A.punchTool();
    $("#facade").innerHTML = A.facade();
    const fsvg = $("#facade svg"); if (fsvg && innerWidth > innerHeight * 0.95) fsvg.setAttribute("preserveAspectRatio", "xMidYMax meet");
  }
  function buildTheatre() {
    $("#crown").innerHTML = A.crown();
    $("#stage-floor").innerHTML = A.floor();
    ["#mc-l", "#mc-r"].forEach((id) => { let h = ""; for (let i = 0; i < 10; i++) h += `<span class="strip" style="--i:${i}"></span>`; $(id).innerHTML = h + `<span class="fringe"></span>`; });
    let fl = ""; for (let i = 0; i < 15; i++) fl += `<i style="--i:${i}"></i>`; $(".footlights").innerHTML = fl;
    const row = $("#emblem-row");
    row.innerHTML = S.list.map((sc, i) => {
      const ev = D.events[i - 1];
      const label = i === 0 ? T().prologue : `${T().act} ${ev.act}: ${ev.name}`;
      return `<button class="emblem" type="button" role="tab" data-i="${i}" aria-selected="false" aria-label="${label}" title="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${A.icons[sc.id]}</svg><span class="em-num" aria-hidden="true">${i === 0 ? "✦" : ev.act}</span></button>`;
    }).join("");
  }

  /* ------------------------------------------------------------------
     OPENING SEQUENCE
  ------------------------------------------------------------------ */
  async function enter() {
    if (state.phase !== "intro" || body.classList.contains("entering")) return;
    body.classList.add("entering");
    const token = ++state.introToken;
    if ($("#opt-music").checked) startMusic(true);
    if (reduced()) { await quickEnter(); return; }
    const rig = $("#ticket-rig"), ticket = $("#ticket"), punch = $("#punch");
    try {
      // 1. lift
      ticket.classList.add("lifted"); await wait(520, token);
      // 2. punch
      punch.classList.add("in"); await wait(420, token);
      punch.classList.add("bite"); await wait(120, token);
      $(".stub-hole", ticket).setAttribute("opacity", "1"); ticket.classList.add("punched"); spawnChad(); await wait(380, token);
      punch.classList.remove("bite"); punch.classList.add("out"); await wait(200, token);
      // 3. tear the stub along the perforation
      ticket.classList.add("torn"); await wait(650, token);
      // 4. flip into the entrance pass
      ticket.classList.add("flipped"); await wait(1350, token);
      // 5. camera to the theatre entrance
      body.classList.add("to-facade"); await wait(900, token);
      body.classList.add("doors-open"); await wait(1000, token);
      body.classList.add("dolly"); await wait(900, token);
      // 6. the house: curtains, spotlight, reveal
      showHouse(); await wait(700, token);
      $("#spot").classList.add("on"); await wait(1100, token);
      $("#stage").classList.add("curtains-open"); await wait(900, token);
      $("#spot").classList.remove("on");
      await wait(1500, token);
      finishIntro();
    } catch (e) { /* skipped */ }
  }
  function spawnChad() {
    const c = document.createElement("span"); c.className = "chad"; $("#ticket-rig").appendChild(c);
    setTimeout(() => c.remove(), 1600);
  }
  async function quickEnter() {
    showHouse(); $("#stage").classList.add("curtains-open"); finishIntro();
  }
  function showHouse() {
    body.classList.remove("phase-intro"); body.classList.add("phase-house");
    if (state.cur < 0) mountScene(0, true);
  }
  function finishIntro() {
    state.introToken++;
    body.classList.remove("phase-intro", "phase-house", "entering", "to-facade", "doors-open", "dolly");
    body.classList.add("phase-stage");
    $("#stage").classList.add("curtains-open"); $("#spot").classList.remove("on");
    state.phase = "stage";
    if (state.cur < 0) mountScene(0, true);
    revealCurrent();
    const r = state.pendingRoute; state.pendingRoute = null;
    if (r && r !== "prologue") route(r); else if (!location.hash) setHash("prologue", true);
    $("#btn-programme").focus({ preventScroll: true });
  }
  function skipIntro() {
    if (state.phase !== "intro") return;
    if ($("#opt-music").checked && !body.classList.contains("entering")) startMusic(true);
    finishIntro();
  }
  function replayIntro() {
    closeOverlay(true); closeCard(true);
    state.phase = "intro"; state.introToken++;
    body.className = ""; syncMotion(); body.classList.add("phase-intro");
    $("#stage").classList.remove("curtains-open", "curtain-call");
    buildIntro();
    ["lifted", "punched", "torn", "flipped"].forEach((c) => $("#ticket").classList.remove(c));
    $("#punch").className = "punch";
    setHash("prologue", true);
    setTimeout(() => $("#ticket").focus(), 50);
  }

  /* ------------------------------------------------------------------
     THE REVOLVING STAGE
  ------------------------------------------------------------------ */
  function buildSet(sc) {
    const el = document.createElement("div");
    el.className = `set set-${sc.id}`; el.dataset.id = sc.id;
    const wings = A.svg(sc.wings(), "layer-svg");
    el.innerHTML = `<div class="layer bd">${A.svg(sc.bd(), "layer-svg")}</div>
      <div class="layer wing wing-l">${wings}</div><div class="layer wing wing-r">${wings}</div>
      <div class="turn"><div class="layer mid">${A.svg(sc.mid(), "layer-svg")}</div><div class="layer front">${A.svg(sc.front(), "layer-svg")}</div></div>`;
    return el;
  }
  function applyLight(sc) {
    const st = $("#stage"); st.style.setProperty("--light", sc.light); st.style.setProperty("--beam", sc.beam); st.dataset.scene = sc.id;
  }
  function mountScene(i, instant) {
    const sc = S.list[i], el = buildSet(sc);
    $("#sets").innerHTML = ""; $("#sets").appendChild(el); el.classList.add("is-current");
    applyLight(sc); state.cur = i; afterMount(el, sc); updateChrome(instant);
  }
  function afterMount(el, sc) {
    if (sc.id === "prologue") { renderClock(true); localiseBanner(); }
    if (sc.id === "walima") startCarousel(el); else stopCarousel();
  }
  function revealCurrent() {
    const el = $("#sets .set.is-current"); if (!el) return;
    requestAnimationFrame(() => el.classList.add("play"));
  }

  async function goScene(i, push = true) {
    const n = S.list.length; i = (i + n) % n;
    if (state.phase !== "stage" || state.busy || i === state.cur) { if (push) syncHash(); return; }
    state.busy = true; closeCard(true);
    const dir = i > state.cur ? 1 : -1, sc = S.list[i];
    const old = $("#sets .set.is-current"), nu = buildSet(sc), stage = $("#stage");
    if (push) syncHash(i);
    if (reduced()) {
      nu.style.opacity = 0; $("#sets").appendChild(nu); applyLight(sc);
      await play(nu, [{ opacity: 0 }, { opacity: 1 }], { duration: 280 }).finished; nu.style.opacity = "";
      old && old.remove(); nu.classList.add("is-current", "play"); state.cur = i; afterMount(nu, sc); updateChrome(); state.busy = false; return;
    }
    stage.classList.add("changing");
    const dim = $("#stage-dim");
    play(dim, [{ opacity: 0 }, { opacity: 0.62 }], { duration: 420 });
    play($("#title-board"), [{ transform: "translate(-50%,0)" }, { transform: "translate(-50%,-160%)" }], { duration: 380 });
    play($(".tt-marks"), [{ transform: "rotate(0deg)" }, { transform: `rotate(${dir * 120}deg)` }], { duration: 1900, easing: "cubic-bezier(.5,0,.3,1)", fill: "none" });
    await wait(340);
    // old set: flown out, wings struck, set revolves away
    if (old) {
      play($(".bd", old), [{ transform: "translateY(0)" }, { transform: "translateY(-104%)" }], { duration: 650, easing: "cubic-bezier(.55,0,.8,.3)" });
      play($(".wing-l", old), [{ transform: "translateX(0)" }, { transform: "translateX(-60%)" }], { duration: 520 });
      play($(".wing-r", old), [{ transform: "translateX(0)" }, { transform: "translateX(60%)" }], { duration: 520 });
      play($(".turn", old), [{ transform: "rotateY(0deg)", opacity: 1 }, { transform: `rotateY(${-dir * 78}deg)`, opacity: 0.2 }], { duration: 640, easing: "cubic-bezier(.6,0,.9,.4)" });
    }
    await wait(620);
    old && old.remove();
    nu.classList.add("is-current"); $("#sets").appendChild(nu); applyLight(sc); state.cur = i; afterMount(nu, sc);
    const bdIn = play($(".bd", nu), [{ transform: "translateY(-104%)" }, { transform: "translateY(2.2%)", offset: 0.72 }, { transform: "translateY(-0.8%)", offset: 0.88 }, { transform: "translateY(0)" }], { duration: 950, easing: "cubic-bezier(.3,.1,.3,1)" });
    const wl = play($(".wing-l", nu), [{ transform: "translateX(-60%)" }, { transform: "translateX(0)" }], { duration: 700, delay: 150 });
    const wr = play($(".wing-r", nu), [{ transform: "translateX(60%)" }, { transform: "translateX(0)" }], { duration: 700, delay: 150 });
    const tn = play($(".turn", nu), [{ transform: `rotateY(${dir * 78}deg)`, opacity: 0.2 }, { transform: "rotateY(0deg)", opacity: 1 }], { duration: 900, delay: 120, easing: "cubic-bezier(.2,.6,.3,1)" });
    await wait(620);
    stage.classList.remove("changing");
    play(dim, [{ opacity: 0.62 }, { opacity: 0 }], { duration: 600 });
    await Promise.all([bdIn.finished, wl.finished, wr.finished, tn.finished]).catch(() => {});
    [bdIn, wl, wr, tn].forEach((a) => a.cancel());
    nu.classList.add("play");
    updateChrome();
    state.busy = false;
  }

  /* title board, plaque, emblems */
  function updateChrome(instant) {
    const i = state.cur, ev = D.events[i - 1], lang = state.lang, t = T();
    $$(".emblem").forEach((b) => { const on = Number(b.dataset.i) === i; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; });
    const tb = $("#title-board");
    tb.innerHTML = i === 0
      ? `<span class="tb-act">${lang === "ur" ? "ابتدائیہ" : "Prologue"}</span><span class="tb-name">${lang === "ur" ? "عظیم اسٹیج" : "The Grand Stage"}</span>`
      : `<span class="tb-act">${t.act} ${ev.act}</span><span class="tb-name">${ev.name}</span><span class="tb-ur" lang="ur">${ev.ur}</span>`;
    tb.dataset.scene = S.list[i].id;
    if (!instant && !reduced()) play(tb, [{ transform: "translate(-50%,-160%) rotate(-3deg)" }, { transform: "translate(-50%,6%) rotate(1.5deg)", offset: 0.7 }, { transform: "translate(-50%,0) rotate(0)" }], { duration: 800, easing: "ease-out" });
    else tb.getAnimations && tb.getAnimations().forEach((a) => a.cancel());
    renderPlaque(instant);
  }
  function renderPlaque(instant) {
    const i = state.cur, lang = state.lang, t = T(), pl = $("#plaque");
    if (i === 0) {
      pl.innerHTML = `<p class="pq-lead" dir="auto">${t.together}</p><p class="pq-line" dir="auto">${t.invite}</p><p class="pq-when" dir="auto">${t.when_where}</p><p class="pq-bism" dir="auto">${t.bismillah}</p>
        <p class="sr-only" id="clock-sr"></p>
        <div class="pq-actions"><button class="pq-btn primary" type="button" data-go="families">${t.begin} <span aria-hidden="true">›</span></button></div>`;
      updateClockSr();
    } else {
      const ev = D.events[i - 1], d = K.fmtDate(ev.date, lang);
      pl.innerHTML = `<p class="pq-when" dir="auto"><span class="pq-wd">${d.weekday}</span> ${d.text} · ${K.fmtTime(ev.start, lang)}</p><p class="pq-line" dir="auto">${ev.venue}</p>
        <div class="pq-actions"><button class="pq-btn primary" type="button" data-card="${ev.id}">${t.open_card}</button><button class="pq-btn" type="button" data-go="${i < 7 ? `act/${D.events[i].id}` : "archive"}">${i < 7 ? t.next_act : t.archive} <span aria-hidden="true">›</span></button></div>`;
    }
    pl.dataset.scene = S.list[i].id;
    if (!instant && !reduced()) play(pl, [{ transform: "translateY(26px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.2,.7,.3,1)" });
  }

  /* ------------------------------------------------------------------
     THE CENTRAL STAGE CLOCK (live countdown to the Baraat)
  ------------------------------------------------------------------ */
  const TARGET = Date.parse(C.countdownTargetUTC); // 13 Mar 2027 14:00 UTC = 7:00 PM PKT
  function remaining() {
    const ms = TARGET - Date.now();
    if (ms <= 0) return null;
    const s = Math.floor(ms / 1000);
    return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
  }
  function renderClock(instant) {
    const clock = $(".stage-clock"); if (!clock) return;
    const r = remaining(), t = T();
    $$(".ck-label", clock).forEach((l) => { l.textContent = { d: t.days, h: t.hours, m: t.minutes, s: t.seconds }[l.dataset.k]; l.setAttribute("font-family", state.lang === "ur" ? "Noto Nastaliq Urdu" : "Cinzel"); });
    const title = $(".ck-title", clock); title.textContent = state.lang === "ur" ? t.until : "UNTIL THE BARAAT";
    title.setAttribute("font-family", state.lang === "ur" ? "Noto Nastaliq Urdu" : "Cinzel");
    if (!r) { $(".clock-ended", clock).setAttribute("opacity", "1"); $(".ck-risen", clock).textContent = state.lang === "ur" ? "پردہ اُٹھ چکا ہے" : "The curtain has risen"; return; }
    ["d", "h", "m", "s"].forEach((k) => setDrum(clock, k, k === "d" ? String(r[k]).padStart(2, "0") : String(r[k]).padStart(2, "0"), instant));
  }
  function setDrum(clock, k, val, instant) {
    const g = $(`.clock-drum[data-k="${k}"]`, clock); if (!g) return;
    const cur = g.querySelector("text:not(.leaving)");
    if (cur && cur.textContent === val) return;
    const size = val.length > 2 ? 40 : 48;
    if (instant || !cur || reduced()) { g.innerHTML = `<text x="${g.dataset.cx}" y="583" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="${size}" fill="#f6dc9a">${val}</text>`; return; }
    const nt = cur.cloneNode(); nt.textContent = val; nt.setAttribute("font-size", size); nt.style.transform = "translateY(68px)";
    g.appendChild(nt); void nt.getBoundingClientRect();
    cur.classList.add("leaving"); cur.style.transform = "translateY(-68px)"; nt.style.transform = "translateY(0)";
    setTimeout(() => cur.remove(), 520);
  }
  function updateClockSr() {
    const el = $("#clock-sr"); if (!el) return; const r = remaining();
    el.textContent = r ? `${r.d} days, ${r.h} hours and ${r.m} minutes until the Baraat on Saturday 13 March 2027 at 7:00 PM Pakistan time.` : D.t.en.risen;
  }
  let lastMinute = -1;
  function tick() {
    if (state.cur === 0) renderClock(false);
    const m = Math.floor(Date.now() / 60000); if (m !== lastMinute) { lastMinute = m; updateClockSr(); }
    setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  }

  function localiseBanner() {
    const g = $("#pr-groom"), b = $("#pr-bride"); if (!g) return;
    const ur = state.lang === "ur";
    g.textContent = D.couple.groom[state.lang]; b.textContent = D.couple.bride[state.lang];
    [g, b].forEach((el) => { el.setAttribute("font-family", ur ? "Noto Nastaliq Urdu" : "Cinzel Decorative"); el.setAttribute("font-size", ur ? "40" : "46"); });
  }

  /* ------------------------------------------------------------------
     WALIMA · revolving table platform
  ------------------------------------------------------------------ */
  let carouselRaf = 0;
  function startCarousel(el) {
    stopCarousel();
    const tables = $$(".wt", el), group = $(".carousel", el); if (!tables.length) return;
    const t0 = performance.now();
    const frame = (now) => {
      const base = reduced() ? 0.6 : ((now - t0) / 1000) * (Math.PI * 2 / 48) + 0.6;
      const items = tables.map((tb, k) => {
        const a = base + (k * Math.PI) / 2, depth = (Math.sin(a) + 1) / 2;
        const x = 600 + Math.cos(a) * 300, y = 660 + Math.sin(a) * 58, sc = 0.66 + depth * 0.42;
        tb.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc.toFixed(3)})`);
        tb.style.opacity = (0.55 + depth * 0.45).toFixed(2);
        return { tb, y };
      }).sort((p, q) => p.y - q.y);
      items.forEach((it, idx) => { if (group.children[idx] !== it.tb) group.appendChild(it.tb); });
      if (!reduced()) carouselRaf = requestAnimationFrame(frame);
    };
    carouselRaf = requestAnimationFrame(frame);
  }
  function stopCarousel() { cancelAnimationFrame(carouselRaf); carouselRaf = 0; }

  /* ------------------------------------------------------------------
     INVITATION CARD (rises through the trap door)
  ------------------------------------------------------------------ */
  function openCard(id) {
    const ev = D.events.find((e) => e.id === id); if (!ev) return;
    const layer = $("#card-layer"), holder = $("#card-holder");
    state.lastFocus = document.activeElement;
    holder.innerHTML = K.render(ev, state.lang);
    layer.hidden = false; layer.dataset.scene = id;
    $("#trap").classList.add("open");
    requestAnimationFrame(() => layer.classList.add("is-open"));
    $(".c-close", holder).focus({ preventScroll: true });
    holder.scrollTop = 0;
  }
  function closeCard(silent) {
    const layer = $("#card-layer"); if (layer.hidden) return;
    layer.classList.remove("is-open"); $("#trap").classList.remove("open");
    const done = () => { layer.hidden = true; $("#card-holder").innerHTML = ""; };
    if (silent || reduced()) done(); else setTimeout(done, 420);
    if (!silent && state.lastFocus) state.lastFocus.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------
     OVERLAYS (programme, families, story, archive, rsvp, finale)
  ------------------------------------------------------------------ */
  const NEXT = { families: ["story", "story"], story: ["act/dholki", "first"], archive: ["rsvp", "rsvp"], rsvp: ["finale", "finale"] };
  function nextLabel(key) {
    const t = T();
    if (key === "first") return state.lang === "ur" ? "پہلا حصہ: ڈھولکی" : "Act I: Dholki Night";
    return t[key];
  }
  function openOverlay(name) {
    if (state.overlay === name) return;
    closeOverlay(true); closeCard(true);
    const el = $(`#ov-${name}`); if (!el) return;
    state.lastFocus = state.lastFocus || document.activeElement;
    const lang = state.lang;
    el.innerHTML = name === "programme" ? P.programme(lang) : P[name](lang);
    if (NEXT[name]) el.insertAdjacentHTML("beforeend", `<button class="ov-next" type="button" data-go="${NEXT[name][0]}">${state.lang === "ur" ? "اگلا" : "Continue"}: ${nextLabel(NEXT[name][1])} <span aria-hidden="true">›</span></button>`);
    if (name === "story") P.bindStory(el);
    if (name === "rsvp") P.bindRsvp(el, lang);
    if (name === "finale") { P.bindFinale(el, lang, toast); $("#stage").classList.remove("curtains-open"); $("#stage").classList.add("curtain-call"); }
    el.hidden = false; state.overlay = name; body.classList.add("has-overlay");
    el.scrollTop = 0;
    requestAnimationFrame(() => el.classList.add("is-open"));
    const focusEl = $(".playbill", el) || $("[data-back]", el) || el;
    setTimeout(() => focusEl.focus({ preventScroll: true }), 60);
  }
  function closeOverlay(silent) {
    const name = state.overlay; if (!name) return;
    const el = $(`#ov-${name}`); el.classList.remove("is-open");
    if (name === "finale") { $("#stage").classList.remove("curtain-call"); $("#stage").classList.add("curtains-open"); }
    const done = () => { el.hidden = true; el.innerHTML = ""; };
    if (silent || reduced()) done(); else setTimeout(done, 380);
    state.overlay = null; body.classList.remove("has-overlay");
    if (!silent) { const f = state.lastFocus; state.lastFocus = null; (f && document.contains(f) ? f : $("#btn-programme")).focus({ preventScroll: true }); }
  }

  /* ------------------------------------------------------------------
     ROUTING (#/prologue, #/act/dholki, #/families …)
  ------------------------------------------------------------------ */
  const OVERLAYS = ["programme", "families", "story", "archive", "rsvp", "finale"];
  const sceneRoute = (i = state.cur) => (i <= 0 ? "prologue" : `act/${D.events[i - 1].id}`);
  // plain #names (e.g. #act-baraat) so links work everywhere; legacy #/act/baraat still accepted
  const toHash = (r) => `#${r.replace("/", "-")}`;
  const fromHash = (h) => (h || "").replace(/^#?\/?/, "").replace(/^act[-/]/, "act/");
  function setHash(r, replace) { const h = toHash(r); if (location.hash === h) return; try { history[replace ? "replaceState" : "pushState"](null, "", h); } catch (_) {} }
  function syncHash(i) { setHash(sceneRoute(i)); }
  function go(r) { if (toHash(r) === location.hash) route(r); else location.hash = toHash(r); }
  function route(r) {
    r = fromHash(r) || "prologue";
    if (state.phase !== "stage") { state.pendingRoute = r; return; }
    if (OVERLAYS.includes(r)) { openOverlay(r); return; }
    closeOverlay(false);
    if (r === "prologue") return goScene(0, false);
    const m = r.match(/^act\/(\w+)/);
    if (m) { const idx = D.events.findIndex((e) => e.id === m[1]); if (idx >= 0) goScene(idx + 1, false); }
  }
  window.addEventListener("hashchange", () => route(location.hash));

  /* ------------------------------------------------------------------
     MUSIC
  ------------------------------------------------------------------ */
  const audio = $("#music");
  let fadeTimer = 0;
  function musicUi(on) {
    const b = $("#btn-music"); b.setAttribute("aria-pressed", on ? "true" : "false");
    b.setAttribute("aria-label", on ? (state.lang === "ur" ? "موسیقی روکیں" : "Pause music") : (state.lang === "ur" ? "موسیقی چلائیں" : "Play music"));
    b.classList.toggle("is-playing", on); $(".music-state", b).textContent = on ? T().music_on : T().music_off;
  }
  function startMusic(fade) {
    state.musicWanted = true;
    clearInterval(fadeTimer);
    if (fade) audio.volume = 0.05;
    const p = audio.play();
    if (p && p.then) p.then(() => { musicUi(true); if (fade) fadeTimer = setInterval(() => { audio.volume = Math.min(0.75, audio.volume + 0.035); if (audio.volume >= 0.75) clearInterval(fadeTimer); }, 120); else audio.volume = 0.75; })
      .catch(() => { musicUi(false); state.musicWanted = false; });
  }
  function stopMusic() { state.musicWanted = false; clearInterval(fadeTimer); audio.pause(); musicUi(false); }
  audio.addEventListener("pause", () => musicUi(false));
  audio.addEventListener("playing", () => musicUi(true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !audio.paused) { audio.pause(); state.resume = true; }
    else if (!document.hidden && state.resume && state.musicWanted) { state.resume = false; audio.play().catch(() => {}); }
  });

  /* ------------------------------------------------------------------
     LANGUAGE
  ------------------------------------------------------------------ */
  function applyLang() {
    const ur = state.lang === "ur", t = T();
    document.documentElement.lang = ur ? "ur" : "en"; body.classList.toggle("lang-ur", ur);
    $$("[data-i18n]").forEach((el) => { const k = el.dataset.i18n; if (t[k]) el.textContent = t[k]; });
    const lb = $("#btn-lang"); lb.innerHTML = ur ? `<span lang="en">EN</span>` : `<span lang="ur">اردو</span>`;
    lb.setAttribute("aria-label", ur ? "Switch to English" : "اردو میں دیکھیں / Switch to Urdu");
    musicUi(!audio.paused);
    $$(".emblem").forEach((b) => { const i = Number(b.dataset.i), ev = D.events[i - 1]; const label = i === 0 ? t.prologue : `${t.act} ${ev.act}: ${ev.name}`; b.setAttribute("aria-label", label); b.title = label; });
    if (state.cur >= 0) { updateChrome(true); if (state.cur === 0) { renderClock(true); localiseBanner(); } }
    const layer = $("#card-layer"); if (!layer.hidden) { const id = layer.dataset.scene; $("#card-holder").innerHTML = K.render(D.events.find((e) => e.id === id), state.lang); }
    if (state.overlay) { const o = state.overlay; state.overlay = null; $(`#ov-${o}`).hidden = true; openOverlay(o); }
  }

  /* ------------------------------------------------------------------
     TOAST
  ------------------------------------------------------------------ */
  let toastT = 0;
  function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2600); }

  /* ------------------------------------------------------------------
     EVENTS
  ------------------------------------------------------------------ */
  function bind() {
    $("#ticket").addEventListener("click", enter);
    $("#btn-skip").addEventListener("click", skipIntro);
    $("#btn-music").addEventListener("click", () => (audio.paused ? startMusic(false) : stopMusic()));
    $("#btn-lang").addEventListener("click", () => { state.lang = state.lang === "ur" ? "en" : "ur"; store.set("wgt-lang", state.lang); applyLang(); });
    $("#btn-programme").addEventListener("click", () => go("programme"));
    $("#btn-prev").addEventListener("click", () => goScene(state.cur - 1));
    $("#btn-next").addEventListener("click", () => goScene(state.cur + 1));
    $("#emblem-row").addEventListener("click", (e) => { const b = e.target.closest(".emblem"); if (b) goScene(Number(b.dataset.i)); });
    $("#emblem-row").addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
      e.preventDefault(); e.stopPropagation();
      const n = S.list.length; let i = state.cur;
      i = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
      goScene(i); setTimeout(() => $(`.emblem[data-i="${i}"]`).focus(), 10);
    });

    // delegated actions anywhere in the document
    document.addEventListener("click", (e) => {
      const go_ = e.target.closest("[data-go]"); if (go_) { e.preventDefault(); go(go_.dataset.go); return; }
      const card = e.target.closest("[data-card]"); if (card) { openCard(card.dataset.card); return; }
      if (e.target.closest("#card-layer [data-close]")) { closeCard(); return; }
      const icsB = e.target.closest("[data-ics]"); if (icsB) { K.downloadIcs(D.events.find((x) => x.id === icsB.dataset.ics)); toast(state.lang === "ur" ? "کیلنڈر فائل ڈاؤن لوڈ ہو گئی" : "Calendar file downloaded"); return; }
      if (e.target.closest("[data-back]")) { go(sceneRoute()); return; }
      if (e.target.closest("[data-replay]")) { replayIntro(); return; }
      const ph = e.target.closest("[data-photo]"); if (ph) { P.openLightbox(Number(ph.dataset.photo)); return; }
      if (e.target.classList && e.target.classList.contains("overlay") && state.overlay === "programme") go(sceneRoute());
    });

    document.addEventListener("keydown", (e) => {
      const lb = $("#lightbox");
      if (!lb.hidden) {
        if (e.key === "Escape") P.closeLightbox(); else if (e.key === "ArrowRight") P.showPhoto(1); else if (e.key === "ArrowLeft") P.showPhoto(-1);
        else if (e.key === "Tab") trapFocus(e, lb);
        return;
      }
      if (e.key === "Escape") {
        if (!$("#card-layer").hidden) return closeCard();
        if (state.overlay) return go(sceneRoute());
        if (state.phase === "intro") return skipIntro();
      }
      if (e.key === "Tab") { if (!$("#card-layer").hidden) return trapFocus(e, $("#card-layer")); if (state.overlay) return trapFocus(e, $(`#ov-${state.overlay}`)); }
      if (state.phase === "stage" && !state.overlay && $("#card-layer").hidden && !/input|textarea|select/i.test(e.target.tagName)) {
        if (e.key === "ArrowRight" && !e.target.closest(".emblem-row")) goScene(state.cur + 1);
        if (e.key === "ArrowLeft" && !e.target.closest(".emblem-row")) goScene(state.cur - 1);
      }
    });

    // swipe the stage to revolve
    let sx = null, sy = 0;
    const st = $("#stage");
    st.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; });
    st.addEventListener("pointerup", (e) => {
      if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) goScene(state.cur + (dx < 0 ? 1 : -1));
    });
    st.addEventListener("pointercancel", () => { sx = null; });

    // subtle parallax tilt on the ticket
    const rig = $("#ticket-rig");
    window.addEventListener("pointermove", (e) => {
      if (state.phase !== "intro" || reduced() || body.classList.contains("entering")) return;
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      rig.style.setProperty("--tx", `${(x * 10).toFixed(2)}deg`); rig.style.setProperty("--ty", `${(-y * 8).toFixed(2)}deg`);
    }, { passive: true });
  }
  function trapFocus(e, root) {
    const f = $$('button:not([disabled]):not([hidden]), a[href], input:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])', root).filter((x) => x.offsetParent !== null);
    if (!f.length) return; const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------------
     START
  ------------------------------------------------------------------ */
  function init() {
    buildIntro(); buildTheatre(); bind(); applyLang();
    const h = fromHash(location.hash);
    if (h) state.pendingRoute = h;
    tick();
    if (!reduced()) body.classList.add("ready");
    window.WGT = { goScene, openCard, closeCard, openOverlay, skipIntro, replayIntro, state, remaining, go };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
