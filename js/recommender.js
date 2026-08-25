/* UniStudy — 추천 엔진
 * 16유형 기본 전략 + 지표별 추가 전략 + 학습습관 보정을 조합 (Q24-C, Q26-C, Q30-B)
 */
var Recommender = (function () {
  var CATS = ["공부법", "시험", "과제", "팀플", "복습", "시간관리"];
  var STRONG_THRESHOLD = 60; // 지표가 이 % 이상 뚜렷하면 해당 극 전략 추가

  function dedupe(list) {
    var seen = {}, out = [];
    list.forEach(function (s) {
      if (!seen[s.title]) { seen[s.title] = true; out.push(s); }
    });
    return out;
  }

  /* result = { type, dimensions, learningProfile } → { cat: [카드...] } */
  function buildStrategies(result) {
    var tabs = {};
    CATS.forEach(function (c) { tabs[c] = []; });

    // 1) 탭 공통 기본 전략
    CATS.forEach(function (c) {
      (GENERAL_TAB[c] || []).forEach(function (s) {
        tabs[c].push({ icon: s.icon, title: s.title, body: s.body });
      });
    });

    // 2) 유형 기본 전략 → 공부법
    var profile = TYPE_PROFILES[result.type];
    if (profile) {
      profile.baseStrategies.forEach(function (s) {
        tabs["공부법"].unshift({ icon: s.icon, title: s.title, body: s.body });
      });
    }

    // 3) 지표별 추가 전략 (뚜렷한 극)
    ["EI", "SN", "TF", "JP"].forEach(function (key) {
      var d = result.dimensions[key];
      var domPct = d.dominant === d.first ? d.firstPct : d.secondPct;
      if (!d.balanced && domPct >= STRONG_THRESHOLD) {
        (DIMENSION_STRATEGIES[d.dominant] || []).forEach(function (s) {
          if (tabs[s.cat]) tabs[s.cat].push({ icon: s.icon, title: s.title, body: s.body });
        });
      }
    });

    // 4) 학습습관 보정
    HABIT_STRATEGIES.forEach(function (h) {
      if (h.when(result.learningProfile)) {
        var s = h.strategy;
        if (tabs[s.cat]) tabs[s.cat].push({ icon: s.icon, title: s.title, body: s.body });
      }
    });

    // 5) 중복 제거 + 개수 제한 (공부법 최대 8, 나머지 최대 5)
    CATS.forEach(function (c) {
      tabs[c] = dedupe(tabs[c]).slice(0, c === "공부법" ? 8 : 5);
    });

    return tabs;
  }

  function buildSubjects() {
    return SUBJECT_STRATEGIES;
  }

  return { CATS: CATS, buildStrategies: buildStrategies, buildSubjects: buildSubjects };
})();
