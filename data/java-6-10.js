addLessons("java",

/* ================= 第6回 ================= */
{
  no: 6, title: "メソッド", about: "処理に名前をつけて、何度でも使えるようにする",
  steps: [
    {
      video: { title: "メソッドを作って呼び出す", slides: [
        { h: "処理に名前をつける", code: `static void hello() {
  System.out.println("おはよう");
}
hello();
hello();`, out: "おはよう\nおはよう", say: [
          "第6回は、メソッドです。まとまった処理に名前をつけて、使い回せるようにします。",
          "h1-3> ここがメソッドを作るところです。[[hello::ハロー]]が名前で、波かっこの中が、実行したい処理です。",
          "h1> [[void::ボイド]]は、答えを返さない、という意味です。",
          "h4 o1> 名前とかっこを書くと、呼び出せます。",
          "h5 o2> 何回でも呼び出せるので、同じ命令を何度も書かなくてすみます。" ] },
        { h: "書く場所", code: `public class Main {
  static void hello() {
    System.out.println("おはよう");
  }
  public static void main(String[] args) {
    hello();
  }
}`, pts: ["メソッドは、クラスの中に書く", "main の中には書かない", "main も、実はメソッドの1つ"], say: [
          "本当のプログラムでは、書く場所が決まっています。",
          "h2-4 p1> メソッドは、クラスの波かっこの中に書きます。",
          "h5-7 p2> [[main::メイン]]の中ではなく、となりに並べて書くのがポイントです。呼び出すのは、[[main::メイン]]の中です。",
          "p3> 実は、[[main::メイン]]もメソッドです。プログラムを動かすと、最初に自動で呼び出されます。",
          "ここから先の例では、メソッドと、[[main::メイン]]の中に書く命令だけを、短く並べて見せます。" ] } ] },
      quiz: C("メソッドを作る場所として正しいものはどれですか？", "", ["main の中", "クラスの中で、main の外", "クラスの外", "println の中"], 1, "main と並べて、クラスの中に書きます。")
    },
    {
      video: { title: "引数で値を渡す", slides: [
        { h: "値を受け取る", code: `static void hello(String name) {
  System.out.println(name + "さん、おはよう");
}
hello("佐藤");
hello("鈴木");`, out: "佐藤さん、おはよう\n鈴木さん、おはよう", say: [
          "メソッドには、値を渡すことができます。",
          "h1> かっこの中に、型と変数の名前を書きます。これを引数といいます。",
          "h4 o1> 佐藤、を渡すと、[[name::ネーム]]に入ります。",
          "h5 o2> 渡す値を変えれば、結果も変わります。" ] },
        { h: "引数を2つ以上使う", code: `static void showArea(int w, int h) {
  System.out.println(w * h);
}
showArea(3, 5);`, out: "15", box: [["w", "3", "int"], ["h", "5", "int"]], say: [
          "引数は、カンマで区切って、いくつでも書けます。",
          "h4 b2> 渡した値は、順番どおりに入ります。ダブリューに3、エイチに5です。",
          "h2 o1> かけ算をして、15と表示されました。",
          "渡す値の数や型が合わないと、コンパイルエラーになります。" ] } ] },
      quiz: T("次のプログラムの実行結果を入力してください。", `static void show(int a, int b) {
  System.out.println(a - b);
}
show(9, 4);`, ["5"], "a に 9、b に 4 が入ります。")
    },
    {
      video: { title: "戻り値 return", slides: [
        { h: "答えを返す", code: `static int add(int a, int b) {
  return a + b;
}
int total = add(3, 4);
System.out.println(total);`, out: "7", box: [["total", "7", "int"]], say: [
          "計算の答えを、呼び出したところへ返すこともできます。",
          "h2> [[return::リターン]]のあとに、返す値を書きます。この値を、戻り値といいます。",
          "h1> [[void::ボイド]]だったところには、返す値の型を書きます。整数なので、[[int::イント]]です。",
          "h4 b1> 呼び出した部分が、答えの7に置きかわって、変数に入ります。",
          "h5 o1> 表示すると、7です。" ] },
        { h: "return で終わる", code: `static String judge(int score) {
  if (score >= 60) {
    return "合格";
  }
  return "不合格";
}
System.out.println(judge(75));`, out: "合格", say: [
          "[[return::リターン]]が実行されると、メソッドはそこで終わります。",
          "h2-3> 60点以上なら、合格を返して、終わりです。",
          "h5> そうでないときだけ、次の[[return::リターン]]まで進みます。",
          "h7 o1> 75点を渡したので、合格が返ってきました。" ] } ] },
      quiz: T("計算の答えを返します。空欄に入る英単語を入力してください。", `static int twice(int n) {
  ___ n * 2;
}`, ["return"], "return のあとに、返す値を書きます。")
    },
    {
      video: { title: "変数が使える範囲", slides: [
        { h: "中で作った変数は中だけ", code: `static void test() {
  int x = 5;
  System.out.println(x);
}
test();`, out: "5", pts: ["メソッドの中の変数は、その中だけで使える", "別のメソッドの同じ名前の変数とは、別のもの"], say: [
          "変数には、使える範囲があります。これをスコープといいます。",
          "h2 p1> メソッドの中で作った変数は、そのメソッドの中だけで使えます。外から使おうとすると、エラーになります。",
          "h5 o1> 中で使う分には、問題ありません。",
          "p2> ほかのメソッドに同じ名前の変数があっても、別のものです。だから、名前がぶつかる心配をしなくてすみます。" ] },
        { h: "同じ名前で引数が違うメソッド", code: `static int add(int a, int b) {
  return a + b;
}
static double add(double a, double b) {
  return a + b;
}
System.out.println(add(1, 2));
System.out.println(add(1.5, 2.0));`, out: "3\n3.5", say: [
          "[[Java::ジャバ]]では、引数の型や数が違えば、同じ名前のメソッドを、いくつも作れます。これを、オーバーロードといいます。",
          "h7 o1> 整数を渡すと、上のメソッドが選ばれます。",
          "h8 o2> 小数を渡すと、下のメソッドが選ばれます。これで第6回の動画は終わりです。" ] } ] },
      quiz: C("メソッドの中で作った変数を、ほかのメソッドで使おうとするとどうなりますか？", "", ["同じ値が使える", "0 になっている", "エラーになる", "自動でコピーされる"], 2, "変数が使えるのは、作った { } の中だけです。")
    }
  ],
  reportA: [
    C("メソッドを使うよい点はどれですか？", "", ["変数が増える", "同じ処理を何度も書かなくてすむ", "コンパイルがいらなくなる", "必ず速くなる"], 1, "直すときも1か所ですみます。"),
    T("答えを返さないメソッドを作ります。空欄に入る英単語を入力してください。", `static ___ hello() {
  System.out.println("やあ");
}`, ["void"], "void は「何も返さない」という意味です。"),
    C("メソッド hello を呼び出す書き方はどれですか？", "", ["hello();", "hello;", "static hello();", "void hello();"], 0, "名前のあとに () をつけます。"),
    C("次のプログラムの実行結果はどれですか？", `static void a() {
  System.out.println("A");
}
System.out.println("B");
a();`, ["A\nB", "A", "B", "B\nA"], 3, "作っただけでは動かず、呼び出したときに実行されます。"),
    C("プログラムを動かしたとき、最初に呼び出されるメソッドはどれですか？", "", ["println", "hello", "main", "String"], 2, "main から始まります。"),
    C("メソッドに渡す値を受け取る変数を何といいますか？", "", ["戻り値", "引数", "配列", "コメント"], 1, "かっこの中に、型と名前を書きます。"),
    T("次のプログラムの実行結果を入力してください。", `static void show(int n) {
  System.out.println(n + 1);
}
show(9);`, ["10"], "n に 9 が入ります。"),
    C("static void hello(String name) を正しく呼び出しているものはどれですか？", "", ["hello(5);", "hello();", `hello("田中");`, `hello("田中", "佐藤");`], 2, "String を1つだけ渡します。"),
    C("return の説明として正しいものはどれですか？", "", ["値を返して、メソッドを終わらせる", "画面に表示する", "最初からやり直す", "変数を作る"], 0, "return のあとの命令は実行されません。"),
    T("次のプログラムの実行結果を入力してください。", `static int calc(int a, int b) {
  return a * b + 1;
}
System.out.println(calc(3, 4));`, ["13"], "3 × 4 + 1 = 13 です。"),
    T("文字列を返すメソッドです。空欄に入る型を入力してください。", `static ___ hello(String name) {
  return "こんにちは、" + name;
}`, ["String"], "返す値の型を書きます。String の S は大文字です。"),
    C("次のプログラムの実行結果はどれですか？", `static String check(int n) {
  if (n > 0) {
    return "プラス";
  }
  return "ゼロ以下";
}
System.out.println(check(-3));`, ["プラス", "ゼロ以下", "プラス\nゼロ以下", "-3"], 1, "条件に合わないので、下の return が実行されます。"),
    C("変数を使える範囲のことを何といいますか？", "", ["ループ", "インデックス", "オーバーロード", "スコープ"], 3, "変数は、作った { } の中だけで使えます。"),
    C("次の2つのメソッドを同じクラスに書くとどうなりますか？", `static int add(int a, int b) { return a + b; }
static int add(int a, int b, int c) { return a + b + c; }`, ["必ずエラーになる", "引数の数によって使い分けられる", "下のほうだけが残る", "上のほうだけが残る"], 1, "引数の数や型が違えば、同じ名前で作れます。"),
    C("戻り値の型が int のメソッドで、return を書き忘れるとどうなりますか？", "", ["コンパイルエラーになる", "0 が返る", "null が返る", "何も起きない"], 0, "返すと約束した値がないので、エラーになります。")
  ],
  reportB: [
    W("「ようこそ」と表示する、答えを返さないメソッド welcome を作り、1回呼び出してください。", [
      [/static void welcome\(\)\{System\.out\.println\("ようこそ"\);\}/, "メソッド welcome を作っている"], [/(\}|\{|;|^)welcome\(\);/, "welcome を呼び出している"]],
      `static void welcome() {\n    System.out.println("ようこそ");\n}\nwelcome();`),
    W("int型の引数 n を受け取り、n を2倍した値を表示するメソッド showDouble を作り、7 を渡して呼び出してください。", [
      [/static void showDouble\(int n\)\{/, "int n を受け取る showDouble を作っている"], [/System\.out\.println\((n\*2|2\*n|n\+n)\);/, "n の2倍を表示している"], [/showDouble\(7\);/, "7 を渡して呼び出している"]],
      `static void showDouble(int n) {\n    System.out.println(n * 2);\n}\nshowDouble(7);`),
    W("int型の引数 a と b を受け取り、足し算の答えを返すメソッド add を作り、20 と 5 を渡した結果を表示してください。", [
      [/static int add\(int a,int b\)\{/, "int を返す add を作っている"], [/return\s?\(?(a\+b|b\+a)\)?;/, "return で足し算の答えを返している"], [/add\((20,5|5,20)\)/, "20 と 5 を渡している"], [/System\.out\.println\(/, "結果を表示している"]],
      `static int add(int a, int b) {\n    return a + b;\n}\nSystem.out.println(add(20, 5));`),
    W("int型の引数 a と b を受け取り、大きいほうを返すメソッド max を、if を使って作ってください。(呼び出しはなくてもかまいません)", [
      [/static int max\(int a,int b\)\{/, "int を返す max を作っている"], [/if\((a>=?b|b<=?a|b>=?a|a<=?b)\)/, "if で a と b を比べている"], [/if\((a>=?b|b<=?a)\)\{?return a;.*return b;|if\((b>=?a|a<=?b)\)\{?return b;.*return a;/, "大きいほうを返している"]],
      `static int max(int a, int b) {\n    if (a > b) {\n        return a;\n    }\n    return b;\n}`),
    W("int型の引数 n を受け取り、1 から n までの合計を返すメソッド sum を、for文を使って作ってください。合計は total という変数に入れます。(呼び出しはなくてもかまいません)", [
      [/static int sum\(int n\)\{/, "int を返す sum を作っている"], [/int total=0;/, "int total = 0; がある"], [LOOP("int", "1", "<=n|<n\\+1"), "1 から n までくり返している"], [/for\(int (\w+)=.*\)\{?(total\+=\1|total=total\+\1|total=\1\+total);\}?return total;\}/, "total に足して、最後に返している"]],
      `static int sum(int n) {\n    int total = 0;\n    for (int i = 1; i <= n; i++) {\n        total += i;\n    }\n    return total;\n}`)
  ]
},

/* ================= 第7回 ================= */
{
  no: 7, title: "文字列を使いこなす", about: "文字列を比べる、調べる、切り出す",
  steps: [
    {
      video: { title: "文字列の長さと1文字", slides: [
        { h: "長さを調べる length()", code: `String s = "こんにちは";
System.out.println(s.length());`, out: "5", say: [
          "第7回は、文字列を自由に扱う方法です。",
          "h2 o1> 点のあとに[[length::レングス]]とかっこを書くと、文字の数が分かります。5文字ですね。",
          "配列の[[length::レングス]]にはかっこがつきませんが、文字列のほうには、かっこがつきます。まちがえやすいので気をつけましょう。" ] },
        { h: "1文字を取り出す charAt()", code: `String s = "Java";
System.out.println(s.charAt(0));
System.out.println(s.charAt(3));`, out: "J\na", box: [["0番", "J", ""], ["1番", "a", ""], ["2番", "v", ""], ["3番", "a", ""]], say: [
          "b4> 文字列の文字にも、配列と同じように、0から番号がついています。",
          "h2 o1> [[charAt::キャラアット]]に番号を渡すと、その場所の1文字が取り出せます。",
          "h3 o2> 最後の番号は、長さ引く1です。それより大きい番号を渡すと、エラーで止まります。" ] } ] },
      quiz: T("次のプログラムの実行結果を入力してください。", `String s = "school";
System.out.println(s.length());`, ["6"], "s、c、h、o、o、l の6文字です。")
    },
    {
      video: { title: "文字列を比べる equals", slides: [
        { h: "== は使わない", code: `String a = "パン";
if (a.equals("パン")) {
  System.out.println("同じ");
}`, out: "同じ", pts: ["文字列の中身を比べるときは equals", "== は「同じ物かどうか」を調べる記号"], say: [
          "[[Java::ジャバ]]で、とてもまちがえやすいところです。",
          "h2 p1> 文字列が同じかどうかは、イコール2つではなく、[[equals::イコールズ]]で調べます。",
          "p2> イコール2つは、中身ではなく、同じ物かどうかを調べる記号です。見た目が同じ文字でも、別々に作られていると、同じではないと言われることがあります。",
          "o1> [[equals::イコールズ]]なら、中身を比べてくれるので安心です。" ] },
        { h: "違うかどうかを調べる", code: `String pass = "abc";
if (!pass.equals("1234")) {
  System.out.println("違います");
}`, out: "違います", say: [
          "同じではない、を調べたいときは、前にびっくりマークをつけます。",
          "h2 o1> [[1234::いちにさんよん]]と同じではないので、違います、と表示されました。",
          "大文字と小文字の違いを気にしないで比べる、[[equalsIgnoreCase::イコールズ、イグノアケース]]もあります。" ] } ] },
      quiz: C("String型の変数 s の中身が「はい」かどうかを調べる条件はどれですか？", "", [`s = "はい"`, `s.length("はい")`, `equals(s = "はい")`, `s.equals("はい")`], 3, "文字列の中身は equals で比べます。")
    },
    {
      video: { title: "探す・切り出す・置きかえる", slides: [
        { h: "探す", code: `String s = "焼きそばパン";
System.out.println(s.contains("パン"));
System.out.println(s.indexOf("そば"));`, out: "true\n2", say: [
          "文字列の中を調べる命令です。",
          "h2 o1> [[contains::コンテインズ]]は、その文字が入っているかを、[[true::トゥルー]]か[[false::フォルス]]で答えます。",
          "h3 o2> [[indexOf::インデックスオブ]]は、何番目から始まるかを答えます。0から数えるので、2です。見つからないときは、マイナス1になります。" ] },
        { h: "切り出す・置きかえる", code: `String s = "焼きそばパン";
System.out.println(s.substring(0, 4));
System.out.println(s.substring(4));
System.out.println(s.replace("パン", "弁当"));`, out: "焼きそば\nパン\n焼きそば弁当", say: [
          "h2 o1> [[substring::サブストリング]]は、一部分を切り出します。0番から、4番の手前までです。",
          "h3 o2> 番号が1つだけなら、そこから最後までになります。",
          "h4 o3> [[replace::リプレイス]]は、見つけた文字を、別の文字に置きかえます。",
          "どれも、新しい文字列を作って返します。元の変数の中身は変わりません。" ] } ] },
      quiz: C("次のプログラムの実行結果はどれですか？", `String s = "abcdef";
System.out.println(s.substring(1, 3));`, ["bc", "abc", "bcd", "ab"], 0, "1番から、3番の手前までなので b と c です。")
    },
    {
      video: { title: "数と文字列の変換", slides: [
        { h: "文字列を数に変える", code: `String s = "120";
System.out.println(s + 30);
int n = Integer.parseInt(s);
System.out.println(n + 30);`, out: "12030\n150", box: [["n", "120", "int"]], say: [
          "数字に見えても、ダブルクォートで囲まれていれば、文字列です。",
          "h2 o1> そのまま30を足すと、文字としてつながって、[[12030::いちにいぜろさんぜろ]]になってしまいます。",
          "h3 b1> [[Integer.parseInt::インテジャー、パースイント]]を使うと、整数に変えられます。",
          "h4 o2> 今度は計算ができて、150になりました。" ] },
        { h: "数を文字列に変える", code: `int n = 2026;
String s = String.valueOf(n);
System.out.println(s.length());`, out: "4", say: [
          "反対に、数を文字列に変えることもできます。",
          "h2> [[String.valueOf::ストリング、バリューオブ]]を使います。",
          "h3 o1> 文字列になったので、[[length::レングス]]で、けた数が分かりました。これで第7回の動画は終わりです。" ] } ] },
      quiz: T("次のプログラムの実行結果を入力してください。", `int a = Integer.parseInt("10");
int b = Integer.parseInt("5");
System.out.println(a + b);`, ["15"], "整数に変えてから足しているので 15 です。")
    }
  ],
  reportA: [
    T("次のプログラムの実行結果を入力してください。", `String s = "レポート";
System.out.println(s.length());`, ["4"], "4文字です。"),
    C("文字列 s の長さを調べる書き方はどれですか？", "", ["s.length", "s.length()", "length(s)", "s.size"], 1, "文字列のほうは、かっこがつきます。"),
    C("次のプログラムの実行結果はどれですか？", `String s = "Hello";
System.out.println(s.charAt(1));`, ["H", "l", "e", "1"], 2, "番号は 0 から始まるので、1番は2文字目です。"),
    C("10文字の文字列の、最後の文字の番号はどれですか？", "", ["9", "10", "11", "1"], 0, "長さ - 1 が最後の番号です。"),
    C("文字列の中身を比べるのに == を使わないほうがよい理由はどれですか？", "", ["書くのが長いから", "数字にしか使えないから", "コンパイルできないから", "中身ではなく、同じ物かどうかを調べるから"], 3, "中身を比べるときは equals を使います。"),
    T("文字列の中身が同じかを調べます。空欄に入る英単語を入力してください。", `if (name.___("佐藤")) {
  System.out.println("佐藤さんです");
}`, ["equals"], "equals で中身を比べます。"),
    C("次のプログラムの実行結果はどれですか？", `String s = "cat";
System.out.println(!s.equals("dog"));`, ["false", "true", "cat", "dog"], 1, "同じではないので equals は false、! で反対の true です。"),
    C("次のプログラムの実行結果はどれですか？", `String s = "コッペパン";
System.out.println(s.contains("ペン"));`, ["false", "true", "2", "-1"], 0, "「ペン」という続きの文字は入っていません。"),
    T("次のプログラムの実行結果を入力してください。", `String s = "abcabc";
System.out.println(s.indexOf("c"));`, ["2"], "最初に見つかった場所を、0 から数えて答えます。"),
    C("indexOf で見つからなかったときの答えはどれですか？", "", ["0", "false", "-1", "null"], 2, "0 は「先頭で見つかった」という意味になります。"),
    T("次のプログラムの実行結果を入力してください。", `String s = "20261223";
System.out.println(s.substring(0, 4));`, ["2026"], "0番から4番の手前までです。"),
    C("次のプログラムの実行結果はどれですか？", `String s = "赤組";
s.replace("赤", "白");
System.out.println(s);`, ["白組", "白", "エラーになる", "赤組"], 3, "replace は新しい文字列を返すだけで、s の中身は変わりません。"),
    C("次のプログラムの実行結果はどれですか？", `String s = "5";
System.out.println(s + 3);`, ["8", "53", "5 3", "エラーになる"], 1, "s は文字列なので、足し算ではなくつながります。"),
    T("文字列を整数に変えます。空欄に入る英単語を入力してください。", `int n = Integer.___("42");`, ["parseInt"], "parseInt は、文字列を int に変えます。"),
    C("Integer.parseInt(\"三\") を実行するとどうなりますか？", "", ["3 になる", "0 になる", "エラーで止まる", "\"三\" のまま"], 2, "数字ではない文字列は、整数に変えられません。")
  ],
  reportB: [
    W("String型の変数 s に「プログラミング」を入れて、その文字数を表示してください。", [
      [/String s="プログラミング";/, "String s に「プログラミング」を入れている"], [/System\.out\.println\(s\.length\(\)\);/, "length() で文字数を表示している"]],
      `String s = "プログラミング";\nSystem.out.println(s.length());`),
    W("String型の変数 answer に「はい」を入れて、中身が「はい」なら「了解」と表示する if文を書いてください。", [
      [/String answer="はい";/, "String answer に「はい」を入れている"], [/if\((answer\.equals\("はい"\)|"はい"\.equals\(answer\))\)/, "equals で比べている"], [/\)\{?System\.out\.println\("了解"\);/, "「了解」を表示している"]],
      `String answer = "はい";\nif (answer.equals("はい")) {\n    System.out.println("了解");\n}`),
    W("String型の変数 s に「2026-12」を入れて、substring を使って「2026」だけを表示してください。", [
      [/String s="2026-12";/, "String s に「2026-12」を入れている"], [/s\.substring\(0,4\)/, "0番から4番の手前までを切り出している"], [/System\.out\.println\(/, "表示している"]],
      `String s = "2026-12";\nSystem.out.println(s.substring(0, 4));`),
    W("String型の変数 a に \"15\"、b に \"20\" を入れて、整数に変えてから、足した答えを表示してください。", [
      [/String a="15"[;,]/, "a に \"15\" を入れている"], [/(String |,)b="20";/, "b に \"20\" を入れている"], [/Integer\.parseInt\(a\).*Integer\.parseInt\(b\)/, "parseInt で両方を整数に変えている"], [/System\.out\.println\(.*\+.*\);/, "足した答えを表示している"]],
      `String a = "15";\nString b = "20";\nint x = Integer.parseInt(a);\nint y = Integer.parseInt(b);\nSystem.out.println(x + y);`),
    W("String型の変数 s に「abc」を入れて、for文と charAt を使って、1文字ずつ1行に表示してください。", [
      [/String s="abc";/, "String s に「abc」を入れている"], [LOOP("int", "0", "<s\\.length\\(\\)|<3|<=2"), "0 から、長さより小さい間くり返している"], [/for\(int (\w+)=.*System\.out\.println\(s\.charAt\(\1\)\);/, "charAt で1文字ずつ表示している"]],
      `String s = "abc";\nfor (int i = 0; i < s.length(); i++) {\n    System.out.println(s.charAt(i));\n}`)
  ]
},

/* ================= 第8回 ================= */
{
  no: 8, title: "ArrayList と HashMap", about: "数を増やせるリストと、名前で引けるマップ",
  steps: [
    {
      video: { title: "ArrayList を作る", slides: [
        { h: "あとから増やせるリスト", code: `ArrayList<String> list = new ArrayList<>();
list.add("パン");
list.add("牛乳");
System.out.println(list.size());
System.out.println(list.get(0));`, out: "2\nパン", box: [["0番", "パン", "String"], ["1番", "牛乳", "String"]], say: [
          "第8回は、配列より便利な入れ物を2つ紹介します。まずは、[[ArrayList::アレイリスト]]です。",
          "h1> 山かっこの中に、入れるデータの型を書きます。配列と違って、最初に数を決めなくてもかまいません。",
          "h2-3 b2> [[add::アド]]で、うしろに追加します。",
          "h4 o1> 入っている数は、[[size::サイズ]]で調べます。",
          "h5 o2> 取り出すときは、角かっこではなく、[[get::ゲット]]に番号を渡します。" ] },
        { h: "最初に書く import", code: `import java.util.ArrayList;`, pts: ["ファイルの一番上に書く", "使いたい道具を読みこむ命令", "この教材の例では省略します"], say: [
          "[[ArrayList::アレイリスト]]を使うには、準備がいります。",
          "h1 p1> ファイルの一番上に、この1行を書きます。",
          "p2> [[import::インポート]]は、[[Java::ジャバ]]に用意されている道具を、使えるようにする命令です。",
          "p3> これがないと、コンパイルエラーになります。この先の例では、書いてあるものとして進めます。" ] } ] },
      quiz: C("ArrayList の0番のデータを取り出す書き方はどれですか？", "", ["list[0]", "list.get(0)", "list(0)", "list.add(0)"], 1, "[ ] は配列の書き方です。ArrayList では get を使います。")
    },
    {
      video: { title: "変更・削除と、くり返し", slides: [
        { h: "変更と削除", code: `ArrayList<String> list = new ArrayList<>();
list.add("赤");
list.add("青");
list.add("緑");
list.set(1, "白");
list.remove(0);
System.out.println(list);`, out: "[白, 緑]", say: [
          "h2-4> 赤、青、緑の順に、3つ入れました。",
          "h5> [[set::セット]]は、指定した番号の中身を入れかえます。青が白に変わります。",
          "h6> [[remove::リムーブ]]は、指定した番号を取り除きます。赤がなくなり、うしろのデータが前につまります。",
          "h7 o1> そのまま表示すると、中身が全部見られます。" ] },
        { h: "全部を順番に使う", code: `ArrayList<Integer> list = new ArrayList<>();
list.add(10);
list.add(20);
int sum = 0;
for (int n : list) {
  sum += n;
}
System.out.println(sum);`, out: "30", say: [
          "h1> 整数を入れるときは、[[int::イント]]ではなく、[[Integer::インテジャー]]と書く決まりです。",
          "h5> [[for::フォー]]のかっこの中に、コロンを使った書き方です。リストの中身が、1つずつエヌに入ります。拡張[[for::フォー]]文といい、配列にも使えます。",
          "h8 o1> 合計は30です。" ] } ] },
      quiz: T("整数を入れる ArrayList を作ります。空欄に入る型を入力してください。", `ArrayList<___> list = new ArrayList<>();
list.add(5);`, ["Integer"], "< > の中では、int の代わりに Integer と書きます。")
    },
    {
      video: { title: "HashMap で名前から引く", slides: [
        { h: "キーと値の組", code: `HashMap<String, Integer> price = new HashMap<>();
price.put("パン", 120);
price.put("牛乳", 90);
System.out.println(price.get("牛乳"));`, out: "90", box: [["パン", "120", "Integer"], ["牛乳", "90", "Integer"]], say: [
          "2つ目は、[[HashMap::ハッシュマップ]]です。番号ではなく、名前でデータを引ける、辞書のような入れ物です。",
          "h1> 山かっこの中には、引くときに使うキーの型と、中身の値の型を、順番に書きます。",
          "h2-3 b2> [[put::プット]]で、キーと値の組を入れます。",
          "h4 o1> [[get::ゲット]]にキーを渡すと、その値が返ってきます。牛乳は90円です。" ] },
        { h: "書きかえと確認", code: `HashMap<String, Integer> price = new HashMap<>();
price.put("パン", 120);
price.put("パン", 130);
System.out.println(price.get("パン"));
System.out.println(price.containsKey("お茶"));
System.out.println(price.get("お茶"));`, out: "130\nfalse\nnull", say: [
          "h2-3> 同じキーで、もう一度入れると、",
          "h4 o1> 新しい値に書きかわります。同じキーは1つしか入りません。",
          "h5 o2> [[containsKey::コンテインズキー]]は、そのキーがあるかを調べます。",
          "h6 o3> ないキーを引くと、[[null::ヌル]]が返ってきます。何もない、という意味です。" ] } ] },
      quiz: T("キー「数学」に 85 を入れます。空欄に入る英単語を入力してください。", `HashMap<String, Integer> score = new HashMap<>();
score.___("数学", 85);`, ["put"], "HashMap に入れるときは put です。")
    },
    {
      video: { title: "全部のキーを順番に使う", slides: [
        { h: "keySet でくり返す", code: `HashMap<String, Integer> score = new HashMap<>();
score.put("国語", 70);
score.put("数学", 90);
int sum = 0;
for (String key : score.keySet()) {
  sum += score.get(key);
}
System.out.println(sum);`, out: "160", say: [
          "[[HashMap::ハッシュマップ]]の中身を、全部使いたいときの書き方です。",
          "h5> [[keySet::キーセット]]で、すべてのキーが取り出せます。それを1つずつ、変数に入れます。",
          "h6> キーを使って、値を引いて、足していきます。",
          "h8 o1> 合計は160です。取り出される順番は、入れた順番とは限らないので注意しましょう。" ] },
        { h: "使い分け", pts: ["配列 … 数が決まっているとき", "ArrayList … 増えたり減ったりするとき", "HashMap … 名前で探したいとき"], say: [
          "最後に、使い分けをまとめます。",
          "p1> 数が決まっているなら、配列。",
          "p2> 増えたり減ったりするなら、[[ArrayList::アレイリスト]]。",
          "p3> 名前で探したいなら、[[HashMap::ハッシュマップ]]です。これで第8回の動画は終わりです。" ] } ] },
      quiz: C("商品名から値段をすぐに調べたいとき、向いているものはどれですか？", "", ["int の配列", "String 型の変数", "HashMap", "for文"], 2, "キー(商品名)から値(値段)を引けます。")
    }
  ],
  reportA: [
    C("配列と比べた ArrayList のよい点はどれですか？", "", ["必ず速い", "あとからデータを増やせる", "番号が1から始まる", "型を書かなくてよい"], 1, "最初に数を決めなくても使えます。"),
    T("ArrayList にデータを追加します。空欄に入る英単語を入力してください。", `ArrayList<String> list = new ArrayList<>();
list.___("パン");`, ["add"], "add でうしろに追加します。"),
    C("ArrayList に入っている数を調べる書き方はどれですか？", "", ["list.length", "list.length()", "list.count", "list.size()"], 3, "配列は length、文字列は length()、ArrayList は size() です。"),
    T("次のプログラムの実行結果を入力してください。", `ArrayList<String> list = new ArrayList<>();
list.add("犬");
list.add("猫");
System.out.println(list.get(1));`, ["猫"], "番号は 0 から始まります。"),
    C("import java.util.ArrayList; の意味はどれですか？", "", ["ArrayList を使えるようにする", "ArrayList を消す", "リストを表示する", "ファイルを保存する"], 0, "用意されている道具を読みこみます。"),
    C("次のプログラムの実行結果はどれですか？", `ArrayList<String> list = new ArrayList<>();
list.add("A");
list.add("B");
list.add("C");
list.remove(1);
System.out.println(list);`, ["[B, C]", "[A, B]", "[A, C]", "[A, B, C]"], 2, "1番の B がなくなります。"),
    T("1番のデータを「白」に入れかえます。空欄に入る英単語を入力してください。", `list.___(1, "白");`, ["set"], "set(番号, 新しい値) で入れかえます。"),
    C("整数を入れる ArrayList の書き方はどれですか？", "", ["ArrayList<int>", "ArrayList<Integer>", "ArrayList[int]", "ArrayList(Integer)"], 1, "< > の中では Integer と書きます。"),
    T("次のプログラムの実行結果を入力してください。", `ArrayList<Integer> list = new ArrayList<>();
list.add(5);
list.add(8);
int sum = 0;
for (int n : list) {
  sum += n;
}
System.out.println(sum);`, ["13"], "5 + 8 = 13 です。"),
    C("HashMap の説明として正しいものはどれですか？", "", ["キーと値を組にして入れる", "数字だけを入れる", "順番に番号がつく", "1つしかデータを入れられない"], 0, "キーを使って値を引きます。"),
    T("次のプログラムの実行結果を入力してください。", `HashMap<String, Integer> m = new HashMap<>();
m.put("春", 3);
m.put("夏", 6);
System.out.println(m.get("夏"));`, ["6"], "キー「夏」の値は 6 です。"),
    C("同じキーで2回 put するとどうなりますか？", "", ["2つとも残る", "エラーになる", "最初の値のまま", "新しい値に書きかわる"], 3, "同じキーは1つしか入りません。"),
    C("HashMap にないキーを get するとどうなりますか？", "", ["0 が返る", "null が返る", "\"\" が返る", "コンパイルエラーになる"], 1, "null は「何もない」という意味です。"),
    T("キーが入っているかを調べます。空欄に入る英単語を入力してください。", `if (m.___("秋")) {
  System.out.println("あります");
}`, ["containsKey"], "containsKey は true か false を返します。"),
    C("買い物リストのように、増えたり減ったりする一覧に向いているものはどれですか？", "", ["int 型の変数", "長さ3の配列", "ArrayList", "if文"], 2, "add と remove で自由に変えられます。")
  ],
  reportB: [
    W("String を入れる ArrayList の list を作り、「国語」「数学」を順番に追加して、入っている数を表示してください。(import は書かなくてかまいません)", [
      [/ArrayList<String>list=new ArrayList<(String)?>\(\);/, "ArrayList の list を作っている"], [/list\.add\("国語"\);list\.add\("数学"\);/, "2つを順番に追加している"], [/System\.out\.println\(list\.size\(\)\);/, "size() で数を表示している"]],
      `ArrayList<String> list = new ArrayList<>();\nlist.add("国語");\nlist.add("数学");\nSystem.out.println(list.size());`),
    W("整数を入れる ArrayList の list を作り、3 と 7 を追加して、0番のデータを表示してください。", [
      [/ArrayList<Integer>list=new ArrayList<(Integer)?>\(\);/, "Integer の ArrayList を作っている"], [/list\.add\(3\);list\.add\(7\);/, "3 と 7 を追加している"], [/System\.out\.println\(list\.get\(0\)\);/, "get(0) で取り出して表示している"]],
      `ArrayList<Integer> list = new ArrayList<>();\nlist.add(3);\nlist.add(7);\nSystem.out.println(list.get(0));`),
    W("String を入れる ArrayList の list に「赤」「青」を追加し、コロンを使った for文(拡張for文)で、全部を1行ずつ表示してください。", [
      [/ArrayList<String>list=new ArrayList<(String)?>\(\);/, "ArrayList の list を作っている"], [/list\.add\("赤"\);list\.add\("青"\);/, "2つを追加している"], [/for\((String|var) (\w+):list\)\{?System\.out\.println\(\2\);/, "拡張for文で全部を表示している"]],
      `ArrayList<String> list = new ArrayList<>();\nlist.add("赤");\nlist.add("青");\nfor (String s : list) {\n    System.out.println(s);\n}`),
    W("キーが String、値が Integer の HashMap の price を作り、「お茶」に 110 を入れて、「お茶」の値段を表示してください。", [
      [/HashMap<String,Integer>price=new HashMap<(String,Integer)?>\(\);/, "HashMap の price を作っている"], [/price\.put\("お茶",110\);/, "put で「お茶」に 110 を入れている"], [/System\.out\.println\(price\.get\("お茶"\)\);/, "get で取り出して表示している"]],
      `HashMap<String, Integer> price = new HashMap<>();\nprice.put("お茶", 110);\nSystem.out.println(price.get("お茶"));`),
    W("キーが String、値が Integer の HashMap の m を作り、「朝」に 1 を入れてください。そのあと、キー「夜」がなければ「ありません」と表示する if文を書いてください。", [
      [/HashMap<String,Integer>m=new HashMap<(String,Integer)?>\(\);/, "HashMap の m を作っている"], [/m\.put\("朝",1\);/, "put で「朝」に 1 を入れている"], [/if\((!m\.containsKey\("夜"\)|m\.containsKey\("夜"\)==false|m\.get\("夜"\)==null)\)/, "キー「夜」がないことを調べている"], [/\)\{?System\.out\.println\("ありません"\);/, "「ありません」を表示している"]],
      `HashMap<String, Integer> m = new HashMap<>();\nm.put("朝", 1);\nif (!m.containsKey("夜")) {\n    System.out.println("ありません");\n}`)
  ]
},

/* ================= 第9回 ================= */
{
  no: 9, title: "クラスとオブジェクト", about: "データと動きをまとめた、自分だけの型を作る",
  steps: [
    {
      video: { title: "クラスは設計図", slides: [
        { h: "データをまとめる", code: `class Student {
  String name;
  int grade;
}`, pts: ["クラス … 設計図", "オブジェクト … 設計図から作った実物", "フィールド … 持っているデータ"], say: [
          "第9回は、[[Java::ジャバ]]の中心となる考え方、クラスです。",
          "生徒1人には、名前や学年など、いくつものデータがあります。ばらばらの変数にせず、まとめて扱えると便利です。",
          "h1 p1> そのための設計図が、クラスです。",
          "p2> 設計図から作った実物を、オブジェクトといいます。",
          "h2-3 p3> 中に書いた変数は、フィールドと呼び、そのオブジェクトが持つデータになります。" ] },
        { h: "実物を作る", code: `class Student {
  String name;
  int grade;
}
Student s = new Student();
s.name = "佐藤";
s.grade = 2;
System.out.println(s.name);`, out: "佐藤", box: [["s.name", "佐藤", "String"], ["s.grade", "2", "int"]], say: [
          "h5> [[new::ニュー]]を使うと、設計図から実物が作れます。クラスの名前が、そのまま変数の型になります。",
          "h6 b1> 点をつけて、中のデータを使います。名前を入れて、",
          "h7 b2> 学年も入れます。",
          "h8 o1> 取り出すときも、同じように点を使います。" ] } ] },
      quiz: T("クラス Student から実物を作ります。空欄に入る英単語を入力してください。", `Student s = ___ Student();`, ["new"], "new で、設計図からオブジェクトを作ります。")
    },
    {
      video: { title: "動きも持たせる", slides: [
        { h: "クラスの中のメソッド", code: `class Student {
  String name;
  void greet() {
    System.out.println(name + "です");
  }
}
Student a = new Student();
a.name = "佐藤";
Student b = new Student();
b.name = "鈴木";
a.greet();
b.greet();`, out: "佐藤です\n鈴木です", say: [
          "クラスには、データだけでなく、動きも書けます。",
          "h3-5> [[greet::グリート]]というメソッドを作りました。自分のフィールドの、[[name::ネーム]]を使っています。ここには、[[static::スタティック]]をつけません。",
          "h7-10> 1つの設計図から、2人の生徒を作りました。",
          "h11 o1> 1人目に頼むと、佐藤です。",
          "h12 o2> 2人目に頼むと、鈴木です。それぞれが、自分のデータを持っているからです。" ] } ] },
      quiz: C("オブジェクト a のメソッド greet を呼び出す書き方はどれですか？", "", ["greet(a);", "a.greet();", "a->greet;", "new greet();"], 1, "オブジェクト.メソッド() の形です。")
    },
    {
      video: { title: "コンストラクター", slides: [
        { h: "作るときに値を渡す", code: `class Student {
  String name;
  int grade;
  Student(String name, int grade) {
    this.name = name;
    this.grade = grade;
  }
}
Student s = new Student("高橋", 3);
System.out.println(s.name + s.grade);`, out: "高橋3", say: [
          "作ってから1つずつ値を入れるのは、面倒ですし、入れ忘れも起きます。",
          "h4-7> そこで、コンストラクターを使います。クラスと同じ名前で、戻り値の型を書かない、特別なメソッドです。",
          "h5-6> [[this::ディス]]は、このオブジェクト自身、という意味です。左がフィールド、右が受け取った引数です。",
          "h9> [[new::ニュー]]のかっこに値を渡すと、コンストラクターが自動で呼ばれます。",
          "h10 o1> 1行で、名前と学年の入った生徒が作れました。" ] } ] },
      quiz: T("フィールドに引数の値を入れます。空欄に入る英単語を入力してください。", `class Dog {
  String name;
  Dog(String name) {
    ___.name = name;
  }
}`, ["this"], "this は「このオブジェクト自身」を表します。")
    },
    {
      video: { title: "データを守る private", slides: [
        { h: "勝手に変えられないようにする", code: `class Wallet {
  private int money = 0;
  void add(int n) {
    if (n > 0) {
      money += n;
    }
  }
  int getMoney() {
    return money;
  }
}
Wallet w = new Wallet();
w.add(500);
w.add(-300);
System.out.println(w.getMoney());`, out: "500", say: [
          "おさいふの中身を、だれでも好きな数に変えられたら困ります。",
          "h2> [[private::プライベート]]をつけると、クラスの外からは、直接さわれなくなります。",
          "h3-7> 代わりに、お金を足すメソッドを用意します。プラスの数だけを受けつけるように、中で調べています。",
          "h8-10> 中身を見るためのメソッドも作ります。",
          "h13-14> 500は足されますが、マイナス300は無視されます。",
          "h15 o1> だから、500のままです。",
          "データを守って、決まった方法でだけ使わせることを、カプセル化といいます。これで第9回の動画は終わりです。" ] } ] },
      quiz: C("フィールドに private をつけるとどうなりますか？", "", ["値を変えられなくなる", "必ず 0 になる", "クラスの外から直接さわれなくなる", "表示が速くなる"], 2, "クラスの中のメソッドからは使えます。")
    }
  ],
  reportA: [
    C("クラスを例えると何ですか？", "", ["設計図", "消しゴム", "くり返し", "番号"], 0, "設計図から作った実物がオブジェクトです。"),
    C("クラスから作った実物を何といいますか？", "", ["フィールド", "メソッド", "オブジェクト", "コンパイル"], 2, "new で作ります。"),
    C("クラスの中に書いた、データを入れる変数を何といいますか？", "", ["引数", "フィールド", "配列", "戻り値"], 1, "オブジェクトごとに、それぞれの値を持ちます。"),
    T("クラスを作ります。空欄に入る英単語を入力してください。", `___ Book {
  String title;
}`, ["class"], "class クラス名 { } の形です。"),
    C("オブジェクト b の title に値を入れる書き方はどれですか？", "", [`title.b = "本";`, `b(title) = "本";`, `Book.title("本");`, `b.title = "本";`], 3, "オブジェクト.フィールド の形です。"),
    T("次のプログラムの実行結果を入力してください。", `class Cat {
  int age;
}
Cat a = new Cat();
Cat b = new Cat();
a.age = 3;
b.age = 5;
System.out.println(a.age);`, ["3"], "a と b は別のオブジェクトなので、b を変えても a は変わりません。"),
    C("次のプログラムの実行結果はどれですか？", `class Counter {
  int n = 0;
  void up() {
    n++;
  }
}
Counter c = new Counter();
c.up();
c.up();
System.out.println(c.n);`, ["0", "1", "2", "エラーになる"], 2, "up を2回呼んだので、2 になります。"),
    C("コンストラクターの名前の決まりはどれですか？", "", ["クラスと同じ名前にする", "必ず main にする", "小文字で始める", "好きな名前でよい"], 0, "戻り値の型は書きません。"),
    C("コンストラクターはいつ呼ばれますか？", "", ["プログラムが終わるとき", "println を使ったとき", "エラーが起きたとき", "new でオブジェクトを作ったとき"], 3, "作るときの準備をする場所です。"),
    T("次のプログラムの実行結果を入力してください。", `class Item {
  int price;
  Item(int price) {
    this.price = price;
  }
}
Item i = new Item(120);
System.out.println(i.price * 2);`, ["240"], "price に 120 が入り、2倍で 240 です。"),
    C("this.name = name; の左側の this.name が表すものはどれですか？", "", ["受け取った引数", "オブジェクトのフィールド", "クラスの名前", "新しい変数"], 1, "右側の name が引数です。"),
    T("外から直接さわれないフィールドにします。空欄に入る英単語を入力してください。", `class Wallet {
  ___ int money = 0;
}`, ["private"], "private をつけると、クラスの中だけで使えます。"),
    C("private にしたデータを外から見たいときは、どうしますか？", "", ["もう一度 new する", "あきらめる", "値を返すメソッドを用意する", "名前を変える"], 2, "getMoney のようなメソッドを作ります。"),
    C("次のプログラムの実行結果はどれですか？", `class Dog {
  String name;
  Dog(String name) {
    this.name = name;
  }
  void bark() {
    System.out.println(name + "：ワン");
  }
}
Dog d = new Dog("ポチ");
d.bark();`, ["ポチ：ワン", "name：ワン", "ワン", "null：ワン"], 0, "コンストラクターで name に「ポチ」が入っています。"),
    C("データを守り、決まった方法でだけ使わせる考え方を何といいますか？", "", ["無限ループ", "カプセル化", "コンパイル", "オーバーロード"], 1, "まちがった値が入るのを防げます。")
  ],
  reportB: [
    W("String型の title と int型の price をフィールドに持つ、クラス Book を作ってください。", [
      [/class Book\{/, "クラス Book を作っている"], [/String title;/, "String title がある"], [/int price;/, "int price がある"]],
      `class Book {\n    String title;\n    int price;\n}`),
    W("int型のフィールド age を持つクラス Cat を作ってください。そのあと、new でオブジェクト c を作り、age に 2 を入れて、表示してください。", [
      [/class Cat\{.*int age\b/, "int age を持つクラス Cat を作っている"], [/Cat c=new Cat\(\);/, "new でオブジェクト c を作っている"], [/c\.age=2;/, "age に 2 を入れている"], [/System\.out\.println\(c\.age\);/, "age を表示している"]],
      `class Cat {\n    int age;\n}\nCat c = new Cat();\nc.age = 2;\nSystem.out.println(c.age);`),
    W("String型のフィールド name を持ち、「(name)です」と表示するメソッド greet を持つ、クラス Person を作ってください。", [
      [/class Person\{.*String name;/, "String name を持つクラス Person を作っている"], [/void greet\(\)\{/, "メソッド greet を作っている"], [/System\.out\.println\((this\.)?name\+"です"\);/, "name と「です」をつないで表示している"]],
      `class Person {\n    String name;\n    void greet() {\n        System.out.println(name + "です");\n    }\n}`),
    W("String型のフィールド name を持ち、コンストラクターで name を受け取って入れる、クラス Dog を作ってください。", [
      [/class Dog\{.*String name;/, "String name を持つクラス Dog を作っている"], [/[;{}]Dog\(String \w+\)\{/, "String を受け取るコンストラクターがある"], [/Dog\(String name\)\{this\.name=name;\}|Dog\(String (?!name\))(\w+)\)\{(this\.)?name=\1;\}/, "受け取った値を name に入れている"]],
      `class Dog {\n    String name;\n    Dog(String name) {\n        this.name = name;\n    }\n}`),
    W("private な int型のフィールド count(最初は 0)を持ち、count を1増やすメソッド up と、count を返すメソッド getCount を持つ、クラス Counter を作ってください。", [
      [/class Counter\{.*private int count(=0)?;/, "private な int count がある"], [/void up\(\)\{(this\.)?(count\+\+|\+\+count|count\+=1|count=count\+1);\}/, "up で count を1増やしている"], [/int getCount\(\)\{return (this\.)?count;\}/, "getCount で count を返している"]],
      `class Counter {\n    private int count = 0;\n    void up() {\n        count++;\n    }\n    int getCount() {\n        return count;\n    }\n}`)
  ]
},

/* ================= 第10回 ================= */
{
  no: 10, title: "エラーに強いプログラム", about: "例外の処理と、これまでの総まとめ",
  steps: [
    {
      video: { title: "2種類のエラー", slides: [
        { h: "いつ見つかるか", pts: ["コンパイルエラー … 動かす前に見つかる", "例外 … 動かしている途中で起きる"], say: [
          "いよいよ最後の、第10回です。エラーが起きても止まらないプログラムを目指しましょう。",
          "p1> セミコロンの書き忘れのように、動かす前に見つかるのが、コンパイルエラーです。",
          "p2> 動かしている途中で起きる問題を、例外といいます。例外が起きると、プログラムはそこで止まってしまいます。" ] },
        { h: "よくある例外", pts: ["0 で割った … ArithmeticException", "範囲の外の番号 … ArrayIndexOutOfBoundsException", "数字でない文字を変換 … NumberFormatException", "null を使った … NullPointerException"], say: [
          "よく出会う例外を見ておきましょう。名前は長いですが、読めば意味が分かります。",
          "p1> 0で割ったときは、計算の例外です。",
          "p2> 配列の番号が、範囲の外だったとき。",
          "p3> 数字ではない文字を、数に変えようとしたとき。",
          "p4> そして、何も入っていない[[null::ヌル]]を使おうとしたときです。",
          "エラーの文には、例外の名前と、起きた行の番号が出ます。あわてずに、まずそこを読みましょう。" ] } ] },
      quiz: C("プログラムを動かしている途中で起きる問題を何といいますか？", "", ["コンパイルエラー", "コメント", "例外", "オブジェクト"], 2, "例外が起きると、そのままではプログラムが止まります。")
    },
    {
      video: { title: "try と catch", slides: [
        { h: "起きたときの動きを決める", code: `try {
  int n = Integer.parseInt("三");
  System.out.println(n);
} catch (NumberFormatException e) {
  System.out.println("数字を入れてください");
}
System.out.println("続き");`, out: "数字を入れてください\n続き", say: [
          "例外が起きても止まらないようにするのが、[[try::トライ]]と[[catch::キャッチ]]です。",
          "h1-3> 例外が起きるかもしれない処理を、[[try::トライ]]で囲みます。",
          "h2> 漢字の三は、整数に変えられません。ここで例外が起きて、次の行は飛ばされます。",
          "h4-5 o1> 代わりに、[[catch::キャッチ]]の中が実行されます。かっこの中には、受け止めたい例外の名前を書きます。",
          "h7 o2> プログラムは止まらずに、続きが動きました。" ] },
        { h: "必ず実行する finally", code: `try {
  System.out.println(10 / 0);
} catch (ArithmeticException e) {
  System.out.println("0では割れません");
} finally {
  System.out.println("片づけ");
}`, out: "0では割れません\n片づけ", say: [
          "h2-4 o1> 0で割ると、計算の例外が起きるので、[[catch::キャッチ]]が受け止めます。",
          "h5-6 o2> [[finally::ファイナリー]]は、例外が起きても起きなくても、最後に必ず実行されます。",
          "使い終わったファイルを閉じるような、後片づけに使います。" ] } ] },
      quiz: T("例外を受け止めます。空欄に入る英単語を入力してください。", `try {
  System.out.println(5 / 0);
} ___ (ArithmeticException e) {
  System.out.println("計算できません");
}`, ["catch"], "try で囲んで、catch で受け止めます。")
    },
    {
      video: { title: "例外を起こさない工夫", slides: [
        { h: "先に確かめる", code: `int[] a = {10, 20, 30};
int i = 5;
if (i >= 0 && i < a.length) {
  System.out.println(a[i]);
} else {
  System.out.println("その番号はありません");
}`, out: "その番号はありません", say: [
          "何でも[[try::トライ]]で囲めばよい、というわけではありません。",
          "h3> 番号が範囲に入っているかどうかは、[[if::イフ]]で先に確かめられます。",
          "h6 o1> 5番はないので、例外を起こさずに、お知らせを出せました。",
          "先に確かめられるものは[[if::イフ]]で、やってみないと分からないものは[[try::トライ]]で、と考えましょう。" ] },
        { h: "自分で例外を起こす", code: `static void setAge(int age) {
  if (age < 0) {
    throw new IllegalArgumentException("年齢が変です");
  }
  System.out.println(age + "歳");
}
try {
  setAge(-5);
} catch (IllegalArgumentException e) {
  System.out.println(e.getMessage());
}`, out: "年齢が変です", say: [
          "自分で例外を起こすこともできます。",
          "h2-3> おかしな値が渡されたら、[[throw::スロー]]で例外を投げます。これで、まちがいにすぐ気づけます。",
          "h9-10 o1> [[getMessage::ゲットメッセージ]]を使うと、例外につけた説明の文を取り出せます。" ] } ] },
      quiz: C("配列の範囲の外をさわるのを防ぐ、よい方法はどれですか？", "", ["番号が範囲に入っているか、if で先に確かめる", "配列を使わない", "何回も実行してみる", "変数の名前を変える"], 0, "先に確かめられるものは、if で防ぎます。")
    },
    {
      video: { title: "総まとめ", slides: [
        { h: "全部を組み合わせる", code: `class Item {
  String name;
  int price;
  Item(String name, int price) {
    this.name = name;
    this.price = price;
  }
}
ArrayList<Item> cart = new ArrayList<>();
cart.add(new Item("パン", 120));
cart.add(new Item("牛乳", 90));
int total = 0;
for (Item i : cart) {
  total += i.price;
}
System.out.println("合計" + total + "円");`, out: "合計210円", say: [
          "これまでの内容を組み合わせて、買い物かごを作りました。",
          "h1-8> 商品のクラスには、名前と値段があります。",
          "h9-11> かごは、商品を入れる[[ArrayList::アレイリスト]]です。自分で作ったクラスも、入れることができます。",
          "h12-15> くり返しで、値段を合計します。",
          "h16 o1> 合計210円、と表示されました。" ] },
        { h: "10回のまとめ", pts: ["変数・計算・条件・くり返し", "配列・ArrayList・HashMap", "メソッドとクラス", "例外の処理"], say: [
          "10回で学んだことを振り返りましょう。",
          "p1> 変数、計算、条件、くり返し。",
          "p2> たくさんのデータを扱う方法。",
          "p3> 処理をまとめるメソッドと、データをまとめるクラス。",
          "p4> そして、エラーへの備えです。",
          "ここまで来れば、小さなアプリなら、自分で作り始められます。おつかれさまでした。" ] } ] },
      quiz: C("ArrayList<Item> に入れられるものはどれですか？", "", ["どんな値でも", "整数だけ", "文字列だけ", "クラス Item のオブジェクト"], 3, "< > の中に、自分で作ったクラスも書けます。")
    }
  ],
  reportA: [
    C("セミコロンの書き忘れは、いつ見つかりますか？", "", ["実行している途中", "コンパイルのとき", "プログラムが終わったあと", "見つからない"], 1, "動かす前に見つかるのがコンパイルエラーです。"),
    C("整数を 0 で割ったときに起きる例外はどれですか？", "", ["NumberFormatException", "NullPointerException", "ArithmeticException", "ArrayIndexOutOfBoundsException"], 2, "arithmetic は「計算」という意味です。"),
    C("NullPointerException が起きる原因はどれですか？", "", ["null のものを使おうとした", "0 で割った", "文字が長すぎた", "くり返しが多すぎた"], 0, "何も入っていないものに、点をつけて使おうとしたときに起きます。"),
    T("例外が起きるかもしれない処理を囲みます。空欄に入る英単語を入力してください。", `___ {
  int n = Integer.parseInt("abc");
} catch (NumberFormatException e) {
  System.out.println("変換できません");
}`, ["try"], "try は「やってみる」という意味です。"),
    C("次のプログラムの実行結果はどれですか？", `try {
  System.out.println("A");
  System.out.println(1 / 0);
  System.out.println("B");
} catch (ArithmeticException e) {
  System.out.println("C");
}`, ["A\nB\nC", "C", "A\nB", "A\nC"], 3, "例外が起きたところから、catch へ飛びます。"),
    C("例外が起きなかったとき、catch の中はどうなりますか？", "", ["必ず実行される", "実行されない", "2回実行される", "エラーになる"], 1, "例外を受け止めたときだけ実行されます。"),
    T("例外が起きても起きなくても、最後に必ず実行します。空欄に入る英単語を入力してください。", `try {
  System.out.println("作業");
} catch (Exception e) {
  System.out.println("失敗");
} ___ {
  System.out.println("片づけ");
}`, ["finally"], "後片づけに使います。"),
    C("次のプログラムの実行結果はどれですか？", `try {
  System.out.println("1");
} catch (Exception e) {
  System.out.println("2");
} finally {
  System.out.println("3");
}`, ["1\n2\n3", "1", "1\n3", "3"], 2, "例外は起きていないので、catch は飛ばされます。"),
    C("Integer.parseInt(\"12a\") で起きる例外はどれですか？", "", ["NumberFormatException", "ArithmeticException", "NullPointerException", "起きない"], 0, "数字ではない文字が混ざっています。"),
    C("エラーの文が出たとき、最初に見るとよいものはどれですか？", "", ["パソコンの時計", "ファイルの大きさ", "文字の色", "例外の名前と、起きた行の番号"], 3, "何が、どこで起きたかが分かります。"),
    T("自分で例外を起こします。空欄に入る英単語を入力してください。", `if (n < 0) {
  ___ new IllegalArgumentException("マイナスは使えません");
}`, ["throw"], "throw は「投げる」という意味です。"),
    C("次のプログラムの実行結果はどれですか？", `int[] a = {1, 2, 3};
int i = 3;
if (i < a.length) {
  System.out.println(a[i]);
} else {
  System.out.println("範囲外");
}`, ["3", "範囲外", "0", "例外で止まる"], 1, "3 < 3 は false なので、else が実行されます。"),
    T("例外につけた説明の文を取り出します。空欄に入る英単語を入力してください。", `try {
  throw new RuntimeException("失敗");
} catch (RuntimeException e) {
  System.out.println(e.___());
}`, ["getMessage"], "getMessage() で、説明の文が返ってきます。"),
    T("次のプログラムの実行結果を入力してください。", `ArrayList<Integer> list = new ArrayList<>();
list.add(4);
list.add(6);
int total = 0;
for (int n : list) {
  total += n * 2;
}
System.out.println(total);`, ["20"], "8 + 12 = 20 です。"),
    C("例外の処理について正しいものはどれですか？", "", ["すべての行を try で囲むのがよい", "catch の中は必ず空にする", "先に確かめられるものは if で防ぐ", "例外は起きても気にしなくてよい"], 2, "やってみないと分からないものに try を使います。")
  ],
  reportB: [
    W("try と catch を使って、10 / 0 を表示しようとし、ArithmeticException が起きたら「計算できません」と表示するプログラムを書いてください。", [
      [/try\{System\.out\.println\(10\/0\);\}/, "try の中で 10 / 0 を表示しようとしている"], [/catch\(ArithmeticException \w+\)\{/, "ArithmeticException を受け止めている"], [/catch\(.*\)\{System\.out\.println\("計算できません"\);\}/, "「計算できません」を表示している"]],
      `try {\n    System.out.println(10 / 0);\n} catch (ArithmeticException e) {\n    System.out.println("計算できません");\n}`),
    W("String型の変数 s に「abc」を入れて、整数に変えようとし、NumberFormatException が起きたら「数字ではありません」と表示するプログラムを書いてください。", [
      [/String s="abc";/, "String s に「abc」を入れている"], [/try\{.*Integer\.parseInt\(s\).*\}catch/, "try の中で parseInt を使っている"], [/catch\(NumberFormatException \w+\)\{System\.out\.println\("数字ではありません"\);\}/, "受け止めて「数字ではありません」を表示している"]],
      `String s = "abc";\ntry {\n    int n = Integer.parseInt(s);\n    System.out.println(n);\n} catch (NumberFormatException e) {\n    System.out.println("数字ではありません");\n}`),
    W("int型の配列 a に 1、2、3 を入れて作り、int型の変数 i に 7 を入れてください。i が範囲の中なら a[i] を表示し、そうでなければ「範囲外」と表示する if文を書いてください。", [
      [/int\[\]a=(new int\[\])?\{1,2,3\};/, "配列 a を作っている"], [/int i=7;/, "int i に 7 を入れている"], [/if\((i>=0&&)?i<a\.length(&&i>=0)?\)\{?System\.out\.println\(a\[i\]\);/, "範囲の中なら a[i] を表示している"], [/else\{?System\.out\.println\("範囲外"\);/, "else で「範囲外」を表示している"]],
      `int[] a = {1, 2, 3};\nint i = 7;\nif (i >= 0 && i < a.length) {\n    System.out.println(a[i]);\n} else {\n    System.out.println("範囲外");\n}`),
    W("int型の引数 n を受け取り、n が 0 より小さければ IllegalArgumentException を投げ、そうでなければ n を表示するメソッド check を作ってください。(例外の説明文は自由、呼び出しはなくてもかまいません)", [
      [/static void check\(int n\)\{/, "int n を受け取る check を作っている"], [/if\((n<0|0>n)\)\{?throw new IllegalArgumentException\(.*?\);/, "0 より小さければ throw で例外を投げている"], [/System\.out\.println\(n\);/, "n を表示している"]],
      `static void check(int n) {\n    if (n < 0) {\n        throw new IllegalArgumentException("マイナスは使えません");\n    }\n    System.out.println(n);\n}`),
    W("総まとめです。int型のフィールド price を持ち、コンストラクターで price を受け取るクラス Item を作ってください。そのあと、Item を入れる ArrayList の cart を作り、120 と 90 の Item を追加して、price の合計を total に入れて表示してください。", [
      [/class Item\{.*int price;.*Item\(int \w+\)\{/, "コンストラクターのあるクラス Item を作っている"], [/ArrayList<Item>cart=new ArrayList<(Item)?>\(\);/, "ArrayList の cart を作っている"], [/cart\.add\(new Item\(120\)\);cart\.add\(new Item\(90\)\);/, "120 と 90 の Item を追加している"], [/for\((Item|var) (\w+):cart\)\{?(total\+=\2\.price|total=total\+\2\.price);/, "くり返しで price を total に足している"], [/System\.out\.println\(total\);/, "total を表示している"]],
      `class Item {\n    int price;\n    Item(int price) {\n        this.price = price;\n    }\n}\nArrayList<Item> cart = new ArrayList<>();\ncart.add(new Item(120));\ncart.add(new Item(90));\nint total = 0;\nfor (Item i : cart) {\n    total += i.price;\n}\nSystem.out.println(total);`)
  ]
}
);
