/* 学籍番号: 番号とパスワードで、進み具合をほかの端末と合わせる(Firebase の REST API を使う) */
const Account = (() => {
  const cfg = window.FIREBASE || {}, enabled = !!(cfg.apiKey && cfg.projectId);
  const H = { auth: "https://identitytoolkit.googleapis.com/v1", token: "https://securetoken.googleapis.com/v1", db: "https://firestore.googleapis.com/v1", ...cfg.hosts };
  const KEY = "code-report-id";
  let me = null, token = "", tokenEnd = 0, host, timer = 0, dirty = false, running = null, lastSync = 0, status = "", fresh = false, watch = () => {};
  try { me = JSON.parse(localStorage.getItem(KEY)); } catch { /* 壊れていたらログインし直してもらう */ }
  const keep = () => { try { me ? localStorage.setItem(KEY, JSON.stringify(me)) : localStorage.removeItem(KEY); } catch { /* 保存できない環境 */ } };
  const setStatus = s => { status = s; watch(); };

  /* ---------- 通信 ---------- */
  class Fail extends Error { constructor(code, http) { super(code); this.code = code; this.http = http; } }
  async function call(url, opt) {
    let r;
    try { r = await fetch(url, opt); } catch { throw new Fail("OFFLINE", 0); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Fail(String(j.error?.message || j.error?.status || r.status).split(/[ :]/)[0], r.status);
    return j;
  }
  const auth = (what, body) => call(`${H.auth}/accounts:${what}?key=${cfg.apiKey}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const mail = no => `${no}@example.com`; // Firebaseの形式に合わせるためだけの、実在しない宛先
  const signedIn = (no, r) => { me = { no, uid: r.localId, refresh: r.refreshToken }; token = r.idToken; tokenEnd = Date.now() + r.expiresIn * 1000; keep(); };
  async function idToken() {
    if (token && Date.now() < tokenEnd - 60000) return token;
    try {
      const r = await call(`${H.token}/token?key=${cfg.apiKey}`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: me.refresh }) });
      token = r.id_token; tokenEnd = Date.now() + r.expires_in * 1000; me.refresh = r.refresh_token; keep();
      return token;
    } catch (e) {
      if (/TOKEN_EXPIRED|USER_|INVALID_REFRESH/.test(e.code)) { me = null; token = ""; keep(); const b = document.querySelector(".idbtn"); if (b) b.textContent = "ログイン"; }
      throw e;
    }
  }
  const doc = async (method, query = "", body) => call(`${H.db}/projects/${cfg.projectId}/databases/(default)/documents/progress/${me.uid}${query}`,
    { method, headers: { Authorization: `Bearer ${await idToken()}`, "Content-Type": "application/json" }, body, keepalive: !!body && body.length < 60000 });

  /* ---------- 2つの端末の進み具合を合わせる ---------- */
  const stable = v => JSON.stringify(v, (k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a < b ? -1 : 1)) : x);
  const PARTS = ["result", "draft", "pos"];
  const stateOf = (p, k) => { const s = {}; for (const f of PARTS) if (p[f]?.[k] !== undefined) s[f] = p[f][k]; if (k === "A" && p.sheetA) s.sheetA = p.sheetA; return s; };
  const putState = (p, k, s) => { for (const f of PARTS) { if (s[f] === undefined) delete p[f][k]; else p[f][k] = s[f]; } if (k === "A") { if (s.sheetA) p.sheetA = s.sheetA; else delete p.sheetA; } };
  const blank = () => ({ done: {}, pos: {}, draft: {}, result: {}, at: {} });
  const keysOf = (...ps) => new Set(ps.flatMap(p => [...PARTS.flatMap(f => Object.keys(p[f] || {})), ...Object.keys(p.at || {}), ...(p.sheetA ? ["A"] : [])]));
  /* 見終わった・合格した印は両方を足し、答えなどは項目ごとに新しいほうを残す */
  function mergeLesson(a, b) {
    a = { ...blank(), ...a }; b = { ...blank(), ...b };
    const out = blank(); out.done = { ...a.done, ...b.done };
    for (const k of keysOf(a, b)) {
      const ta = a.at[k] || 0, tb = b.at[k] || 0, sa = stateOf(a, k), sb = stateOf(b, k);
      const ja = stable(sa), jb = stable(sb); // 日時が同じ(古い版の記録など)なら、中身の多いほうを残す
      const useA = ta !== tb ? ta > tb : ja.length !== jb.length ? ja.length > jb.length : ja >= jb;
      putState(out, k, useA ? sa : sb);
      if (Math.max(ta, tb)) out.at[k] = Math.max(ta, tb);
    }
    return out;
  }
  function merge(a, b) {
    const lessons = {};
    for (const k of new Set([...Object.keys(a.lessons || {}), ...Object.keys(b.lessons || {})])) lessons[k] = mergeLesson(a.lessons?.[k], b.lessons?.[k]);
    return { lessons, last: (a.last?.t || 0) >= (b.last?.t || 0) ? a.last || b.last : b.last };
  }

  async function syncOnce() {
    for (let n = 0; n < 4; n++) {
      let remote = {}, query = "?currentDocument.exists=false";
      try {
        const d = await doc("GET");
        query = `?currentDocument.updateTime=${encodeURIComponent(d.updateTime)}`;
        remote = JSON.parse(d.fields?.data?.stringValue || "{}");
      } catch (e) { if (e.http !== 404) throw e; }
      dirty = false;
      const all = merge(host.read(), remote);
      host.apply(all);
      if (stable(all) === stable({ lessons: remote.lessons || {}, last: remote.last })) return;
      try { await doc("PATCH", query, JSON.stringify({ fields: { data: { stringValue: JSON.stringify(all) } } })); return; }
      catch (e) { dirty = true; if (![400, 404, 409, 412].includes(e.http)) throw e; } // ほかの端末が先に書いていたら、読み直して合わせる
    }
    throw new Fail("BUSY", 409);
  }
  function sync() {
    if (!enabled || !me) return Promise.resolve(false);
    clearTimeout(timer);
    return running ||= (async () => {
      setStatus("保存しています…");
      try { await syncOnce(); lastSync = Date.now(); setStatus("保存済みです。"); return true; }
      catch (e) { dirty = true; setStatus(me ? text(e) : "ログインが切れました。もう一度ログインしてください。"); return false; }
      finally { running = null; if (dirty && me) later(status.startsWith("保存済み") ? 4000 : 60000); }
    })();
  }
  const later = ms => { clearTimeout(timer); timer = setTimeout(sync, ms); };
  const text = e => ({
    OFFLINE: "通信できませんでした。進み具合はこの端末に残っています。",
    INVALID_LOGIN_CREDENTIALS: "学籍番号かパスワードが違います。", EMAIL_NOT_FOUND: "学籍番号かパスワードが違います。", INVALID_PASSWORD: "学籍番号かパスワードが違います。",
    TOO_MANY_ATTEMPTS_TRY_LATER: "まちがいが続いたので、しばらく止められています。時間をおいて試してください。",
    USER_DISABLED: "この学籍番号は使えません。", BUSY: "ほかの端末と同時に保存していました。少し待って、もう一度試してください。"
  }[e.code] || (e.http >= 500 ? "保存先が混み合っています。進み具合はこの端末に残っています。" : e.http === 429 ? "今日の保存できる回数を超えました。進み具合はこの端末に残っています。" : `うまくいきませんでした(${e.code})。`));

  /* ---------- 入学・ログイン・ログアウト・退学 ---------- */
  async function enter(password) {
    for (let n = 0; n < 5; n++) {
      const no = String(10000000 + crypto.getRandomValues(new Uint32Array(1))[0] % 90000000);
      try { signedIn(no, await auth("signUp", { email: mail(no), password, returnSecureToken: true })); fresh = true; return sync(); }
      catch (e) { if (e.code !== "EMAIL_EXISTS") throw e; }
    }
    throw new Fail("BUSY", 409);
  }
  async function login(no, password, withLocal) {
    const r = await auth("signInWithPassword", { email: mail(no), password, returnSecureToken: true });
    if (!withLocal) host.clear();
    signedIn(no, r); fresh = false;
    return sync();
  }
  async function logout() {
    if (!await sync() && !confirm("まだ保存できていない分があります。ログアウトすると、その分は消えます。ログアウトしますか？")) return;
    clearTimeout(timer); me = null; token = ""; dirty = false; keep(); host.clear();
  }
  async function quit(password) {
    const no = me.no;
    signedIn(no, await auth("signInWithPassword", { email: mail(no), password, returnSecureToken: true }));
    clearTimeout(timer); if (running) await running; clearTimeout(timer);
    try { await doc("DELETE"); } catch (e) { if (e.http !== 404) throw e; }
    await auth("delete", { idToken: token });
    me = null; token = ""; dirty = false; keep();
  }

  /* ---------- 画面 ---------- */
  const show = no => `${no.slice(0, 4)}-${no.slice(4)}`;
  const digits = s => s.normalize("NFKC").replace(/\D/g, "");
  function view(app, crest, school) {
    document.title = `${me ? "生徒証" : "ログイン"} | ${school}`;
    app.className = "idpage";
    const head = `<header class="top"><a class="crumb" href="#/">メインメニューへ</a><h1>${me ? "生徒証" : "学籍番号"}</h1><p>${me ? "ほかの端末でこの番号とパスワードを入れると、続きから学べます。" : "パソコンとスマホで、同じ進み具合を使えるようになります。"}</p></header>`;
    const again = () => view(app, crest, school);
    const run = (form, job) => form.onsubmit = async e => {
      e.preventDefault();
      const b = form.querySelector("[type=submit]"), m = form.querySelector(".err"); m.textContent = "";
      try { b.disabled = true; await job(); again(); scrollTo(0, 0); } catch (x) { m.textContent = x instanceof Fail ? text(x) : x.message; b.disabled = false; }
    };
    if (me) {
      app.innerHTML = `${head}<main class="ids"><section class="card">${crest}<div><p>${esc(school)}</p><b>${show(me.no)}</b><span>有効期限 なし(卒業できないため)</span></div></section>
        ${fresh ? `<p class="keep">番号とパスワードを、今すぐ控えてください。<b>パスワードを忘れると、番号もデータも戻せません。</b></p>` : ""}
        <p id="st" role="status"></p><div class="acts"><button class="btn ghost" id="out" type="button">ログアウト</button><button class="btn" id="sync" type="button">今すぐ保存する</button></div>
        <p class="hint">ログアウトすると、この端末からは進み具合が消えます。学籍番号のほうには残ります。</p>
        <details><summary>退学する(学籍番号とデータを消す)</summary><form id="quit"><p>預かっている進み具合と学籍番号を消します。元には戻せません。この端末の進み具合は残ります。</p>
        <input type="hidden" autocomplete="username" value="${me.no}"><label>パスワード<input class="tx" name="pw" type="password" autocomplete="current-password" required></label><p class="err" role="alert"></p><button class="btn ghost" type="submit">退学する</button></form></details></main>`;
      const st = app.querySelector("#st"); watch = () => { if (!st.isConnected) watch = () => {}; else if (!me) again(); else st.textContent = status; }; watch();
      app.querySelector("#sync").onclick = sync;
      app.querySelector("#out").onclick = async () => { await logout(); again(); };
      run(app.querySelector("#quit"), () => quit(app.querySelector("#quit").pw.value));
      return;
    }
    const has = host.any();
    app.innerHTML = `${head}<main class="ids two"><form id="new"><h2>はじめての人</h2><p>パスワードを決めると、学籍番号を発行します。名前やメールアドレスは聞きません。</p>
      <label>パスワード(8文字以上)<input class="tx" name="pw" type="password" autocomplete="new-password" minlength="8" required></label>
      <label>もう一度<input class="tx" name="pw2" type="password" autocomplete="new-password" minlength="8" required></label>
      <p class="hint">ほかのサイトと同じパスワードは使わないでください。${has ? "この端末の進み具合は、そのまま引き継がれます。" : ""}</p><p class="err" role="alert"></p><button class="btn" type="submit">入学する</button></form>
      <form id="in"><h2>学籍番号を持っている人</h2><label>学籍番号(8けた)<input class="tx" name="no" inputmode="numeric" autocomplete="username" placeholder="1234-5678" required></label>
      <label>パスワード<input class="tx" name="pw" type="password" autocomplete="current-password" required></label>
      ${has ? `<label class="ck1"><input type="checkbox" name="mix" checked>この端末で進めた分も合わせる</label><p class="hint">ほかの人が進めた分なら、チェックを外してください。この端末からは消えます。</p>` : ""}<p class="err" role="alert"></p><button class="btn" type="submit">ログイン</button></form>
      <p class="hint wide">進み具合と答えは、Googleのサービス「Firebase」に保存します。いつでも「退学する」で消せます。</p></main>`;
    const a = app.querySelector("#new"), b = app.querySelector("#in");
    run(a, () => { if (a.pw.value !== a.pw2.value) throw Error("2つのパスワードが違います。"); return enter(a.pw.value); });
    run(b, () => { const no = digits(b.no.value); if (no.length !== 8) throw Error("学籍番号は数字8けたです。"); return login(no, b.pw.value, !b.mix || b.mix.checked); });
  }

  return {
    enabled, view, stateOf, putState, keysOf, stable,
    get on() { return !!me; },
    start(h) {
      host = h; if (!enabled) return;
      sync();
      document.addEventListener("visibilitychange", () => { if (document.hidden ? dirty : Date.now() - lastSync > 20000) sync(); });
      addEventListener("online", sync);
    },
    changed() { if (enabled && me) { dirty = true; later(4000); } }
  };
})();
