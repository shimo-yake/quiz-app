// =========================================
// 設定
// =========================================

// 1回のクイズで出題する問題数（この数字を変えると出題数が変わる）
const QUESTION_COUNT = 5;

// =========================================
// 問題データ（全20問）
// 1問ごとに次の4つの情報を持つ
//   question    : 問題文
//   choices     : 4つの選択肢
//   answer      : 正解の選択肢の番号（0から数える。0 = 1番目、1 = 2番目…）
//   explanation : 回答後に表示する解説
// =========================================
const questions = [
  {
    question: "神社の入口に立ち、神域と俗世を分ける境界とされる門は何？",
    choices: ["山門", "鳥居", "楼門", "灯籠"],
    answer: 1,
    explanation: "鳥居は神社の入口に建てられ、ここから先が神域であることを示します。"
  },
  {
    question: "一般的な神社参拝の作法「二礼◯拍手一礼」。◯に入る拍手の回数は？",
    choices: ["1回", "2回", "3回", "4回"],
    answer: 1,
    explanation: "一般的には「二礼二拍手一礼」です。なお、出雲大社など四拍手の神社もあります。"
  },
  {
    question: "参拝の前に手や口を清めるための、神社や寺院にある施設は？",
    choices: ["鐘楼", "宝物殿", "手水舎", "神楽殿"],
    answer: 2,
    explanation: "手水舎（てみずや・ちょうずや）で手と口を清めてから参拝します。"
  },
  {
    question: "お寺で、本尊（信仰の中心となる仏像）を安置している建物を一般に何と呼ぶ？",
    choices: ["本堂", "拝殿", "社務所", "絵馬殿"],
    answer: 0,
    explanation: "本尊を安置する建物は本堂と呼ばれます。宗派や寺院によっては金堂とも呼ばれます。拝殿は神社の建物です。"
  },
  {
    question: "奈良・東大寺の「奈良の大仏」として知られる仏様の名前は？",
    choices: ["阿弥陀如来", "薬師如来", "大日如来", "盧舎那仏"],
    answer: 3,
    explanation: "東大寺の大仏は盧舎那仏（るしゃなぶつ）で、奈良時代に聖武天皇の発願で造られました。"
  },
  {
    question: "神社の参道や社殿の前に置かれ、魔除けとされる一対の獣の像は？",
    choices: ["狛犬", "仁王像", "招き猫", "風神雷神"],
    answer: 0,
    explanation: "狛犬は神社を守る一対の像で、口を開けた「阿形」と閉じた「吽形」で対になっています。"
  },
  {
    question: "お寺の山門（仁王門）の両脇に立ち、寺を守る一対の像は？",
    choices: ["狛犬", "金剛力士像", "大黒天像", "七福神像"],
    answer: 1,
    explanation: "金剛力士像は「仁王」とも呼ばれ、東大寺南大門の像が特に有名です。"
  },
  {
    question: "稲荷神社で、神様の使い（神使）とされる動物は？",
    choices: ["鹿", "狐", "猿", "鳩"],
    answer: 1,
    explanation: "稲荷神社では狐が神使とされ、境内には狐の像が多く見られます。鳩は八幡様の使いです。"
  },
  {
    question: "京都の伏見稲荷大社で有名な、朱色の鳥居がずらりと連なる光景を何と呼ぶ？",
    choices: ["百本鳥居", "千本鳥居", "万本鳥居", "八十八鳥居"],
    answer: 1,
    explanation: "伏見稲荷大社の「千本鳥居」は、参拝者が奉納した鳥居が連なってできたものです。"
  },
  {
    question: "神社で神様に仕え、祭事や祈祷を行う人を一般に何と呼ぶ？",
    choices: ["住職", "神主", "僧侶", "牧師"],
    answer: 1,
    explanation: "神社で奉仕する人は神主（神職）と呼ばれます。住職や僧侶はお寺の人です。"
  },
  {
    question: "大晦日の夜にお寺でつかれる「除夜の鐘」は、一般に何回つかれる？",
    choices: ["88回", "100回", "108回", "365回"],
    answer: 2,
    explanation: "除夜の鐘は一般に108回つかれます。108は人の煩悩の数とされています。"
  },
  {
    question: "広島県の宮島にあり、海の中に立つ大鳥居で有名な神社は？",
    choices: ["出雲大社", "厳島神社", "住吉大社", "宗像大社"],
    answer: 1,
    explanation: "厳島神社は海上の大鳥居と社殿で知られ、世界遺産にも登録されています。"
  },
  {
    question: "京都の「金閣寺」の正式名称は？",
    choices: ["慈照寺", "鹿苑寺", "龍安寺", "南禅寺"],
    answer: 1,
    explanation: "金閣寺の正式名称は鹿苑寺です。慈照寺は銀閣寺の正式名称です。"
  },
  {
    question: "「清水の舞台から飛び降りる」ということわざで知られる清水寺がある都道府県は？",
    choices: ["奈良県", "京都府", "大阪府", "滋賀県"],
    answer: 1,
    explanation: "清水寺は京都府京都市東山区にあり、本堂の「清水の舞台」が有名です。"
  },
  {
    question: "伊勢神宮で、およそ20年ごとに社殿を新しく建て替えて神様を移す行事は？",
    choices: ["式年遷宮", "大嘗祭", "御開帳", "遷都"],
    answer: 0,
    explanation: "式年遷宮は約1300年前から続く行事で、20年ごとに社殿や装束が新しくされます。"
  },
  {
    question: "現存する世界最古の木造建築群として知られる、奈良県の寺院は？",
    choices: ["東大寺", "興福寺", "法隆寺", "薬師寺"],
    answer: 2,
    explanation: "法隆寺は聖徳太子ゆかりの寺で、1993年に日本初の世界遺産の一つとして登録されました。"
  },
  {
    question: "願い事を書いて神社や寺に奉納する、絵が描かれた木の板は？",
    choices: ["御札", "絵馬", "破魔矢", "おみくじ"],
    answer: 1,
    explanation: "絵馬は、昔は本物の馬を奉納していた代わりに、馬の絵を描いた板を納めたのが始まりとされます。"
  },
  {
    question: "神社やお寺で参拝の証としていただける、墨書きと印が押されたものは？",
    choices: ["御朱印", "御守", "絵馬", "御札"],
    answer: 0,
    explanation: "御朱印は寺社名や参拝日が墨で書かれ、朱色の印が押されたもので、御朱印帳に集める人も多いです。"
  },
  {
    question: "全国の天満宮で「学問の神様」として祀られている人物は？",
    choices: ["聖徳太子", "菅原道真", "徳川家康", "平将門"],
    answer: 1,
    explanation: "菅原道真は平安時代の学者・政治家で、太宰府天満宮や北野天満宮などに祀られています。"
  },
  {
    question: "栃木県の日光東照宮に祀られている人物は？",
    choices: ["織田信長", "豊臣秀吉", "徳川家康", "源頼朝"],
    answer: 2,
    explanation: "日光東照宮は徳川家康を「東照大権現」として祀る神社です。"
  }
];

// =========================================
// 画面の部品を取得する
// index.html の id を使って、書き換えたい場所をJavaScriptから操作できるようにする
// =========================================
const quizScreen = document.getElementById("quiz-screen");             // 出題画面
const resultScreen = document.getElementById("result-screen");         // 結果画面
const progressEl = document.getElementById("progress");                // 「第◯問 / 全◯問」
const questionEl = document.getElementById("question");                // 問題文
const choicesEl = document.getElementById("choices");                  // 選択肢ボタンを入れる場所
const feedbackEl = document.getElementById("feedback");                // フィードバック欄
const feedbackResultEl = document.getElementById("feedback-result");   // 「〇 正解！」などの文字
const feedbackExplanationEl = document.getElementById("feedback-explanation"); // 解説文
const nextButton = document.getElementById("next-button");             // 「次の問題へ」ボタン
const scoreEl = document.getElementById("score");                      // 「5問中 ◯問正解」
const resultMessageEl = document.getElementById("result-message");     // 結果のひとこと
const retryButton = document.getElementById("retry-button");           // 「もう一度挑戦する」ボタン

// =========================================
// クイズの進行状況を記録する変数
// =========================================
let quizQuestions = []; // 今回出題する5問（20問の中からランダムに選んだもの）
let currentIndex = 0;   // 今何問目か（0から数える。0 = 1問目）
let score = 0;          // 正解した数

// =========================================
// 配列をシャッフルする関数
// 元の配列はそのままにして、順番をバラバラにした新しい配列を返す
// （フィッシャー–イェーツ法：偏りなく混ぜられる定番の方法）
// =========================================
function shuffle(array) {
  const result = [...array]; // 元の配列をコピーする
  // 後ろから順に、ランダムに選んだ位置の要素と入れ替えていく
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // 0〜i のどれかをランダムに選ぶ
    [result[i], result[j]] = [result[j], result[i]]; // i番目とj番目を入れ替える
  }
  return result;
}

// =========================================
// 問題を表示する関数
// 今の問題（currentIndex番目）の問題文と選択肢を画面に出す
// =========================================
function showQuestion() {
  const q = quizQuestions[currentIndex]; // 今の問題を取り出す

  // 問題番号と問題文を表示する
  progressEl.textContent = `第${currentIndex + 1}問 / 全${quizQuestions.length}問`;
  questionEl.textContent = q.question;

  // 前の問題の表示を片付ける
  choicesEl.innerHTML = "";          // 前の選択肢ボタンを消す
  feedbackEl.hidden = true;          // フィードバック欄を隠す
  feedbackEl.className = "feedback"; // 正解・不正解の色分けクラスを外す
  nextButton.hidden = true;          // 「次の問題へ」ボタンを隠す（回答するまで押せない）

  // 選択肢の数だけボタンを作って並べる
  q.choices.forEach((choice, index) => {
    const button = document.createElement("button"); // 新しいボタンを作る
    button.type = "button";
    button.className = "choice-button";              // 見た目用のクラス（style.css）
    button.textContent = choice;                     // ボタンに選択肢の文字を入れる
    // ボタンが押されたら、何番目の選択肢かを渡して判定する
    button.addEventListener("click", () => selectAnswer(index));
    choicesEl.appendChild(button);                   // 画面に追加する
  });
}

// =========================================
// 回答を判定する関数
// 選択肢が押されたときに呼ばれ、正解・不正解を判定してフィードバックを表示する
// selectedIndex：押された選択肢の番号
// =========================================
function selectAnswer(selectedIndex) {
  const q = quizQuestions[currentIndex];
  const buttons = choicesEl.querySelectorAll(".choice-button"); // 4つの選択肢ボタン
  const isCorrect = selectedIndex === q.answer;                 // 正解ならtrue

  // すべてのボタンを押せなくして、正解と選んだ不正解に色をつける
  buttons.forEach((button, index) => {
    button.disabled = true; // 2回以上答えられないようにする
    if (index === q.answer) {
      button.classList.add("correct"); // 正解の選択肢を緑にする
    } else if (index === selectedIndex) {
      button.classList.add("wrong");   // 選んだ不正解の選択肢を赤にする
    }
  });

  // 正解・不正解のメッセージを表示する
  if (isCorrect) {
    score++; // 正解なので点数を1増やす
    feedbackResultEl.textContent = "〇 正解！";
    feedbackEl.classList.add("is-correct");
  } else {
    // 不正解のときは、正しい答えも一緒に表示する
    feedbackResultEl.textContent = `✕ 不正解… 正解は「${q.choices[q.answer]}」`;
    feedbackEl.classList.add("is-wrong");
  }
  feedbackExplanationEl.textContent = q.explanation; // 解説を表示する
  feedbackEl.hidden = false;                         // フィードバック欄を見せる

  // 最後の問題ならボタンの文字を「結果を見る」にする
  const isLast = currentIndex === quizQuestions.length - 1;
  nextButton.textContent = isLast ? "結果を見る" : "次の問題へ";
  nextButton.hidden = false; // ボタンを表示する
}

// =========================================
// 次へ進む関数
// 「次の問題へ」ボタンが押されたときに呼ばれる
// まだ問題が残っていれば次の問題を、全部終わっていれば結果を表示する
// =========================================
function goNext() {
  currentIndex++; // 問題番号を1つ進める
  if (currentIndex < quizQuestions.length) {
    showQuestion(); // 次の問題を表示する
  } else {
    showResult();   // 全問終わったので結果を表示する
  }
}

// =========================================
// 結果を表示する関数
// 出題画面を隠して結果画面に切り替え、スコアとメッセージを出す
// =========================================
function showResult() {
  quizScreen.hidden = true;    // 出題画面を隠す
  resultScreen.hidden = false; // 結果画面を見せる
  scoreEl.textContent = `${quizQuestions.length}問中 ${score}問正解`;

  // 点数に応じてメッセージを変える
  if (score === quizQuestions.length) {
    resultMessageEl.textContent = "全問正解！見事な知識です。";   // 全問正解
  } else if (score >= 3) {
    resultMessageEl.textContent = "よくできました。";             // 3問以上正解
  } else {
    resultMessageEl.textContent = "もう一度挑戦してみましょう。"; // 2問以下
  }
}

// =========================================
// クイズを開始する関数
// ページを開いたときと「もう一度挑戦する」を押したときに呼ばれる
// 20問をシャッフルして先頭の5問を選び、点数などをリセットして1問目を表示する
// =========================================
function startQuiz() {
  quizQuestions = shuffle(questions).slice(0, QUESTION_COUNT); // ランダムに5問を選ぶ
  currentIndex = 0;            // 1問目から始める
  score = 0;                   // 点数を0に戻す
  resultScreen.hidden = true;  // 結果画面を隠す
  quizScreen.hidden = false;   // 出題画面を見せる
  showQuestion();              // 1問目を表示する
}

// =========================================
// ボタンが押されたときの動きを登録する
// =========================================
nextButton.addEventListener("click", goNext);     // 「次の問題へ」→ 次へ進む
retryButton.addEventListener("click", startQuiz); // 「もう一度挑戦する」→ 最初から

// ページを開いたらすぐにクイズを始める
startQuiz();
