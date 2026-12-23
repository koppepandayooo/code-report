/* 画面の切り替え・採点・進み具合の保存 */
{
const app = document.getElementById("app"), markEl = document.getElementById("mark");
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- 保存 ---------- */
const KEY = "code-report-v1";
let store = { lessons: {}, rate: 1, muted: false, vol: 1 };
try { store = { ...store, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { /* 壊れた保存データは無視 */ }
// 以前の版で「不正解でも完了」になっていた回答を、一度だけ未完了に戻す
if (!store.strict) {
  for (const p of Object.values(store.lessons)) for (const k in p.result) if (k[0] === "q" && !p.result[k].marks[0]) delete p.done[k];
  store.strict = true;
}
// レポートAに合格点がなかった版で完了になっていた分も、2問以上の間違いなら一度だけ未完了に戻す
if (!store.strictA) {
  for (const p of Object.values(store.lessons)) if (p.result.A && p.result.A.marks.filter(m => !m).length > 1) delete p.done.A;
  store.strictA = true;
}
/* どの項目がいつ変わったかを記録する(ほかの端末と合わせるときに使う) */
let snap = {};
const takeSnap = () => { snap = {}; for (const [id, p] of Object.entries(store.lessons)) for (const k of Account.keysOf(p)) snap[`${id}/${k}`] = Account.stable(Account.stateOf(p, k)); };
takeSnap();
let seen = "";
const stamp = () => {
  let hit = false;
  for (const [id, p] of Object.entries(store.lessons)) for (const k of Account.keysOf(p)) {
    const s = Account.stable(Account.stateOf(p, k)), key = `${id}/${k}`;
    if ((snap[key] ?? "{}") !== s) { snap[key] = s; (p.at ||= {})[k] = Date.now(); hit = true; }
  }
  const now = JSON.stringify([store.last, Object.entries(store.lessons).map(([id, p]) => [id, Object.keys(p.done)])]);
  if (now !== seen) { seen = now; hit = true; }
  if (hit) Account.changed();
};
const save = () => { stamp(); write(); };
const write = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* 保存できない環境でも学習は続けられる */ } };
const prog = (c, n) => store.lessons[`${c.id}-${n}`] ||= { done: {}, pos: {}, draft: {}, result: {} };

/* ---------- 項目の並び: 動画1 回答1 動画2 回答2 … レポートA レポートB ---------- */
const itemsOf = L => [
  ...L.steps.flatMap((s, i) => [
    { k: `v${i + 1}`, kind: "video", name: `動画${i + 1}`, title: s.video.title, video: s.video },
    { k: `q${i + 1}`, kind: "quiz", name: `回答${i + 1}`, title: "1問", qs: [s.quiz] }
  ]),
  { k: "A", kind: "report", name: "レポートA", title: `選択・入力 ${L.reportA.length}問`, qs: L.reportA },
  { k: "B", kind: "report", name: "レポートB", title: `記述 ${L.reportB.length}問`, qs: L.reportB }
];
const isOpen = (items, p, i) => i === 0 || !!p.done[items[i].k] || !!p.done[items[i - 1].k];
const percent = (c, L) => {
  const it = itemsOf(L), p = prog(c, L.no);
  return Math.round(it.filter(x => p.done[x.k]).length / it.length * 100);
};

/* 言語全体の進み具合(全部の回の項目を合わせて計算) */
const coursePercent = c => {
  let done = 0, all = 0;
  for (const L of c.lessons) for (const x of itemsOf(L)) { all++; if (prog(c, L.no).done[x.k]) done++; }
  return all ? Math.floor(done / all * 100) : 0;
};

/* 科目ごとの採点の違いを、問題のほうに写しておく(ci: 大文字と小文字を区別しない, html: タグの外は自由な文) */
for (const c of COURSES) for (const L of c.lessons) for (const q of [...L.steps.map(s => s.quiz), ...L.reportA, ...L.reportB]) { q.ci = c.ci; q.html = c.html; }

/* ---------- 採点 ---------- */
const tidy = s => String(s ?? "").normalize("NFKC").replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
  .trim().replace(/\s+/g, " ").replace(/ ?([^\w\s"'぀-ヿ一-鿿]) ?/g, "$1");

/* コードからコメントと余分な空白を取り除く(文字列の中身はそのまま) */
function compact(src, hash) {
  const re = /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)|(\s+)|([\s\S])/g;
  let out = "", bare = "", gap = "", m;
  const word = /[\w぀-ヿ一-鿿]/;
  const add = (t, isStr) => {
    if (gap === "\n" && out) out += "\n";
    else if (gap && word.test(out.slice(-1)) && word.test(t[0])) out += " ";
    gap = ""; out += t; if (!isStr) bare += t;
  };
  while ((m = re.exec(src))) {
    if (m[1]) add(m[1], true);
    else if (m[2] && (hash ? m[2][0] === "#" : m[2][0] === "/")) gap ||= " ";
    else if (m[2]) { add(m[2][0]); re.lastIndex = m.index + 1; }
    else if (m[3]) gap = hash && m[3].includes("\n") ? "\n" : gap || " ";
    else add(m[4]);
  }
  return { out, bare };
}
/* Pythonの字下げを調べる */
function indentErrors(src) {
  const rows = src.replace(/\t/g, "    ").split("\n").map(l => l.replace(/\s+#.*$|^\s*#.*$/, "").trimEnd()).filter(Boolean)
    .map(l => ({ d: l.length - l.trimStart().length, t: l.trim() }));
  const out = new Set();
  rows.forEach((r, i) => {
    const prev = rows[i - 1];
    if (prev?.t.endsWith(":") && r.d <= prev.d) out.add("「:」の次の行は、先頭に空白を4つ入れて字下げします");
    if (r.d > (prev ? prev.d : 0) && !prev?.t.endsWith(":")) out.add("必要のないところで字下げされています");
    if (/^(else|elif)\b/.test(r.t)) {
      const head = rows.slice(0, i).reverse().find(x => x.d <= r.d);
      if (!head || head.d !== r.d || !/^(if|elif|for|while)\b/.test(head.t)) out.add("else や elif は、対応する if と同じ位置にそろえます");
    }
  });
  if (rows.at(-1)?.t.endsWith(":")) out.add("「:」のあとに、実行する命令がありません");
  return [...out];
}
function gradeWrite(q, ans, hash) {
  let src = String(ans || "").replace(/\r/g, "");
  if (q.ci) src = src.replace(/--[^\n]*/g, "");
  if (q.html) src = src.replace(/<!--[\s\S]*?-->/g, "");
  let { out, bare } = compact(src, hash);
  if (q.html) bare = bare.replace(/>[^<]*</g, "><");
  const alt = hash ? out.replace(/'([^'"\n]*)'/g, '"$1"') : out; // Pythonは ' と " のどちらで囲んでもよい
  const list = q.checks.map(([re, msg, raw]) => ({ ok: re.test(raw ? src : out) || !raw && re.test(alt), msg }));
  if (src.trim()) {
    if (/[！-～　“”‘’]/.test(bare)) list.push({ ok: false, msg: "コードの記号や空白に全角文字が混ざっています。半角にしてください" });
    const n = ch => bare.split(ch).length - 1;
    if (n("(") !== n(")") || n("{") !== n("}")) list.push({ ok: false, msg: "かっこの開きと閉じの数が合っていません" });
    if (hash) list.push(...indentErrors(src).map(msg => ({ ok: false, msg })));
    if ((bare.match(/["'`]/g) || []).length)list.push({ ok: false, msg: "引用符が閉じられていません" });
  }
  return { ok: list.every(x => x.ok), list };
}
const grade = (q, ans, hash) =>
  q.type === "choice" ? { ok: ans !== undefined && ans !== "" && Number(ans) === q.a }
  : q.type === "text" ? { ok: q.answers.some(a => q.ci ? tidy(a).toLowerCase() === tidy(ans).toLowerCase() : tidy(a) === tidy(ans)) }
  : gradeWrite(q, ans, hash);

/* ---------- まる・バツ ---------- */
const MARU = `<svg viewBox="0 0 200 200" aria-hidden="true"><path pathLength="1" d="M112 22C60 14 20 52 22 104c2 48 40 78 84 74 46-4 76-40 72-84-4-42-38-72-82-70"/></svg>`;
const BATSU = `<svg viewBox="0 0 200 200" aria-hidden="true"><path pathLength="1" d="M38 34C74 78 122 124 166 168"/><path class="two" pathLength="1" d="M164 30C128 72 78 126 34 170"/></svg>`;
let markTimer;
function showMark(ok) {
  clearTimeout(markTimer);
  markEl.className = "show " + (ok ? "ok" : "ng");
  markEl.innerHTML = `${ok ? MARU : BATSU}<p>${ok ? "正解" : "不正解"}</p>`;
  markTimer = setTimeout(hideMark, 1700);
}
const hideMark = () => { markEl.className = ""; markEl.innerHTML = ""; };
markEl.onclick = hideMark;

/* ---------- 画面: メインメニュー ---------- */
let cleanup = () => {};
const SCHOOL = "こっぺ偽高等学校", SCHOOL_NOTE = "※高等学校ではありません"; // 校名を変えるときはここ
const CREST = `<svg class="crest" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#fff" stroke="#23483a" stroke-width="3"/><g transform="rotate(-24 32 32)"><rect x="9" y="21" width="46" height="22" rx="11" fill="#d08a3c"/><path class="shine" d="M14 27q18-7 36 0"/><path class="cut" d="M15 33q17 5 34 0"/></g></svg>`;

/* 黒板に書く「次にやること」。最後に開いた回の続き → なければ、始めている科目の続き */
function nextUp() {
  const begun = c => c.lessons.some(L => Object.keys(prog(c, L.no).done).length);
  const c = COURSES.find(x => x.id === store.last?.id) || COURSES.find(begun);
  if (!c) return { head: ["ご入学おめでとうございます"], text: "入学式は省略します。好きな科目を選んで、第1回から始めましょう。" };
  const left = L => percent(c, L) < 100;
  const L = c.lessons.find(x => x.no === store.last?.no && left(x)) || c.lessons.find(left);
  if (!L) return { head: [`${c.name} 全${c.lessons.length}回 修了`], text: "おつかれさまでした。卒業証書は出ませんが、力はついています。" };
  const it = itemsOf(L).find(x => !prog(c, L.no).done[x.k]);
  return { head: [`${c.name} 第${L.no}回`, L.title], text: `次は ${it.name}(${it.title})です。`, href: `#/${c.id}/${L.no}/${it.k}` };
}
function home() {
  document.title = `${SCHOOL} | コードレポート`;
  app.className = "home";
  const n = nextUp(), d = new Date();
  app.innerHTML = `<header class="school">${CREST}<div><h1>${SCHOOL}</h1><p>${SCHOOL_NOTE}</p></div>${Account.enabled ? `<a class="idbtn" href="#/id">${Account.on ? "生徒証" : "ログイン"}</a>` : ""}<p class="dept">通信制課程<b>コードレポート</b></p></header>
  <main class="campus">
    <section class="board" aria-label="次にやること"><div class="chalk"><h2>${n.head.map(t => `<span>${esc(t)}</span>`).join(" ")}</h2><p>${esc(n.text)}</p>${n.href ? `<a href="${n.href}">続きから始める</a>` : ""}</div>
      <p class="duty"><span><i>${d.getMonth() + 1}</i>月<i>${d.getDate()}</i>日 ${"日月火水木金土"[d.getDay()]}曜日</span><span>日直 自分</span></p></section>
    <section><h2 class="sec">履修科目</h2><div class="langs">${COURSES.map(c => {
    const p = coursePercent(c), done = c.lessons.filter(L => percent(c, L) === 100).length;
    return `<a href="#/${c.id}" style="--key:${c.color};--on:${c.on}"><h3>${esc(c.name)}</h3><div class="lb"><p><span>${done}/${c.lessons.length}回 完了</span><b>${p}%</b></p><div class="bar"><i style="width:${p}%"></i></div><span class="go">${p === 100 ? "見直す" : "学習する"}</span></div></a>`;
  }).join("")}</div></section>
    <section class="news"><h2 class="sec">お知らせ</h2><ul>${NEWS.slice(0, 6).map(([day, t, s]) => `<li><time datetime="${day}">${day.replaceAll("-", ".")}</time><h3>${esc(t)}</h3><p>${esc(s)}</p></li>`).join("")}</ul></section>
    <section><h2 class="sec">校則</h2><ol class="rules"><li>髪を染める場合は、事前に鏡へ届け出ること。</li><li>買い食いを禁ずる。ただしコッペパンは教材とみなす。</li><li>早退する者は、画面に一礼してから閉じること。</li><li>落とし物は、落とした場所で保管している。</li><li>セミコロンの書き忘れは、忘れ物とみなす。Pythonの生徒は除く。</li><li>いかなる成績を修めても、卒業は認めない。高等学校ではないため。</li></ol></section>
  </main>`;
}

/* ---------- 画面: 回の選択 ---------- */
function course(c) {
  document.title = `${c.name} | コードレポート`;
  app.className = "course";
  app.innerHTML = `<header class="top key"><a class="crumb" href="#/">メインメニューへ</a><h1>${esc(c.name)}</h1><p>第1回から順番に進めるのがおすすめです。</p></header>
  <main class="lessons">${c.lessons.map(L => {
    const p = percent(c, L), r = prog(c, L.no).result;
    const pts = k => r[k] ? `<span>レポート${k} <b>${r[k].score}点</b></span>` : `<span>レポート${k} 未提出</span>`;
    return `<a href="#/${c.id}/${L.no}"><strong>第${L.no}回</strong><div><h2>${esc(L.title)}</h2><p>${esc(L.about)}</p><div class="scores">${pts("A")}${pts("B")}</div></div>
    <div class="pg"><b>${p}%</b><div class="bar"><i style="width:${p}%"></i></div></div></a>`;
  }).join("")}</main>`;
}

/* ---------- 画面: 学習 ---------- */
function lesson(c, L, key) {
  const items = itemsOf(L), p = prog(c, L.no);
  let idx = items.findIndex(x => x.k === key);
  if (idx < 0 || !isOpen(items, p, idx)) {
    idx = items.findIndex(x => !p.done[x.k]);
    if (idx < 0) idx = 0;
    history.replaceState(null, "", `#/${c.id}/${L.no}/${items[idx].k}`);
  }
  const it = items[idx], next = items[idx + 1];
  if (store.last?.id !== c.id || store.last?.no !== L.no) store.last = { id: c.id, no: L.no, t: Date.now() };
  save();
  document.title = `${it.name} 第${L.no}回 ${c.name}`;
  app.className = "lesson";
  app.innerHTML = `<header class="bar-top"><a class="crumb" href="#/${c.id}">${esc(c.name)}の一覧へ</a><b>第${L.no}回 ${esc(L.title)}</b>
    <button id="menuBtn" type="button" aria-expanded="false">目次</button></header>
    <div class="cols"><nav id="side" aria-label="目次"></nav><main id="main"></main></div>`;
  $("#menuBtn").onclick = e => e.target.setAttribute("aria-expanded", $("#side").classList.toggle("open"));

  const side = () => {
    $("#side").innerHTML = items.map((x, i) => {
      const open = isOpen(items, p, i), r = p.result[x.k];
      let st = "これから", cls = "";
      if (!open) { st = "ロック中"; cls = "lock"; }
      else if (x.kind === "video" && p.done[x.k]) { st = "視聴済み"; cls = "fin"; }
      else if (x.kind === "quiz" && r) { st = r.marks[0] ? "○" : "×"; cls = "red"; }
      else if (x.k === "A" && sentA(p) && (sentA(p) < x.qs.length || !r)) st = `${sentA(p)}/${x.qs.length}問`;
      else if (x.kind === "report" && r) { st = `${r.score}点`; cls = "red"; }
      const inner = `<span class="nm">${x.name}</span><span class="tt">${esc(x.title)}</span><span class="st ${cls}">${st}</span>`;
      const cl = `it ${x.kind} ${i === idx ? "now" : ""}`;
      return open ? `<a class="${cl}" href="#/${c.id}/${L.no}/${x.k}" ${i === idx ? 'aria-current="page"' : ""}>${inner}</a>` : `<div class="${cl} locked" aria-disabled="true">${inner}</div>`;
    }).join("");
  };
  const finish = () => { p.done[it.k] = 1; save(); side(); };
  const nextLink = () => next ? `<a class="btn" href="#/${c.id}/${L.no}/${next.k}">${next.name}へ進む</a>` : `<a class="btn" href="#/${c.id}">第${L.no}回を終わる</a>`;
  side();
  const main = $("#main");
  if (it.kind === "video") videoView(c, p, it, main, finish, nextLink);
  else {
    const nav = { prev: items[idx - 1], next, base: `#/${c.id}/${L.no}/` };
    if (it.k === "A") reportAView(c, p, it, main, side, finish, nav);
    else questionView(c, p, it, main, finish, nextLink, nav);
  }
  scrollTo(0, 0);
}

function videoView(c, p, it, main, finish, nextLink) {
  main.innerHTML = `<h1><small>${it.name}</small>${esc(it.title)}</h1>
  <div class="player"><div class="screen"><div class="stage"></div><button class="cover" type="button"><span></span></button><div class="after" hidden></div></div>
    <p class="cap"></p>
    <div class="seek"><div class="line" role="progressbar" aria-label="再生位置" aria-valuemin="0" aria-valuemax="100"><i></i></div><input id="sk" type="range" min="0" max="100" step="any" value="0" aria-label="再生位置を動かす" hidden></div>
    <div class="ctl"><button id="pp" type="button">再生</button><button id="bk" type="button">少し戻る</button><button id="fw" type="button" hidden>少し進む</button><span id="tm"></span>
    <label>速度 <select id="sp">${[1, 1.25, 1.5, 1.75, 2].map(r => `<option value="${r}" ${r === store.rate ? "selected" : ""}>${r}倍</option>`).join("")}</select></label>
    <button id="mu" type="button"></button>
    <label class="vol">音量 <input id="vo" type="range" min="0" max="100" step="5"><output id="vt" for="vo"></output></label></div></div>
  <p class="note" id="vnote"></p>`;
  const after = $(".after"), cover = $(".cover"), fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const showAfter = () => {
    after.hidden = false;
    after.innerHTML = `<p>視聴完了</p><div><button class="btn ghost" type="button">もう一度見る</button>${nextLink()}</div>`;
    $("button", after).onclick = () => { after.hidden = true; eng.restart(); };
  };
  const note = () => {
    $("#vnote").innerHTML = p.done[it.k] ? `視聴済みなので、再生バーを動かして好きな所へ飛べます。${nextLink()}` : "最後まで見ると次の回答が開きます。早送りは、見終わってからできます。";
    $("#sk").hidden = $("#fw").hidden = !p.done[it.k];
  };
  let len = 0;
  const eng = (it.video.src ? fileEngine : slideEngine)(it.video, {
    stage: $(".stage"), caption: $(".cap"), rate: store.rate, muted: store.muted, vol: store.vol, free: !!p.done[it.k], pos: p.pos[it.k] || 0, hash: c.hash, keep: {},
    onTime(t, d) { $("#tm").textContent = `${fmt(t)} / ${fmt(d)}`; const w = d ? t / d * 100 : 0; $("#sk").value = w; len = d; $(".line i").style.width = w + "%"; $(".line").setAttribute("aria-valuenow", Math.round(w)); },
    onState(on) { $("#pp").textContent = on ? "一時停止" : "再生"; cover.classList.toggle("on", on); cover.setAttribute("aria-label", on ? "一時停止" : "再生"); },
    onPos(x) { p.pos[it.k] = x; save(); },
    onEnd() { finish(); eng.unlock(); showAfter(); note(); }
  });
  const toggle = () => { if (!after.hidden) { after.hidden = true; eng.restart(); } else eng.toggle(); };
  cover.setAttribute("aria-label", "再生");
  cover.onclick = $("#pp").onclick = toggle;
  $("#bk").onclick = () => { after.hidden = true; eng.back(); };
  $("#fw").onclick = () => { after.hidden = true; eng.forward(); };
  $("#sk").oninput = e => { after.hidden = true; eng.seek(e.target.value / 100 * len); };
  $("#sk").onkeydown = e => {
    const go = { ArrowRight: "forward", ArrowUp: "forward", ArrowLeft: "back", ArrowDown: "back" }[e.key];
    if (go) { e.preventDefault(); after.hidden = true; eng[go](); }
  };
  $("#sp").onchange = e => { store.rate = Math.min(2, +e.target.value); save(); eng.setRate(store.rate); };
  const mu = () => { $("#mu").textContent = store.muted ? "音声オフ" : "音声オン"; $("#mu").setAttribute("aria-pressed", !store.muted); $("#vo").value = store.vol * 100; $("#vt").textContent = `${Math.round(store.vol * 100)}%`; };
  $("#mu").onclick = () => { store.muted = !store.muted; save(); eng.setMuted(store.muted); mu(); };
  const setVol = settled => {
    store.vol = $("#vo").value / 100; save(); eng.setVolume(store.vol, settled);
    if (store.muted) { store.muted = false; save(); eng.setMuted(false); } // 音声オフのまま動かしたら、オンに戻す
    mu();
  };
  $("#vo").oninput = () => setVol(false);
  $("#vo").onchange = () => setVol(true);
  mu(); note();
  cleanup = () => eng.destroy();
}

/* 回答の「結果」ボタンで開く案内。正解なら先へ、不正解なら前の動画へ戻るか解き直す */
function resultHTML(ok, { prev, next, base }) {
  const back = cls => `<a class="btn ${cls}" id="dlgBack" href="${base}${prev.k}">${prev.name}に戻る</a>`;
  return `<dialog id="dlg" aria-labelledby="dlgT"><div class="dm">${ok ? MARU : BATSU}</div>
    <h2 id="dlgT">${ok ? `正解！この調子で${next.name}に進もう` : `惜しい！${prev.name}をもう一度見て、再チャレンジしよう`}</h2>
    <p>${ok ? `あやふやなところがあれば、${prev.name}を見直してもOK。` : `正解すると${next.name}が開くよ。`}</p>
    <div class="db">${ok ? `${back("ghost")}<a class="btn" autofocus href="${base}${next.k}">${next.name}へ進む</a>` : `<button class="btn ghost" type="button" id="dlgAgain">もう一度解く</button>${back("")}`}</div>
    <button type="button" id="dlgClose">${ok ? "閉じて解説を見る" : "閉じる"}</button></dialog>`;
}

/* 問題1問分の表示。hint を渡すと、不正解のとき答えの代わりにその文を出す(答えを見せると解き直しにならないため) */
function questionHTML(q, i, { ans, sent, single, hash, hint }) {
  const g = sent && grade(q, ans[i], hash), hide = !!hint && g && !g.ok, dis = sent ? "disabled" : "", id = `f${i}`;
  let f;
  if (q.type === "choice") f = `<div class="ch" role="radiogroup" aria-labelledby="t${i}">${q.choices.map((x, j) => {
    const cl = sent ? (j === q.a && !hide ? "right" : String(ans[i]) === String(j) ? "wrong" : "") : "";
    return `<label class="${cl}"><input type="radio" name="${id}" value="${j}" ${String(ans[i]) === String(j) ? "checked" : ""} ${dis}><span>${esc(x)}</span></label>`;
  }).join("")}</div>`;
  else if (q.type === "text") f = `<input class="tx" type="text" name="${id}" aria-labelledby="t${i}" value="${esc(ans[i] ?? "")}" placeholder="答えを入力" autocomplete="off" autocapitalize="off" spellcheck="false" ${dis}>`;
  else f = `<textarea class="tx" name="${id}" aria-labelledby="t${i}" rows="${Math.min(12, q.model.split("\n").length + 3)}" placeholder="ここにコードを書く" autocapitalize="off" spellcheck="false" ${dis}>${esc(ans[i] ?? "")}</textarea>`;
  let fb = "";
  if (hide) fb = `<div class="fb"><p>${hint}</p></div>`;
  else if (g) {
    fb = `<div class="fb">`;
    if (q.type === "text" && !g.ok) fb += `<p>正しい答え: <code>${esc(q.answers[0])}</code></p>`;
    if (q.type === "write") fb += `<ul class="ck">${g.list.map(x => `<li class="${x.ok ? "y" : "x"}">${esc(x.msg)}</li>`).join("")}</ul><p>模範解答</p><pre class="code">${paint(q.model, hash)}</pre>`;
    if (q.html && String(ans[i] ?? "").trim()) fb += `<p>あなたのコードの見た目</p><iframe class="mine" sandbox="" title="あなたのコードの見た目" srcdoc="${esc(`<!DOCTYPE html><meta charset="utf-8"><style>body{font-family:sans-serif}</style>` + (q.base ? `<style>${String(ans[i]).replace(/</g, "")}</style>${q.base}` : ans[i]))}"></iframe>`;
    if (q.ex) fb += `<p>${esc(q.ex)}</p>`;
    fb += `</div>`;
  }
  return `<section class="q">${single ? "" : `<div class="no">${i + 1}${g ? `<span class="mini" role="img" aria-label="${g.ok ? "正解" : "不正解"}">${g.ok ? MARU : BATSU}</span>` : ""}</div>`}
    <div class="bd"><p class="qt" id="t${i}">${esc(q.q)}</p>${q.src ? `<div class="tbls">${tablesHTML(q.src)}</div>` : ""}${q.code ? `<pre class="code">${paint(q.code, hash)}</pre>` : ""}${f}${fb}</div></section>`;
}

/* ---------- レポートA: 番号を選んで1問ずつ提出する ---------- */
const MAX_WRONG_A = 1; // 間違いがこの数までなら合格(2問間違えると不合格)

/* 途中経過。marks には提出した問題だけ true / false が入る */
const sheetA = p => p.sheetA ||= { ans: { ...p.result.A?.answers }, marks: { ...p.result.A?.marks } };
const sentA = p => Object.keys(p.sheetA?.marks || {}).length;

function reportAView(c, p, it, main, side, finish, nav) {
  const S = sheetA(p), N = it.qs.length, all = it.qs.map((_, i) => i);
  const wrongs = () => all.filter(i => S.marks[i] === false);
  const firstOpen = from => [...all.slice(from), ...all.slice(0, from)].find(i => !(i in S.marks));
  let cur = firstOpen(0) ?? 0;

  /* 選んだ問題を未提出に戻す */
  const redo = list => {
    for (const i of list) { delete S.marks[i]; delete S.ans[i]; }
    save(); side(); cur = firstOpen(0) ?? 0; draw();
  };

  const resultDialog = () => {
    const w = wrongs(), n = w.length, pass = n <= MAX_WRONG_A;
    const again = cls => `<button class="btn ${cls}" type="button" id="dlgRedo">間違えた${n}問を解き直す</button>`;
    return `<dialog id="dlg" aria-labelledby="dlgT"><div class="dm">${pass ? MARU : BATSU}</div>
      <h2 id="dlgT">${pass ? `合格！この調子で${nav.next.name}に進もう` : `惜しい！間違えた${n}問だけ解き直そう`}</h2>
      <div class="rs"><b>${p.result.A.score}</b>点<span>${N}問中 ${N - n}問 正解</span></div>
      <p>${n ? `間違えた問題: ${w.map(i => i + 1).join("、")}` : "全問正解、よくできました。"}</p>
      ${pass ? "" : `<p>間違いが${MAX_WRONG_A}問までなら合格だよ。</p>`}
      <div class="db">${pass ? `${n ? again("ghost") : ""}<a class="btn" autofocus href="${nav.base}${nav.next.k}">${nav.next.name}へ進む</a>` : again("")}</div>
      <button type="button" id="dlgClose">閉じる</button>${pass ? `<button type="button" id="dlgAll">最初からやり直す</button>` : ""}</dialog>`;
  };
  const openResult = () => {
    const marks = all.map(i => S.marks[i]);
    p.result.A = { answers: { ...S.ans }, marks, score: Math.round(marks.filter(Boolean).length / N * 100) };
    if (wrongs().length <= MAX_WRONG_A) finish(); else { save(); side(); }
    hideMark(); draw();
    main.insertAdjacentHTML("beforeend", resultDialog());
    const dlg = $("#dlg");
    dlg.onclose = () => dlg.remove();
    $("#dlgClose").onclick = () => dlg.close();
    if ($("#dlgRedo")) $("#dlgRedo").onclick = () => { dlg.close(); redo(wrongs()); };
    if ($("#dlgAll")) $("#dlgAll").onclick = () => { dlg.close(); redo(all); };
    dlg.showModal();
  };

  const draw = () => {
    const q = it.qs[cur], sent = cur in S.marks, ok = S.marks[cur], open = firstOpen(cur), full = open === undefined;
    main.innerHTML = `<div class="ahead"><h1><small>${it.name}</small>問${cur + 1}</h1>
      <nav class="nums" aria-label="問題の番号">${all.map(i => {
        const m = S.marks[i], st = m === undefined ? "未回答" : m ? "正解" : "不正解";
        return `<button type="button" data-i="${i}" class="${i === cur ? "now" : ""}" ${i === cur ? 'aria-current="true"' : ""} aria-label="問${i + 1} ${st}">${i + 1}${m === undefined ? "" : m ? MARU : BATSU}</button>`;
      }).join("")}</nav></div>
      ${sent ? `<p class="verdict">${ok ? MARU : BATSU}<b>${ok ? "正解" : "不正解"}</b></p>` : ""}
      <form novalidate class="one">${questionHTML(q, cur, { ans: S.ans, sent, single: true, hash: c.hash,
        hint: p.done.A ? "" : "全部の問題に答えたあと、間違えた問題だけ解き直せるよ。" })}
      <div class="foot"><p id="msg" role="status"></p>${sent ? "" : `<button class="btn" type="submit" id="send">提出</button>`}
        ${sent && !full ? `<button class="btn" type="button" id="nextQ">問${open + 1}へ</button>` : ""}
        ${full ? `<button class="btn" type="button" id="result">結果</button>` : ""}</div></form>`;
    $$(".nums button", main).forEach(b => b.onclick = () => { hideMark(); cur = +b.dataset.i; draw(); $(".nums .now").focus(); });
    if ($("#nextQ")) $("#nextQ").onclick = () => { hideMark(); cur = open; draw(); };
    if ($("#result")) $("#result").onclick = openResult;
    const form = $("form", main);
    form.oninput = e => { S.ans[cur] = e.target.value; $("#msg").textContent = ""; save(); };
    form.onsubmit = e => {
      e.preventDefault();
      if (cur in S.marks) return;
      if (!String(S.ans[cur] ?? "").trim()) { $("#msg").textContent = "答えを入れてから提出してください。"; return; }
      S.marks[cur] = grade(q, S.ans[cur], c.hash).ok;
      save(); side(); draw(); showMark(S.marks[cur]);
    };
  };
  draw();
}

/* ---------- 回答(1問)とレポートB ---------- */
function questionView(c, p, it, main, finish, nextLink, nav) {
  const single = it.kind === "quiz"; // それ以外はレポートB
  const res = p.result[it.k], ans = res ? res.answers : (p.draft[it.k] ||= {});
  const lead = single ? "" : "自分でコードを書いて答えてください。空白や改行の入れ方は自由です。";
  const hint = single ? `${nav.prev.name}を見直して、もう一度解いてみよう。` : "";
  const qHTML = (q, i) => questionHTML(q, i, { ans, sent: !!res, single, hash: c.hash, hint });
  const right = res ? res.marks.filter(Boolean).length : 0;
  main.innerHTML = `<h1><small>${it.name}</small>${single ? "動画の内容を確認しよう" : "コードを書いて答える"}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
    ${res && !single ? `<div class="total"><b>${res.score}</b><span>点</span><p>${it.qs.length}問中 ${right}問 正解</p></div>` : ""}
    ${res && single ? `<p class="verdict">${res.marks[0] ? MARU : BATSU}<b>${res.marks[0] ? "正解" : "不正解"}</b></p>` : ""}
    <form novalidate class="${single ? "one" : ""}">${it.qs.map(qHTML).join("")}
    ${res && !single ?`<p class="note">レポートBは書き方を条件ごとに調べる簡易採点です。実際にプログラムを動かしてはいません。</p>` : ""}
    <div class="foot"><p id="msg" role="status"></p>${res ? `<button class="btn ghost" type="button" id="again">もう一度解く</button>${single ? `<button class="btn" type="button" id="result">結果</button>` : nextLink()}` : `<button class="btn" type="submit" id="send">提出</button>`}</div></form>${res && single ? resultHTML(res.marks[0], nav) : ""}`;
  const form = $("form", main);
  let warned = false;
  if (res) {
    const reset = () => { delete p.result[it.k]; p.draft[it.k] = {}; save(); };
    $("#again").onclick = () => { reset(); route(); };
    form.onsubmit = e => e.preventDefault();
    if (single) {
      const dlg = $("#dlg");
      $("#result").onclick = () => { hideMark(); dlg.showModal(); };
      $("#dlgClose").onclick = () => dlg.close();
      if (!res.marks[0]) {
        $("#dlgAgain").onclick = () => { reset(); route(); };
        $("#dlgBack").onclick = reset; // 動画を見終えたら、まっさらな状態で解き直せる
      }
    }
    return;
  }
  form.oninput = e => { ans[e.target.name.slice(1)] = e.target.value; warned = false; $("#msg").textContent = ""; save(); };
  $$("textarea", form).forEach(t => t.onkeydown = e => {
    if (e.key === "Escape") t.blur();
    if (e.key !== "Tab" || e.shiftKey || e.isComposing) return;
    e.preventDefault(); t.setRangeText("    ", t.selectionStart, t.selectionEnd, "end"); t.dispatchEvent(new Event("input", { bubbles: true }));
  });
  form.onsubmit = e => {
    e.preventDefault();
    const blank = it.qs.filter((q, i) => !String(ans[i] ?? "").trim()).length;
    if (blank && single) { $("#msg").textContent = "答えを入れてから提出してください。"; return; }
    if (blank && !warned) { warned = true; $("#msg").textContent = `未回答が${blank}問あります。このまま出すならもう一度「提出」を押してください。`; return; }
    const marks = it.qs.map((q, i) => grade(q, ans[i], c.hash).ok);
    p.result[it.k] = { answers: { ...ans }, marks, score: Math.round(marks.filter(Boolean).length / marks.length * 100) };
    delete p.draft[it.k];
    if (single && !marks[0]) save(); else finish(); // 回答は正解するまで完了にしない
    route();
    if (single) showMark(marks[0]);
  };
}

/* ---------- ルーティング ---------- */
function route() {
  cleanup(); cleanup = () => {}; hideMark();
  const [, id, no, key] = location.hash.split("/");
  const c = COURSES.find(x => x.id === id), L = c && c.lessons.find(x => String(x.no) === no);
  if (c) { document.body.style.setProperty("--key", c.color); document.body.style.setProperty("--on", c.on); }
  id === "id" && Account.enabled ? Account.view(app, CREST, SCHOOL) : L ? lesson(c, L, key) : c ? course(c) : home();
  if (!L) scrollTo(0, 0);
}
addEventListener("hashchange", route);
addEventListener("pagehide", () => cleanup());
Account.start({
  read: () => ({ lessons: store.lessons, last: store.last }),
  any: () => Object.values(store.lessons).some(p => Object.keys(p.done).length || Object.keys(p.result).length || Object.keys(p.draft).length),
  clear() { store.lessons = {}; delete store.last; takeSnap(); write(); },
  apply(all) {
    const [, id, no, key] = location.hash.split("/"), open = `${id}-${no}`, before = Account.stable(store.lessons);
    for (const [k, m] of Object.entries(all.lessons)) {
      const p = store.lessons[k];
      if (!p) { store.lessons[k] = m; continue; }
      Object.assign(p.done, m.done); p.at ||= {};
      for (const x of Account.keysOf(p, m)) {
        if (k === open && x === key) continue; // 今開いている問題や動画は、途中で書きかえない
        Account.putState(p, x, Account.stateOf(m, x)); if (m.at[x]) p.at[x] = m.at[x];
      }
    }
    if (all.last) store.last = all.last;
    takeSnap(); write();
    if (!key && id !== "id" && before !== Account.stable(store.lessons)) route();
  }
});
route();
}
