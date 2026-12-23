{
/* 教材で使う表(購買部)。1行目は列の名前 */
const T1 = { name: "items", rows: [["id", "name", "kind", "price"], [1, "コッペパン", "パン", 120], [2, "焼きそばパン", "パン", 180], [3, "牛乳", "飲み物", 90], [4, "お茶", "飲み物", 110], [5, "ノート", "文具", 150]] };
const MINI = { name: "items", rows: [["id", "name", "price"], [1, "コッペパン", 120], [2, "焼きそばパン", 180], [3, "牛乳", 90]] };
const SALES = { name: "sales", rows: [["id", "item_id", "num"], [1, 1, 3], [2, 3, 2], [3, 1, 5], [4, 2, 1]] };
const MEMBERS = { name: "members", rows: [["id", "name", "grade", "club"], [1, "佐藤", 1, "美術部"], [2, "鈴木", 2, null], [3, "高橋", 3, "放送部"], [4, "田中", 2, "美術部"]] };

COURSES.push({
  id: "sql", name: "SQL", color: "#1f7a68", on: "#ffffff", hash: false, ci: true,
  about: "データベースから、ほしいデータを取り出すための言語。アプリやサイトの裏側で使われています。",
  sample: `SELECT name FROM items;`,
  lessons: [

/* ================= 第1回 ================= */
{
  no: 1, title: "データを取り出す", about: "データベースの考え方と、SELECT の使い方",
  steps: [
    {
      video: { title: "データベースとSQLって何？", slides: [
        { h: "データベースとは", pts: ["データを整理してためておく場所", "「表」の形で保存する", "SQLは、データベースに頼みごとをする言語"], say: [
          "第1回では、[[SQL::エスキューエル]]を使って、データを取り出せるようになるのが目標です。",
          "p1> データベースは、たくさんのデータを整理して、ためておく場所です。買い物サイトの商品や、ゲームの得点なども、データベースに入っています。",
          "p2> データは、表の形で保存されます。",
          "p3> そのデータベースに、これを見せて、と頼むための言語が[[SQL::エスキューエル]]です。" ] },
        { h: "表の見方", src: [T1], pts: ["横の1行 … データ1件分(レコード)", "縦の列 … 項目(カラム)", "表には名前がある。これは items"], say: [
          "これは、学校の購買部で売っている商品の表です。",
          "p1> 横の1行が、商品1つ分のデータです。レコードとも呼びます。",
          "p2> 縦に並んだ項目を、列、またはカラムといいます。この表には、番号、名前、種類、値段の列があります。",
          "p3> 表には名前がついています。この表の名前は、[[items::アイテムズ]]です。" ] } ] },
      quiz: C("データベースの表で、横の1行が表しているものはどれですか？", "", ["項目の名前", "データ1件分", "表の名前", "データの合計"], 1, "横の1行がデータ1件分、縦の列が項目です。")
    },
    {
      video: { title: "SELECT で列を選ぶ", slides: [
        { h: "基本の形", code: `SELECT name
FROM items;`, src: [MINI], res: [["name"], ["コッペパン"], ["焼きそばパン"], ["牛乳"]], say: [
          "データを取り出すときは、[[SELECT::セレクト]]を使います。",
          "h1> [[SELECT::セレクト]]のあとに、見たい列の名前を書きます。",
          "h2> [[FROM::フロム]]のあとに、どの表から取り出すかを書きます。最後にセミコロンをつけます。",
          "o1> 商品の名前だけが取り出せました。" ] },
        { h: "列を2つ以上選ぶ", code: `SELECT name, price
FROM items;`, src: [MINI], res: [["name", "price"], ["コッペパン", 120], ["焼きそばパン", 180], ["牛乳", 90]], say: [
          "見たい列がいくつもあるときは、カンマで区切って並べます。",
          "h1> 名前と値段の、2つの列を選びました。最後の列のあとには、カンマをつけません。",
          "o1> 書いた順番で、列が並びます。" ] } ] },
      quiz: T("items の表から name の列を取り出します。空欄に入る英単語を入力してください。", `___ name FROM items;`, ["SELECT"], "取り出す命令は SELECT です。小文字で書いても動きます。")
    },
    {
      video: { title: "全部の列と、書き方のルール", slides: [
        { h: "* は全部の列", code: `SELECT *
FROM items;`, src: [MINI], res: [["id", "name", "price"], [1, "コッペパン", 120], [2, "焼きそばパン", 180], [3, "牛乳", 90]], say: [
          "列を全部見たいときに、1つずつ書くのは大変です。",
          "h1> そんなときは、アスタリスクという星の記号を書きます。",
          "o1> すべての列が取り出せます。どんなデータが入っているのか、最初に確かめるときに便利です。" ] },
        { h: "書き方のルール", code: `SELECT name FROM items;
select name from items;`, pts: ["命令は大文字でも小文字でも動く", "途中で改行してもよい", "文の終わりは ;"], say: [
          "書き方のルールを、3つ確認しましょう。",
          "h1-2 p1> [[SELECT::セレクト]]などの命令は、大文字でも小文字でも同じ意味です。この教材では、見分けやすいように大文字で書きます。",
          "p2> 1行で書いても、途中で改行しても、結果は変わりません。",
          "p3> 文の終わりには、セミコロンをつけます。" ] } ] },
      quiz: C("items の表の、すべての列を取り出す文はどれですか？", "", ["SELECT all items;", "SELECT items FROM *;", "SELECT * FROM items;", "FROM items SELECT *;"], 2, "SELECT のあとに *、FROM のあとに表の名前を書きます。")
    },
    {
      video: { title: "計算・別名・重なりをなくす", slides: [
        { h: "計算と別名", code: `SELECT name, price * 2 AS total
FROM items;`, src: [MINI], res: [["name", "total"], ["コッペパン", 240], ["焼きそばパン", 360], ["牛乳", 180]], say: [
          "取り出すときに、計算をすることもできます。",
          "h1> 値段かける2で、2個分の値段を出しました。[[AS::アズ]]を使うと、結果の列に好きな名前をつけられます。",
          "o1> [[total::トータル]]という名前の列に、2個分の値段が並びました。元の表は変わりません。" ] },
        { h: "重なりをなくす DISTINCT", code: `SELECT DISTINCT kind
FROM items;`, src: [T1], res: [["kind"], ["パン"], ["飲み物"], ["文具"]], say: [
          "種類の列を取り出すと、パンが2回、飲み物も2回出てきます。",
          "h1> [[DISTINCT::ディスティンクト]]をつけると、同じ値を1つにまとめてくれます。",
          "o1> どんな種類があるのかが、すっきり分かります。これで第1回の動画は終わりです。" ] } ] },
      quiz: C("DISTINCT をつけるとどうなりますか？", "", ["同じ値が1つにまとまる", "列の名前が変わる", "表のデータが消える", "値が大きい順に並ぶ"], 0, "DISTINCT は、重なっている行を1つにまとめます。")
    }
  ],
  reportA: [
    C("データを整理してためておく場所を何といいますか？", "", ["ブラウザ", "データベース", "コンパイラー", "エディター"], 1, "データベースには、表の形でデータが保存されています。"),
    C("SQLの説明として正しいものはどれですか？", "", ["画面の色を決める言語", "ゲームの絵をかく言語", "データベースにデータの操作を頼む言語", "文章を翻訳する言語"], 2, "SQLは、データの取り出しや変更をデータベースに頼むための言語です。"),
    D([T1], C("この表で、縦に並んだ price のような項目を何といいますか？", "", ["列(カラム)", "行(レコード)", "データベース", "セミコロン"], 0, "縦が列、横が行です。")),
    D([T1], T("この表には、データが何件(何行)入っていますか？ 数字で入力してください。", "", ["5"], "列の名前の行は数えません。データは5件です。")),
    T("表の名前を指定する部分です。空欄に入る英単語を入力してください。", `SELECT name ___ items;`, ["FROM"], "FROM のあとに表の名前を書きます。"),
    D([MINI], C("次の文の実行結果はどれですか？", `SELECT price FROM items;`, ["コッペパン\n焼きそばパン\n牛乳", "120\n180\n90", "1\n2\n3", "390"], 1, "price の列だけが取り出されます。")),
    C("name と price の2つの列を取り出す文はどれですか？", "", ["SELECT name price FROM items;", "SELECT name AND price FROM items;", "SELECT name + price FROM items;", "SELECT name, price FROM items;"], 3, "列はカンマで区切ります。"),
    T("すべての列を取り出します。空欄に入る記号を1つ入力してください。", `SELECT ___ FROM items;`, ["*"], "* は「すべての列」という意味です。"),
    C("SELECT と select の違いについて正しいものはどれですか？", "", ["select はエラーになる", "SELECT のほうが速い", "どちらも同じ意味で動く", "select は1列だけ取り出す"], 2, "命令の大文字と小文字は区別されません。"),
    C("SQLの文の終わりにつける記号はどれですか？", "", [";", ":", ",", "."], 0, "セミコロンで文の終わりを表します。"),
    D([MINI], T("次の文を実行すると、牛乳の行の total はいくつになりますか？ 数字で入力してください。", `SELECT name, price * 3 AS total FROM items;`, ["270"], "90 × 3 = 270 です。")),
    T("結果の列に total という名前をつけます。空欄に入る英単語を入力してください。", `SELECT price * 2 ___ total FROM items;`, ["AS"], "AS で別名をつけられます。"),
    D([T1], C("次の文の実行結果は何行になりますか？", `SELECT DISTINCT kind FROM items;`, ["2行", "3行", "4行", "5行"], 1, "パン、飲み物、文具の3種類です。")),
    C("price * 2 を SELECT で計算すると、元の表の price はどうなりますか？", "", ["2倍に書きかわる", "0になる", "消える", "変わらない"], 3, "SELECT は見るだけの命令なので、元の表は変わりません。"),
    D([MINI], C("次の文がエラーになる理由はどれですか？", `SELECT name, price, FROM items;`, ["FROM が大文字だから", "列を2つ選んでいるから", "最後の列のあとにカンマがあるから", "表の名前が英語だから"], 2, "カンマは列と列の間だけに書きます。"))
  ],
  reportB: [
    D([T1], W("items の表から、name の列だけを取り出してください。", [
      [/^SELECT name FROM\b/i, "SELECT で name を選んでいる"], [/\bFROM items;$/i, "FROM で items を指定し、; で終わっている"]],
      `SELECT name FROM items;`)),
    D([T1], W("items の表から、name と kind の列を、この順番で取り出してください。", [
      [/^SELECT name,kind FROM\b/i, "name と kind をカンマで区切って選んでいる"], [/\bFROM items;$/i, "FROM で items を指定し、; で終わっている"]],
      `SELECT name, kind FROM items;`)),
    D([T1], W("items の表から、すべての列を取り出してください。", [
      [/^SELECT\*FROM\b/i, "* ですべての列を選んでいる"], [/FROM items;$/i, "FROM で items を指定し、; で終わっている"]],
      `SELECT * FROM items;`)),
    D([T1], W("items の表から、name と、price を5倍した値を取り出してください。5倍した列には total という名前をつけてください。", [
      [/^SELECT name,/i, "name を選んでいる"], [/(price\*5|5\*price)/i, "price を5倍している"], [/(price\*5|5\*price|\)) AS total FROM items;$|(price\*5|5\*price|\))AS total FROM items;$/i, "AS で total と名前をつけている"]],
      `SELECT name, price * 5 AS total FROM items;`)),
    D([T1], W("items の表から、kind の列を、重なりなしで取り出してください。", [
      [/^SELECT DISTINCT/i, "DISTINCT を使っている"], [/DISTINCT\(?\s?kind\)?\s?FROM items;$/i, "items の表の kind を取り出している"]],
      `SELECT DISTINCT kind FROM items;`))
  ]
},

/* ================= 第2回 ================= */
{
  no: 2, title: "条件で絞りこむ", about: "WHERE を使って、ほしい行だけを取り出す",
  steps: [
    {
      video: { title: "WHERE の基本", slides: [
        { h: "条件に合う行だけ", code: `SELECT name, price
FROM items
WHERE price >= 150;`, src: [T1], res: [["name", "price"], ["焼きそばパン", 180], ["ノート", 150]], say: [
          "第2回は、条件に合うデータだけを取り出す方法です。",
          "h3> [[WHERE::ウェア]]のあとに、条件を書きます。値段が150以上、という条件です。",
          "o1> 条件に合う2件だけが取り出せました。" ] },
        { h: "文字を比べるとき", code: `SELECT name
FROM items
WHERE kind = 'パン';`, src: [T1], res: [["name"], ["コッペパン"], ["焼きそばパン"]], say: [
          "文字を条件にするときは、シングルクォートで囲みます。",
          "h3> 等しいかどうかは、イコール1つで調べます。ほかの言語のように、2つ重ねなくて大丈夫です。",
          "o1> 種類がパンの商品だけが出ました。" ] },
        { h: "比べるための記号", pts: ["= … 等しい", "<> … 等しくない", "> < … より大きい、より小さい", ">= <= … 以上、以下"], say: [
          "使える記号をまとめます。",
          "p1> イコールは、等しい。",
          "p2> 小なり大なりを並べると、等しくない、という意味になります。",
          "p3> 大なりと小なりは、その値を含みません。",
          "p4> イコールをつけると、以上、以下となり、その値も含みます。" ] } ] },
      quiz: D([MINI], C("次の文の実行結果はどれですか？", `SELECT name FROM items WHERE price < 120;`, ["コッペパン\n牛乳", "コッペパン", "牛乳", "焼きそばパン"], 2, "< は 120 を含まないので、90円の牛乳だけです。"))
    },
    {
      video: { title: "AND と OR", slides: [
        { h: "両方とも合う AND", code: `SELECT name
FROM items
WHERE kind = 'パン' AND price < 150;`, src: [T1], res: [["name"], ["コッペパン"]], say: [
          "条件を2つ組み合わせることもできます。",
          "h3> [[AND::アンド]]は、両方の条件に合う行だけを取り出します。パンで、しかも150円より安いもの、です。",
          "o1> 当てはまるのは、コッペパンだけです。" ] },
        { h: "どちらかに合う OR", code: `SELECT name
FROM items
WHERE kind = '文具' OR price < 100;`, src: [T1], res: [["name"], ["牛乳"], ["ノート"]], say: [
          "[[OR::オア]]は、どちらか片方でも合えば取り出します。",
          "h3> 文具であるか、または100円より安いもの、です。",
          "o1> 牛乳は値段の条件に、ノートは種類の条件に合っています。",
          "[[AND::アンド]]と[[OR::オア]]を混ぜるときは、かっこで囲んで、先に調べるほうをはっきりさせましょう。" ] } ] },
      quiz: T("種類がパンで、しかも値段が150より安い商品を取り出します。空欄に入る英単語を入力してください。", `SELECT name FROM items WHERE kind = 'パン' ___ price < 150;`, ["AND"], "両方の条件に合うものを探すので AND です。")
    },
    {
      video: { title: "範囲と候補で選ぶ", slides: [
        { h: "範囲を決める BETWEEN", code: `SELECT name, price
FROM items
WHERE price BETWEEN 100 AND 150;`, src: [T1], res: [["name", "price"], ["コッペパン", 120], ["お茶", 110], ["ノート", 150]], say: [
          "いくつからいくつまで、という範囲は、[[BETWEEN::ビトウィーン]]で書けます。",
          "h3> 100から150まで、という意味です。両はしの100と150も含みます。",
          "o1> 150円のノートも、ちゃんと入っています。" ] },
        { h: "候補から選ぶ IN", code: `SELECT name
FROM items
WHERE kind IN ('パン', '文具');`, src: [T1], res: [["name"], ["コッペパン"], ["焼きそばパン"], ["ノート"]], say: [
          "候補の中のどれかに合えばよいときは、[[IN::イン]]を使います。",
          "h3> かっこの中に、カンマで区切って候補を並べます。",
          "o1> パンと文具が、まとめて取り出せました。[[OR::オア]]をいくつも書くより、短くてすみます。" ] } ] },
      quiz: D([T1], C("次の文で取り出される商品の数はいくつですか？", `SELECT name FROM items WHERE price BETWEEN 110 AND 150;`, ["1つ", "2つ", "3つ", "4つ"], 2, "120円、110円、150円の3つです。BETWEEN は両はしの値も含みます。"))
    },
    {
      video: { title: "あいまい検索と NULL", slides: [
        { h: "一部が合うものを探す LIKE", code: `SELECT name
FROM items
WHERE name LIKE '%パン';`, src: [T1], res: [["name"], ["コッペパン"], ["焼きそばパン"]], say: [
          "名前の一部しか分からないときは、[[LIKE::ライク]]を使います。",
          "h3> パーセントの記号は、どんな文字が何文字入ってもよい、という意味です。[[%パン::パーセント、パン]]と書くと、パンで終わるものを探します。",
          "o1> 2つのパンが見つかりました。前とうしろの両方にパーセントをつけると、途中に入っているものも探せます。" ] },
        { h: "空っぽを表す NULL", code: `SELECT name
FROM members
WHERE club IS NULL;`, src: [MEMBERS], res: [["name"], ["鈴木"]], say: [
          "今度は、生徒の表です。鈴木さんの部活の欄には、[[NULL::ヌル]]と出ています。値が入っていない、という意味です。",
          "h3> [[NULL::ヌル]]を探すときは、イコールではなく、[[IS NULL::イズ、ヌル]]と書きます。",
          "o1> 部活に入っていない人が見つかりました。",
          "反対に、値が入っているものを探すときは、[[IS NOT NULL::イズ、ノット、ヌル]]です。これで第2回の動画は終わりです。" ] } ] },
      quiz: C("値が入っていない(NULL の)行を探す条件はどれですか？", "", ["WHERE club = NULL", "WHERE club IS NULL", "WHERE club = 'なし'", "WHERE NULL"], 1, "NULL は = では比べられません。IS NULL を使います。")
    }
  ],
  reportA: [
    T("条件に合う行だけを取り出します。空欄に入る英単語を入力してください。", `SELECT * FROM items ___ price > 100;`, ["WHERE"], "条件は WHERE のあとに書きます。"),
    C("kind が「文具」の行を探す条件として正しいものはどれですか？", "", ["WHERE kind == 文具", "WHERE kind = 文具", "WHERE 'kind' = 文具", "WHERE kind = '文具'"], 3, "文字はシングルクォートで囲み、= は1つです。"),
    D([MINI], C("次の文の実行結果はどれですか？", `SELECT name FROM items WHERE price >= 120;`, ["コッペパン\n焼きそばパン", "焼きそばパン", "牛乳", "コッペパン\n焼きそばパン\n牛乳"], 0, ">= は 120 も含みます。")),
    C("「等しくない」を表す記号はどれですか？", "", ["=", ">=", "<>", "<="], 2, "<> のほかに、!= が使えるデータベースも多くあります。"),
    D([T1], T("次の文で取り出される商品の名前を入力してください。", `SELECT name FROM items WHERE kind = '飲み物' AND price > 100;`, ["お茶"], "飲み物で、100円より高いのはお茶だけです。")),
    D([T1], C("次の文で取り出される商品はいくつですか？", `SELECT name FROM items WHERE kind = '飲み物' OR price > 160;`, ["1つ", "2つ", "3つ", "5つ"], 2, "牛乳、お茶、焼きそばパンの3つです。")),
    C("AND の説明として正しいものはどれですか？", "", ["どちらか片方に合えばよい", "両方の条件に合う必要がある", "条件を反対にする", "結果を2倍にする"], 1, "両方に合う行だけが残ります。"),
    T("値段が100から200までの商品を取り出します。空欄に入る英単語を入力してください。", `SELECT name FROM items WHERE price ___ 100 AND 200;`, ["BETWEEN"], "BETWEEN 100 AND 200 と書きます。"),
    C("price BETWEEN 100 AND 200 と同じ意味の条件はどれですか？", "", ["price > 100 AND price < 200", "price >= 100 OR price <= 200", "price = 100 AND price = 200", "price >= 100 AND price <= 200"], 3, "両はしの値を含むので、>= と <= です。"),
    T("種類がパンか飲み物の商品を取り出します。空欄に入る英単語を入力してください。", `SELECT name FROM items WHERE kind ___ ('パン', '飲み物');`, ["IN"], "候補のどれかに合えばよいときは IN です。"),
    D([T1], C("次の文の実行結果はどれですか？", `SELECT name FROM items WHERE name LIKE 'コ%';`, ["コッペパン", "コッペパン\n焼きそばパン", "ノート", "1行も出ない"], 0, "「コ」で始まる名前を探しています。")),
    C("name LIKE '%ん%' が探しているものはどれですか？", "", ["「ん」で始まる名前", "「ん」で終わる名前", "「ん」がどこかに入っている名前", "「ん」が入っていない名前"], 2, "前後に % があるので、途中に入っていても見つかります。"),
    C("NULL の意味として正しいものはどれですか？", "", ["数の0", "値が入っていない", "空白が1文字入っている", "エラーが起きた"], 1, "0 や空白とは違い、「値がない」ことを表します。"),
    D([MEMBERS], T("次の文で取り出される行は何行ですか？ 数字で入力してください。", `SELECT name FROM members WHERE club IS NOT NULL;`, ["3"], "club に値が入っているのは3人です。")),
    D([MEMBERS], C("2年生で美術部の人を取り出す条件はどれですか？", "", ["WHERE grade = 2 OR club = '美術部'", "WHERE grade = 2, club = '美術部'", "WHERE grade = 2 AND club = '美術部'", "WHERE grade AND club = 2"], 2, "両方に合う人を探すので AND です。"))
  ],
  reportB: [
    D([T1], W("items の表から、price が 120 以下の商品の name を取り出してください。", [
      [/^SELECT name FROM items WHERE\b/i, "items の表から name を選び、WHERE を書いている"], [/WHERE\s?\(?(price<=120|120>=price)\)?;$/i, "price が 120 以下という条件になっている"]],
      `SELECT name FROM items WHERE price <= 120;`)),
    D([T1], W("items の表から、kind が「飲み物」の行を、すべての列で取り出してください。", [
      [/^SELECT\*FROM items WHERE\b/i, "すべての列を選び、WHERE を書いている"], [/WHERE\s?\(?kind='飲み物'\)?;$/i, "kind が '飲み物' という条件になっている"]],
      `SELECT * FROM items WHERE kind = '飲み物';`)),
    D([T1], W("items の表から、kind が「パン」で、しかも price が 150 以上の商品の name を取り出してください。", [
      [/^SELECT name FROM items WHERE\b/i, "items の表から name を選び、WHERE を書いている"], [/kind='パン'/i, "kind が 'パン' という条件がある"], [/(price>=150|150<=price)/i, "price が 150 以上という条件がある"], [/WHERE.+[')\d]\s?AND\b.+;$/i, "2つの条件を AND でつないでいる"]],
      `SELECT name FROM items WHERE kind = 'パン' AND price >= 150;`)),
    D([T1], W("items の表から、name が「パン」で終わる商品の name と price を、LIKE を使って取り出してください。", [
      [/^SELECT name,price FROM items WHERE\b/i, "name と price を選び、WHERE を書いている"], [/WHERE\s?\(?name LIKE\s?'%パン'\)?;$/i, "LIKE と % で「パン」で終わるものを探している"]],
      `SELECT name, price FROM items WHERE name LIKE '%パン';`)),
    D([MEMBERS], W("members の表から、club が NULL の人の name を取り出してください。", [
      [/^SELECT name FROM members WHERE\b/i, "members の表から name を選び、WHERE を書いている"], [/WHERE\s?\(?club IS NULL\)?;$/i, "IS NULL で調べている"]],
      `SELECT name FROM members WHERE club IS NULL;`))
  ]
},

/* ================= 第3回 ================= */
{
  no: 3, title: "並べ替えと集計", about: "順番をそろえ、件数や合計を求める",
  steps: [
    {
      video: { title: "ORDER BY で並べ替える", slides: [
        { h: "小さい順に並べる", code: `SELECT name, price
FROM items
ORDER BY price;`, src: [MINI], res: [["name", "price"], ["牛乳", 90], ["コッペパン", 120], ["焼きそばパン", 180]], say: [
          "第3回は、並べ替えと集計です。",
          "h3> [[ORDER BY::オーダー、バイ]]のあとに列の名前を書くと、その列の小さい順に並びます。",
          "o1> 安い順に並びました。" ] },
        { h: "大きい順と、件数の制限", code: `SELECT name, price
FROM items
ORDER BY price DESC
LIMIT 2;`, src: [MINI], res: [["name", "price"], ["焼きそばパン", 180], ["コッペパン", 120]], say: [
          "h3> 列の名前のあとに[[DESC::デスク]]をつけると、大きい順になります。",
          "h4> [[LIMIT::リミット]]は、上から何件まで取り出すかを決めます。",
          "o1> 高い順の、上から2件です。ランキングを作るときの定番の形です。",
          "小さい順は[[ASC::アスク]]といいますが、書かなくても小さい順になります。" ] } ] },
      quiz: T("値段の高い順に並べます。空欄に入る英単語を入力してください。", `SELECT name FROM items ORDER BY price ___;`, ["DESC"], "DESC で大きい順(降順)になります。")
    },
    {
      video: { title: "数える・合計する", slides: [
        { h: "件数を数える COUNT", code: `SELECT COUNT(*)
FROM items;`, src: [T1], res: [["COUNT(*)"], [5]], say: [
          "データベースは、集計も得意です。",
          "h1> [[COUNT::カウント]]は、行の数を数えます。",
          "o1> 商品は5件ありました。[[WHERE::ウェア]]と組み合わせれば、条件に合う行だけを数えられます。" ] },
        { h: "合計・平均・最大・最小", code: `SELECT SUM(price), AVG(price),
       MAX(price), MIN(price)
FROM items;`, src: [T1], res: [["SUM(price)", "AVG(price)", "MAX(price)", "MIN(price)"], [650, 130, 180, 90]], say: [
          "数の列には、ほかの集計も使えます。",
          "h1> [[SUM::サム]]は合計、[[AVG::アベレージ]]は平均です。",
          "h2> [[MAX::マックス]]は最大、[[MIN::ミン]]は最小です。",
          "o1> 5行あったデータが、1行の答えにまとまりました。" ] } ] },
      quiz: D([MINI], T("次の文の実行結果を、数字で入力してください。", `SELECT SUM(price) FROM items;`, ["390"], "120 + 180 + 90 = 390 です。"))
    },
    {
      video: { title: "GROUP BY でグループごとに集計", slides: [
        { h: "種類ごとに数える", code: `SELECT kind, COUNT(*)
FROM items
GROUP BY kind;`, src: [T1], res: [["kind", "COUNT(*)"], ["パン", 2], ["文具", 1], ["飲み物", 2]], say: [
          "全体ではなく、種類ごとに集計したいときは、[[GROUP BY::グループ、バイ]]を使います。",
          "h3> 種類の列が同じ行を、1つのグループにまとめます。",
          "h1> そして、グループごとに件数を数えます。",
          "o1> パンが2件、飲み物が2件、文具が1件と分かりました。" ] },
        { h: "SELECT に書ける列", pts: ["GROUP BY に書いた列", "COUNT や SUM などの集計", "それ以外の列は書かない"], say: [
          "[[GROUP BY::グループ、バイ]]を使うときは、[[SELECT::セレクト]]に書く列に注意しましょう。",
          "p1> 書いてよいのは、グループ分けに使った列と、",
          "p2> 集計だけです。",
          "p3> たとえば商品の名前を書くと、2つあるパンのうち、どちらの名前を出せばよいか決まりません。多くのデータベースではエラーになります。" ] } ] },
      quiz: D([T1], C("種類ごとの平均の値段を求める文はどれですか？", "", ["SELECT kind, AVG(price) FROM items;", "SELECT kind, AVG(price) FROM items GROUP BY kind;", "SELECT AVG(kind) FROM items GROUP BY price;", "SELECT kind FROM items ORDER BY AVG;"], 1, "GROUP BY kind で種類ごとにまとめてから、平均を求めます。"))
    },
    {
      video: { title: "HAVING と書く順番", slides: [
        { h: "集計したあとに絞りこむ", code: `SELECT kind, COUNT(*)
FROM items
GROUP BY kind
HAVING COUNT(*) >= 2;`, src: [T1], res: [["kind", "COUNT(*)"], ["パン", 2], ["飲み物", 2]], say: [
          "集計した結果に条件をつけたいときは、[[HAVING::ハビング]]を使います。",
          "h4> 件数が2以上のグループだけを残す、という意味です。",
          "o1> 1件しかない文具が、結果から外れました。",
          "[[WHERE::ウェア]]はまとめる前の行に、[[HAVING::ハビング]]はまとめたあとのグループに、条件をつけます。" ] },
        { h: "書く順番は決まっている", code: `SELECT 列
FROM 表
WHERE 行の条件
GROUP BY まとめる列
HAVING グループの条件
ORDER BY 並べる列
LIMIT 件数;`, say: [
          "ここまでに習った命令は、書く順番が決まっています。",
          "h1-2> [[SELECT::セレクト]]と[[FROM::フロム]]が最初です。",
          "h3-5> 次に[[WHERE::ウェア]]で行を絞りこみ、[[GROUP BY::グループ、バイ]]でまとめ、[[HAVING::ハビング]]でグループを絞りこみます。",
          "h6-7> 最後に、[[ORDER BY::オーダー、バイ]]で並べて、[[LIMIT::リミット]]で件数を決めます。",
          "全部を使う必要はありません。使うものだけを、この順番で書きましょう。これで第3回の動画は終わりです。" ] } ] },
      quiz: C("WHERE と ORDER BY を両方使うとき、正しい順番はどれですか？", "", ["ORDER BY が先", "どちらが先でもよい", "同時には使えない", "WHERE が先"], 3, "行を絞りこむ WHERE が先で、並べ替えはあとです。")
    }
  ],
  reportA: [
    T("値段の順に並べます。空欄に入る英単語2つを、間に空白を入れて入力してください。", `SELECT name FROM items ___ price;`, ["ORDER BY"], "並べ替えは ORDER BY です。"),
    D([MINI], C("次の文の実行結果はどれですか？", `SELECT name FROM items ORDER BY price;`, ["焼きそばパン\nコッペパン\n牛乳", "コッペパン\n焼きそばパン\n牛乳", "牛乳\nコッペパン\n焼きそばパン", "牛乳\n焼きそばパン\nコッペパン"], 2, "何もつけないと、小さい順に並びます。")),
    C("ORDER BY price DESC の意味はどれですか？", "", ["値段の小さい順", "値段の大きい順", "値段を消す", "値段の平均"], 1, "DESC は大きい順(降順)です。"),
    T("上から3件だけを取り出します。空欄に入る英単語を入力してください。", `SELECT name FROM items ORDER BY price ___ 3;`, ["LIMIT"], "LIMIT のあとに件数を書きます。"),
    D([T1], T("次の文で取り出される商品の名前を入力してください。", `SELECT name FROM items ORDER BY price LIMIT 1;`, ["牛乳"], "一番安い商品が1件だけ出ます。")),
    C("行の数を数えるものはどれですか？", "", ["SUM", "COUNT", "AVG", "MAX"], 1, "COUNT は件数を数えます。"),
    D([T1], T("次の文の実行結果を、数字で入力してください。", `SELECT COUNT(*) FROM items WHERE kind = 'パン';`, ["2"], "WHERE で絞りこんだあとの件数です。")),
    D([MINI], C("次の文の実行結果はどれですか？", `SELECT MAX(price) FROM items;`, ["180", "90", "390", "焼きそばパン"], 0, "price の中で一番大きい値です。")),
    T("値段の平均を求めます。空欄に入る英単語を入力してください。", `SELECT ___(price) FROM items;`, ["AVG"], "average(平均)を短くした AVG です。"),
    C("GROUP BY kind の意味はどれですか？", "", ["kind の順に並べる", "kind の列を消す", "kind が同じ行を1つのグループにまとめる", "kind という表を作る"], 2, "まとめたグループごとに集計できます。"),
    D([T1], C("次の文の実行結果は何行になりますか？", `SELECT kind, SUM(price) FROM items GROUP BY kind;`, ["1行", "2行", "5行", "3行"], 3, "種類が3つあるので、3行になります。")),
    D([T1], T("次の文を実行すると、飲み物の合計はいくつになりますか？ 数字で入力してください。", `SELECT kind, SUM(price) FROM items GROUP BY kind;`, ["200"], "牛乳の 90 とお茶の 110 で 200 です。")),
    C("集計したあとのグループに条件をつける命令はどれですか？", "", ["HAVING", "WHERE", "LIMIT", "DISTINCT"], 0, "まとめる前の行に条件をつけるのが WHERE です。"),
    C("書く順番として正しいものはどれですか？", "", ["SELECT → WHERE → FROM", "SELECT → FROM → ORDER BY → WHERE", "FROM → SELECT → WHERE", "SELECT → FROM → WHERE → ORDER BY"], 3, "どこから、どの行を、どんな順番で、と並べます。"),
    D([T1], C("一番高い商品の名前と値段を1件だけ取り出す文はどれですか？", "", ["SELECT name, price FROM items ORDER BY price LIMIT 1;", "SELECT name, price FROM items ORDER BY price DESC LIMIT 1;", "SELECT name, price FROM items LIMIT 1 ORDER BY price DESC;", "SELECT name, price FROM items WHERE MAX;"], 1, "高い順に並べて、上から1件だけ取り出します。"))
  ],
  reportB: [
    D([T1], W("items の表から name と price を、price の大きい順に取り出してください。", [
      [/^SELECT name,price FROM items ORDER/i, "items の表から name と price を選んでいる"], [/ORDER BY price DESC;$/i, "price の大きい順に並べている"]],
      `SELECT name, price FROM items ORDER BY price DESC;`)),
    D([T1], W("items の表から、price の小さい順に2件だけ、name を取り出してください。", [
      [/^SELECT name FROM items ORDER/i, "items の表から name を選んでいる"], [/ORDER BY price( ASC)? LIMIT/i, "price の小さい順に並べている"], [/LIMIT 2;$/i, "LIMIT で2件にしている"]],
      `SELECT name FROM items ORDER BY price LIMIT 2;`)),
    D([T1], W("items の表に、price が 100 以上の商品が何件あるか数えてください。", [
      [/^SELECT COUNT\((\*|id|name|price|kind)\).*?FROM items WHERE/i, "COUNT で件数を数えている"], [/WHERE\s?\(?(price>=100|100<=price)\)?;$/i, "price が 100 以上という条件になっている"]],
      `SELECT COUNT(*) FROM items WHERE price >= 100;`)),
    D([T1], W("items の表で、種類(kind)ごとの、一番高い price を求めてください。kind と一番高い値段を、この順番で取り出します。", [
      [/^SELECT kind,MAX\(price\)/i, "kind と MAX(price) を選んでいる"], [/FROM items GROUP BY kind;$/i, "GROUP BY で種類ごとにまとめている"]],
      `SELECT kind, MAX(price) FROM items GROUP BY kind;`)),
    D([T1], W("items の表で、種類(kind)ごとの件数を数え、件数が2以上のものだけを取り出してください。kind と件数を、この順番で取り出します。", [
      [/^SELECT kind,COUNT\((\*|id|name|price|kind)\)/i, "kind と COUNT を選んでいる"], [/FROM items GROUP BY kind HAVING/i, "GROUP BY で種類ごとにまとめている"], [/HAVING COUNT\((\*|id|name|price|kind)\)(>=2|>1);$/i, "HAVING で件数が2以上のものに絞っている"]],
      `SELECT kind, COUNT(*) FROM items GROUP BY kind HAVING COUNT(*) >= 2;`))
  ]
},

/* ================= 第4回 ================= */
{
  no: 4, title: "追加・変更・削除", about: "表を作り、データを入れて、書きかえる",
  steps: [
    {
      video: { title: "CREATE TABLE で表を作る", slides: [
        { h: "表の形を決める", code: `CREATE TABLE books (
  id INTEGER PRIMARY KEY,
  title TEXT,
  price INTEGER
);`, say: [
          "第4回は、データを変える命令です。まず、新しい表を作ってみましょう。",
          "h1> [[CREATE TABLE::クリエイト、テーブル]]のあとに、表の名前を書きます。",
          "h2-4> かっこの中に、列の名前と、入れるデータの型を並べます。[[INTEGER::インテジャー]]は整数、[[TEXT::テキスト]]は文字です。",
          "h2> [[PRIMARY KEY::プライマリーキー]]は、主キーという意味です。" ] },
        { h: "主キーとは", src: [MINI], pts: ["1行を見分けるための列", "同じ値は入れられない", "id という番号をよく使う"], say: [
          "主キーは、とても大事な考え方です。",
          "p1> たくさんある行の中から、この1行、と見分けるための列です。",
          "p2> 同じ値が2つあると見分けられないので、重なる値は入れられません。",
          "p3> 名前は同じものがあるかもしれないので、[[id::アイディー]]という番号の列を、主キーにすることが多いです。" ] } ] },
      quiz: C("主キー(PRIMARY KEY)の説明として正しいものはどれですか？", "", ["必ず文字を入れる列", "1行を見分けるための、重ならない列", "一番大きい値の列", "表のパスワード"], 1, "同じ値は入れられないので、1行を確実に見分けられます。")
    },
    {
      video: { title: "INSERT で追加する", slides: [
        { h: "1行追加する", code: `INSERT INTO items (id, name, price)
VALUES (4, 'お茶', 110);`, src: [MINI], res: [["id", "name", "price"], [1, "コッペパン", 120], [2, "焼きそばパン", 180], [3, "牛乳", 90], [4, "お茶", 110]], say: [
          "データを追加するときは、[[INSERT INTO::インサート、イントゥー]]を使います。",
          "h1> 表の名前のあとに、値を入れる列を並べます。",
          "h2> [[VALUES::バリューズ]]のあとに、同じ順番で値を並べます。文字はシングルクォートで囲みます。",
          "o1> 表に、お茶の行が増えました。" ] },
        { h: "順番をそろえる", pts: ["列の順番と、値の順番をそろえる", "列の数と、値の数をそろえる", "書かなかった列は NULL などになる"], say: [
          "気をつけることは、3つです。",
          "p1> 列を書いた順番と、値の順番をそろえます。逆にすると、値段の列に名前が入ってしまいます。",
          "p2> 数が合わないと、エラーになります。",
          "p3> 書かなかった列には、[[NULL::ヌル]]や、決めておいた初めの値が入ります。" ] } ] },
      quiz: T("表に1行追加します。空欄に入る英単語を入力してください。", `___ INTO items (id, name, price) VALUES (4, 'お茶', 110);`, ["INSERT"], "INSERT INTO で追加します。")
    },
    {
      video: { title: "UPDATE で書きかえる", slides: [
        { h: "値を変える", code: `UPDATE items
SET price = 130
WHERE id = 1;`, src: [MINI], res: [["id", "name", "price"], [1, "コッペパン", 130], [2, "焼きそばパン", 180], [3, "牛乳", 90]], say: [
          "入っているデータを変えるときは、[[UPDATE::アップデート]]です。",
          "h2> [[SET::セット]]のあとに、どの列をどんな値にするかを書きます。",
          "h3> そして[[WHERE::ウェア]]で、どの行を変えるかを決めます。主キーで指定すると確実です。",
          "o1> コッペパンが、130円に値上がりしました。" ] },
        { h: "WHERE を忘れると", code: `UPDATE items
SET price = 130;`, src: [MINI], res: [["id", "name", "price"], [1, "コッペパン", 130], [2, "焼きそばパン", 130], [3, "牛乳", 130]], say: [
          "ここが、今日一番の注意点です。",
          "h1-2> [[WHERE::ウェア]]を書き忘れると、どうなるでしょうか。",
          "o1> すべての商品が130円になってしまいました。エラーも出ません。",
          "変える前に、同じ条件で[[SELECT::セレクト]]をして、対象の行を確かめるくせをつけましょう。" ] } ] },
      quiz: C("UPDATE で WHERE を書き忘れるとどうなりますか？", "", ["エラーになって何も変わらない", "最初の1行だけ変わる", "最後の1行だけ変わる", "すべての行が変わる"], 3, "条件がないので、全部の行が対象になります。")
    },
    {
      video: { title: "DELETE で削除する", slides: [
        { h: "行を消す", code: `DELETE FROM items
WHERE id = 3;`, src: [MINI], res: [["id", "name", "price"], [1, "コッペパン", 120], [2, "焼きそばパン", 180]], say: [
          "行を消すときは、[[DELETE FROM::デリート、フロム]]を使います。",
          "h2> ここでも、[[WHERE::ウェア]]で消す行を決めます。",
          "o1> 牛乳の行が消えました。",
          "[[DELETE::デリート]]も、[[WHERE::ウェア]]を忘れると全部の行が消えます。必ず確かめてから実行しましょう。" ] },
        { h: "データを扱う4つの命令", pts: ["INSERT … 追加する", "SELECT … 取り出す", "UPDATE … 変える", "DELETE … 消す"], say: [
          "これで、データを扱う基本の命令がそろいました。",
          "p1> [[INSERT::インサート]]で追加して、",
          "p2> [[SELECT::セレクト]]で取り出し、",
          "p3> [[UPDATE::アップデート]]で変えて、",
          "p4> [[DELETE::デリート]]で消す。多くのアプリの裏側では、この4つが動いています。これで第4回の動画は終わりです。" ] } ] },
      quiz: T("id が 2 の行を消します。空欄に入る英単語を入力してください。", `___ FROM items WHERE id = 2;`, ["DELETE"], "行を消す命令は DELETE です。")
    }
  ],
  reportA: [
    T("新しい表を作ります。空欄に入る英単語を入力してください。", `___ TABLE books (id INTEGER, title TEXT);`, ["CREATE"], "CREATE TABLE で表を作ります。"),
    C("整数を入れる列の型はどれですか？", "", ["TEXT", "INTEGER", "SELECT", "VALUES"], 1, "INTEGER は整数、TEXT は文字です。"),
    C("主キーの列に、すでにある値と同じ値を入れようとするとどうなりますか？", "", ["前の行が消える", "自動で別の値になる", "エラーになる", "2行とも残る"], 2, "主キーは重なってはいけないので、エラーになります。"),
    C("主キーに向いている列はどれですか？", "", ["名字", "生まれた月", "好きな教科", "学籍番号"], 3, "1人ずつ違う値になるものが向いています。"),
    T("追加する値を並べます。空欄に入る英単語を入力してください。", `INSERT INTO items (id, name) ___ (6, 'けしゴム');`, ["VALUES"], "VALUES のあとに値を並べます。"),
    D([MINI], C("次の文を実行すると、items の行は何行になりますか？", `INSERT INTO items (id, name, price) VALUES (4, 'お茶', 110);`, ["3行", "4行", "5行", "1行"], 1, "3行の表に1行増えて、4行です。")),
    C("次の文の間違いはどれですか？", `INSERT INTO items (id, name, price) VALUES (4, 'お茶');`, ["値の数が足りない", "INTO がいらない", "文字を ' で囲んでいる", "表の名前がない"], 0, "列は3つなのに、値が2つしかありません。"),
    T("値を書きかえます。空欄に入る英単語を入力してください。", `___ items SET price = 100 WHERE id = 3;`, ["UPDATE"], "変える命令は UPDATE です。"),
    T("変える列と値を書きます。空欄に入る英単語を入力してください。", `UPDATE items ___ price = 100 WHERE id = 3;`, ["SET"], "SET 列 = 値 と書きます。"),
    D([MINI], T("次の文を実行したあと、牛乳の price はいくつですか？ 数字で入力してください。", `UPDATE items SET price = price + 10 WHERE id = 3;`, ["100"], "今の値 90 に 10 を足して 100 になります。")),
    D([MINI], C("次の文を実行すると、値段が変わる行は何行ですか？", `UPDATE items SET price = 200 WHERE price > 100;`, ["1行", "3行", "0行", "2行"], 3, "120円と180円の2行が対象です。")),
    D([MINI], C("次の文を実行したあとに残る商品はどれですか？", `DELETE FROM items WHERE price < 150;`, ["コッペパンと牛乳", "焼きそばパンだけ", "牛乳だけ", "全部残る"], 1, "120円と90円の行が消えます。")),
    C("DELETE FROM items; を実行するとどうなりますか？", "", ["エラーになる", "最初の1行が消える", "すべての行が消える", "何も起きない"], 2, "WHERE がないので、全部の行が対象です。"),
    C("UPDATE や DELETE の前にしておくとよいことはどれですか？", "", ["同じ条件で SELECT して対象を確かめる", "表の名前を変える", "全部の行を消しておく", "列を増やす"], 0, "対象の行を目で確かめると、事故を防げます。"),
    C("命令と働きの組み合わせで、間違っているものはどれですか？", "", ["INSERT … 追加", "SELECT … 取り出し", "UPDATE … 削除", "DELETE … 削除"], 2, "UPDATE は、入っている値を変える命令です。")
  ],
  reportB: [
    W("clubs という表を作ってください。列は、id(整数で主キー)と name(文字)の2つです。", [
      [/^CREATE TABLE clubs\s?\(/i, "CREATE TABLE で clubs を作っている"], [/\(id INTEGER PRIMARY KEY\b.*?,|,PRIMARY KEY\(id\)/i, "id を整数の主キーにしている"], [/,name TEXT\b/i, "name を文字(TEXT)にしている"], [/\);$/, "かっこを閉じて ; で終わっている"]],
      `CREATE TABLE clubs (\n  id INTEGER PRIMARY KEY,\n  name TEXT\n);`),
    D([MINI], W("items の表に、id が 4、name が「お茶」、price が 110 の行を追加してください。", [
      [/^INSERT INTO items\s?(\(id,name,price\))?\s?VALUES/i, "INSERT INTO で items に追加している"], [/VALUES\s?\(4,'お茶',110\);$/i, "値を正しい順番で並べている"]],
      `INSERT INTO items (id, name, price) VALUES (4, 'お茶', 110);`)),
    D([MINI], W("items の表で、id が 2 の商品の price を 200 に変えてください。", [
      [/^UPDATE items SET\b/i, "UPDATE で items を変えている"], [/SET price=200\b/i, "price を 200 にしている"], [/WHERE id=2;$/i, "WHERE で id が 2 の行だけにしている"]],
      `UPDATE items SET price = 200 WHERE id = 2;`)),
    D([T1], W("items の表で、kind が「パン」の商品の price を、すべて今より 10 高くしてください。", [
      [/^UPDATE items SET\b/i, "UPDATE で items を変えている"], [/SET price=(price\+10|10\+price|\(price\+10\))/i, "今の price に 10 を足している"], [/WHERE kind='パン';$/i, "WHERE で kind が 'パン' の行だけにしている"]],
      `UPDATE items SET price = price + 10 WHERE kind = 'パン';`)),
    D([T1], W("items の表から、kind が「文具」の行を消してください。", [
      [/^DELETE FROM items WHERE\b/i, "DELETE FROM で items から消している"], [/WHERE kind='文具';$/i, "WHERE で kind が '文具' の行だけにしている"]],
      `DELETE FROM items WHERE kind = '文具';`))
  ]
},

/* ================= 第5回 ================= */
{
  no: 5, title: "表をつなぐ", about: "JOIN で2つの表を組み合わせる",
  steps: [
    {
      video: { title: "表を分ける理由", slides: [
        { h: "2つの表", src: [MINI, SALES], pts: ["items … どんな商品があるか", "sales … 何がいくつ売れたか"], say: [
          "第5回は、2つの表をつなげる方法です。",
          "p1> 左は、おなじみの商品の表です。",
          "p2> 右は、売れた記録の表です。何の商品が、いくつ売れたかが入っています。",
          "売れた記録には、商品の名前がありません。代わりに、[[item_id::アイテム、アイディー]]という番号が入っています。" ] },
        { h: "番号でつながっている", src: [MINI, SALES], pts: ["sales の item_id が、items の id を指す", "名前や値段を何度も書かなくてよい", "値段が変わっても、直すのは1か所"], say: [
          "p1> 番号が1なら、商品の表の1番、つまりコッペパンのことです。ほかの表の主キーを指す列を、外部キーといいます。",
          "p2> こうしておけば、売れるたびに名前や値段を書かなくてすみます。",
          "p3> 商品の名前を直すときも、商品の表を1か所直すだけです。" ] } ] },
      quiz: D([MINI, SALES], C("sales の id が 2 の行は、どの商品が売れた記録ですか？", "", ["牛乳", "コッペパン", "焼きそばパン", "分からない"], 0, "item_id が 3 なので、items の id が 3 の牛乳です。"))
    },
    {
      video: { title: "JOIN でつなぐ", slides: [
        { h: "基本の形", code: `SELECT items.name, sales.num
FROM sales
JOIN items ON sales.item_id = items.id;`, src: [MINI, SALES], res: [["name", "num"], ["コッペパン", 3], ["牛乳", 2], ["コッペパン", 5], ["焼きそばパン", 1]], say: [
          "2つの表をつなぐ命令が、[[JOIN::ジョイン]]です。",
          "h2-3> [[FROM::フロム]]に1つ目の表、[[JOIN::ジョイン]]に2つ目の表を書きます。",
          "h3> [[ON::オン]]のあとに、どの列とどの列が同じならつなぐのかを書きます。",
          "h1> 列の名前は、表の名前、点、列の名前、と書くと、どちらの表の列かがはっきりします。",
          "o1> 商品の名前と売れた数が、1つの表のように取り出せました。" ] },
        { h: "表に短い別名をつける", code: `SELECT i.name, s.num
FROM sales AS s
JOIN items AS i ON s.item_id = i.id;`, src: [MINI, SALES], res: [["name", "num"], ["コッペパン", 3], ["牛乳", 2], ["コッペパン", 5], ["焼きそばパン", 1]], say: [
          "表の名前を何度も書くのは大変なので、短い別名をつけることがよくあります。",
          "h2-3> [[AS::アズ]]を使って、[[sales::セールス]]をエス、[[items::アイテムズ]]をアイ、と決めました。",
          "o1> 結果は、さっきと同じです。" ] } ] },
      quiz: T("2つの表をつなぐ条件を書きます。空欄に入る英単語を入力してください。", `SELECT items.name, sales.num
FROM sales
JOIN items ___ sales.item_id = items.id;`, ["ON"], "JOIN 表 ON 条件 と書きます。")
    },
    {
      video: { title: "LEFT JOIN で片方を全部残す", slides: [
        { h: "JOIN で消える行", code: `SELECT i.name, s.num
FROM items AS i
JOIN sales AS s ON s.item_id = i.id;`, src: [T1, SALES], res: [["name", "num"], ["コッペパン", 3], ["牛乳", 2], ["コッペパン", 5], ["焼きそばパン", 1]], say: [
          "今度は、商品が5つある表で、同じようにつないでみます。",
          "o1> お茶とノートが出てきません。売れた記録がなくて、つなぐ相手がいないからです。",
          "普通の[[JOIN::ジョイン]]は、両方の表にそろっている行だけを取り出します。内部結合とも呼びます。" ] },
        { h: "相手がいなくても残す", code: `SELECT i.name, s.num
FROM items AS i
LEFT JOIN sales AS s ON s.item_id = i.id;`, src: [T1, SALES], res: [["name", "num"], ["コッペパン", 3], ["コッペパン", 5], ["焼きそばパン", 1], ["牛乳", 2], ["お茶", null], ["ノート", null]], say: [
          "h3> [[LEFT JOIN::レフト、ジョイン]]にすると、左側、つまり先に書いた表の行を、全部残します。",
          "o1> お茶とノートも出てきました。相手がいない部分は、[[NULL::ヌル]]になります。",
          "まだ1つも売れていない商品を探したいときなどに便利です。" ] } ] },
      quiz: C("LEFT JOIN の説明として正しいものはどれですか？", "", ["両方の表にある行だけを残す", "右側の表を消す", "左側(先に書いた表)の行を全部残す", "行を左に並べる"], 2, "つなぐ相手がいない部分は NULL になります。")
    },
    {
      video: { title: "つないで集計する", slides: [
        { h: "商品ごとの売れた数", code: `SELECT i.name, SUM(s.num) AS total
FROM sales AS s
JOIN items AS i ON s.item_id = i.id
GROUP BY i.name
ORDER BY total DESC;`, src: [MINI, SALES], res: [["name", "total"], ["コッペパン", 8], ["牛乳", 2], ["焼きそばパン", 1]], say: [
          "最後に、これまで習ったことを組み合わせます。商品ごとに、いくつ売れたかのランキングです。",
          "h2-3> まず、2つの表をつなぎます。",
          "h4> 次に、商品の名前ごとにまとめます。",
          "h1> 売れた数を[[SUM::サム]]で合計して、[[total::トータル]]という名前をつけます。",
          "h5 o1> 最後に、大きい順に並べます。コッペパンが8個で、1位でした。" ] },
        { h: "これまでのまとめ", pts: ["SELECT と WHERE で取り出す", "ORDER BY と GROUP BY で整理する", "INSERT・UPDATE・DELETE で変える", "JOIN で表をつなぐ"], say: [
          "5回で習ったことを振り返りましょう。",
          "p1> ほしい列と行を取り出す。",
          "p2> 並べ替えて、集計する。",
          "p3> データを追加して、変えて、消す。",
          "p4> そして、表をつなぐ。データベースを使う仕事の、土台になる内容です。これで動画は終わりです。" ] } ] },
      quiz: D([MINI, SALES], T("次の文を実行すると、total はいくつになりますか？ 数字で入力してください。", `SELECT SUM(s.num) AS total
FROM sales AS s
JOIN items AS i ON s.item_id = i.id
WHERE i.name = 'コッペパン';`, ["8"], "コッペパンの記録は 3 と 5 なので、合計は 8 です。"))
    }
  ],
  reportA: [
    C("商品の表と売れた記録の表を分けておく理由はどれですか？", "", ["表が2つないと動かないから", "同じ名前や値段を何度も書かなくてすむから", "データを見えなくするため", "文字の色を変えるため"], 1, "直すときも1か所ですみます。"),
    D([MINI, SALES], T("sales の item_id が 2 の行は、どの商品の記録ですか？ 名前を入力してください。", "", ["焼きそばパン"], "items の id が 2 の商品です。")),
    C("ほかの表の主キーを指す列を何といいますか？", "", ["外部キー", "平均キー", "検索キー", "空白キー"], 0, "sales の item_id が外部キーです。"),
    T("2つの表をつなぎます。空欄に入る英単語を入力してください。", `SELECT items.name, sales.num
FROM sales
___ items ON sales.item_id = items.id;`, ["JOIN", "INNER JOIN"], "JOIN で表をつなぎます。"),
    C("ON のあとに書くものはどれですか？", "", ["並べる順番", "取り出す件数", "表を消す命令", "どの列どうしが同じならつなぐか"], 3, "つなぐための条件を書きます。"),
    C("items.name と書いたときの意味はどれですか？", "", ["items と name という2つの表", "items の表の name の列", "name という表の items の列", "items を name に変える"], 1, "表の名前.列の名前 という書き方です。"),
    D([MINI, SALES], C("次の文の実行結果は何行になりますか？", `SELECT i.name, s.num
FROM sales AS s
JOIN items AS i ON s.item_id = i.id;`, ["3行", "7行", "4行", "12行"], 2, "sales の4行それぞれに、商品が1つずつつながります。")),
    D([MINI, SALES], C("次の文の実行結果はどれですか？", `SELECT s.num
FROM sales AS s
JOIN items AS i ON s.item_id = i.id
WHERE i.name = '牛乳';`, ["2", "3", "5", "90"], 0, "牛乳は id が 3 で、売れた数は 2 です。")),
    T("sales に s という別名をつけます。空欄に入る英単語を入力してください。", `FROM sales ___ s`, ["AS"], "AS で別名をつけられます。"),
    D([T1, SALES], C("普通の JOIN で items と sales をつなぐと、結果に出てこない商品はどれですか？", "", ["コッペパンと牛乳", "焼きそばパンだけ", "お茶とノート", "全部出てくる"], 2, "売れた記録がない商品は、つなぐ相手がいません。")),
    T("記録がない商品も残して表をつなぎます。空欄に入る英単語を入力してください。", `SELECT i.name, s.num
FROM items AS i
___ JOIN sales AS s ON s.item_id = i.id;`, ["LEFT", "LEFT OUTER"], "LEFT JOIN は左側の表の行を全部残します。"),
    C("LEFT JOIN で、つなぐ相手がいなかった部分には何が入りますか？", "", ["0", "NULL", "空白の文字", "前の行の値"], 1, "値がないので NULL になります。"),
    D([T1, SALES], C("次の文で取り出される商品はどれですか？", `SELECT i.name
FROM items AS i
LEFT JOIN sales AS s ON s.item_id = i.id
WHERE s.id IS NULL;`, ["コッペパン\n焼きそばパン\n牛乳", "すべての商品", "1つも出ない", "お茶\nノート"], 3, "売れた記録が NULL、つまり一度も売れていない商品です。")),
    D([MINI, SALES], T("商品ごとに売れた数を合計したとき、コッペパンの合計はいくつですか？ 数字で入力してください。", `SELECT i.name, SUM(s.num)
FROM sales AS s
JOIN items AS i ON s.item_id = i.id
GROUP BY i.name;`, ["8"], "3 + 5 = 8 です。")),
    C("JOIN・WHERE・GROUP BY・ORDER BY を全部使うとき、最初に書くものはどれですか？", "", ["JOIN", "WHERE", "GROUP BY", "ORDER BY"], 0, "FROM と JOIN で表を用意してから、絞りこみ、まとめ、並べ替えの順です。")
  ],
  reportB: [
    D([MINI, SALES], W("sales と items をつないで、商品の name と、売れた数 num を取り出してください。", [
      [/^SELECT (items\.|i\.)?name,(sales\.|s\.)?num FROM/i, "name と num を選んでいる"], [/FROM (sales|items)\b.*JOIN (sales|items)\b/i, "sales と items を JOIN でつないでいる"], [/ON\s?\(?((sales|s)\.item_id=(items|i)\.id|(items|i)\.id=(sales|s)\.item_id)\)?;$/i, "ON で item_id と id を結びつけている"]],
      `SELECT items.name, sales.num\nFROM sales\nJOIN items ON sales.item_id = items.id;`)),
    D([MINI, SALES], W("sales と items をつないで、num が 3 以上の記録の、商品の name を取り出してください。", [
      [/^SELECT (items\.|i\.)?name FROM/i, "name を選んでいる"], [/FROM (sales|items)\b.*JOIN (sales|items)\b/i, "sales と items を JOIN でつないでいる"], [/ON\s?\(?((sales|s)\.item_id=(items|i)\.id|(items|i)\.id=(sales|s)\.item_id)\b/i, "ON で item_id と id を結びつけている"], [/WHERE (sales\.|s\.)?num(>=3|>2);$/i, "WHERE で num が 3 以上に絞っている"]],
      `SELECT items.name\nFROM sales\nJOIN items ON sales.item_id = items.id\nWHERE sales.num >= 3;`)),
    D([T1, SALES], W("items のすべての商品を残したまま sales をつないで、商品の name と num を取り出してください。", [
      [/^SELECT (items\.|i\.)?name,(sales\.|s\.)?num FROM/i, "name と num を選んでいる"], [/FROM items\b.*LEFT (OUTER )?JOIN sales\b/i, "items を先に書いて LEFT JOIN で sales をつないでいる"], [/ON\s?\(?((sales|s)\.item_id=(items|i)\.id|(items|i)\.id=(sales|s)\.item_id)\)?;$/i, "ON で item_id と id を結びつけている"]],
      `SELECT items.name, sales.num\nFROM items\nLEFT JOIN sales ON sales.item_id = items.id;`)),
    D([MINI, SALES], W("sales と items をつないで、商品の name ごとに、num の合計を求めてください。name と合計を、この順番で取り出します。", [
      [/^SELECT (items\.|i\.)?name,SUM\((sales\.|s\.)?num\)/i, "name と SUM(num) を選んでいる"], [/FROM (sales|items)\b.*JOIN (sales|items)\b.*ON\b/i, "JOIN と ON で表をつないでいる"], [/((sales|s)\.item_id=(items|i)\.id|(items|i)\.id=(sales|s)\.item_id)\b/i, "item_id と id を結びつけている"], [/GROUP BY (items\.|i\.)?(name|id);$/i, "GROUP BY で商品ごとにまとめている"]],
      `SELECT items.name, SUM(sales.num)\nFROM sales\nJOIN items ON sales.item_id = items.id\nGROUP BY items.name;`)),
    D([MINI, SALES], W("売れた記録ごとの売上(price × num)を求めてください。商品の name と、price × num に total という名前をつけた列を、この順番で取り出します。", [
      [/^SELECT (items\.|i\.)?name,/i, "name を選んでいる"], [/((items\.|i\.)?price\*(sales\.|s\.)?num|(sales\.|s\.)?num\*(items\.|i\.)?price)\)? ?AS total FROM/i, "price × num に total と名前をつけている"], [/FROM (sales|items)\b.*JOIN (sales|items)\b.*ON\b/i, "JOIN と ON で表をつないでいる"], [/((sales|s)\.item_id=(items|i)\.id|(items|i)\.id=(sales|s)\.item_id)\)?;$/i, "item_id と id を結びつけている"]],
      `SELECT items.name, items.price * sales.num AS total\nFROM sales\nJOIN items ON sales.item_id = items.id;`))
  ]
}

  ]
});
}
