/* UniStudy — 앱 컨트롤러 */
var App = (function () {
  var root;
  var state = { mbtiAnswers: {}, learningAnswers: {} };
  var MBTI_TOTAL = MBTI_QUESTIONS.length;
  var LEARN_TOTAL = LEARNING_QUESTIONS.length;

  function el() { return root; }
  function scrollTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }

  /* ── 홈 ── */
  function renderHome() {
    var progress = Storage.getProgress();
    var result = Storage.getResult();

    var resumeHtml = "";
    if (progress) {
      var info;
      if (progress.phase === "mbti") {
        info = Object.keys(progress.mbtiAnswers || {}).length + " / " + MBTI_TOTAL + " 문항 완료";
      } else {
        info = "MBTI 완료 · 학습습관 " + Object.keys(progress.learningAnswers || {}).length + " / " + LEARN_TOTAL;
      }
      resumeHtml = ''
        + '<div class="resume-card">'
        +   '<div class="resume-title">이전에 진행하던 검사가 있습니다</div>'
        +   '<div class="resume-info">' + info + '</div>'
        +   '<div class="resume-btns">'
        +     '<button class="btn-primary" id="resumeBtn">이어서 검사하기</button>'
        +     '<button class="btn-ghost" id="restartFreshBtn">처음부터 다시하기</button>'
        +   '</div>'
        + '</div>';
    } else if (result) {
      resumeHtml = ''
        + '<div class="resume-card">'
        +   '<div class="resume-title">지난 검사 결과가 있습니다</div>'
        +   '<div class="resume-info">' + result.type + ' · ' + (TYPE_PROFILES[result.type] ? TYPE_PROFILES[result.type].learningName : "") + '</div>'
        +   '<div class="resume-btns">'
        +     '<button class="btn-primary" id="viewResultBtn">지난 결과 보기</button>'
        +     '<button class="btn-ghost" id="newTestBtn">새로 검사하기</button>'
        +   '</div>'
        + '</div>';
    }

    root.innerHTML = ''
      + '<div class="home">'
      +   '<div class="brand">UniStudy</div>'
      +   '<h1 class="home-title">나에게 맞는 공부법은<br>따로 있을까요?</h1>'
      +   '<p class="home-sub">MBTI와 학습 습관을 분석해<br>당신에게 맞는 공부 전략을 추천합니다.</p>'
      +   (resumeHtml ? resumeHtml : '<button class="btn-primary btn-cta" id="startBtn">내 학습 유형 알아보기</button>')
      +   '<div class="home-meta">약 10분 소요 · 50문항 · 회원가입 없음</div>'
      + '</div>';

    bind("startBtn", goIntro);
    bind("resumeBtn", resumeTest);
    bind("restartFreshBtn", function () { Storage.clearProgress(); goIntro(); });
    bind("viewResultBtn", function () { showResult(Storage.getResult()); });
    bind("newTestBtn", function () { Storage.clearAll(); goIntro(); });
    scrollTop();
  }

  /* ── 검사 안내 (Q32-B) ── */
  function goIntro() {
    state.mbtiAnswers = {};
    state.learningAnswers = {};
    root.innerHTML = ''
      + '<div class="intro">'
      +   '<h2 class="intro-h">검사 안내</h2>'
      +   '<div class="card soft-card intro-card">'
      +     '<p>이 검사는 MBTI의 4가지 선호 지표를 참고하여<br>자신의 학습 성향을 알아보기 위한 검사입니다.</p>'
      +     '<p class="muted">정답은 없습니다. 평소 자신의 모습을 기준으로 답해주세요.</p>'
      +     '<ul class="info-list">'
      +       '<li>MBTI 40문항 + 학습습관 10문항</li>'
      +       '<li>약 8~10분 소요</li>'
      +       '<li>5점 척도로 응답</li>'
      +       '<li>중간에 나가도 진행상황이 저장됩니다</li>'
      +     '</ul>'
      +   '</div>'
      +   '<p class="disclaimer">본 검사는 재미와 자기이해를 위한 참고용이며, 공식 MBTI 검사가 아닙니다.</p>'
      +   '<button class="btn-primary btn-cta" id="beginBtn">검사 시작</button>'
      +   '<button class="btn-ghost" id="backHomeBtn">홈으로</button>'
      + '</div>';
    bind("beginBtn", function () { startMbti(0); });
    bind("backHomeBtn", renderHome);
    scrollTop();
  }

  /* ── MBTI 검사 ── */
  function startMbti(index) {
    root.innerHTML = '<div class="test-screen"><div class="test-host" id="testHost"></div></div>';
    var runner = new TestRunner({
      container: document.getElementById("testHost"),
      questions: MBTI_QUESTIONS,
      answers: state.mbtiAnswers,
      index: index,
      label: "질문",
      onProgress: function (i, answers) {
        state.mbtiAnswers = answers;
        Storage.saveProgress({
          phase: "mbti", currentIndex: i,
          mbtiAnswers: state.mbtiAnswers, learningAnswers: state.learningAnswers
        });
      },
      onComplete: function () { interstitial(); }
    });
    runner.start();
    scrollTop();
  }

  /* ── MBTI → 학습습관 전환 화면 ── */
  function interstitial() {
    root.innerHTML = ''
      + '<div class="intro">'
      +   '<div class="inter-badge">✓</div>'
      +   '<h2 class="intro-h">MBTI 검사 완료</h2>'
      +   '<p class="home-sub">이제 학습 습관 10문항으로<br>더 정확한 공부법을 찾아드릴게요.</p>'
      +   '<button class="btn-primary btn-cta" id="learnBtn">계속하기</button>'
      + '</div>';
    bind("learnBtn", function () { startLearning(0); });
    scrollTop();
  }

  /* ── 학습습관 검사 ── */
  function startLearning(index) {
    root.innerHTML = '<div class="test-screen"><div class="test-host" id="testHost"></div></div>';
    var runner = new TestRunner({
      container: document.getElementById("testHost"),
      questions: LEARNING_QUESTIONS,
      answers: state.learningAnswers,
      index: index,
      label: "학습습관",
      onProgress: function (i, answers) {
        state.learningAnswers = answers;
        Storage.saveProgress({
          phase: "learning", currentIndex: i,
          mbtiAnswers: state.mbtiAnswers, learningAnswers: state.learningAnswers
        });
      },
      onComplete: function () { runAnalysis(); }
    });
    runner.start();
    scrollTop();
  }

  /* ── 이어하기 ── */
  function resumeTest() {
    var p = Storage.getProgress();
    if (!p) { goIntro(); return; }
    state.mbtiAnswers = p.mbtiAnswers || {};
    state.learningAnswers = p.learningAnswers || {};
    if (p.phase === "learning") {
      var li = Math.min(Object.keys(state.learningAnswers).length, LEARN_TOTAL - 1);
      startLearning(li);
    } else {
      var mi = Math.min(Object.keys(state.mbtiAnswers).length, MBTI_TOTAL - 1);
      startMbti(mi);
    }
  }

  /* ── 분석 애니메이션 (Q38-B) ── */
  function runAnalysis() {
    var steps = ["MBTI 성향 분석", "학습 습관 분석", "공부 전략 매칭", "개인화 완료"];
    var html = ''
      + '<div class="analysis">'
      +   '<div class="spinner"></div>'
      +   '<h2 class="analysis-h">당신의 학습 성향을 분석하는 중…</h2>'
      +   '<ul class="analysis-steps">';
    steps.forEach(function (s, i) {
      html += '<li id="step' + i + '"><span class="dot"></span>' + s + '</li>';
    });
    html += '</ul></div>';
    root.innerHTML = html;
    scrollTop();

    var i = 0;
    var timer = setInterval(function () {
      var li = document.getElementById("step" + i);
      if (li) li.classList.add("done");
      i++;
      if (i >= steps.length) {
        clearInterval(timer);
        setTimeout(finishToResult, 500);
      }
    }, 450);
  }

  function finishToResult() {
    var mbti = Scoring.computeMBTI(state.mbtiAnswers);
    var learningProfile = Scoring.computeLearning(state.learningAnswers);
    var result = { type: mbti.type, dimensions: mbti.dimensions, learningProfile: learningProfile };
    Storage.saveResult(result);
    Storage.clearProgress();
    showResult(result);
  }

  function showResult(result) {
    if (!result) { renderHome(); return; }
    ResultView.render(root, result, {
      onRestart: function () {
        Storage.clearAll();
        state.mbtiAnswers = {};
        state.learningAnswers = {};
        goIntro();
      }
    });
    scrollTop();
  }

  /* util */
  function bind(id, fn) {
    var e = document.getElementById(id);
    if (e && fn) e.addEventListener("click", fn);
  }

  function init() {
    root = document.getElementById("app");
    renderHome();
  }

  return { init: init };
})();

document.addEventListener("DOMContentLoaded", App.init);
