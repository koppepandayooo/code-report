/* 教材データを書くための共通部品。書き方は README.md を参照 */
window.COURSES = [];

// 選択式: 問題文, コード(なければ ""), 選択肢, 正解の番号(0から), 解説
const C = (q, code, choices, a, ex) => ({ type: "choice", q, code, choices, a, ex });

// 文字入力式: 問題文, コード, 正解として認める答えの配列, 解説
const T = (q, code, answers, ex) => ({ type: "text", q, code, answers, ex });

// レポートB(記述式): 問題文, 採点条件 [正規表現, 説明, true なら空白・コメントを残した原文で判定], 模範解答
const W = (q, checks, model) => ({ type: "write", q, checks, model });

// SQL用: 問題に表をつける。D([表, ...], C(...))
const D = (src, q) => ({ ...q, src });

// CSS用: 答えのCSSを当てて見せるHTMLをつける。V(HTML, W(...))
const V = (base, q) => ({ ...q, base });

// あとから回を足す: addLessons("java", { no: 4, ... }, { no: 5, ... })
const addLessons = (id, ...list) => COURSES.find(c => c.id === id).lessons.push(...list);

// レポートBの採点用: for (int i = 開始; i 条件; i++) の形を調べる正規表現を作る
const LOOP = (decl, start, cond) =>
  new RegExp(`for\\(${decl} (\\w+)=${start};\\1(?:${cond});(?:\\1\\+\\+|\\+\\+\\1|\\1\\+=1|\\1=\\1\\+1)\\)`);
