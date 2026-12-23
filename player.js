/* 動画プレイヤー
   - v.src があれば本物の動画ファイルを再生
   - なければ v.slides をナレーション付きの解説動画として再生
   先へ飛ばす操作(seek・forward)は、見終わった動画(free)でだけ働く */

const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

const KEYWORDS = new Set("public static void class int double String boolean char if else true false new return let const var function print console System for while break continue of in range def elif and or not True False".split(" "));
function paint(code, hash) {
  const re = /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\/\/[^\n]*|#[^\n]*)|([A-Za-z_]\w*)|(\d+(?:\.\d+)?)|([\s\S])/g;
  return code.replace(re, (m, str, com, word, num) => {
    if (com && com[0] === "#" && !hash) return esc(m);
    if (com && com[0] === "/" && hash) return esc(m);
    if (str) return `<i class="s">${esc(m)}</i>`;
    if (com) return `<i class="c">${esc(m)}</i>`;
    if (num) return `<i class="n">${m}</i>`;
    if (word && KEYWORDS.has(word)) return `<i class="k">${m}</i>`;
    return esc(m);
  });
}

/* 読み上げにかかる秒数の見積もり。日本語音声で台本467文を実測して決めた値(漢字と句読点は長くかかる) */
function sayTime(s) {
  const n = re => (s.match(re) || []).length;
  const kanji = n(/\p{Script=Han}/gu), small = n(/[ゃゅょャュョ]/g), kana = n(/[\p{Script=Hiragana}\p{Script=Katakana}ー]/gu) - small, stop = n(/[、。]/g);
  return Math.max(1.5, 0.22 + kana * 0.119 + kanji * 0.203 + stop * 0.752 + (s.length - kanji - small - kana - stop) * 0.221);
}
let voicePace = 1; // 使っている声の実際の長さ ÷ 見積もり。再生しながら覚える

/* 読み上げ用の文だけに使う読みがな。声によって読みが変わる言葉を、かなに直す(字幕は漢字のまま)
   上から順に置きかえるので、長い言葉を先に書く。1か所だけ直すときは台本の [[表示::よみ]] を使う */
const YOMI = [
  [/戻り値/g, "もどりち"], [/引数/g, "ひきすう"], [/添え字/g, "そえじ"], [/字下げ/g, "じさげ"],
  [/小文字/g, "こもじ"], [/大文字/g, "おおもじ"], [/角かっこ/g, "かくかっこ"], [/波かっこ/g, "なみかっこ"],
  [/成り立/g, "なりた"], [/一番/g, "いちばん"], [/中身/g, "なかみ"], [/(\d)乗/g, "$1じょう"],
  [/何(?=[回度番乗個人行文でとのだ])/g, "なん"], [/何/g, "なに"], [/なん乗/g, "なんじょう"],
  [/(?<=[きしちりみびえけせれ])方(?!\p{Script=Han})/gu, "かた"],
  [/1つ/g, "ひとつ"], [/2つ/g, "ふたつ"], [/3つ/g, "みっつ"], [/4つ/g, "よっつ"], [/つ目/g, "つめ"], [/行目/g, "ぎょうめ"],
  [/(?<![\d.])0(?![\d.])/g, "ゼロ"],
  ...[["数", "かず"], ["値", "あたい"], ["型", "かた"], ["形", "かたち"], ["中", "なか"], ["外", "そと"], ["間", "あいだ"], ["上", "うえ"], ["下", "した"], ["行", "ぎょう"], ["別", "べつ"], ["前", "まえ"], ["文", "ぶん"], ["力", "ちから"]]
    .map(([k, y]) => [new RegExp(`(?<!\\p{Script=Han})${k}(?!\\p{Script=Han})`, "gu"), y]),
  [/数自身/g, "かず自身"]
];
const yomi = s => YOMI.reduce((t, [re, to]) => t.replace(re, to), s);

/* スライドの台本を1文ずつの並びに変換する */
function buildScript(v) {
  const out = [];
  v.slides.forEach(sl => {
    const total = {
      c: sl.code ? sl.code.split("\n").length : 0,
      p: (sl.pts || []).length,
      b: (sl.box || []).length,
      o: sl.out ? sl.out.split("\n").length : 0
    };
    const head = /^((?:[chpob]\d+(?:-\d+)? ?)+)> /;
    const used = sl.say.map(s => (s.match(head) || ["", ""])[1]).join(" ");
    const st = {};
    for (const k in total) st[k] = used.includes(k) ? 0 : total[k];
    sl.say.forEach(raw => {
      const m = raw.match(head);
      let h = null;
      if (m) m[1].trim().split(" ").forEach(d => {
        const [a, b] = d.slice(1).split("-").map(Number);
        if (d[0] === "h") h = [a, b || a]; else st[d[0]] = a;
      });
      const body = m ? raw.slice(m[0].length) : raw;
      const text = body.replace(/\[\[(.+?)::(.+?)\]\]/g, "$1");
      const say = yomi(body.replace(/\[\[(.+?)::(.+?)\]\]/g, "$2"));
      out.push({ sl, st: { ...st, h }, text, say, dur: sayTime(say) });
    });
  });
  return out;
}

function slideHTML({ sl, st }, hash) {
  let h = `<h3>${esc(sl.h)}</h3>`;
  if (sl.pts) h += `<ul class="pts">${sl.pts.map((p, i) => `<li class="${i < st.p ? "" : "off"}">${esc(p)}</li>`).join("")}</ul>`;
  if (sl.code) h += `<pre class="scode">${sl.code.split("\n").map((l, i) => {
    const on = st.h && i + 1 >= st.h[0] && i + 1 <= st.h[1];
    return `<span class="ln ${i < st.c ? "" : "off"} ${on ? "hl" : ""}">${paint(l, hash) || " "}</span>`;
  }).join("")}</pre>`;
  let low = "";
  if (sl.box) {
    const m = new Map();
    sl.box.slice(0, st.b).forEach(([name, val, type]) => m.set(name, [val, type]));
    low += `<div class="boxes">${[...m].map(([n, [val, t]]) => `<div class="vbox"><small>${esc(t || "")}</small><b>${esc(val)}</b><span>${esc(n)}</span></div>`).join("")}</div>`;
  }
  if (sl.out && st.o) low += `<div class="out"><small>実行結果</small><pre>${esc(sl.out.split("\n").slice(0, st.o).join("\n"))}</pre></div>`;
  return h + (low && `<div class="low">${low}</div>`);
}

const synth = window.speechSynthesis;
const jaVoice = () => synth && synth.getVoices().find(v => v.lang.replace("_", "-").startsWith("ja"));
if (synth) synth.getVoices();

/* スライドの中身が全部出そろっても枠に収まるように、文字の大きさを決める */
function fitSlide(stage, L, i, hash) {
  const last = L.filter(l => l.sl === L[i].sl).at(-1);
  stage.innerHTML = slideHTML(last, hash);
  let f = 1;
  stage.style.setProperty("--fit", f);
  while (f > 0.5 && stage.scrollHeight > stage.clientHeight + 1) stage.style.setProperty("--fit", f -= 0.05);
}

/* 解説スライド用エンジン */
function slideEngine(v, o) {
  const L = buildScript(v), starts = [];
  let sum = 0;
  L.forEach(l => { starts.push(sum); sum += l.dur; });
  let i = Math.min(o.pos || 0, L.length - 1), el = 0, playing = false, rate = o.rate, muted = o.muted, vol = o.vol, volTimer = 0, free = o.free, hold = false, seekTimer = 0;
  let last = 0, timer = 0, token = 0, voice = "none", spokeAt = 0, endedAt = 0, spoken = 0, bar = 0, bar0 = 0;

  const draw = () => {
    const fresh = o.stage.dataset.h !== L[i].sl.h;
    if (fresh) fitSlide(o.stage, L, i, o.hash);
    const html = slideHTML(L[i], o.hash);
    o.stage.classList.toggle("in", fresh); // 見出しの動きはスライドが変わったときだけ
    o.stage.dataset.h = L[i].sl.h;
    o.stage.innerHTML = html;
    o.caption.textContent = L[i].text;
  };
  const finishVoice = now => {
    const d = L[i].dur;
    if (voice === "on") spoken = (now - spokeAt) / 1000 * rate;
    if (spoken > d * 0.5) voicePace += (Math.min(3, spoken / d) - voicePace) * 0.5;
    voice = "end"; endedAt = now;
  };
  // 今の文の中での位置(0〜1)。声が見積もりより長引いても、止まらずにゆっくり進み続ける
  const ease = x => x < 0.85 ? x : 1 - 0.15 * Math.exp((0.85 - x) / 0.15);
  const place = (now, d) => {
    const x = voice === "on" ? bar0 + (1 - bar0) * ease((now - spokeAt) / 1000 * rate / (d * voicePace))
      : voice === "wait" ? ease(el / d) * 0.15
      : voice === "end" && spoken ? Math.min(1, bar + 0.05)
      : Math.min(1, el / d);
    return bar = Math.max(bar, x);
  };
  const speak = () => {
    const my = ++token;
    voice = "none"; spoken = bar = bar0 = 0; hold = false;
    if (synth) synth.cancel();
    const jv = jaVoice();
    if (!synth || muted || !jv) return;
    const u = new SpeechSynthesisUtterance(L[i].say);
    u.voice = jv; u.lang = "ja-JP"; u.rate = rate; u.volume = vol;
    u.onstart = () => { if (my === token) { voice = "on"; spokeAt = performance.now(); bar0 = bar; } };
    u.onend = () => { if (my === token) finishVoice(performance.now()); };
    u.onerror = () => { if (my === token) voice = "none"; };
    voice = "wait"; spokeAt = performance.now();
    o.keep.u = u; // 途中で破棄されて onend が来なくなるのを防ぐ
    synth.speak(u);
  };
  // 今の文の読み上げが済んだか。声を途中で切らないよう、見積もり時間ではなく実際の読み終わりを待つ
  const voiceDone = (now, d) => {
    const t = (now - spokeAt) / 1000;
    if (voice === "wait") return t > (synth.speaking ? 15 : 5); // 声が出始めないときはあきらめて進む
    if (voice === "on") {
      if (!synth.speaking && t > 0.5) finishVoice(now); // 読み終わりの知らせが来なかったとき
      return t > 10 + d * 5; // 声が固まったときの保険
    }
    if (voice === "end") return now - endedAt > (i === L.length - 1 ? 600 : 250);
    return true;
  };
  const tick = () => {
    const now = performance.now();
    if (hold) { last = now; return; } // バーを動かしている間は待つ
    el += Math.min(1.5, (now - last) / 1000) * rate; // PCのスリープ明けなどで一気に進まないよう上限をつける
    last = now;
    const d = L[i].dur;
    // 読み上げが終わったら次の文へ。声が出ていないときや短すぎるときは、見積もり時間まで待つ
    if (voiceDone(now, d) && (el >= d || voice === "end" && spoken > d * 0.5)) {
      if (i === L.length - 1) { api.pause(); o.onTime(sum, sum); o.onPos(0); o.onEnd(); return; }
      i++; el = 0; draw(); speak(); o.onPos(i);
    }
    o.onTime(starts[i] + place(now, L[i].dur) * L[i].dur, sum);
  };
  const jump = to => {
    i = Math.max(0, Math.min(L.length - 1, to)); el = bar = 0;
    draw(); o.onPos(i); o.onTime(starts[i], sum);
    if (!playing) return;
    hold = true; token++; if (synth) synth.cancel();
    clearTimeout(seekTimer);
    seekTimer = setTimeout(() => { hold = false; if (playing) { last = performance.now(); el = 0; speak(); } }, 250);
  };
  const api = {
    unlock() { free = true; },
    seek(t) { if (free) jump(starts.findLastIndex(s => s <= t)); }, // 文の始まりに合わせる
    forward() { if (free) jump(i + 1); },
    play() { if (playing) return; playing = true; last = performance.now(); el = 0; speak(); timer = setInterval(tick, 100); o.onState(true); },
    pause() { playing = false; clearInterval(timer); token++; if (synth) synth.cancel(); o.onState(false); },
    toggle() { playing ? api.pause() : api.play(); },
    back() { i = Math.max(0, i - (el > 1.5 ? 0 : 1)); el = bar = 0; draw(); o.onPos(i); if (playing) speak(); o.onTime(starts[i], sum); },
    restart() { i = 0; el = bar = 0; draw(); api.play(); },
    setRate(r) { rate = r; if (playing) { el = 0; speak(); } },
    setMuted(m) { muted = m; if (playing) { el = 0; speak(); } },
    // 話している途中の声の大きさは変えられないので、つまみを離したら今の文を新しい音量で読み直す
    setVolume(x, settled) { vol = x; clearTimeout(volTimer); if (settled) volTimer = setTimeout(() => { if (playing && !muted) { el = 0; speak(); } }, 300); },
    destroy() { api.pause(); }
  };
  draw(); o.onTime(starts[i], sum);
  return api;
}

/* 動画ファイル用エンジン */
function fileEngine(v, o) {
  const el = document.createElement("video");
  el.src = v.src; el.playsInline = true; el.disablePictureInPicture = true;
  el.oncontextmenu = e => e.preventDefault();
  o.stage.replaceChildren(el);
  o.caption.textContent = "";
  let max = o.pos || 0, ended = false, free = o.free;
  const time = () => o.onTime(el.currentTime, el.duration || 0);
  el.onloadedmetadata = () => { el.currentTime = max; el.playbackRate = o.rate; el.muted = o.muted; el.volume = o.vol; time(); };
  el.ontimeupdate = () => {
    if (!el.seeking && el.currentTime <= max + 4) max = Math.max(max, el.currentTime);
    if (Math.abs(el.currentTime - (el._s || 0)) > 2) { el._s = el.currentTime; o.onPos(el.currentTime); }
    time();
  };
  el.onseeking = () => { if (!free && el.currentTime > max + 0.5) el.currentTime = max; };
  el.onratechange = () => { if (el.playbackRate > 2) el.playbackRate = 2; };
  el.onplay = () => o.onState(true);
  el.onpause = () => o.onState(false);
  el.onended = () => { ended = true; o.onPos(0); o.onEnd(); };
  el.onerror = () => { o.caption.textContent = `動画ファイルを読み込めません: ${v.src}`; };
  return {
    unlock() { free = true; },
    seek(t) { if (free) el.currentTime = t; },
    forward() { if (free) el.currentTime = Math.min(el.duration || 0, el.currentTime + 10); },
    toggle() { el.paused ? el.play() : el.pause(); },
    play() { el.play(); }, pause() { el.pause(); },
    back() { el.currentTime = Math.max(0, el.currentTime - 10); },
    restart() { el.currentTime = 0; el.play(); },
    setRate(r) { el.playbackRate = Math.min(2, r); },
    setMuted(m) { el.muted = m; },
    setVolume(x) { el.volume = x; },
    destroy() { el.onpause = el.onerror = null; el.pause(); el.removeAttribute("src"); el.load(); }
  };
}
