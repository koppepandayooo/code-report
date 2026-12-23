addLessons("javascript",

/* ================= 第6回 ================= */
{
  no: 6, title: "文字列を使いこなす", about: "文字列を調べる、切り出す、分ける",
  steps: [
    {
      video: { title: "長さと1文字", slides: [
        { h: "文字にも番号がある", code: `const s = "放課後";
console.log(s.length);
console.log(s[0]);
console.log(s[2]);`, out: "3\n放\n後", say: [
          "第6回は、文字列を自由に扱う方法です。",
          "h2 o1> 文字の数は、配列と同じように、[[length::レングス]]で調べます。",
          "h3 o2> 文字にも、0から番号がついています。0番は、最初の文字です。",
          "h4 o3> 最後の番号は、長さ引く1なので、2番です。" ] },
        { h: "埋めこみのおさらい", code: `const name = "佐藤";
const age = 16;
console.log(\`\${name}さんは\${age}歳\`);`, out: "佐藤さんは16歳", say: [
          "文字の中に変数を入れる書き方を、おさらいしましょう。",
          "h3> ダブルクォートではなく、バッククォートで囲みます。ドルの記号と波かっこの中に、変数を書きます。",
          "o1> 中身に置きかわって表示されました。波かっこの中では、計算もできます。" ] } ] },
      quiz: T("次のプログラムの実行結果を入力してください。", `const s = "script";
console.log(s.length);`, ["6"], "6文字です。")
    },
    {
      video: { title: "調べる", slides: [
        { h: "入っているか・どこにあるか", code: `const s = "コッペパン";
console.log(s.includes("パン"));
console.log(s.indexOf("パン"));
console.log(s.startsWith("コッペ"));`, out: "true\n3\ntrue", say: [
          "文字列の中を調べる命令です。",
          "h2 o1> [[includes::インクルーズ]]は、入っているかどうかを、[[true::トゥルー]]か[[false::フォルス]]で答えます。",
          "h3 o2> [[indexOf::インデックスオブ]]は、何番目から始まるかを答えます。見つからないときは、マイナス1です。",
          "h4 o3> [[startsWith::スターツウィズ]]は、その文字で始まっているかを調べます。" ] } ] },
      quiz: C("文字列 s に「OK」が入っているかを調べる書き方はどれですか？", "", [`s.has("OK")`, `s.includes("OK")`, `s.length("OK")`, `s == "OK"`], 1, "includes は true か false を返します。")
    },
    {
      video: { title: "切り出す・変える", slides: [
        { h: "切り出す slice", code: `const s = "焼きそばパン";
console.log(s.slice(0, 4));
console.log(s.slice(4));
console.log(s.slice(-2));`, out: "焼きそば\nパン\nパン", say: [
          "h2 o1> [[slice::スライス]]は、一部分を切り出します。0番から、4番の手前までです。",
          "h3 o2> 番号が1つだけなら、そこから最後まで。",
          "h4 o3> マイナスを使うと、うしろから数えます。うしろの2文字ですね。" ] },
        { h: "置きかえる・整える", code: `console.log("赤組".replace("赤", "白"));
console.log("Hello".toUpperCase());
console.log("  はい  ".trim());`, out: "白組\nHELLO\nはい", say: [
          "h1 o1> [[replace::リプレイス]]は、最初に見つけた文字を置きかえます。全部を置きかえたいときは、[[replaceAll::リプレイスオール]]です。",
          "h2 o2> [[toUpperCase::トゥ、アッパーケース]]は、大文字にします。",
          "h3 o3> [[trim::トリム]]は、両はしの空白を取り除きます。使う人が入力した文字を、整えるときによく使います。",
          "どれも、新しい文字列を返します。元の文字列は変わりません。" ] } ] },
      quiz: T("次のプログラムの実行結果を入力してください。", `const s = "abcdef";
console.log(s.slice(1, 4));`, ["bcd"], "1番から、4番の手前までなので b、c、d です。")
    },
    {
      video: { title: "分ける・つなげる・数に変える", slides: [
        { h: "split と join", code: `const line = "国語,数学,英語";
const a = line.split(",");
console.log(a.length);
console.log(a.join("と"));`, out: "3\n国語と数学と英語", say: [
          "h2> [[split::スプリット]]は、決めた文字のところで分けて、配列にします。",
          "h3 o1> カンマで分けると、3つになりました。",
          "h4 o2> [[join::ジョイン]]は、その反対です。配列の間に文字をはさんで、1つの文字列につなげます。" ] },
        { h: "数に変える", code: `const s = "15";
console.log(s + 3);
console.log(Number(s) + 3);
console.log(Number("三"));`, out: "153\n18\nNaN", say: [
          "h2 o1> 文字列にプラスを使うと、つながるだけです。",
          "h3 o2> [[Number::ナンバー]]で囲むと、数に変わって、計算できます。",
          "h4 o3> 数に変えられないときは、[[NaN::ナン]]になります。数ではない、という意味です。これで第6回の動画は終わりです。" ] } ] },
      quiz: C("次のプログラムの実行結果はどれですか？", `console.log("10" + 5);`, ["15", "105", "10 5", "NaN"], 1, "\"10\" は文字列なので、つながって 105 になります。")
    }
  ],
  reportA: [
    T("次のプログラムの実行結果を入力してください。", `const s = "レポート";
console.log(s.length);`, ["4"], "4文字です。"),
    C("次のプログラムの実行結果はどれですか？", `const s = "cat";
console.log(s[1]);`, ["c", "t", "a", "1"], 2, "番号は 0 から始まるので、1番は2文字目です。"),
    C("文字列の中に変数 n を埋めこむ書き方として正しいものはどれですか？", "", ["\"${n}個\"", "'${n}個'", "`{n}個`", "`${n}個`"], 3, "バッククォートで囲んで、${ } の中に書きます。"),
    T("次のプログラムの実行結果を入力してください。", `const n = 4;
console.log(\`\${n * 2}個\`);`, ["8個"], "${ } の中では計算もできます。"),
    C("次のプログラムの実行結果はどれですか？", `console.log("おはよう".includes("はよ"));`, ["true", "false", "1", "はよ"], 0, "途中に「はよ」が入っています。"),
    T("次のプログラムの実行結果を入力してください。", `console.log("abcabc".indexOf("c"));`, ["2"], "最初に見つかった場所を、0 から数えて答えます。"),
    C("indexOf で見つからなかったときの答えはどれですか？", "", ["0", "-1", "null", "false"], 1, "0 は「先頭で見つかった」という意味になります。"),
    C("次のプログラムの実行結果はどれですか？", `const s = "JavaScript";
console.log(s.slice(4));`, ["Java", "S", "Script", "aScript"], 2, "4番から最後までです。"),
    T("次のプログラムの実行結果を入力してください。", `const s = "20261223";
console.log(s.slice(0, 4));`, ["2026"], "0番から4番の手前までです。"),
    C("次のプログラムの実行結果はどれですか？", `const s = "abc";
s.toUpperCase();
console.log(s);`, ["ABC", "Abc", "エラーになる", "abc"], 3, "新しい文字列を返すだけで、s は変わりません。"),
    T("両はしの空白を取り除きます。空欄に入る英単語を入力してください。", `const s = "  やあ  ";
console.log(s.___());`, ["trim"], "trim で両はしの空白がなくなります。"),
    C("次のプログラムの実行結果はどれですか？", `console.log("1-2-3".split("-").length);`, ["3", "5", "2", "1"], 0, "「-」で分けると、3つの配列になります。"),
    T("次のプログラムの実行結果を入力してください。", `const a = ["赤", "白", "黄"];
console.log(a.join("・"));`, ["赤・白・黄"], "配列の間に「・」をはさんでつなげます。"),
    T("文字列を数に変えます。空欄に入る英単語を入力してください。", `const n = ___("42");
console.log(n + 1);`, ["Number", "parseInt"], "Number は最初の N が大文字です。"),
    C("Number(\"abc\") の結果はどれですか？", "", ["0", "\"abc\"", "NaN", "undefined"], 2, "NaN は Not a Number(数ではない)の略です。")
  ],
  reportB: [
    W("const で s に「プログラム」を入れて、文字数を表示してください。", [
      [/(const|let) s=(["'`])プログラム\2;?/, "s に「プログラム」を入れている"], [/console\.log\(s\.length\)/, "length で文字数を表示している"]],
      `const s = "プログラム";\nconsole.log(s.length);`),
    W("const で name に「田中」を入れて、バッククォートの埋めこみを使って「田中さん、おはよう」と表示してください。name を使うこと。", [
      [/(const|let) name=(["'`])田中\2/, "name に「田中」を入れている"], [/console\.log\(`\$\{\s*name\s*\}さん、おはよう`\)/, "${ } で name を埋めこんでいる"]],
      `const name = "田中";\nconsole.log(\`\${name}さん、おはよう\`);`),
    W("const で s に「2026-12-23」を入れて、slice を使って「2026」だけを表示してください。", [
      [/(const|let) s=(["'`])2026-12-23\2/, "s に「2026-12-23」を入れている"], [/console\.log\(s\.slice\(0,4\)\)/, "slice で最初の4文字を表示している"]],
      `const s = "2026-12-23";\nconsole.log(s.slice(0, 4));`),
    W("const で s に「赤,青,緑」を入れて、split で分けた配列を colors に入れ、colors の数を表示してください。", [
      [/(const|let) s=(["'`])赤,青,緑\2/, "s に「赤,青,緑」を入れている"], [/(const|let) colors=s\.split\((["'`]),\2\)/, "split で分けて colors に入れている"], [/console\.log\(colors\.length\)/, "length で数を表示している"]],
      `const s = "赤,青,緑";\nconst colors = s.split(",");\nconsole.log(colors.length);`),
    W("const で a に文字列の \"15\"、b に文字列の \"20\" を入れて、数に変えてから足した答えを表示してください。", [
      [/a=(["'`])15\1/, "a に \"15\" を入れている"], [/b=(["'`])20\1/, "b に \"20\" を入れている"], [/(Number|parseInt)\(a(,10)?\).*(Number|parseInt)\(b(,10)?\)/, "両方を数に変えている"], [/console\.log\(.*\+.*\)/, "足した答えを表示している"]],
      `const a = "15";\nconst b = "20";\nconsole.log(Number(a) + Number(b));`)
  ]
},

/* ================= 第7回 ================= */
{
  no: 7, title: "オブジェクト", about: "名前のついたデータを、1つにまとめる",
  steps: [
    {
      video: { title: "オブジェクトを作る", slides: [
        { h: "名前と値の組", code: `const item = { name: "コッペパン", price: 120 };
console.log(item.name);
console.log(item["price"]);`, out: "コッペパン\n120", box: [["item.name", "コッペパン", ""], ["item.price", "120", ""]], say: [
          "第7回は、オブジェクトです。配列は番号でデータを引きますが、オブジェクトは、名前で引けます。",
          "h1 b2> 波かっこの中に、名前、コロン、値、の組を並べます。この組を、プロパティといいます。",
          "h2 o1> 点のあとに名前を書くと、その値が取り出せます。",
          "h3 o2> 角かっこの中に、文字列で名前を書く方法もあります。" ] },
        { h: "使いどころ", pts: ["商品 … 名前、値段、種類", "生徒 … 名前、学年、部活", "ばらばらの変数にせず、1つにまとめられる"], say: [
          "オブジェクトは、1つのものについての、いくつものデータをまとめるのに向いています。",
          "p1> 商品なら、名前や値段や種類。",
          "p2> 生徒なら、名前や学年や部活です。",
          "p3> まとめておけば、関数に渡すときも、1つ渡すだけですみます。" ] } ] },
      quiz: T("次のプログラムの実行結果を入力してください。", `const p = { x: 3, y: 8 };
console.log(p.y);`, ["8"], "y という名前の値は 8 です。")
    },
    {
      video: { title: "変更・追加・削除", slides: [
        { h: "中身を変える", code: `const item = { name: "パン", price: 120 };
item.price = 130;
item.stock = 5;
delete item.name;
console.log(item);`, out: "{ price: 130, stock: 5 }", say: [
          "h2> もうある名前に値を入れると、書きかわります。",
          "h3> まだない名前に入れると、新しく追加されます。",
          "h4> [[delete::デリート]]で、取り除くこともできます。",
          "h5 o1> 結果はこうなりました。",
          "h1> [[const::コンスト]]で作っても、中身は変えられます。変えられないのは、別のオブジェクトに入れかえることです。" ] },
        { h: "ない名前を使うと", code: `const item = { name: "パン" };
console.log(item.price);
console.log("name" in item);`, out: "undefined\ntrue", say: [
          "h2 o1> ない名前を使うと、エラーにはならず、[[undefined::アンディファインド]]になります。決まっていない、という意味です。",
          "h3 o2> 名前があるかどうかは、[[in::イン]]で調べられます。" ] } ] },
      quiz: C("オブジェクトにない名前を使うと、どうなりますか？", `const a = { x: 1 };
console.log(a.y);`, ["エラーで止まる", "0", "undefined", "null"], 2, "undefined は「決まっていない」という意味です。")
    },
    {
      video: { title: "オブジェクトの配列", slides: [
        { h: "たくさん並べる", code: `const items = [
  { name: "パン", price: 120 },
  { name: "牛乳", price: 90 }
];
for (const item of items) {
  console.log(\`\${item.name}: \${item.price}円\`);
}`, out: "パン: 120円\n牛乳: 90円", say: [
          "オブジェクトは、配列の中に並べることができます。実際のプログラムで、一番よく見る形です。",
          "h1-4> 商品2つ分のデータを、並べました。",
          "h5> [[for::フォー]]と[[of::オブ]]を使って、1つずつ取り出します。",
          "h6 o2> 名前と値段を組み合わせて、表示できました。" ] },
        { h: "全部の名前を取り出す", code: `const score = { 国語: 70, 数学: 90 };
for (const key of Object.keys(score)) {
  console.log(key, score[key]);
}`, out: "国語 70\n数学 90", say: [
          "1つのオブジェクトの中身を、全部使いたいこともあります。",
          "h2> [[Object.keys::オブジェクト、キーズ]]を使うと、名前だけの配列が手に入ります。",
          "h3 o2> 名前が変数に入っているときは、点ではなく、角かっこを使って値を取り出します。" ] } ] },
      quiz: T("次のプログラムの実行結果を入力してください。", `const a = [{ n: 5 }, { n: 8 }];
console.log(a[1].n);`, ["8"], "1番(2つ目)のオブジェクトの n です。")
    },
    {
      video: { title: "メソッドと分割代入", slides: [
        { h: "動きも持たせる", code: `const cat = {
  name: "ミケ",
  cry() {
    console.log(\`\${this.name}：ニャー\`);
  }
};
cat.cry();`, out: "ミケ：ニャー", say: [
          "オブジェクトには、データだけでなく、関数も入れられます。これを、メソッドといいます。",
          "h3-5> [[cry::クライ]]という動きを作りました。[[this::ディス]]は、このオブジェクト自身、という意味です。",
          "h7 o1> 点とかっこをつけて、呼び出します。実は、[[console.log::コンソールログ]]も、[[console::コンソール]]というオブジェクトのメソッドです。" ] },
        { h: "まとめて取り出す", code: `const item = { name: "お茶", price: 110 };
const { name, price } = item;
console.log(name);
console.log(price);`, out: "お茶\n110", say: [
          "h2> 左側に波かっこを書くと、同じ名前の変数に、まとめて取り出せます。分割代入といいます。",
          "h3-4 o2> 何度も、アイテム、点、と書かなくてすむので、よく使われます。これで第7回の動画は終わりです。" ] } ] },
      quiz: T("メソッドの中で、自分自身の name を使います。空欄に入る英単語を入力してください。", `const dog = {
  name: "ポチ",
  bark() {
    console.log(___.name);
  }
};
dog.bark();`, ["this"], "this は「このオブジェクト自身」を表します。")
    }
  ],
  reportA: [
    C("オブジェクトの書き方として正しいものはどれですか？", "", [`{ name = "パン" }`, `[ name: "パン" ]`, `{ name: "パン" }`, `( name, "パン" )`], 2, "波かっこの中に 名前: 値 を書きます。"),
    C("オブジェクトの「名前と値の組」を何といいますか？", "", ["プロパティ", "ループ", "インデックス", "コメント"], 0, "いくつでも持たせられます。"),
    T("次のプログラムの実行結果を入力してください。", `const s = { name: "鈴木", grade: 2 };
console.log(s.name);`, ["鈴木"], "name という名前の値です。"),
    C("item.price と同じ意味の書き方はどれですか？", "", ["item[price]", "item(price)", "item->price", `item["price"]`], 3, "角かっこのときは、名前を文字列で書きます。"),
    T("次のプログラムの実行結果を入力してください。", `const a = { n: 10 };
a.n = a.n + 5;
console.log(a.n);`, ["15"], "10 に 5 を足して入れ直しています。"),
    C("const で作ったオブジェクトについて正しいものはどれですか？", "", ["中身は絶対に変えられない", "中身のプロパティは変えられる", "表示できない", "数字しか入らない"], 1, "変えられないのは、別のものに入れかえることです。"),
    C("次のプログラムの実行結果はどれですか？", `const a = { x: 1 };
a.y = 2;
console.log(a);`, ["{ x: 1, y: 2 }", "{ x: 1 }", "{ y: 2 }", "エラーになる"], 0, "ない名前に入れると、追加されます。"),
    T("プロパティを取り除きます。空欄に入る英単語を入力してください。", `const a = { x: 1, y: 2 };
___ a.x;`, ["delete"], "delete で取り除けます。"),
    C("undefined の意味として近いものはどれですか？", "", ["数の0", "空の文字", "値が決まっていない", "まちがい"], 2, "ない名前を使ったときなどに出てきます。"),
    T("次のプログラムの実行結果を入力してください。", `const items = [
  { name: "赤", n: 1 },
  { name: "青", n: 2 }
];
console.log(items[0].name);`, ["赤"], "0番のオブジェクトの name です。"),
    C("次のプログラムの実行結果はどれですか？", `const items = [{ p: 100 }, { p: 50 }];
let sum = 0;
for (const i of items) {
  sum += i.p;
}
console.log(sum);`, ["100", "50", "2", "150"], 3, "p を順番に足しています。"),
    C("Object.keys({ a: 1, b: 2 }) の結果はどれですか？", "", ["[1, 2]", `["a", "b"]`, "2", `"ab"`], 1, "名前だけの配列になります。"),
    C("変数 key に入っている名前で値を取り出す書き方はどれですか？", "", ["obj[key]", "obj.key", "obj(key)", `obj["key"]`], 0, "obj.key だと「key」という名前のプロパティを探してしまいます。"),
    C("オブジェクトに入っている関数を何といいますか？", "", ["配列", "条件", "メソッド", "文字列"], 2, "オブジェクト.名前() で呼び出します。"),
    T("次のプログラムの実行結果を入力してください。", `const { x, y } = { x: 4, y: 7 };
console.log(x + y);`, ["11"], "x に 4、y に 7 が入ります。")
  ],
  reportB: [
    W("name が「牛乳」、price が 90 のオブジェクト item を const で作り、price を表示してください。", [
      [/const item=\{name:(["'`])牛乳\1,price:90,?\};?/, "オブジェクト item を作っている"], [/console\.log\((item\.price|item\[["'`]price["'`]\])\)/, "price を表示している"]],
      `const item = { name: "牛乳", price: 90 };\nconsole.log(item.price);`),
    W("空のオブジェクト user を const で作り、name に「佐藤」、age に 16 を1行ずつ追加して、user を表示してください。", [
      [/const user=\{\};?/, "空のオブジェクトを作っている"], [/user\.name=(["'`])佐藤\1/, "name を追加している"], [/user\.age=16/, "age を追加している"], [/console\.log\(user\);?$/, "最後に user を表示している"]],
      `const user = {};\nuser.name = "佐藤";\nuser.age = 16;\nconsole.log(user);`),
    W("name と price を持つオブジェクト2つの配列 items を const で作ってください(「パン」120 と「お茶」110)。そのあと、for...of で name を1行ずつ表示してください。", [
      [/const items=\[\{name:(["'`])パン\1,price:120,?\},\{name:(["'`])お茶\2,price:110,?\},?\]/, "配列 items を作っている"], [/for\((const|let) (\w+) of items\)/, "for...of で取り出している"], [/for\((?:const|let) (\w+) of items\)\{?console\.log\(\1\.name\)/, "name を表示している"]],
      `const items = [\n  { name: "パン", price: 120 },\n  { name: "お茶", price: 110 }\n];\nfor (const item of items) {\n  console.log(item.name);\n}`),
    W("name が「ポチ」で、「(name)：ワン」と表示するメソッド bark を持つオブジェクト dog を const で作り、bark を呼び出してください。this とバッククォートの埋めこみを使うこと。", [
      [/const dog=\{.*name:(["'`])ポチ\1/, "name を持つ dog を作っている"], [/bark(\(\)|:function\(\))\{/, "メソッド bark を作っている"], [/console\.log\(`\$\{\s*this\.name\s*\}[：:]ワン`\)/, "this.name を埋めこんで表示している"], [/dog\.bark\(\);?$/, "bark を呼び出している"]],
      `const dog = {\n  name: "ポチ",\n  bark() {\n    console.log(\`\${this.name}：ワン\`);\n  }\n};\ndog.bark();`),
    W("オブジェクト item を { name: \"パン\", price: 120 } で作り、分割代入を使って name と price を取り出し、それぞれを表示してください。", [
      [/item=\{name:(["'`])パン\1,price:120,?\}/, "item を作っている"], [/(const|let)\s?\{(name,price|price,name),?\}=item/, "分割代入で取り出している"], [/console\.log\(name/, "name を表示している"], [/console\.log\((name,)?price\)/, "price を表示している"]],
      `const item = { name: "パン", price: 120 };\nconst { name, price } = item;\nconsole.log(name);\nconsole.log(price);`)
  ]
},

/* ================= 第8回 ================= */
{
  no: 8, title: "配列の便利な命令", about: "map・filter・reduce などを使いこなす",
  steps: [
    {
      video: { title: "全部を変える map", slides: [
        { h: "1つずつ変えて、新しい配列に", code: `const a = [1, 2, 3];
const b = a.map(n => n * 2);
console.log(b);
console.log(a);`, out: "[ 2, 4, 6 ]\n[ 1, 2, 3 ]", say: [
          "第8回は、くり返しを短く書ける、配列の命令です。",
          "h2> [[map::マップ]]に、関数を渡します。中身が1つずつエヌに入り、関数が返した値で、新しい配列ができます。ここでは、2倍にしています。",
          "h3 o1> 全部が2倍になりました。",
          "h4 o2> 元の配列は、変わっていません。" ] },
        { h: "オブジェクトから取り出す", code: `const items = [
  { name: "パン", price: 120 },
  { name: "牛乳", price: 90 }
];
console.log(items.map(i => i.name));`, out: "[ 'パン', '牛乳' ]", say: [
          "[[map::マップ]]は、オブジェクトの配列と、とても相性がよいです。",
          "h5 o1> 名前だけを取り出した配列が、1行で作れました。" ] } ] },
      quiz: C("次のプログラムの実行結果はどれですか？", `const a = [1, 2, 3];
console.log(a.map(n => n + 10));`, ["[ 1, 2, 3, 10 ]", "[ 11, 12, 13 ]", "16", "[ 10, 20, 30 ]"], 1, "それぞれに 10 を足した、新しい配列です。")
    },
    {
      video: { title: "選ぶ filter・find", slides: [
        { h: "条件に合うものだけ", code: `const scores = [45, 80, 62];
const ok = scores.filter(s => s >= 60);
console.log(ok);
console.log(ok.length);`, out: "[ 80, 62 ]\n2", say: [
          "h2> [[filter::フィルター]]は、条件に合うものだけを残します。関数が[[true::トゥルー]]を返したものが残ります。",
          "h3 o1> 60点以上の、2つだけになりました。",
          "h4 o2> 数を調べれば、合格した人数も分かります。" ] },
        { h: "最初の1つを探す", code: `const items = [
  { name: "パン", price: 120 },
  { name: "牛乳", price: 90 }
];
const milk = items.find(i => i.name === "牛乳");
console.log(milk.price);`, out: "90", say: [
          "h5> [[find::ファインド]]は、条件に合う、最初の1つを返します。配列ではなく、中身そのものが返ってきます。",
          "h6 o1> 牛乳の値段が分かりました。",
          "見つからないときは、[[undefined::アンディファインド]]になります。" ] } ] },
      quiz: T("条件に合うものだけを残します。空欄に入る英単語を入力してください。", `const a = [5, 12, 8, 20];
const b = a.___(n => n >= 10);
console.log(b);`, ["filter"], "filter は「ふるいにかける」という意味です。")
    },
    {
      video: { title: "まとめる reduce・forEach", slides: [
        { h: "合計を求める", code: `const prices = [120, 90, 110];
const total = prices.reduce((sum, p) => sum + p, 0);
console.log(total);`, out: "320", box: [["sum", "0", ""], ["sum", "120", ""], ["sum", "210", ""], ["sum", "320", ""]], say: [
          "[[reduce::リデュース]]は、配列を、1つの値にまとめます。",
          "h2 b1> 一番うしろの0が、始まりの値です。",
          "b2> 1つ目の値段を足して、120。",
          "b3> 2つ目を足して、210。",
          "b4> 3つ目を足して、320。前の結果が、次の[[sum::サム]]に入っていきます。",
          "h3 o1> 合計が求められました。" ] },
        { h: "順番に実行する forEach", code: `const names = ["佐藤", "鈴木"];
names.forEach((name, i) => {
  console.log(\`\${i + 1}番 \${name}\`);
});`, out: "1番 佐藤\n2番 鈴木", say: [
          "h2> [[forEach::フォーイーチ]]は、中身を1つずつ使って、何かを実行します。2つ目の引数で、番号も受け取れます。",
          "h3 o2> 番号は0からなので、1を足して表示しました。",
          "新しい配列がほしいときは[[map::マップ]]、実行するだけなら[[forEach::フォーイーチ]]、と使い分けます。" ] } ] },
      quiz: T("次のプログラムの実行結果を入力してください。", `const a = [1, 2, 3, 4];
console.log(a.reduce((sum, n) => sum + n, 0));`, ["10"], "全部を足した 10 です。")
    },
    {
      video: { title: "並べ替えと、つなげて使う", slides: [
        { h: "sort の注意点", code: `const a = [10, 9, 100];
console.log([...a].sort());
console.log([...a].sort((x, y) => x - y));`, out: "[ 10, 100, 9 ]\n[ 9, 10, 100 ]", say: [
          "並べ替えは[[sort::ソート]]ですが、数を並べるときには、注意が必要です。",
          "h2 o1> 何も渡さないと、文字として比べるので、9が一番うしろになってしまいます。",
          "h3 o2> エックス引くワイを返す関数を渡すと、小さい順に並びます。ワイ引くエックスなら、大きい順です。",
          "[[sort::ソート]]は、元の配列を並べ替えてしまいます。点を3つ書くと、中身を写した新しい配列が作れるので、元をそのまま残せます。" ] },
        { h: "つなげて使う", code: `const items = [
  { name: "パン", price: 120 },
  { name: "牛乳", price: 90 },
  { name: "ノート", price: 150 }
];
const names = items
  .filter(i => i.price >= 100)
  .map(i => i.name);
console.log(names);`, out: "[ 'パン', 'ノート' ]", say: [
          "これらの命令は、つなげて使えます。",
          "h7> まず、100円以上の商品だけを残して、",
          "h8> 次に、名前だけを取り出します。",
          "h9 o1> 上から順番に読めるので、何をしているのかが分かりやすいですね。これで第8回の動画は終わりです。" ] } ] },
      quiz: C("数の配列を小さい順に並べる書き方はどれですか？", "", ["a.sort()", "a.sort(x + y)", "a.sort((x, y) => x - y)", "a.sort((x, y) => y - x)"], 2, "何も渡さないと、文字として比べてしまいます。")
    }
  ],
  reportA: [
    C("map の説明として正しいものはどれですか？", "", ["条件に合うものだけ残す", "1つの値にまとめる", "1つずつ変えて、新しい配列を作る", "並べ替える"], 2, "元の配列は変わりません。"),
    T("次のプログラムの実行結果を入力してください。", `const a = [2, 4, 6];
console.log(a.map(n => n * 10)[1]);`, ["40"], "[20, 40, 60] の1番です。"),
    C("次のプログラムの実行結果はどれですか？", `const a = [1, 2];
a.map(n => n * 5);
console.log(a);`, ["[ 1, 2 ]", "[ 5, 10 ]", "[ 1, 2, 5, 10 ]", "15"], 0, "map は新しい配列を返すだけで、a は変わりません。"),
    T("名前だけの配列を作ります。空欄に入る英単語を入力してください。", `const items = [{ name: "赤" }, { name: "青" }];
const names = items.___(i => i.name);
console.log(names);`, ["map"], "オブジェクトを名前に変えています。"),
    C("次のプログラムの実行結果はどれですか？", `const a = [1, 2, 3, 4];
console.log(a.filter(n => n % 2 === 0));`, ["[ 1, 3 ]", "[ 2, 4 ]", "2", "true"], 1, "2 で割った余りが 0 の、偶数だけが残ります。"),
    C("filter と find の違いはどれですか？", "", ["違いはない", "find は並べ替える", "filter は1つだけ返す", "find は最初の1つだけを返す"], 3, "filter は、合うものを全部、配列で返します。"),
    C("find で見つからなかったときの答えはどれですか？", "", ["-1", "[ ]", "undefined", "0"], 2, "中身がないので、決まっていないという意味の undefined です。"),
    T("次のプログラムの実行結果を入力してください。", `const a = [3, 15, 8, 20];
console.log(a.find(n => n > 10));`, ["15"], "10 より大きい、最初の1つです。"),
    T("合計を求めます。空欄に入る英単語を入力してください。", `const a = [1, 2, 3];
console.log(a.___((sum, n) => sum + n, 0));`, ["reduce"], "reduce は、1つの値にまとめる命令です。"),
    C("a.reduce((sum, n) => sum + n, 0) の、最後の 0 の意味はどれですか？", "", ["始まりの値", "配列の番号", "くり返す回数", "終わりの値"], 0, "sum は 0 から始まります。"),
    C("新しい配列は必要なく、1つずつ表示したいだけのとき、向いているものはどれですか？", "", ["map", "forEach", "filter", "sort"], 1, "forEach は、順番に実行するだけの命令です。"),
    C("次のプログラムの実行結果はどれですか？", `console.log([10, 9, 8].sort());`, ["[ 8, 9, 10 ]", "[ 10, 9, 8 ]", "[ 9, 8, 10 ]", "[ 10, 8, 9 ]"], 3, "文字として比べるので、「1」で始まる 10 が先になります。"),
    C("大きい順に並べる書き方はどれですか？", "", ["a.sort((x, y) => y - x)", "a.sort((x, y) => x - y)", "a.sort()", "a.sort(0)"], 0, "y - x で大きい順です。"),
    C("[...a] の意味はどれですか？", "", ["a を消す", "a を逆にする", "a の中身を写した新しい配列を作る", "a の長さを調べる"], 2, "元の配列を残したまま、並べ替えなどができます。"),
    T("次のプログラムの実行結果を入力してください。", `const a = [1, 2, 3, 4];
const n = a.filter(x => x > 2).map(x => x * 2).length;
console.log(n);`, ["2"], "3 と 4 が残り、2倍しても数は2つのままです。")
  ],
  reportB: [
    W("const で a に [1, 2, 3] を入れて、map を使って、それぞれを3倍した配列を表示してください。", [
      [/(const|let) a=\[1,2,3\]/, "配列 a を作っている"], [/a\.map\(\(?(\w+)\)?=>(\1\*3|3\*\1)\)/, "map で3倍にしている"], [/console\.log\(/, "表示している"]],
      `const a = [1, 2, 3];\nconsole.log(a.map(n => n * 3));`),
    W("const で scores に [55, 82, 70] を入れて、filter を使って、60 以上のものだけの配列 ok を作って表示してください。", [
      [/(const|let) scores=\[55,82,70\]/, "配列 scores を作っている"], [/ok=scores\.filter\(\(?(\w+)\)?=>(\1>=60|\1>59|60<=\1)\)/, "filter で 60 以上だけを残している"], [/console\.log\(ok\)/, "ok を表示している"]],
      `const scores = [55, 82, 70];\nconst ok = scores.filter(s => s >= 60);\nconsole.log(ok);`),
    W("const で prices に [120, 90] を入れて、reduce を使って合計を求め、表示してください。", [
      [/(const|let) prices=\[120,90\]/, "配列 prices を作っている"], [/prices\.reduce\(\((\w+),(\w+)\)=>(\1\+\2|\2\+\1)(,0)?\)/, "reduce で足している"], [/console\.log\(/, "表示している"]],
      `const prices = [120, 90];\nconsole.log(prices.reduce((sum, p) => sum + p, 0));`),
    W("const で a に [30, 4, 100] を入れて、小さい順に正しく並べた配列を表示してください。", [
      [/(const|let) a=\[30,4,100\]/, "配列 a を作っている"], [/\.(sort|toSorted)\(\((\w+),(\w+)\)=>\2-\3\)/, "sort に、比べるための関数を渡している"], [/console\.log\(/, "表示している"]],
      `const a = [30, 4, 100];\nconsole.log([...a].sort((x, y) => x - y));`),
    W("オブジェクトの配列 items(name と price を持つ)があるとします。filter と map をつなげて、price が 100 以上の商品の name だけの配列 names を作る文を書いてください。(items を作る部分は書かなくてかまいません)", [
      [/(const|let) names=items/, "items から names を作っている"], [/\.filter\(\(?(\w+)\)?=>(\1\.price>=100|\1\.price>99|100<=\1\.price)\)/, "filter で 100 以上に絞っている"], [/\.filter\(.*\)\.map\(\(?(\w+)\)?=>\1\.name\)/, "そのあと map で name を取り出している"]],
      `const names = items.filter(i => i.price >= 100).map(i => i.name);`)
  ]
},

/* ================= 第9回 ================= */
{
  no: 9, title: "画面を動かす", about: "ボタンを押したら変わるページを作る",
  steps: [
    {
      video: { title: "ページの部品をつかまえる", slides: [
        { h: "HTMLをJavaScriptから変える", code: `<p id="msg">こんにちは</p>
<script>
  const p = document.querySelector("#msg");
  p.textContent = "ようこそ";
</script>`, view: [`<p>こんにちは</p>`, `<p>ようこそ</p>`], say: [
          "第9回は、いよいよページを動かします。ウェブページの中身を書く[[HTML::エイチティーエムエル]]を、[[JavaScript::ジャバスクリプト]]から変えてみましょう。",
          "h1 v1> ページに、こんにちは、という文があります。[[msg::メッセージ]]という名前がついています。",
          "h3> [[document.querySelector::ドキュメント、クエリーセレクター]]で、ページの部品をつかまえます。シャープのあとに、名前を書きます。",
          "h4 v2> [[textContent::テキストコンテント]]に文字を入れると、画面の文が変わりました。" ] },
        { h: "見た目を変える", code: `p.style.color = "red";
p.classList.add("big");`, view: [`<p>ようこそ</p>`, `<p style="color:red">ようこそ</p>`, `<p style="color:red;font-size:30px;margin:0">ようこそ</p>`], say: [
          "v1> 見た目も変えられます。",
          "h1 v2> [[style::スタイル]]のあとに、変えたいものを書きます。文字が赤くなりました。",
          "h2 v3> [[classList.add::クラスリスト、アド]]は、[[class::クラス]]の名前をつけ足します。見た目は[[CSS::シーエスエス]]にまとめておいて、名前をつけるだけで切りかえる、という使い方が便利です。" ] } ] },
      quiz: T("id が msg の部品をつかまえて、文字を変えます。空欄に入る英単語を入力してください。", `const p = document.___("#msg");
p.textContent = "変わりました";`, ["querySelector"], "querySelector には、CSSと同じように # や . で指定します。")
    },
    {
      video: { title: "ボタンを押したとき", slides: [
        { h: "クリックを待つ", code: `<button id="btn">押す</button>
<p id="msg">0回</p>
<script>
  let count = 0;
  const btn = document.querySelector("#btn");
  const msg = document.querySelector("#msg");
  btn.addEventListener("click", () => {
    count++;
    msg.textContent = count + "回";
  });
</script>`, view: [`<button>押す</button><p>0回</p>`, `<button>押す</button><p>1回</p>`, `<button>押す</button><p>2回</p>`], say: [
          "v1> ボタンを押すと、数が増えるページを作ります。",
          "h5-6> ボタンと、文の部品をつかまえておきます。",
          "h7> [[addEventListener::アド、イベントリスナー]]は、何かが起きるのを待つ命令です。[[click::クリック]]が起きたら、うしろの関数を実行してね、とお願いしています。",
          "h8-9 v2> 押されたら、数を1増やして、画面に書きます。1回になりました。",
          "v3> もう一度押すと、2回です。押すたびに、関数が実行されます。" ] },
        { h: "よく使うイベント", pts: ["click … 押したとき", "input … 文字を入力したとき", "keydown … キーを押したとき", "submit … フォームを送るとき"], say: [
          "起きたできごとのことを、イベントといいます。",
          "p1> [[click::クリック]]は、押したとき。",
          "p2> [[input::インプット]]は、文字を入力するたびに起きます。",
          "p3> [[keydown::キーダウン]]は、キーを押したとき。ゲームの操作に使えます。",
          "p4> [[submit::サブミット]]は、フォームを送るときです。" ] } ] },
      quiz: C("ボタンが押されたときに関数を実行する書き方はどれですか？", "", [`btn.click = "関数"`, `btn.addEventListener("click", 関数)`, `btn.wait("click")`, `addEventListener.btn(関数)`], 1, "イベントの名前と、実行する関数を渡します。")
    },
    {
      video: { title: "入力を受け取る", slides: [
        { h: "入力欄の値を使う", code: `<input id="name">
<button id="btn">あいさつ</button>
<p id="msg"></p>
<script>
  const input = document.querySelector("#name");
  const msg = document.querySelector("#msg");
  document.querySelector("#btn").addEventListener("click", () => {
    msg.textContent = input.value + "さん、こんにちは";
  });
</script>`, view: [`<input value="佐藤"> <button>あいさつ</button><p>　</p>`, `<input value="佐藤"> <button>あいさつ</button><p>佐藤さん、こんにちは</p>`], say: [
          "v1> 使う人が入力した文字を、受け取ってみましょう。佐藤、と入力してあります。",
          "h5> まず、入力欄をつかまえます。",
          "h8> 入力された文字は、[[value::バリュー]]で取り出せます。",
          "v2> ボタンを押すと、名前入りのあいさつが出ました。" ] },
        { h: "気をつけること", pts: ["value は、いつも文字列", "計算するときは Number で数に変える", "innerHTML に入力をそのまま入れない"], say: [
          "気をつけることが、3つあります。",
          "p1> [[value::バリュー]]は、数字を入力しても、文字列です。",
          "p2> 計算したいときは、[[Number::ナンバー]]で、数に変えましょう。",
          "p3> [[innerHTML::インナーエイチティーエムエル]]という似た命令がありますが、入力された文字を入れてはいけません。悪いプログラムを動かされる危険があるからです。文字を出すだけなら、[[textContent::テキストコンテント]]が安全です。" ] } ] },
      quiz: C("入力欄 input に入力された文字を取り出す書き方はどれですか？", "", ["input.text", "input.textContent", "input.value", "input()"], 2, "入力欄の中身は value です。")
    },
    {
      video: { title: "部品を増やす", slides: [
        { h: "リストに追加する", code: `<ul id="list"></ul>
<script>
  const list = document.querySelector("#list");
  for (const name of ["国語", "数学"]) {
    const li = document.createElement("li");
    li.textContent = name;
    list.append(li);
  }
</script>`, view: [`<ul style="min-height:20px"></ul>`, `<ul><li>国語</li><li>数学</li></ul>`], say: [
          "ページの部品を、新しく作ることもできます。",
          "h1 v1> 最初は、空っぽのリストです。",
          "h4> 配列の中身を、1つずつ取り出します。",
          "h5> [[document.createElement::ドキュメント、クリエイトエレメント]]で、部品を作ります。",
          "h6> 文字を入れて、",
          "h7 v2> [[append::アペンド]]で、リストの最後に追加します。追加して、はじめて画面に出ます。",
          "やることリストや、商品の一覧は、この方法で作れます。これで第9回の動画は終わりです。" ] } ] },
      quiz: T("新しい li の部品を作ります。空欄に入る英単語を入力してください。", `const li = document.___("li");
li.textContent = "英語";
document.querySelector("#list").append(li);`, ["createElement"], "作っただけでは画面に出ません。append で追加します。")
    }
  ],
  reportA: [
    C("document.querySelector(\"#title\") がつかまえるものはどれですか？", "", ["class が title の部品", "title という文字", "id が title の部品", "ページの題名"], 2, "# は id を表します。"),
    C("class が menu の部品をつかまえる書き方はどれですか？", "", [`document.querySelector(".menu")`, `document.querySelector("#menu")`, `document.menu`, `querySelector(menu)`], 0, "class は点(.)をつけます。"),
    T("部品の文字を変えます。空欄に入る英単語を入力してください。", `const p = document.querySelector("p");
p.___ = "変わりました";`, ["textContent", "innerText"], "textContent に入れた文字が画面に出ます。"),
    C("p.style.color = \"blue\"; の働きはどれですか？", "", ["背景を青くする", "文字を青くする", "p を消す", "枠線を青くする"], 1, "CSSの color と同じです。"),
    C("p.classList.add(\"on\"); の働きはどれですか？", "", ["p の文字を on にする", "p を2つにする", "p の id を変える", "p に on という class をつけ足す"], 3, "CSSに .on の見た目を書いておけば、切りかえられます。"),
    C("「クリックされた」「入力された」のような、起きたできごとを何といいますか？", "", ["イベント", "オブジェクト", "プロパティ", "セレクタ"], 0, "イベントに合わせて関数を動かします。"),
    T("クリックされるのを待ちます。空欄に入る英単語を入力してください。", `btn.___("click", () => {
  console.log("押された");
});`, ["addEventListener"], "イベントの名前と、実行する関数を渡します。"),
    C("addEventListener に渡した関数は、いつ実行されますか？", "", ["ページを開いたときに1回だけ", "すぐに実行される", "イベントが起きるたび", "ページを閉じたとき"], 2, "クリックなら、押されるたびに実行されます。"),
    C("文字を入力するたびに起きるイベントはどれですか？", "", ["click", "input", "load", "submit"], 1, "入力の途中でも、1文字ごとに起きます。"),
    T("入力欄に入力された文字を取り出します。空欄に入る英単語を入力してください。", `const input = document.querySelector("#age");
console.log(input.___);`, ["value"], "入力欄の中身は value です。"),
    C("入力欄に 5 と入力されています。次のプログラムの結果はどれですか？", `const n = input.value;
console.log(n + 1);`, ["6", "5", "NaN", "51"], 3, "value は文字列なので、つながって 51 になります。"),
    C("使う人が入力した文字を画面に出すとき、安全なものはどれですか？", "", ["textContent", "innerHTML", "eval", "どれでも同じ"], 0, "innerHTML だと、悪いプログラムを動かされる危険があります。"),
    C("次の3つの命令の、正しい順番はどれですか？", `A: list.append(li);
B: const li = document.createElement("li");
C: li.textContent = "国語";`, ["A → B → C", "C → B → A", "B → C → A", "B → A だけでよい"], 2, "作って、文字を入れて、追加します。"),
    C("createElement で部品を作っただけのとき、画面はどうなりますか？", "", ["一番上に出る", "まだ何も出ない", "エラーになる", "2つ出る"], 1, "append で追加すると、画面に出ます。"),
    C("次のページで、ボタンを3回押したあとの文はどれですか？", `<button id="b">押す</button>
<p id="m">0</p>
<script>
  let n = 0;
  document.querySelector("#b").addEventListener("click", () => {
    n += 2;
    document.querySelector("#m").textContent = n;
  });
</script>`, ["3", "2", "0", "6"], 3, "押すたびに 2 ずつ増えるので 6 です。")
  ],
  reportB: [
    W("id が title の部品をつかまえて const で title に入れ、その文字を「学校だより」に変えるJavaScriptを書いてください。(HTMLは書かなくてかまいません)", [
      [/const title=document\.(querySelector\((["'`])#title\2\)|getElementById\((["'`])title\3\))/, "id が title の部品をつかまえている"], [/title\.(textContent|innerText)=(["'`])学校だより\2/, "文字を「学校だより」に変えている"]],
      `const title = document.querySelector("#title");\ntitle.textContent = "学校だより";`),
    W("id が btn のボタンをつかまえて const で btn に入れ、押されたら「押された」と console.log で表示するJavaScriptを書いてください。", [
      [/const btn=document\.(querySelector\((["'`])#btn\2\)|getElementById\((["'`])btn\3\))/, "ボタンをつかまえている"], [/btn\.addEventListener\((["'`])click\1,/, "addEventListener で click を待っている"], [/click["'`],(\(\w*\)=>|\w+=>|function\(\w*\))\{?console\.log\((["'`])押された\2\)/, "押されたら表示している"]],
      `const btn = document.querySelector("#btn");\nbtn.addEventListener("click", () => {\n  console.log("押された");\n});`),
    W("id が box の部品をつかまえて const で box に入れ、文字の色を red にして、active という class をつけ足すJavaScriptを書いてください。", [
      [/const box=document\.(querySelector\((["'`])#box\2\)|getElementById\((["'`])box\3\))/, "部品をつかまえている"], [/box\.style\.color=(["'`])red\1/, "文字の色を red にしている"], [/box\.classList\.add\((["'`])active\1\)/, "class をつけ足している"]],
      `const box = document.querySelector("#box");\nbox.style.color = "red";\nbox.classList.add("active");`),
    W("変数 input に入力欄、変数 msg に p の部品が入っているとします。input に入力された文字を数に変えて2倍し、msg の文字にする1文を書いてください。", [
      [/msg\.(textContent|innerText)=/, "msg の文字を変えている"], [/(Number|parseInt)\(input\.value(,10)?\)|input\.valueAsNumber/, "value を数に変えている"], [/\*2|2\*/, "2倍している"]],
      `msg.textContent = Number(input.value) * 2;`),
    W("id が list の部品をつかまえて const で list に入れ、文字が「英語」の li を新しく作って、list の最後に追加するJavaScriptを書いてください。", [
      [/const list=document\.(querySelector\((["'`])#list\2\)|getElementById\((["'`])list\3\))/, "list をつかまえている"], [/(const|let) (\w+)=document\.createElement\((["'`])li\3\)/, "createElement で li を作っている"], [/\w+\.(textContent|innerText)=(["'`])英語\2/, "文字を「英語」にしている"], [/list\.(append|appendChild)\(\w+\)/, "list に追加している"]],
      `const list = document.querySelector("#list");\nconst li = document.createElement("li");\nli.textContent = "英語";\nlist.append(li);`)
  ]
},

/* ================= 第10回 ================= */
{
  no: 10, title: "時間と通信", about: "待つ処理、データの保存、インターネットとのやりとり",
  steps: [
    {
      video: { title: "あとで実行する", slides: [
        { h: "setTimeout", code: `console.log("1");
setTimeout(() => {
  console.log("2");
}, 1000);
console.log("3");`, out: "1\n3\n2", say: [
          "いよいよ最後の、第10回です。まずは、時間を使った処理です。",
          "h2-4> [[setTimeout::セットタイムアウト]]は、決めた時間がたってから、関数を実行します。1000は、1秒という意味です。",
          "h1 o1> まず、1が表示されます。",
          "h5 o2> 次に出るのは、3です。[[JavaScript::ジャバスクリプト]]は、1秒の間、止まって待つのではなく、先へ進むからです。",
          "h3 o3> 1秒たつと、2が表示されます。" ] },
        { h: "くり返す setInterval", code: `let n = 3;
const timer = setInterval(() => {
  console.log(n);
  n--;
  if (n === 0) {
    clearInterval(timer);
  }
}, 1000);`, out: "3\n2\n1", say: [
          "h2> [[setInterval::セットインターバル]]は、決めた時間ごとに、何度も実行します。時計やカウントダウンに使えます。",
          "h3-4 o3> 1秒ごとに、数を表示して、1減らします。",
          "h5-7> 0になったら、[[clearInterval::クリアインターバル]]で止めます。止めないと、ずっと動き続けます。" ] } ] },
      quiz: C("次のプログラムで、2番目に表示されるものはどれですか？", `console.log("A");
setTimeout(() => console.log("B"), 500);
console.log("C");`, ["A", "B", "C", "同時に出る"], 2, "待っている間に先へ進むので、A、C、B の順です。")
    },
    {
      video: { title: "エラーに備える", slides: [
        { h: "try と catch", code: `try {
  JSON.parse("こわれたデータ");
  console.log("成功");
} catch (e) {
  console.log("読みこめませんでした");
}
console.log("続き");`, out: "読みこめませんでした\n続き", say: [
          "動かしている途中でエラーが起きると、プログラムはそこで止まってしまいます。",
          "h1-3> エラーが起きるかもしれない処理を、[[try::トライ]]で囲みます。",
          "h2> ここでエラーが起きて、次の行は飛ばされます。",
          "h4-5 o1> 代わりに、[[catch::キャッチ]]の中が実行されます。",
          "h7 o2> プログラムは止まらず、続きが動きました。" ] },
        { h: "JSON とは", code: `const item = { name: "パン", price: 120 };
const text = JSON.stringify(item);
console.log(text);
console.log(JSON.parse(text).price);`, out: `{"name":"パン","price":120}\n120`, say: [
          "さっき出てきた[[JSON::ジェイソン]]は、データを文字で表すための書き方です。",
          "h2-3 o1> [[JSON.stringify::ジェイソン、ストリンギファイ]]で、オブジェクトを文字列に変えます。文字列にすると、保存したり、送ったりできます。",
          "h4 o2> [[JSON.parse::ジェイソン、パース]]は、その反対です。文字列を、オブジェクトに戻します。" ] } ] },
      quiz: T("オブジェクトを JSON の文字列に変えます。空欄に入る英単語を入力してください。", `const text = JSON.___({ name: "パン" });
console.log(text);`, ["stringify"], "stringify で文字列に、parse で元に戻します。")
    },
    {
      video: { title: "データを保存する", slides: [
        { h: "localStorage", code: `localStorage.setItem("name", "佐藤");
console.log(localStorage.getItem("name"));`, out: "佐藤", pts: ["ページを閉じても残る", "そのブラウザの中だけに保存される", "保存できるのは文字列だけ"], say: [
          "変数の中身は、ページを閉じると消えてしまいます。残しておきたいときは、[[localStorage::ローカルストレージ]]を使います。",
          "h1 p1> [[setItem::セットアイテム]]で、名前をつけて保存します。",
          "h2 o1> [[getItem::ゲットアイテム]]で、取り出します。次にページを開いたときも、残っています。",
          "p2> 保存されるのは、そのブラウザの中だけです。",
          "p3> 文字列しか保存できないので、オブジェクトは[[JSON::ジェイソン]]に変えてから入れましょう。",
          "実は、このサイトの進み具合も、同じ仕組みで保存しています。" ] } ] },
      quiz: C("localStorage にオブジェクトを保存したいとき、どうすればよいですか？", "", ["そのまま入れる", "Number で数に変える", "保存できないのであきらめる", "JSON.stringify で文字列に変えてから入れる"], 3, "取り出したら JSON.parse で元に戻します。")
    },
    {
      video: { title: "インターネットからデータをもらう", slides: [
        { h: "fetch と await", code: `async function load() {
  const res = await fetch("items.json");
  const items = await res.json();
  console.log(items[0].name);
}
load();`, pts: ["fetch … データを取りに行く", "await … 終わるまで待つ", "async … 中で await を使う関数のしるし"], say: [
          "最後は、インターネットからデータをもらう方法です。",
          "h2 p1> [[fetch::フェッチ]]で、データを取りに行きます。相手から返ってくるまで、時間がかかります。",
          "h2 p2> そこで、[[await::アウェイト]]をつけて、終わるまで待ちます。",
          "h3> 返ってきたデータを、オブジェクトや配列に変えます。これにも時間がかかるので、[[await::アウェイト]]をつけます。",
          "h1 p3> [[await::アウェイト]]を使う関数には、前に[[async::エイシンク]]をつけるのが決まりです。",
          "h4> あとは、いつもの配列と同じように使えます。" ] },
        { h: "10回のまとめ", pts: ["変数・条件・くり返し・関数", "配列・オブジェクト・文字列", "画面を動かす", "時間・保存・通信"], say: [
          "10回で学んだことを振り返りましょう。",
          "p1> プログラムの基本の動き。",
          "p2> データのまとめ方。",
          "p3> ボタンや入力に合わせて、画面を動かす方法。",
          "p4> そして、時間と保存と通信です。",
          "ここまで来れば、タイマーややることリストなどのアプリを、自分で作れます。おつかれさまでした。" ] } ] },
      quiz: T("データが返ってくるまで待ちます。空欄に入る英単語を入力してください。", `async function load() {
  const res = ___ fetch("items.json");
  console.log(res.status);
}`, ["await"], "await は「待つ」という意味です。")
    }
  ],
  reportA: [
    C("setTimeout(関数, 2000) の意味はどれですか？", "", ["2000回実行する", "2秒ごとに実行する", "2秒たってから1回実行する", "2000秒待つ"], 2, "1000 で1秒です。"),
    C("次のプログラムの表示の順番はどれですか？", `console.log("朝");
setTimeout(() => console.log("昼"), 1000);
console.log("夜");`, ["朝 → 夜 → 昼", "朝 → 昼 → 夜", "昼 → 朝 → 夜", "夜 → 朝 → 昼"], 0, "待っている間に、次の命令へ進みます。"),
    T("1秒ごとに何度も実行します。空欄に入る英単語を入力してください。", `const timer = ___(() => {
  console.log("チクタク");
}, 1000);`, ["setInterval"], "1回だけなら setTimeout です。"),
    C("setInterval を止める命令はどれですか？", "", ["stop()", "clearInterval()", "break", "return"], 1, "setInterval が返した値を渡して止めます。"),
    T("エラーを受け止めます。空欄に入る英単語を入力してください。", `try {
  JSON.parse("{");
} ___ (e) {
  console.log("失敗");
}`, ["catch"], "try で囲んで、catch で受け止めます。"),
    C("次のプログラムの実行結果はどれですか？", `try {
  console.log("A");
  JSON.parse("だめ");
  console.log("B");
} catch (e) {
  console.log("C");
}`, ["A\nB\nC", "C", "A\nB", "A\nC"], 3, "エラーが起きたところから、catch へ飛びます。"),
    C("JSON の説明として正しいものはどれですか？", "", ["くり返しの命令", "データを文字で表す書き方", "画面の部品", "エラーの名前"], 1, "保存や通信でよく使われます。"),
    T("JSON の文字列を、オブジェクトに戻します。空欄に入る英単語を入力してください。", `const item = JSON.___('{"price":120}');
console.log(item.price);`, ["parse"], "stringify の反対です。"),
    C("localStorage の説明として正しいものはどれですか？", "", ["ページを閉じても、そのブラウザに残る", "ほかのパソコンからも見られる", "ページを閉じると消える", "画像だけを保存する"], 0, "そのブラウザの中だけに保存されます。"),
    T("保存したデータを取り出します。空欄に入る英単語を入力してください。", `localStorage.setItem("color", "赤");
console.log(localStorage.___("color"));`, ["getItem"], "setItem で保存、getItem で取り出しです。"),
    C("localStorage に数の 5 を保存して取り出すと、どうなりますか？", "", ["5 という数", "エラーになる", `"5" という文字列`, "undefined"], 2, "保存できるのは文字列だけなので、文字列に変わります。"),
    C("fetch の働きはどれですか？", "", ["画面を消す", "データを取りに行く", "数を並べ替える", "ファイルを消す"], 1, "fetch は「取ってくる」という意味です。"),
    C("await をつける理由はどれですか？", "", ["速くするため", "エラーを消すため", "文字を大きくするため", "結果が返ってくるまで待つため"], 3, "つけないと、まだ届いていないデータを使おうとしてしまいます。"),
    T("中で await を使う関数を作ります。空欄に入る英単語を入力してください。", `___ function load() {
  const res = await fetch("items.json");
}`, ["async"], "await を使う関数には async をつけます。"),
    C("通信をするプログラムで、try と catch を使うとよい理由はどれですか？", "", ["通信が無料になるから", "データが増えるから", "電波が悪いときなどに失敗することがあるから", "必ず使わないと動かないから"], 2, "失敗したときに、お知らせを出せます。")
  ],
  reportB: [
    W("setTimeout を使って、3秒後に「時間です」と表示するプログラムを書いてください。", [
      [/setTimeout\((\(\)=>|function\(\))\{?console\.log\((["'`])時間です\2\);?\}?,/, "関数の中で「時間です」を表示している"], [/,3000\)/, "3秒(3000)を指定している"]],
      `setTimeout(() => {\n  console.log("時間です");\n}, 3000);`),
    W("try と catch を使って、JSON.parse(\"abc\") を実行し、エラーが起きたら「こわれています」と表示するプログラムを書いてください。", [
      [/try\{.*JSON\.parse\((["'`])abc\1\).*\}catch/, "try の中で JSON.parse を実行している"], [/catch(\(\w+\))?\{console\.log\((["'`])こわれています\2\);?\}/, "catch で「こわれています」を表示している"]],
      `try {\n  JSON.parse("abc");\n} catch (e) {\n  console.log("こわれています");\n}`),
    W("name が「パン」のオブジェクト item を const で作り、JSON の文字列に変えて、表示してください。", [
      [/const item=\{name:(["'`])パン\1,?\}/, "オブジェクト item を作っている"], [/JSON\.stringify\(item\)/, "JSON.stringify で文字列に変えている"], [/console\.log\(/, "表示している"]],
      `const item = { name: "パン" };\nconsole.log(JSON.stringify(item));`),
    W("localStorage に、score という名前で \"80\" を保存し、そのあと取り出して表示してください。", [
      [/localStorage\.setItem\((["'`])score\1,((["'`])80\3|80)\)/, "setItem で保存している"], [/console\.log\(.*localStorage\.getItem\((["'`])score\1\)|=localStorage\.getItem\((["'`])score\2\);?console\.log\(/, "getItem で取り出して表示している"]],
      `localStorage.setItem("score", "80");\nconsole.log(localStorage.getItem("score"));`),
    W("「data.json」を fetch で取りに行き、json() で変えたデータを data に入れて表示する、async の関数 load を作ってください。await を使うこと。(呼び出しはなくてもかまいません)", [
      [/async function load\(\)\{|(const|let) load=async\(\)=>\{/, "async の関数 load を作っている"], [/await fetch\((["'`])(\.\/)?data\.json\1\)/, "await をつけて fetch している"], [/(const|let) data=await\b.*\.json\(\)/, "await をつけて json() で変えている"], [/console\.log\(data\)/, "data を表示している"]],
      `async function load() {\n  const res = await fetch("data.json");\n  const data = await res.json();\n  console.log(data);\n}`)
  ]
}
);
