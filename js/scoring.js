/* UniStudy — 채점 엔진 */
var Scoring = (function () {
  var DIMENSIONS = ["EI", "SN", "TF", "JP"];

  /* MBTI 채점: answers = { id: 1~5 } */
  function computeMBTI(answers) {
    var dims = {};
    DIMENSIONS.forEach(function (dim) {
      var first = dim.charAt(0);       // E / S / T / J
      var second = dim.charAt(1);      // I / N / F / P
      var items = MBTI_QUESTIONS.filter(function (q) { return q.dimension === dim; });
      var sum = 0;
      items.forEach(function (q) {
        var resp = answers[q.id] || 3; // 무응답 방지(중립)
        sum += (q.pole === first) ? resp : (6 - resp);
      });
      var n = items.length;
      var min = n * 1, max = n * 5;
      var firstPct = Math.round(((sum - min) / (max - min)) * 100);
      firstPct = Math.max(0, Math.min(100, firstPct));
      var secondPct = 100 - firstPct;
      var dominant = firstPct >= 50 ? first : second;
      var balanced = firstPct >= 45 && firstPct <= 55;
      dims[dim] = {
        first: first, second: second,
        firstPct: firstPct, secondPct: secondPct,
        dominant: dominant, balanced: balanced
      };
    });
    var type = dims.EI.dominant + dims.SN.dominant + dims.TF.dominant + dims.JP.dominant;
    return { type: type, dimensions: dims };
  }

  /* 학습습관 프로필: answers = { id: 1~5 } → { 축키: 0~100 } */
  function computeLearning(answers) {
    var profile = {};
    LEARNING_AXES.forEach(function (axis) {
      var items = LEARNING_QUESTIONS.filter(function (q) { return q.axis === axis.key; });
      var sum = 0;
      items.forEach(function (q) {
        var resp = answers[q.id] || 3;
        sum += (q.pole === "+") ? resp : (6 - resp);
      });
      var n = items.length;
      var min = n * 1, max = n * 5;
      var pct = Math.round(((sum - min) / (max - min)) * 100);
      profile[axis.key] = Math.max(0, Math.min(100, pct));
    });
    return profile;
  }

  /* 학습습관 수준 라벨 */
  function levelLabel(pct) {
    if (pct < 30) return "낮음";
    if (pct < 55) return "보통";
    if (pct < 80) return "높음";
    return "매우 높음";
  }

  /* 지표 강도 해석 (Q41-D 간단한 해석) */
  function dimensionInterpretation(dim) {
    var domPct = dim.dominant === dim.first ? dim.firstPct : dim.secondPct;
    if (dim.balanced) return dim.first + "/" + dim.second + " 균형형";
    var strength;
    if (domPct >= 70) strength = "매우 뚜렷함";
    else if (domPct >= 60) strength = "뚜렷한 편";
    else strength = "약간 우세";
    return dim.dominant + " 성향이 " + strength;
  }

  return {
    computeMBTI: computeMBTI,
    computeLearning: computeLearning,
    levelLabel: levelLabel,
    dimensionInterpretation: dimensionInterpretation
  };
})();
