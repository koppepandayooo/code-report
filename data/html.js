{
/* 動画の「見た目」に使う部品 */
const S = (css, html) => `<style>${css}</style>${html}`;
const PAN = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="70"><rect width="120" height="70" fill="#fdf1dc"/><rect x="18" y="18" width="84" height="34" rx="17" fill="#d08a3c"/><path d="M28 36q32 9 64 0" stroke="#8a5420" stroke-width="4" fill="none"/></svg>`);
const MENU = `<ul class="menu"><li>時間割</li><li>購買</li><li>部活</li></ul>`;

COURSES.push({
  id: "html", name: "HTML/CSS", color: "#c2375a", on: "#ffffff", hash: false, html: true,
  about: "Webページの中身と見た目を作る言葉。書いたものがすぐ目で見えます。",
  sample: `<h1>こんにちは</h1>`,
  lessons: [

/* ================= 第1回 ================= */
{
  no: 1, title: "ページの中身を書く", about: "タグの書き方と、見出し・段落・リスト・リンク",
  steps: [
    {
      video: { title: "HTMLとCSSって何？", slides: [
        { h: "2つの役割", pts: ["HTML … ページの中身と構造", "CSS … 色や大きさなどの見た目", "ブラウザが読んで、画面に出す"], say: [
          "第1回では、[[HTML::エイチティーエムエル]]で、ページの中身を書けるようになるのが目標です。",
          "p1> [[HTML::エイチティーエムエル]]は、ここが見出し、ここが文章、というように、ページの中身を書く言葉です。",
          "p2> [[CSS::シーエスエス]]は、色や大きさなどの見た目を決める言葉です。",
          "p3> ブラウザがこの2つを読んで、画面に表示します。前半の2回で中身を、後半の3回で見た目を学びます。" ] },
        { h: "タグで囲む", code: `<p>こんにちは</p>`, view: `<p>こんにちは</p>`, say: [
          "[[HTML::エイチティーエムエル]]では、中身をタグというしるしで囲みます。",
          "h1> 前にあるのが開始タグ、うしろにあるのが終了タグです。終了タグには、スラッシュが入ります。",
          "v1> 画面には、タグの中身だけが表示されます。このまとまり全体を、要素と呼びます。" ] } ] },
      quiz: C("段落を表す p の終了タグはどれですか？", "", ["<p>", "</p>", "<p/>", "<end p>"], 1, "終了タグは、名前の前に / を入れます。")
    },
    {
      video: { title: "見出しと段落", slides: [
        { h: "見出しは h1 から h6", code: `<h1>こっぺ偽高等学校</h1>
<h2>お知らせ</h2>
<p>明日は休みです。</p>`, view: [`<h1>こっぺ偽高等学校</h1>`, `<h1>こっぺ偽高等学校</h1><h2>お知らせ</h2>`, `<h1>こっぺ偽高等学校</h1><h2>お知らせ</h2><p>明日は休みです。</p>`], say: [
          "h1 v1> 一番大きな見出しは、[[h1::エイチいち]]です。ページの題名に使います。",
          "h2 v2> その下の見出しは、[[h2::エイチに]]です。数字が大きくなるほど、小さい見出しになります。",
          "h3 v3> 普通の文章は、[[p::ピー]]で囲みます。1つの段落という意味です。",
          "文字の大きさで選ぶのではなく、内容の順番で選ぶのがポイントです。" ] },
        { h: "改行と強調", code: `<p>
  持ち物は<strong>筆箱</strong>です。<br>
  忘れないでください。
</p>`, view: `<p>持ち物は<strong>筆箱</strong>です。<br>忘れないでください。</p>`, say: [
          "コードの中で改行しても、画面では改行されません。",
          "h2> 文章の途中で改行したいときは、[[br::ビーアール]]タグを書きます。中身がないので、終了タグはいりません。",
          "h2 v1> 大事なところは、[[strong::ストロング]]で囲むと太字になります。" ] } ] },
      quiz: T("ページで一番大きな見出しを作ります。空欄に入るタグの名前を入力してください。", `<___>学校だより</___>`, ["h1"], "見出しは h1 から h6 まであり、h1 が一番大きな見出しです。")
    },
    {
      video: { title: "リスト", slides: [
        { h: "点のついたリスト", code: `<ul>
  <li>パン</li>
  <li>牛乳</li>
</ul>`, view: `<ul><li>パン</li><li>牛乳</li></ul>`, say: [
          "いくつかのものを並べるときは、リストを使います。",
          "h1-4> 全体を[[ul::ユーエル]]で囲みます。",
          "h2-3> その中に、項目を1つずつ[[li::エルアイ]]で書きます。",
          "v1> 点のついたリストになりました。" ] },
        { h: "番号のついたリスト", code: `<ol>
  <li>登校する</li>
  <li>寝る</li>
</ol>`, view: `<ol><li>登校する</li><li>寝る</li></ol>`, say: [
          "h1-4> 順番があるときは、外側を[[ol::オーエル]]に変えます。",
          "v1> 番号は、ブラウザが自動でつけてくれます。",
          "タグの中にタグを入れることを、入れ子といいます。中のタグは、必ず外のタグより先に閉じましょう。" ] } ] },
      quiz: C("番号つきのリストを作るとき、外側に使うタグはどれですか？", "", ["<ul>", "<li>", "<ol>", "<p>"], 2, "ol は番号つき、ul は点つき。項目はどちらも li です。")
    },
    {
      video: { title: "リンクと画像", slides: [
        { h: "リンク", code: `<a href="https://example.com">学校のページ</a>`, view: `<a href="#">学校のページ</a>`, say: [
          "別のページへ移動するリンクは、[[a::エー]]タグで作ります。",
          "h1> タグの中に、[[href::エイチレフ]]と書いて、移動先を指定します。このように、タグに情報を足す書き方を、属性といいます。",
          "v1> 囲んだ文字が、押せるリンクになりました。" ] },
        { h: "画像", code: `<img src="pan.png" alt="コッペパン">`, view: `<img src="${PAN}" alt="コッペパン">`, say: [
          "画像は、[[img::イメージ]]タグです。終了タグはいりません。",
          "h1> [[src::ソース]]属性に、画像ファイルの場所を書きます。",
          "h1> [[alt::オルト]]属性には、画像の説明を書きます。画像が表示できないときや、読み上げソフトを使う人のために必要です。",
          "v1> 画像が表示されました。これで第1回の動画は終わりです。" ] } ] },
      quiz: T("リンクの移動先を指定します。空欄に入る属性の名前を入力してください。", `<a ___="https://example.com">学校のページ</a>`, ["href"], "リンク先は href 属性に書きます。")
    }
  ],
  reportA: [
    C("HTMLの役割はどれですか？", "", ["ページの色や大きさを決める", "ページの中身と構造を書く", "データベースを操作する", "画像を加工する"], 1, "見た目を決めるのはCSSです。"),
    C("CSSの役割はどれですか？", "", ["ページの文章を書く", "メールを送る", "ページの見た目を決める", "計算をする"], 2, "色、大きさ、配置などを決めます。"),
    T("段落の終わりを表すタグを入力してください。", `<p>おはよう___`, ["</p>"], "終了タグは / をつけます。"),
    C("開始タグから終了タグまでのまとまりを何といいますか？", "", ["要素", "変数", "関数", "配列"], 0, "タグと中身を合わせて要素と呼びます。"),
    C("一番大きな見出しのタグはどれですか？", "", ["<h6>", "<head>", "<h1>", "<p>"], 2, "数字が小さいほど大きな見出しです。"),
    C("<h1> の使い方として正しいものはどれですか？", "", ["ページの題名に使う", "文字を小さくしたいときに使う", "改行したいときに使う", "画像を出すときに使う"], 0, "見出しは、文字の大きさではなく内容の順番で選びます。"),
    T("文章の途中で改行します。空欄に入るタグの名前を入力してください。", `<p>1行目<___>2行目</p>`, ["br"], "br は終了タグがいらないタグです。"),
    C("コードの中で改行しただけの文章は、画面ではどうなりますか？", `<p>あ
い</p>`, ["2行で表示される", "エラーになる", "何も表示されない", "1行で表示される"], 3, "コードの改行は、画面では空白のように扱われます。"),
    C("大事な部分を強調して太字にするタグはどれですか？", "", ["<li>", "<strong>", "<br>", "<a>"], 1, "strong は「重要」という意味を持つタグです。"),
    T("リストの項目を1つ書きます。空欄に入るタグの名前を入力してください。", `<ul>
  <___>パン</___>
</ul>`, ["li"], "項目は li(list item)です。"),
    C("手順のように順番があるものに向いているタグはどれですか？", "", ["<ul>", "<p>", "<h2>", "<ol>"], 3, "ol は番号つきのリストです。"),
    C("タグの閉じ方として正しいものはどれですか？", "", ["<p><strong>大事</p></strong>", "<p><strong>大事</strong></p>", "<p><strong>大事</p>", "<strong><p>大事</strong>"], 1, "中のタグを先に閉じます。"),
    C("href のように、開始タグの中に情報を足すものを何といいますか？", "", ["見出し", "段落", "属性", "入れ子"], 2, "属性は 名前=\"値\" の形で書きます。"),
    T("画像を表示します。空欄に入る属性の名前を入力してください。", `<img ___="cat.png" alt="ねこ">`, ["src"], "画像ファイルの場所は src に書きます。"),
    C("img の alt 属性に書くものはどれですか？", "", ["画像の説明", "画像の大きさ", "リンク先", "画像を撮った日"], 0, "画像が見られないときに、代わりに使われる説明です。")
  ],
  reportB: [
    W("「学校だより」という一番大きな見出し(h1)と、その下に「明日は休みです。」という段落(p)を書いてください。", [
      [/<h1>学校だより<\/h1>/i, "h1 で見出しを書いている"], [/<p>明日は休みです。<\/p>/i, "p で段落を書いている"], [/<\/h1>.*<p>/i, "見出しのあとに段落がある"]],
      `<h1>学校だより</h1>\n<p>明日は休みです。</p>`),
    W("「パン」「牛乳」「お茶」の3つの項目がある、点つきのリスト(ul)を書いてください。", [
      [/^<ul>.*<\/ul>$/i, "全体を ul で囲んでいる"], [/<li>パン<\/li><li>牛乳<\/li><li>お茶<\/li>/i, "3つの項目を li で書いている"]],
      `<ul>\n  <li>パン</li>\n  <li>牛乳</li>\n  <li>お茶</li>\n</ul>`),
    W("https://example.com へ移動する、「公式サイト」という文字のリンクを書いてください。", [
      [/<a\b[^>]*href=["']https:\/\/example\.com\/?["'][^>]*>/i, "a タグの href に移動先を書いている"], [/>公式サイト<\/a>/i, "「公式サイト」の文字を a で囲んでいる"]],
      `<a href="https://example.com">公式サイト</a>`),
    W("pan.png という画像を表示してください。説明(alt)は「コッペパン」にしてください。", [
      [/<img\b[^>]*src=["']pan\.png["']/i, "img の src に pan.png を書いている"], [/<img\b[^>]*alt=["']コッペパン["']/i, "alt に説明を書いている"]],
      `<img src="pan.png" alt="コッペパン">`),
    W("「明日の予定」という見出し(h2)と、「登校する」「寝る」の順の、番号つきリスト(ol)を書いてください。", [
      [/<h2>明日の予定<\/h2>/i, "h2 で見出しを書いている"], [/<ol>.*<\/ol>/i, "ol でリストを囲んでいる"], [/<li>登校する<\/li><li>寝る<\/li>/i, "2つの項目を li で書いている"]],
      `<h2>明日の予定</h2>\n<ol>\n  <li>登校する</li>\n  <li>寝る</li>\n</ol>`)
  ]
},

/* ================= 第2回 ================= */
{
  no: 2, title: "ページの形を作る", about: "ページ全体の形、区切り、表、フォーム",
  steps: [
    {
      video: { title: "ページ全体の形", slides: [
        { h: "HTMLファイルの基本の形", code: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <title>学校だより</title>
</head>
<body>
  <h1>学校だより</h1>
</body>
</html>`, say: [
          "第2回は、ページ全体の形を作ります。1つのページは、いつもこの形で書きます。",
          "h1> 最初の行は、これは[[HTML::エイチティーエムエル]]の文書です、という宣言です。",
          "h2> 全体を[[html::エイチティーエムエル]]タグで囲みます。[[lang::ラング]]は言語のことで、日本語なら[[ja::ジェーエー]]と書きます。",
          "h3-6> [[head::ヘッド]]には、ページの設定を書きます。画面には出ません。",
          "h7-9> [[body::ボディー]]には、画面に出す中身を書きます。" ] },
        { h: "head に書くもの", code: `<meta charset="utf-8">
<title>学校だより</title>`, pts: ["charset … 文字の種類。文字化けを防ぐ", "title … ブラウザのタブに出る名前"], say: [
          "[[head::ヘッド]]の中身を見てみましょう。",
          "h1 p1> 1つ目は、文字の種類の指定です。これがないと、日本語が文字化けすることがあります。",
          "h2 p2> 2つ目の[[title::タイトル]]は、ブラウザのタブに出る名前です。検索結果にも使われます。" ] } ] },
      quiz: C("画面に表示する中身を書く場所はどれですか？", "", ["<head>", "<title>", "<body>", "<meta>"], 2, "head は設定、body は画面に出す中身です。")
    },
    {
      video: { title: "ページを区切る", slides: [
        { h: "意味のある区切り", code: `<header>学校名</header>
<nav>メニュー</nav>
<main>記事</main>
<footer>住所</footer>`, view: S(`header,nav,main,footer{border:2px solid #c2375a;padding:4px 10px;margin:5px 0}`, `<header>学校名</header><nav>メニュー</nav><main>記事</main><footer>住所</footer>`), say: [
          "長いページは、役割ごとに区切ると分かりやすくなります。",
          "h1> [[header::ヘッダー]]は、ページの頭の部分です。",
          "h2> [[nav::ナブ]]は、メニューです。",
          "h3> [[main::メイン]]は、一番大事な中身です。",
          "h4> [[footer::フッター]]は、最後の部分です。",
          "v1> 見やすいように枠をつけましたが、本当は、見た目はほとんど変わりません。ブラウザや読み上げソフトに、役割を伝えるためのタグです。" ] },
        { h: "ただの箱 div と span", code: `<div>
  <p>今日の給食は<span>カレー</span>です。</p>
</div>`, pts: ["div … まとめるための箱。前後で改行される", "span … 文の途中の一部分を囲む"], say: [
          "役割は特にないけれど、まとめたい、というときに使うのが、[[div::ディブ]]と[[span::スパン]]です。",
          "h1-3 p1> [[div::ディブ]]は、いくつかの要素をまとめる箱です。",
          "h2 p2> [[span::スパン]]は、文の途中の一部分を囲みます。どちらも、あとで見た目をつけるときに活躍します。" ] } ] },
      quiz: T("ページの一番大事な中身を囲みます。空欄に入るタグの名前を入力してください。", `<___>
  <h1>記事の題名</h1>
</___>`, ["main"], "main は、そのページの中心になる中身を表します。")
    },
    {
      video: { title: "id と class", slides: [
        { h: "要素に名前をつける", code: `<h1 id="top">学校だより</h1>
<p class="note">持ち物あり</p>
<p class="note">雨なら中止</p>`, pts: ["id … ページに1つだけの名前", "class … 何回使ってもよい名前"], say: [
          "要素には、名前をつけることができます。",
          "h1 p1> [[id::アイディー]]は、そのページに1つしかない名前です。",
          "h2-3 p2> [[class::クラス]]は、同じ名前を何回使ってもかまいません。同じ仲間に、同じ名前をつけます。",
          "あとで[[CSS::シーエスエス]]を使うとき、この名前を目印にして、見た目を変えます。" ] },
        { h: "class は2つ以上つけられる", code: `<p class="note red">持ち物あり</p>`, say: [
          "h1> [[class::クラス]]は、空白で区切ると、2つ以上つけられます。",
          "この例では、[[note::ノート]]と[[red::レッド]]という2つの名前がついています。" ] } ] },
      quiz: C("class の説明として正しいものはどれですか？", "", ["1つのページで1回しか使えない", "同じ名前を何回使ってもよい", "数字しか使えない", "head の中だけで使える"], 1, "1回だけなのは id です。")
    },
    {
      video: { title: "表とフォーム", slides: [
        { h: "表", code: `<table>
  <tr><th>曜日</th><th>科目</th></tr>
  <tr><td>月</td><td>国語</td></tr>
</table>`, view: S(`th,td{border:1px solid #555;padding:4px 14px}table{border-collapse:collapse}`, `<table><tr><th>曜日</th><th>科目</th></tr><tr><td>月</td><td>国語</td></tr></table>`), say: [
          "表は、[[table::テーブル]]タグで作ります。",
          "h2-3> [[tr::ティーアール]]が、横の1行です。",
          "h2> [[th::ティーエイチ]]は、見出しのマス。",
          "h3> [[td::ティーディー]]は、普通のマスです。",
          "v1> 時間割のような表ができました。線は、[[CSS::シーエスエス]]でつけています。" ] },
        { h: "入力欄とボタン", code: `<label for="name">名前</label>
<input id="name" type="text">
<button>送信</button>`, view: `<label for="name">名前</label> <input id="name" type="text"> <button>送信</button>`, say: [
          "使う人に入力してもらう部品も作れます。",
          "h2> [[input::インプット]]は入力欄です。[[type::タイプ]]をかえると、パスワード用やチェックボックスなどに変わります。",
          "h1> [[label::ラベル]]は、入力欄の説明です。[[for::フォー]]に、入力欄の[[id::アイディー]]を書いて結びつけます。",
          "h3 v1> [[button::ボタン]]は、押せるボタンです。これで第2回の動画は終わりです。" ] } ] },
      quiz: C("表の中で、普通のマス(データ)を表すタグはどれですか？", "", ["<th>", "<tr>", "<table>", "<td>"], 3, "tr が1行、th が見出しのマス、td が普通のマスです。")
    }
  ],
  reportA: [
    C("HTMLファイルの一番最初に書くものはどれですか？", "", ["<body>", "<!DOCTYPE html>", "<title>", "<h1>"], 1, "HTMLの文書だと知らせる宣言です。"),
    T("ページが日本語だと伝えます。空欄に入る文字を入力してください。", `<html lang="___">`, ["ja"], "日本語は ja です。"),
    C("<title> に書いた文字が出る場所はどこですか？", "", ["ページの一番下", "ブラウザのタブ", "どこにも出ない", "画像の上"], 1, "タブの名前や、検索結果の題名に使われます。"),
    C("<meta charset=\"utf-8\"> を書く理由はどれですか？", "", ["文字化けを防ぐため", "色をつけるため", "リンクを作るため", "ページを速くするため"], 0, "文字の種類をブラウザに伝えます。"),
    T("画面に出す中身を囲みます。空欄に入るタグの名前を入力してください。", `<___>
  <h1>学校だより</h1>
</___>`, ["body"], "画面に出すものは body の中に書きます。"),
    C("ページのメニューを表すタグはどれですか？", "", ["<main>", "<footer>", "<nav>", "<br>"], 2, "nav は navigation(案内)の略です。"),
    C("header や main を使う理由として正しいものはどれですか？", "", ["文字が大きくなるから", "ページのその部分の役割を伝えられるから", "使わないとエラーになるから", "色が自動でつくから"], 1, "読み上げソフトや検索サイトにも役割が伝わります。"),
    C("文の途中の一部分だけを囲むのに向いているタグはどれですか？", "", ["<div>", "<main>", "<table>", "<span>"], 3, "div だと前後で改行されてしまいます。"),
    C("id の使い方として正しいものはどれですか？", "", ["同じ id をページ内で何回も使う", "id は p にだけつけられる", "同じページに同じ id は1つだけにする", "id は必ず数字にする"], 2, "id は、1つの要素を見分けるための名前です。"),
    T("p に note という仲間の名前をつけます。空欄に入る属性の名前を入力してください。", `<p ___="note">雨なら中止</p>
<p ___="note">持ち物あり</p>`, ["class"], "何回も使える名前は class です。"),
    C("class=\"note red\" の意味はどれですか？", "", ["note と red の2つの class がついている", "「note red」という1つの class", "note が red に変わる", "エラーになる"], 0, "空白で区切ると、2つ以上つけられます。"),
    T("表の横の1行を作ります。空欄に入るタグの名前を入力してください。", `<table>
  <___><td>月</td><td>国語</td></___>
</table>`, ["tr"], "tr は table row(表の行)の略です。"),
    C("次の表は、何行何列ですか？", `<table>
  <tr><td>A</td><td>B</td><td>C</td></tr>
  <tr><td>D</td><td>E</td><td>F</td></tr>
</table>`, ["3行2列", "2行2列", "2行3列", "6行1列"], 2, "tr が2つで2行、その中に td が3つずつで3列です。"),
    T("文字を入力する欄を作ります。空欄に入るタグの名前を入力してください。", `<___ type="text">`, ["input"], "input は終了タグがいりません。"),
    C("label の for に書くものはどれですか？", "", ["ボタンの色", "結びつける入力欄の id", "ページの題名", "入力した文字"], 1, "結びつけると、説明の文字を押しても入力欄が選ばれます。")
  ],
  reportB: [
    W("HTMLファイルの基本の形を書いてください。lang は ja、title は「時間割」、body の中には h1 で「時間割」と書きます。", [
      [/^<!DOCTYPE html>/i, "最初に <!DOCTYPE html> がある"], [/<html lang=["']ja["']>.*<\/html>$/i, "lang が ja の html で全体を囲んでいる"], [/<head>.*<title>時間割<\/title>.*<\/head>/i, "head の中に title がある"], [/<\/head><body>.*<h1>時間割<\/h1>.*<\/body>/i, "body の中に h1 がある"]],
      `<!DOCTYPE html>\n<html lang="ja">\n<head>\n  <meta charset="utf-8">\n  <title>時間割</title>\n</head>\n<body>\n  <h1>時間割</h1>\n</body>\n</html>`),
    W("header の中に「学校名」、main の中に「記事」、footer の中に「住所」と書いて、この順番で並べてください。", [
      [/<header>学校名<\/header>/i, "header がある"], [/<main>記事<\/main>/i, "main がある"], [/<footer>住所<\/footer>/i, "footer がある"], [/<header>.*<main>.*<footer>/i, "header、main、footer の順に並んでいる"]],
      `<header>学校名</header>\n<main>記事</main>\n<footer>住所</footer>`),
    W("class が note の段落(p)を2つ書いてください。中身は「雨なら中止」と「持ち物あり」です。", [
      [/<p class=["']note["']>雨なら中止<\/p>/i, "1つ目の段落に class をつけている"], [/<p class=["']note["']>持ち物あり<\/p>/i, "2つ目の段落に class をつけている"]],
      `<p class="note">雨なら中止</p>\n<p class="note">持ち物あり</p>`),
    W("2行2列の表を書いてください。1行目は見出しのマス(th)で「曜日」「科目」、2行目は普通のマス(td)で「月」「国語」です。", [
      [/<table>.*<\/table>/i, "table で全体を囲んでいる"], [/<tr><th>曜日<\/th><th>科目<\/th><\/tr>/i, "1行目が th で書かれている"], [/<tr><td>月<\/td><td>国語<\/td><\/tr>/i, "2行目が td で書かれている"]],
      `<table>\n  <tr><th>曜日</th><th>科目</th></tr>\n  <tr><td>月</td><td>国語</td></tr>\n</table>`),
    W("id が name の文字の入力欄(input)と、それに結びつけた「名前」という label、「送信」という button を書いてください。", [
      [/<label for=["']name["']>名前<\/label>/i, "label の for に name と書いている"], [/<input(?=[^>]*id=["']name["'])(?=[^>]*type=["']text["'])[^>]*>/i, "input に id と type を書いている"], [/<button[^>]*>送信<\/button>/i, "button がある"]],
      `<label for="name">名前</label>\n<input id="name" type="text">\n<button>送信</button>`)
  ]
},

/* ================= 第3回 ================= */
{
  no: 3, title: "CSSで色と文字を変える", about: "CSSの書き方と、セレクタ・色・文字",
  steps: [
    {
      video: { title: "CSSの書き方", slides: [
        { h: "どれの、何を、どうする", code: `h1 {
  color: red;
}`, view: [`<h1>学校だより</h1>`, S(`h1{color:red}`, `<h1>学校だより</h1>`)], say: [
          "v1> 第3回からは、[[CSS::シーエスエス]]で見た目を変えます。今は黒い見出しです。",
          "h1> 最初に、どの要素を変えるのかを書きます。これをセレクタといいます。",
          "h2> 波かっこの中に、何を、コロン、どうするか、セミコロン、と書きます。何を、の部分をプロパティ、どうするか、の部分を値といいます。",
          "h2 v2> 文字の色を、赤にする、という意味です。見出しが赤くなりました。" ] },
        { h: "CSSを読みこむ", code: `<head>
  <link rel="stylesheet" href="style.css">
</head>`, say: [
          "[[CSS::シーエスエス]]は、別のファイルに書いて読みこむのが基本です。",
          "h2> [[head::ヘッド]]の中に[[link::リンク]]タグを書き、[[href::エイチレフ]]でファイルを指定します。",
          "こうすると、1つのファイルを直すだけで、全部のページの見た目を変えられます。",
          "少しだけ試したいときは、[[head::ヘッド]]の中に[[style::スタイル]]タグを書いて、その中に直接書くこともできます。" ] } ] },
      quiz: C("次のCSSで、color の部分を何といいますか？", `h1 {
  color: red;
}`, ["セレクタ", "プロパティ", "値", "タグ"], 1, "h1 がセレクタ、color がプロパティ、red が値です。")
    },
    {
      video: { title: "セレクタの種類", slides: [
        { h: "タグ・class・id で選ぶ", code: `p { color: gray; }
.note { color: red; }
#top { color: blue; }`, view: [S(`p{color:gray}`, `<p>普通の段落</p><p>雨なら中止</p><p>ページの先頭</p>`), S(`p{color:gray}.note{color:red}`, `<p>普通の段落</p><p class="note">雨なら中止</p><p>ページの先頭</p>`), S(`p{color:gray}.note{color:red}#top{color:blue}`, `<p>普通の段落</p><p class="note">雨なら中止</p><p id="top">ページの先頭</p>`)], say: [
          "セレクタには、いくつか種類があります。",
          "h1 v1> タグの名前だけを書くと、そのタグ全部が変わります。",
          "h2 v2> 点をつけると、[[class::クラス]]で選びます。[[note::ノート]]という[[class::クラス]]がついた要素だけが変わります。",
          "h3 v3> シャープをつけると、[[id::アイディー]]で選びます。" ] },
        { h: "中にあるものだけ選ぶ", code: `.menu li { color: red; }`, view: S(`.menu li{color:red}ul{margin:4px 0}`, `<ul class="menu"><li>時間割</li></ul><ul><li>ほかのリスト</li></ul>`), say: [
          "h1> 空白で区切ると、何々の中にある何々、という意味になります。",
          "v1> [[menu::メニュー]]の中にある項目だけが赤くなり、ほかのリストはそのままです。",
          "実際のページでは、[[class::クラス]]で選ぶことが一番多いです。" ] } ] },
      quiz: T("class が note の要素を選びます。空欄に入る記号を入力してください。", `___note { color: red; }`, ["."], "class は点(.)、id はシャープ(#)です。")
    },
    {
      video: { title: "色の決め方", slides: [
        { h: "文字の色と背景の色", code: `.box {
  color: white;
  background-color: green;
}`, view: S(`.box{color:white;background-color:green;padding:10px}`, `<div class="box">今日の黒板</div>`), say: [
          "色を変えるプロパティは、2つを覚えましょう。",
          "h2> [[color::カラー]]は、文字の色です。",
          "h3> [[background-color::バックグラウンド、カラー]]は、背景の色です。",
          "v1> 緑の黒板に、白い文字を書いたようになりました。" ] },
        { h: "カラーコード", code: `h1 {
  color: #ff0000;
}`, pts: ["赤・緑・青を2けたずつ", "00 が一番弱く、ff が一番強い", "#000000 は黒、#ffffff は白"], say: [
          "色の名前のほかに、カラーコードという書き方もあります。",
          "h2 p1> シャープのあとに、赤、緑、青の強さを、2けたずつ書きます。",
          "p2> [[00::ゼロゼロ]]が一番弱く、[[ff::エフエフ]]が一番強いという意味です。",
          "p3> 全部が弱いと黒、全部が強いと白です。細かい色を作りたいときに使います。" ] } ] },
      quiz: C("背景の色を変えるプロパティはどれですか？", "", ["color", "back", "font-color", "background-color"], 3, "color は文字の色です。")
    },
    {
      video: { title: "文字の見た目", slides: [
        { h: "大きさ・太さ・そろえ方", code: `h1 {
  font-size: 32px;
  font-weight: bold;
  text-align: center;
}`, view: [S(`h1{font-size:32px;font-weight:normal;margin:4px}`, `<h1>学校だより</h1>`), S(`h1{font-size:32px;font-weight:bold;margin:4px}`, `<h1>学校だより</h1>`), S(`h1{font-size:32px;font-weight:bold;margin:4px;text-align:center}`, `<h1>学校だより</h1>`)], say: [
          "文字の見た目を変えてみましょう。",
          "h2 v1> [[font-size::フォント、サイズ]]は文字の大きさです。[[px::ピクセル]]は、画面の点の数を表す単位です。",
          "h3 v2> [[font-weight::フォント、ウェイト]]は太さです。[[bold::ボールド]]で太字になります。",
          "h4 v3> [[text-align::テキスト、アライン]]は、文字をそろえる位置です。[[center::センター]]で中央になります。" ] },
        { h: "行の高さ", code: `p {
  line-height: 1.8;
}`, view: [`<p style="line-height:1.1;margin:0">長い文章は、行と行のあいだに、少しすきまがあると読みやすくなります。つまりすぎると読みにくいです。</p>`, `<p style="line-height:1.8;margin:0">長い文章は、行と行のあいだに、少しすきまがあると読みやすくなります。つまりすぎると読みにくいです。</p>`], say: [
          "v1> 長い文章は、行がつまっていると読みにくくなります。",
          "h2 v2> [[line-height::ライン、ハイト]]で、行の高さを変えられます。1.8と書くと、文字の大きさの1.8倍です。",
          "これで第3回の動画は終わりです。" ] } ] },
      quiz: T("文字の大きさを 24px にします。空欄に入るプロパティの名前を入力してください。", `p {
  ___: 24px;
}`, ["font-size"], "文字の大きさは font-size です。")
    }
  ],
  reportA: [
    C("次のCSSで、値はどれですか？", `p {
  color: blue;
}`, ["p", "color", "blue", "{ }"], 2, "p がセレクタ、color がプロパティ、blue が値です。"),
    C("CSSの書き方として正しいものはどれですか？", "", ["h1 { color: red; }", "h1 ( color = red )", "<h1 color: red>", "color: h1 red;"], 0, "セレクタ { プロパティ: 値; } の形です。"),
    T("CSSファイルを読みこみます。空欄に入るタグの名前を入力してください。", `<___ rel="stylesheet" href="style.css">`, ["link"], "head の中に link タグを書きます。"),
    C("CSSを別のファイルに分けるよい点はどれですか？", "", ["文字が自動で翻訳される", "1つ直すだけで、全部のページの見た目を変えられる", "HTMLを書かなくてすむ", "画像がいらなくなる"], 1, "同じファイルをたくさんのページから読みこめます。"),
    T("id が top の要素を選びます。空欄に入る記号を入力してください。", `___top { color: blue; }`, ["#"], "id で選ぶときはシャープ(#)です。"),
    C(".note { color: red; } で赤くなるものはどれですか？", "", ["<p id=\"note\">", "<note>", "<p class=\"note\">", "すべての p"], 2, "点は class を表します。"),
    C(".menu li の意味はどれですか？", "", ["menu の中にある li", "menu と li の両方", "li の中にある menu", "class が menu の li だけ"], 0, "空白は「〜の中にある」という意味です。"),
    T("文字の色を変えます。空欄に入るプロパティの名前を入力してください。", `h1 {
  ___: green;
}`, ["color"], "文字の色は color です。"),
    C("#ffffff は何色ですか？", "", ["黒", "赤", "青", "白"], 3, "赤・緑・青の全部が一番強いと白になります。"),
    C("カラーコードで、赤を表すものはどれですか？", "", ["#ff0000", "#00ff00", "#0000ff", "#000000"], 0, "最初の2けたが赤の強さです。"),
    C("文字を中央にそろえる書き方はどれですか？", "", ["font-size: center;", "text-align: center;", "color: center;", "align: middle;"], 1, "text-align で文字のそろえ方を決めます。"),
    T("文字を太字にします。空欄に入る値を英単語で入力してください。", `p {
  font-weight: ___;
}`, ["bold"], "bold は「太い」という意味です。"),
    C("font-size: 20px; の px は何の単位ですか？", "", ["色の強さ", "時間", "画面の点の数", "文字の数"], 2, "ピクセルと読みます。"),
    C("line-height を大きくするとどうなりますか？", "", ["文字が太くなる", "行の高さが広がる", "文字が大きくなる", "背景が濃くなる"], 1, "行と行のすきまが広がって読みやすくなります。"),
    C("次のCSSを書いたのに、色が変わりません。理由はどれですか？", `<p class="note">雨なら中止</p>

note { color: red; }`, ["red という色がないから", "p には色をつけられないから", "class の名前が短いから", "note の前に . がないから"], 3, "点がないと、note という名前のタグを探してしまいます。")
  ],
  reportB: [
    V(`<h1>学校だより</h1>`, W("h1 の文字の色を red にするCSSを書いてください。", [
      [/^h1\{.*\}$/i, "セレクタが h1 になっている"], [/[{;]color:red;?[^}]*\}/i, "color を red にしている"]],
      `h1 {\n  color: red;\n}`)),
    V(`<p class="note">雨なら中止</p><p>普通の段落</p>`, W("class が note の要素を、文字の色 white、背景の色 green にするCSSを書いてください。", [
      [/^(p)?\.note\{.*\}$/i, "class の note を選んでいる"], [/[{;]color:white/i, "文字の色を white にしている"], [/[{;]background(-color)?:green/i, "背景の色を green にしている"]],
      `.note {\n  color: white;\n  background-color: green;\n}`)),
    V(`<h2>お知らせ</h2>`, W("h2 の文字の大きさを 24px にして、中央にそろえるCSSを書いてください。", [
      [/^h2\{.*\}$/i, "セレクタが h2 になっている"], [/[{;]font-size:24px/i, "文字の大きさを 24px にしている"], [/[{;]text-align:center/i, "文字を中央にそろえている"]],
      `h2 {\n  font-size: 24px;\n  text-align: center;\n}`)),
    V(`<h1 id="top">ページの先頭</h1>`, W("id が top の要素の文字の色を、カラーコードの #0000ff にするCSSを書いてください。", [
      [/^(h1)?#top\{.*\}$/i, "id の top を選んでいる"], [/[{;]color:#(0000ff|00f)\b/i, "文字の色を #0000ff にしている"]],
      `#top {\n  color: #0000ff;\n}`)),
    V(MENU, W("class が menu の要素の中にある li を、太字(bold)にするCSSを書いてください。", [
      [/^(ul)?\.menu(>| )li\{.*\}$/i, ".menu の中の li を選んでいる"], [/[{;]font-weight:(bold|700)/i, "太字にしている"]],
      `.menu li {\n  font-weight: bold;\n}`))
  ]
},

/* ================= 第4回 ================= */
{
  no: 4, title: "余白と枠", about: "大きさ、内側と外側の余白、枠線を使いこなす",
  steps: [
    {
      video: { title: "要素は四角い箱", slides: [
        { h: "箱の4つの部分", view: S(`.m{background:#fbe3c0;padding:14px;text-align:center}.b{background:#c2375a;padding:6px;color:#fff}.p{background:#cfe8c9;padding:14px;color:#000}.c{background:#cfe0f5;padding:6px}`, `<div class="m">外側の余白 margin<div class="b">枠線 border<div class="p">内側の余白 padding<div class="c">中身</div></div></div></div>`), say: [
          "第4回は、余白と枠です。",
          "ページの要素は、どれも四角い箱でできています。",
          "v1> 真ん中に中身があり、その外に、内側の余白、枠線、外側の余白が、順番に重なっています。",
          "内側の余白が[[padding::パディング]]、枠線が[[border::ボーダー]]、外側の余白が[[margin::マージン]]です。" ] },
        { h: "幅と高さ", code: `.box {
  width: 200px;
  height: 60px;
  background-color: gold;
}`, view: S(`.box{width:200px;height:60px;background-color:gold}`, `<div class="box">黒板消し</div>`), say: [
          "h2> [[width::ウィズ]]は幅、",
          "h3 v1> [[height::ハイト]]は高さです。",
          "高さは、決めておくと文字が増えたときにはみ出してしまいます。ふだんは書かずに、中身に合わせるのがおすすめです。" ] } ] },
      quiz: C("枠線の内側にある余白はどれですか？", "", ["margin", "border", "padding", "width"], 2, "内側が padding、外側が margin です。")
    },
    {
      video: { title: "padding と margin", slides: [
        { h: "内側の余白 padding", code: `.box {
  background-color: gold;
  padding: 20px;
}`, view: [S(`.box{background-color:gold}`, `<div class="box">お知らせ</div>`), S(`.box{background-color:gold;padding:20px}`, `<div class="box">お知らせ</div>`)], say: [
          "v1> 背景に色をつけただけだと、文字が端にくっついて、きゅうくつです。",
          "h3 v2> [[padding::パディング]]を20ピクセルにすると、内側に余白ができて、読みやすくなりました。" ] },
        { h: "外側の余白 margin", code: `.box {
  background-color: gold;
  margin-bottom: 20px;
}`, view: [S(`.box{background-color:gold}`, `<div class="box">お知らせ1</div><div class="box">お知らせ2</div>`), S(`.box{background-color:gold;margin-bottom:20px}`, `<div class="box">お知らせ1</div><div class="box">お知らせ2</div>`)], say: [
          "v1> 箱が2つ並ぶと、くっついて1つに見えてしまいます。",
          "h3 v2> [[margin::マージン]]は外側の余白なので、となりとの間があきます。",
          "[[top::トップ]]、[[right::ライト]]、[[bottom::ボトム]]、[[left::レフト]]をつけると、1か所だけ決められます。" ] },
        { h: "まとめて書く", pts: ["padding: 10px … 上下左右すべて", "padding: 10px 20px … 上下、左右", "padding: 1px 2px 3px 4px … 上、右、下、左"], say: [
          "余白は、まとめて書くこともできます。",
          "p1> 値が1つなら、上下左右のすべて。",
          "p2> 2つなら、上下と、左右。",
          "p3> 4つなら、上から時計回りに、上、右、下、左です。" ] } ] },
      quiz: C("padding: 10px 30px; の意味はどれですか？", "", ["上下が10px、左右が30px", "左右が10px、上下が30px", "上が10px、下が30px", "幅が10px、高さが30px"], 0, "値が2つのときは、上下、左右の順です。")
    },
    {
      video: { title: "枠線と角丸", slides: [
        { h: "枠線をつける", code: `.box {
  border: 2px solid green;
  padding: 10px;
}`, view: S(`.box{border:2px solid green;padding:10px}`, `<div class="box">校則</div>`), say: [
          "枠線は、[[border::ボーダー]]で書きます。",
          "h2> 太さ、線の種類、色の順に、3つを並べます。[[solid::ソリッド]]は、普通の線という意味です。",
          "v1> 緑の枠がつきました。[[border-bottom::ボーダー、ボトム]]のように書くと、下だけに線を引けます。" ] },
        { h: "角を丸くする", code: `.button {
  background-color: green;
  color: white;
  padding: 10px 24px;
  border-radius: 8px;
}`, view: [S(`.button{background-color:green;color:white;padding:10px 24px;display:inline-block}`, `<div class="button">登校する</div>`), S(`.button{background-color:green;color:white;padding:10px 24px;display:inline-block;border-radius:8px}`, `<div class="button">登校する</div>`)], say: [
          "v1> 今は、角がとがったボタンです。",
          "h5 v2> [[border-radius::ボーダー、ラディウス]]をつけると、角が丸くなります。数を大きくするほど、丸くなります。" ] } ] },
      quiz: T("角を丸くします。空欄に入るプロパティの名前を入力してください。", `.button {
  ___: 8px;
}`, ["border-radius"], "radius は「半径」という意味です。")
    },
    {
      video: { title: "幅の計算と中央寄せ", slides: [
        { h: "幅がふくらむ問題", code: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid green;
}`, pts: ["そのままだと 200 + 40 + 10 = 250px", "box-sizing: border-box; をつけると 200px"], say: [
          "幅には、注意が必要です。",
          "h2-4 p1> 幅を200ピクセルにしても、左右の余白が20ずつ、枠線が5ずつ足されて、全体は250ピクセルになってしまいます。",
          "p2> [[box-sizing::ボックス、サイジング]]を[[border-box::ボーダー、ボックス]]にすると、余白と枠線も含めて、200ピクセルにおさまります。",
          "多くのサイトでは、最初に、すべての要素にこの設定をしています。" ] },
        { h: "箱を中央に置く", code: `.box {
  width: 200px;
  margin: 0 auto;
}`, view: [S(`.box{width:200px;background:gold}`, `<div class="box">校歌</div>`), S(`.box{width:200px;background:gold;margin:0 auto}`, `<div class="box">校歌</div>`)], say: [
          "v1> 幅を決めた箱は、左に寄っています。",
          "h3 v2> 左右の[[margin::マージン]]を[[auto::オート]]にすると、余ったすきまを左右に半分ずつ分けるので、箱が中央に来ます。",
          "中の文字をそろえる[[text-align::テキスト、アライン]]とは、別のものです。これで第4回の動画は終わりです。" ] } ] },
      quiz: T("幅を決めた箱を、左右の中央に置きます。空欄に入る英単語を入力してください。", `.box {
  width: 300px;
  margin: 0 ___;
}`, ["auto"], "左右の margin を auto にすると中央に来ます。")
    }
  ],
  reportA: [
    C("箱の一番外側にあるものはどれですか？", "", ["中身", "padding", "border", "margin"], 3, "内側から、中身、padding、border、margin の順です。"),
    T("要素の幅を決めます。空欄に入るプロパティの名前を入力してください。", `.box {
  ___: 300px;
}`, ["width"], "幅は width、高さは height です。"),
    C("height をふだん書かないほうがよい理由はどれですか？", "", ["文字が増えたときにはみ出すことがあるから", "色が消えるから", "エラーになるから", "幅も変わるから"], 0, "書かなければ、中身に合わせて自動で伸びます。"),
    C("背景に色をつけた箱で、文字が端にくっついています。直すのに使うものはどれですか？", "", ["margin", "padding", "color", "font-weight"], 1, "内側の余白を足します。"),
    C("2つの箱の間をあけたいときに使うものはどれですか？", "", ["font-size", "padding", "margin", "background-color"], 2, "外側の余白です。"),
    T("下側だけ、外側の余白を 10px にします。空欄に入るプロパティの名前を入力してください。", `.box {
  ___: 10px;
}`, ["margin-bottom"], "margin に、下を表す bottom をつけます。"),
    C("margin: 10px 20px 30px 40px; で、右の余白はいくつですか？", "", ["10px", "20px", "30px", "40px"], 1, "上から時計回りに、上、右、下、左です。"),
    C("padding: 15px; の意味はどれですか？", "", ["上だけ15px", "左右だけ15px", "上下だけ15px", "上下左右すべて15px"], 3, "値が1つなら、4方向すべてです。"),
    C("枠線の書き方として正しいものはどれですか？", "", ["border: 1px solid black;", "border: black;", "line: 1px;", "border = 1px;"], 0, "太さ、種類、色の順に並べます。"),
    T("普通の線の枠をつけます。空欄に入る英単語を入力してください。", `.box {
  border: 2px ___ red;
}`, ["solid"], "solid は1本の普通の線です。"),
    C("下だけに線を引くプロパティはどれですか？", "", ["border-top", "border-radius", "border-bottom", "margin-bottom"], 2, "見出しの下線などによく使います。"),
    C("border-radius の働きはどれですか？", "", ["枠線を太くする", "枠線の色を変える", "箱を回転させる", "角を丸くする"], 3, "値が大きいほど丸くなります。"),
    T("次の箱の全体の幅は何pxですか？ box-sizing は指定していません。数字だけを入力してください。", `.box {
  width: 100px;
  padding: 10px;
  border: 5px solid black;
}`, ["130"], "100 + 左右の padding 20 + 左右の border 10 = 130 です。"),
    C("box-sizing: border-box; をつけるとどうなりますか？", "", ["枠線が消える", "width の中に padding と border が含まれる", "角が丸くなる", "margin が2倍になる"], 1, "決めた幅の中に、余白と枠線がおさまります。"),
    C("margin: 0 auto; で箱を中央に置くとき、一緒に必要なものはどれですか？", "", ["文字の色", "背景の画像", "width などで幅を決めること", "border-radius"], 2, "幅が横いっぱいのままだと、余るすきまがありません。")
  ],
  reportB: [
    V(`<div class="box">お知らせ</div>`, W("class が box の要素に、背景の色 gold と、上下左右 20px の内側の余白をつけるCSSを書いてください。", [
      [/^(div)?\.box\{.*\}$/i, "class の box を選んでいる"], [/[{;]background(-color)?:gold/i, "背景の色を gold にしている"], [/[{;]padding:20px(;|\})/i, "padding を 20px にしている"]],
      `.box {\n  background-color: gold;\n  padding: 20px;\n}`)),
    V(`<h2>お知らせ</h2><p>本文</p>`, W("h2 に、太さ 3px、普通の線(solid)、色 green の下線(下だけの枠線)をつけるCSSを書いてください。", [
      [/^h2\{.*\}$/i, "セレクタが h2 になっている"], [/[{;]border-bottom:3px solid green/i, "下だけに 3px の緑の線をつけている"]],
      `h2 {\n  border-bottom: 3px solid green;\n}`)),
    V(`<div class="card">校則</div>`, W("class が card の要素に、2px の黒(black)の枠線をつけて、角を 10px 丸くするCSSを書いてください。", [
      [/^(div)?\.card\{.*\}$/i, "class の card を選んでいる"], [/[{;]border:2px solid black/i, "2px の黒い枠線をつけている"], [/[{;]border-radius:10px/i, "角を 10px 丸くしている"]],
      `.card {\n  border: 2px solid black;\n  border-radius: 10px;\n}`)),
    V(`<div class="box" style="background:gold">校歌</div>`, W("class が box の要素の幅を 300px にして、左右の中央に置くCSSを書いてください。", [
      [/^(div)?\.box\{.*\}$/i, "class の box を選んでいる"], [/[{;]width:300px/i, "幅を 300px にしている"], [/[{;]margin:\d+(px)? auto|margin:auto|margin-left:auto;.*margin-right:auto|margin-inline:auto/i, "左右の margin を auto にしている"]],
      `.box {\n  width: 300px;\n  margin: 0 auto;\n}`)),
    V(`<button class="button">登校する</button>`, W("class が button の要素に、上下 10px・左右 30px の内側の余白と、背景の色 green、文字の色 white をつけるCSSを書いてください。", [
      [/^(button)?\.button\{.*\}$/i, "class の button を選んでいる"], [/[{;]padding:10px 30px(;|\})|padding:10px 30px 10px( 30px)?/i, "padding を上下 10px・左右 30px にしている"], [/[{;]background(-color)?:green/i, "背景の色を green にしている"], [/[{;]color:white/i, "文字の色を white にしている"]],
      `.button {\n  padding: 10px 30px;\n  background-color: green;\n  color: white;\n}`))
  ]
},

/* ================= 第5回 ================= */
{
  no: 5, title: "並べる・動きをつける", about: "flex で横に並べ、スマホにも合わせる",
  steps: [
    {
      video: { title: "flex で横に並べる", slides: [
        { h: "縦から横へ", code: `.menu {
  display: flex;
  gap: 16px;
}`, view: [S(`.menu div{background:gold;padding:6px 14px;margin:0}`, `<div class="menu"><div>時間割</div><div>購買</div><div>部活</div></div>`), S(`.menu{display:flex}.menu div{background:gold;padding:6px 14px}`, `<div class="menu"><div>時間割</div><div>購買</div><div>部活</div></div>`), S(`.menu{display:flex;gap:16px}.menu div{background:gold;padding:6px 14px}`, `<div class="menu"><div>時間割</div><div>購買</div><div>部活</div></div>`)], say: [
          "v1> 第5回は、並べ方です。箱は、何もしないと上から下へ、縦に並びます。",
          "h2 v2> 並べたいものを囲んでいる親の要素に、[[display: flex::ディスプレイ、フレックス]]と書くと、横に並びます。",
          "h3 v3> [[gap::ギャップ]]は、中のもの同士のすきまです。",
          "中身のほうではなく、外側の親に書くのがポイントです。" ] },
        { h: "親と子", code: `<div class="menu">
  <div>時間割</div>
  <div>購買</div>
</div>`, pts: ["外側 … 親。ここに display: flex", "内側 … 子。横に並ぶ"], say: [
          "[[HTML::エイチティーエムエル]]のほうも見ておきましょう。",
          "h1-4 p1> 外側にあるのが親です。",
          "h2-3 p2> その中にあるのが子です。親に[[flex::フレックス]]をつけると、すぐ内側の子が並びます。" ] } ] },
      quiz: C("子の要素を横に並べたいとき、display: flex; はどこに書きますか？", "", ["子の要素1つずつ", "body だけ", "並べたいものを囲んでいる親の要素", "head の中"], 2, "親につけると、すぐ内側の子が並びます。")
    },
    {
      video: { title: "並べ方を決める", slides: [
        { h: "横方向のそろえ方", code: `.menu {
  display: flex;
  justify-content: center;
}`, view: [S(`.menu{display:flex;gap:8px;background:#eee;justify-content:center}.menu div{background:gold;padding:6px 14px}`, `<div class="menu"><div>時間割</div><div>購買</div></div>`), S(`.menu{display:flex;gap:8px;background:#eee;justify-content:space-between}.menu div{background:gold;padding:6px 14px}`, `<div class="menu"><div>時間割</div><div>購買</div></div>`)], say: [
          "並べたものを、どこに寄せるかも決められます。",
          "h3 v1> [[justify-content::ジャスティファイ、コンテント]]は、横方向のそろえ方です。[[center::センター]]で中央に集まります。",
          "v2> [[space-between::スペース、ビトウィーン]]にすると、両はしに分かれます。サイトの上の、校名とメニューを左右に分けるときなどに使います。" ] },
        { h: "縦方向のそろえ方", code: `.menu {
  display: flex;
  align-items: center;
}`, view: [S(`.menu{display:flex;gap:8px;background:#eee;align-items:flex-start}.menu div{background:gold;padding:6px 14px}.menu .t{font-size:34px}`, `<div class="menu"><div class="t">校名</div><div>購買</div></div>`), S(`.menu{display:flex;gap:8px;background:#eee;align-items:center}.menu div{background:gold;padding:6px 14px}.menu .t{font-size:34px}`, `<div class="menu"><div class="t">校名</div><div>購買</div></div>`)], say: [
          "v1> 高さの違うものが並ぶと、上にそろって、少し不格好なことがあります。",
          "h3 v2> [[align-items::アライン、アイテムズ]]は、縦方向のそろえ方です。[[center::センター]]にすると、高さの真ん中でそろいます。" ] } ] },
      quiz: T("子を左右の両はしに分けて並べます。空欄に入るプロパティの名前を入力してください。", `.menu {
  display: flex;
  ___: space-between;
}`, ["justify-content"], "横方向は justify-content、縦方向は align-items です。")
    },
    {
      video: { title: "マウスをのせたときの変化", slides: [
        { h: "hover で色を変える", code: `.button:hover {
  background-color: orange;
}`, view: [S(`.button{background:green;color:#fff;padding:10px 24px;display:inline-block}`, `<div class="button">登校する</div>`), S(`.button{background:orange;color:#fff;padding:10px 24px;display:inline-block}`, `<div class="button">登校する</div>　マウスがのっている`)], say: [
          "v1> ボタンの上にマウスをのせたとき、色が変わると、押せることが分かりやすくなります。",
          "h1> セレクタのあとに、コロンと[[hover::ホバー]]をつけると、マウスがのっている間だけの見た目を決められます。",
          "h2 v2> のせている間だけ、オレンジ色になります。" ] },
        { h: "ゆっくり変える transition", code: `.button {
  background-color: green;
  transition: 0.3s;
}`, pts: ["0.3s … 0.3秒かけて変わる", "もとの要素のほうに書く"], say: [
          "パッと切り替わるのではなく、なめらかに変えることもできます。",
          "h3 p1> [[transition::トランジション]]に、変わる時間を書きます。エスは、秒という意味です。",
          "p2> [[hover::ホバー]]のほうではなく、もとの要素に書いておくと、のせたときも、はなしたときも、なめらかになります。" ] } ] },
      quiz: C(".button:hover の意味はどれですか？", "", ["ボタンにマウスがのっているとき", "ボタンを消すとき", "ボタンが2つあるとき", "ページを開いたとき"], 0, "マウスがのっている間だけの見た目を決めます。")
    },
    {
      video: { title: "スマホに合わせる", slides: [
        { h: "画面の幅で見た目を変える", code: `.menu {
  display: flex;
}
@media (max-width: 600px) {
  .menu {
    flex-direction: column;
  }
}`, view: [S(`.menu{display:flex;gap:6px}.menu div{background:gold;padding:4px 12px}`, `<div class="menu"><div>時間割</div><div>購買</div><div>部活</div></div>`), S(`.menu{display:flex;gap:6px;flex-direction:column;width:140px}.menu div{background:gold;padding:4px 12px}`, `<div class="menu"><div>時間割</div><div>購買</div><div>部活</div></div>`)], say: [
          "h1-3 v1> パソコンでは横に並べたメニューも、スマホではせまくなってしまいます。",
          "h4> そこで、[[@media::メディア]]を使います。画面の幅が600ピクセル以下のときだけ、という条件です。",
          "h6 v2> その中で、並べる向きを縦に変えました。[[column::カラム]]は縦という意味です。",
          "このように、画面の大きさに合わせることを、レスポンシブデザインといいます。" ] },
        { h: "スマホ用の設定", code: `<meta name="viewport"
  content="width=device-width, initial-scale=1">`, pts: ["head の中に書く", "ないと、スマホで文字が小さくなる"], say: [
          "もう1つ、忘れてはいけない設定があります。",
          "h1-2 p1> [[head::ヘッド]]の中に、この1行を書きます。画面の幅に合わせて表示して、という意味です。",
          "p2> これがないと、スマホではパソコン用の画面が縮んで表示され、文字がとても小さくなります。",
          "これで、自分のページを作る準備ができました。動画はこれで終わりです。" ] } ] },
      quiz: T("画面の幅が 600px 以下のときだけ、見た目を変えます。空欄に入る文字を入力してください。", `___ (max-width: 600px) {
  h1 { font-size: 20px; }
}`, ["@media"], "@media のあとに、画面の条件を書きます。")
    }
  ],
  reportA: [
    C("何も指定しないとき、div はどのように並びますか？", "", ["横に並ぶ", "重なる", "上から下へ縦に並ぶ", "表示されない"], 2, "div は、1つで横いっぱいを使います。"),
    T("子の要素を横に並べます。空欄に入る英単語を入力してください。", `.menu {
  display: ___;
}`, ["flex"], "親の要素に display: flex; と書きます。"),
    C("gap: 20px; の働きはどれですか？", "", ["親の幅を20pxにする", "並んだもの同士の間を20pxあける", "文字を20pxにする", "20個並べる"], 1, "すきまの大きさを決めます。"),
    C("次のHTMLで、box の3つを横に並べるには、どこに display: flex; をつけますか？", `<div class="list">
  <div class="box">1</div>
  <div class="box">2</div>
  <div class="box">3</div>
</div>`, [".box", "head", "p", ".list"], 3, "並べたいものを囲んでいる親につけます。"),
    C("並べたものを横方向の中央に集める書き方はどれですか？", "", ["justify-content: center;", "text: center;", "gap: center;", "padding: center;"], 0, "横方向は justify-content です。"),
    C("space-between の並び方はどれですか？", "", ["全部が左に寄る", "全部が中央に集まる", "両はしに分かれ、間が均等にあく", "縦に並ぶ"], 2, "余ったすきまを、間に均等に分けます。"),
    T("高さの違うものを、縦方向の中央でそろえます。空欄に入るプロパティの名前を入力してください。", `.menu {
  display: flex;
  ___: center;
}`, ["align-items"], "縦方向は align-items です。"),
    C("マウスをのせたときの見た目を決めるセレクタはどれですか？", "", [".button.hover", ".button:hover", ".button-hover", "hover.button"], 1, "コロンと hover をつけます。"),
    C("transition: 0.5s; の意味はどれですか？", "", ["5秒後に消える", "0.5秒ごとに点滅する", "0.5秒遅れて表示される", "見た目が0.5秒かけて変わる"], 3, "変化がなめらかになります。"),
    C("transition を書く場所として、よいのはどれですか？", "", ["もとの要素(.button)", "head の中", "@media の外の p", "hover の中だけ"], 0, "のせたときも、はなしたときも、なめらかになります。"),
    C("@media (max-width: 600px) の意味はどれですか？", "", ["幅が600px以上のとき", "幅が600px以下のとき", "高さが600pxのとき", "いつでも"], 1, "max は最大なので、600px までのときです。"),
    T("flex の並ぶ向きを縦に変えます。空欄に入る英単語を入力してください。", `.menu {
  display: flex;
  flex-direction: ___;
}`, ["column"], "column は縦、row は横です。"),
    C("画面の大きさに合わせて見た目を変えることを何といいますか？", "", ["データベース", "コンパイル", "レスポンシブデザイン", "ホバー"], 2, "スマホでもパソコンでも見やすいページになります。"),
    C("viewport の meta タグがないと、スマホではどうなりますか？", "", ["文字がとても小さく表示される", "音が出なくなる", "色が白黒になる", "リンクが使えなくなる"], 0, "パソコン用の画面が縮んで表示されます。"),
    C("次のCSSで、スマホ(幅400px)で見たときの h1 の大きさはどれですか？", `h1 { font-size: 40px; }
@media (max-width: 600px) {
  h1 { font-size: 24px; }
}`, ["40px", "64px", "600px", "24px"], 3, "400px は 600px 以下なので、@media の中が使われます。")
  ],
  reportB: [
    V(`<div class="menu"><div>時間割</div><div>購買</div><div>部活</div></div>`, W("class が menu の要素の子を横に並べて、間を 20px あけるCSSを書いてください。", [
      [/^(div|ul)?\.menu\{.*\}$/i, "class の menu を選んでいる"], [/[{;]display:flex/i, "display: flex; がある"], [/[{;](column-)?gap:20px/i, "gap で 20px あけている"]],
      `.menu {\n  display: flex;\n  gap: 20px;\n}`)),
    V(`<header><b>校名</b><span>メニュー</span></header>`, W("header の子を横に並べて、左右の両はしに分け、縦方向は中央でそろえるCSSを書いてください。", [
      [/^header\{.*\}$/i, "セレクタが header になっている"], [/[{;]display:flex/i, "display: flex; がある"], [/[{;]justify-content:space-between/i, "左右の両はしに分けている"], [/[{;]align-items:center/i, "縦方向を中央でそろえている"]],
      `header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}`)),
    V(`<button class="button">マウスをのせてみよう</button>`, W("class が button の要素にマウスをのせている間、背景の色を orange にするCSSを書いてください。", [
      [/(button)?\.button:hover\{/i, "hover を使っている"], [/:hover\{[^}]*background(-color)?:orange/i, "背景の色を orange にしている"]],
      `.button:hover {\n  background-color: orange;\n}`)),
    V(`<h1>学校だより</h1>`, W("画面の幅が 600px 以下のときだけ、h1 の文字の大きさを 20px にするCSSを書いてください。", [
      [/@media ?\(max-width:600px\)\{/i, "@media で 600px 以下のときと指定している"], [/@media[^{]*\{h1\{[^}]*font-size:20px;?[^}]*\}\}/i, "その中で h1 を 20px にしている"]],
      `@media (max-width: 600px) {\n  h1 {\n    font-size: 20px;\n  }\n}`)),
    W("class が list の div の中に、class が card の div を2つ書いてください。中身は「1組」と「2組」です。(CSSではなくHTMLを書きます)", [
      [/^<div class=["']list["']>.*<\/div>$/i, "class が list の div で囲んでいる"], [/<div class=["']card["']>1組<\/div><div class=["']card["']>2組<\/div>/i, "class が card の div が2つある"]],
      `<div class="list">\n  <div class="card">1組</div>\n  <div class="card">2組</div>\n</div>`)
  ]
}

  ]
});
}
