/* UniStudy — localStorage 래퍼 (Q46-A) */
var Storage = (function () {
  var PROGRESS_KEY = "unistudy_progress";
  var RESULT_KEY = "unistudy_result";

  function safeGet(key) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; }
    catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }
  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }

  return {
    getProgress: function () { return safeGet(PROGRESS_KEY); },
    saveProgress: function (p) { p.updatedAt = Date.now(); return safeSet(PROGRESS_KEY, p); },
    clearProgress: function () { safeRemove(PROGRESS_KEY); },

    getResult: function () { return safeGet(RESULT_KEY); },
    saveResult: function (r) { r.createdAt = Date.now(); return safeSet(RESULT_KEY, r); },
    clearResult: function () { safeRemove(RESULT_KEY); },

    clearAll: function () { safeRemove(PROGRESS_KEY); safeRemove(RESULT_KEY); }
  };
})();
