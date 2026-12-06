/* core.js: data logic shared by the app and tools/check.js (no DOM here). */
var CORE = (function () {
  "use strict";
  // Loose text key: lower-case letters and digits only. Repeats of a question share the same key even when
  // spacing, punctuation or LaTeX markup differ slightly.
  function norm(s) { return String(s || "").toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]/g, ""); }

  // Group the MCQ pages into distinct questions (same stem = same question; option order may differ).
  // The group key is the smallest page number, which is also the key of its lesson in MCQ_LESSONS.
  function mcqGroups(cat) {
    var m = new Map();
    cat.filter(function (e) { return e.k === "mcq"; }).forEach(function (e) {
      var k = norm(e.s); if (!m.has(k)) m.set(k, []); m.get(k).push(e);
    });
    return Array.from(m.values()).map(function (items) {
      items.sort(function (a, b) { return a.p - b.p; });
      return { key: items[0].p, items: items, t: items[0].t };
    }).sort(function (a, b) { return a.key - b.key; });
  }
  function lessonFor(g, lessons) { return (lessons && lessons[g.key]) || null; }

  // Which worked problem does a catalogue group id belong to (repeats are stored as aliases)?
  function problemId(g, problems) {
    if (!g) return null;
    if (problems[g]) return g;
    for (var id in problems) if ((problems[id].alias || []).indexOf(g) >= 0) return id;
    return null;
  }
  // For one option text, find the lesson's explanation of why it is wrong.
  // A lesson key matches an option if it equals it, or (for keys of 4+ characters) occurs inside it.
  // Two options are the SAME only if their text is identical apart from spacing and case. norm() is too loose for this:
  // it drops signs and symbols, so "A^T=A" and "A^T=-A" (page 24) or "-1" and "1" (page 76) would look alike.
  function sameOpt(a, b) { return String(a || "").replace(/\s+/g, "").toLowerCase() === String(b || "").replace(/\s+/g, "").toLowerCase(); }
  function optMatches(key, optionText) { var k = norm(key), o = norm(optionText); return !!k && (o === k || (k.length >= 4 && o.indexOf(k) >= 0)); }
  function whyWrong(lesson, optionText) {
    if (!lesson || !lesson.wrong) return null;
    for (var k in lesson.wrong) if (optMatches(k, optionText)) return lesson.wrong[k];
    return null;
  }
  function isCorrectOption(lesson, e, letter) { return e.a === letter; }

  // Build the index used by the app: distinct items (MCQ groups + worked problems), page → item.
  function buildIndex(cat, problems) {
    var groups = mcqGroups(cat), byPage = {}, items = [];
    groups.forEach(function (g) {
      var it = { id: "m" + g.key, kind: "mcq", t: g.t, pages: g.items.map(function (e) { return e.p; }), g: g, first: g.items[0] };
      items.push(it); it.pages.forEach(function (p) { byPage[p] = it; });
    });
    var wp = {};
    cat.forEach(function (e) {
      if (e.k !== "calc" && e.k !== "part") return;
      var pid = problemId(e.g, problems) || e.g;
      if (!wp[pid]) { wp[pid] = { id: "w" + pid, kind: "work", pid: pid, t: e.t, pages: [], entries: [] }; items.push(wp[pid]); }
      wp[pid].pages.push(e.p); wp[pid].entries.push(e);
      if (e.k === "calc" && !wp[pid].first) wp[pid].first = e;
      byPage[e.p] = wp[pid];
    });
    items.forEach(function (it) { if (it.kind === "work") { it.pages.sort(function (a, b) { return a - b; }); if (!it.first) it.first = it.entries[0]; } });
    return { groups: groups, items: items, byPage: byPage };
  }
  return { norm: norm, sameOpt: sameOpt, optMatches: optMatches, mcqGroups: mcqGroups, lessonFor: lessonFor, problemId: problemId, whyWrong: whyWrong, isCorrectOption: isCorrectOption, buildIndex: buildIndex };
})();
if (typeof module !== "undefined") module.exports = CORE;
