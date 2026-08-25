/* UniStudy — 검사 러너 (Q33-C 한 문항씩 / Q34-B 이전 / Q35-B 진행바 / Q36-C 자동이동) */
function TestRunner(opts) {
  this.container = opts.container;
  this.questions = opts.questions;
  this.answers = opts.answers || {};
  this.index = opts.index || 0;
  this.label = opts.label || "질문";
  this.onProgress = opts.onProgress || function () {};
  this.onComplete = opts.onComplete || function () {};
  this.scale = [
    "전혀 그렇지 않다", "그렇지 않다", "보통이다", "그렇다", "매우 그렇다"
  ];
  this.circles = ["①", "②", "③", "④", "⑤"];
  this._locked = false;
}

TestRunner.prototype.start = function () { this.render("in"); };

TestRunner.prototype.render = function (dir) {
  var self = this;
  var total = this.questions.length;
  var q = this.questions[this.index];
  var answered = this.answers[q.id];
  var pct = Math.round((this.index) / total * 100);

  var html = ''
    + '<div class="test-topbar">'
    +   '<div class="progress-row">'
    +     '<span class="q-count">' + (this.index + 1) + ' / ' + total + '</span>'
    +     '<span class="q-pct">' + pct + '%</span>'
    +   '</div>'
    +   '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>'
    + '</div>'
    + '<div class="q-card ' + (dir === "back" ? "enter-back" : "enter") + '">'
    +   '<div class="q-eyebrow">' + this.label + ' ' + (this.index + 1) + '</div>'
    +   '<p class="q-text">' + q.text + '</p>'
    +   '<div class="scale">';
  for (var i = 1; i <= 5; i++) {
    html += '<button class="scale-btn' + (answered === i ? " selected" : "") + '" '
          + 'data-value="' + i + '" aria-label="' + this.scale[i - 1] + '">'
          + '<span class="scale-num">' + this.circles[i - 1] + '</span></button>';
  }
  html += '</div>'
    +   '<div class="scale-ends"><span>전혀<br>그렇지 않다</span><span>매우<br>그렇다</span></div>'
    +   '<div class="test-nav">'
    +     '<button class="btn-ghost btn-prev"' + (this.index === 0 ? " disabled" : "") + '>← 이전</button>'
    +   '</div>'
    + '</div>';

  this.container.innerHTML = html;

  // 옵션 선택 → 짧은 애니메이션 → 자동 이동
  var btns = this.container.querySelectorAll(".scale-btn");
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      if (self._locked) return;
      var val = parseInt(b.getAttribute("data-value"), 10);
      self.answers[q.id] = val;
      btns.forEach(function (x) { x.classList.remove("selected"); });
      b.classList.add("selected");
      self.onProgress(self.index, self.answers);
      self._locked = true;
      setTimeout(function () {
        self._locked = false;
        self.next();
      }, 320);
    });
  });

  // 이전 버튼
  var prev = this.container.querySelector(".btn-prev");
  if (prev) prev.addEventListener("click", function () {
    if (self.index > 0) { self.index--; self.render("back"); }
  });
};

TestRunner.prototype.next = function () {
  if (this.index < this.questions.length - 1) {
    this.index++;
    this.render("in");
  } else {
    this.onComplete(this.answers);
  }
};
