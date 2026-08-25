/* UniStudy — 결과 화면 (Q39-C, Q40-B, Q41-D, Q42-B, Q43-C, Q44-A, Q45-B) */
var ResultView = (function () {
  var TABS = [
    { key: "type",    label: "나의 유형", icon: "🧠" },
    { key: "공부법",   label: "공부법",   icon: "📚" },
    { key: "시험",     label: "시험",     icon: "📝" },
    { key: "과제",     label: "과제",     icon: "📄" },
    { key: "팀플",     label: "팀플",     icon: "👥" },
    { key: "복습",     label: "복습",     icon: "🔄" },
    { key: "시간관리", label: "시간관리", icon: "⏰" },
    { key: "subject",  label: "과목별",   icon: "📖" }
  ];

  function esc(s) { return String(s); }

  function dimBlock(letter, dim) {
    var domFirst = dim.dominant === dim.first;
    var interp = Scoring.dimensionInterpretation(dim);
    return ''
      + '<div class="dim-block">'
      +   '<div class="dim-interp">' + interp + '</div>'
      +   '<div class="dim-row ' + (domFirst ? "is-dom" : "") + '">'
      +     '<span class="dim-label">' + dim.first + '</span>'
      +     '<div class="bar"><div class="bar-fill" data-w="' + dim.firstPct + '"></div></div>'
      +     '<span class="dim-val">' + dim.firstPct + '%</span>'
      +   '</div>'
      +   '<div class="dim-row ' + (!domFirst ? "is-dom" : "") + '">'
      +     '<span class="dim-label">' + dim.second + '</span>'
      +     '<div class="bar"><div class="bar-fill soft" data-w="' + dim.secondPct + '"></div></div>'
      +     '<span class="dim-val">' + dim.secondPct + '%</span>'
      +   '</div>'
      + '</div>';
  }

  function typePanel(result) {
    var p = TYPE_PROFILES[result.type] || { profile: [], tagline: "" };
    var html = '<div class="panel-inner">';

    // 학습 프로필
    html += '<div class="card soft-card"><h3 class="card-h">학습 프로필</h3><ul class="bullet">';
    p.profile.forEach(function (b) { html += '<li>' + b + '</li>'; });
    html += '</ul></div>';

    // 4지표 막대그래프 + 해석
    html += '<div class="card soft-card"><h3 class="card-h">MBTI 4개 지표</h3>';
    ["EI", "SN", "TF", "JP"].forEach(function (k) {
      html += dimBlock(k, result.dimensions[k]);
    });
    html += '</div>';

    // 학습습관 성향 (Q42-B)
    html += '<div class="card soft-card"><h3 class="card-h">📊 나의 학습 성향</h3><div class="lp-list">';
    LEARNING_AXES.forEach(function (axis) {
      var pct = result.learningProfile[axis.key];
      html += ''
        + '<div class="lp-row">'
        +   '<span class="lp-label">' + axis.label + '</span>'
        +   '<div class="bar"><div class="bar-fill" data-w="' + pct + '"></div></div>'
        +   '<span class="lp-level">' + Scoring.levelLabel(pct) + '</span>'
        + '</div>';
    });
    html += '</div></div>';

    html += '</div>';
    return html;
  }

  function strategyPanel(list, heading) {
    var html = '<div class="panel-inner">';
    if (heading) html += '<p class="panel-lead">' + heading + '</p>';
    html += '<div class="card-grid">';
    (list || []).forEach(function (s) {
      html += ''
        + '<div class="card strat-card">'
        +   '<div class="strat-icon">' + s.icon + '</div>'
        +   '<h4 class="strat-title">' + s.title + '</h4>'
        +   '<p class="strat-body">' + s.body + '</p>'
        + '</div>';
    });
    html += '</div></div>';
    return html;
  }

  function subjectPanel() {
    var subs = Recommender.buildSubjects();
    var chips = '<div class="chip-row">';
    subs.forEach(function (s, i) {
      chips += '<button class="chip' + (i === 0 ? " active" : "") + '" data-i="' + i + '">'
             + s.icon + ' ' + s.key + '</button>';
    });
    chips += '</div>';
    var body = '<div class="subject-body" id="subjectBody"></div>';
    return '<div class="panel-inner">' + chips + body + '</div>';
  }

  function renderSubjectContent(container, i) {
    var s = Recommender.buildSubjects()[i];
    var html = ''
      + '<div class="card soft-card">'
      +   '<div class="subject-head">' + s.icon + ' ' + s.key
      +     '<span class="subject-sub">' + s.subjects + '</span></div>'
      +   '<ul class="check-list">';
    s.tips.forEach(function (t) { html += '<li>' + t + '</li>'; });
    html += '</ul></div>';
    container.innerHTML = html;
  }

  function animateBars(scope) {
    var fills = scope.querySelectorAll(".bar-fill");
    fills.forEach(function (f) {
      f.style.width = "0%";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { f.style.width = (f.getAttribute("data-w") || 0) + "%"; });
      });
    });
  }

  function render(container, result, handlers) {
    var p = TYPE_PROFILES[result.type] || { learningName: "", tagline: "" };
    var strategies = Recommender.buildStrategies(result);

    var html = ''
      + '<div class="result-hero">'
      +   '<div class="hero-eyebrow">당신의 학습 유형을 찾았습니다</div>'
      +   '<div class="hero-type">' + result.type + '</div>'
      +   '<div class="hero-name">' + p.learningName + '</div>'
      +   '<div class="hero-tag">' + p.tagline + '</div>'
      + '</div>'
      + '<div class="tabbar" id="tabbar">';
    TABS.forEach(function (t, i) {
      html += '<button class="tab' + (i === 0 ? " active" : "") + '" data-key="' + t.key + '">'
            + '<span class="tab-ico">' + t.icon + '</span>' + t.label + '</button>';
    });
    html += '</div><div class="panel" id="panel"></div>'
      + '<p class="disclaimer">본 검사는 재미와 자기이해를 위한 참고용이며, 공식 MBTI 검사가 아닙니다.</p>'
      + '<div class="result-actions"><button class="btn-ghost" id="restartBtn">다시 검사하기</button></div>';

    container.innerHTML = html;

    var panel = container.querySelector("#panel");

    function showPanel(key) {
      if (key === "type") panel.innerHTML = typePanel(result);
      else if (key === "subject") {
        panel.innerHTML = subjectPanel();
        var body = panel.querySelector("#subjectBody");
        renderSubjectContent(body, 0);
        panel.querySelectorAll(".chip").forEach(function (c) {
          c.addEventListener("click", function () {
            panel.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("active"); });
            c.classList.add("active");
            renderSubjectContent(body, parseInt(c.getAttribute("data-i"), 10));
          });
        });
      } else {
        var heading = key === "공부법" ? "🎯 당신에게 맞는 공부 전략" : null;
        panel.innerHTML = strategyPanel(strategies[key], heading);
      }
      animateBars(panel);
    }

    container.querySelectorAll(".tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        container.querySelectorAll(".tab").forEach(function (x) { x.classList.remove("active"); });
        tab.classList.add("active");
        showPanel(tab.getAttribute("data-key"));
        // 선택된 탭이 보이도록 스크롤
        tab.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
    });

    container.querySelector("#restartBtn").addEventListener("click", function () {
      if (handlers && handlers.onRestart) handlers.onRestart();
    });

    showPanel("type");
  }

  return { render: render };
})();
