/* app.js: the CSM 273 past-paper tutor (single page, hash routing, works from file://). */
(function () {
  "use strict";
  var IDX = CORE.buildIndex(CATALOGUE, PROBLEMS);
  var CAT_BY_PAGE = {}; CATALOGUE.forEach(function (e) { CAT_BY_PAGE[e.p] = e; });
  var TOP = {}; TOPICS.forEach(function (t) { TOP[t.id] = t; });
  var ITEMS = IDX.items.slice().sort(function (a, b) { return Math.min.apply(null, a.pages) - Math.min.apply(null, b.pages); });
  var BY_ID = {}; ITEMS.forEach(function (it, i) { it.pos = i; BY_ID[it.id] = it; });
  var LESSONS = typeof MCQ_LESSONS !== "undefined" ? MCQ_LESSONS : {};

  // ---------- saved progress (localStorage, ignored if blocked) ----------
  var KEY = "csm273-progress-v1";
  var S = (function () {
    var d = { done: {}, bm: {}, rv: {}, tries: {}, last: null, theme: null, ex: {}, best: {} };
    try { var x = JSON.parse(localStorage.getItem(KEY) || "{}"); for (var k in x) d[k] = x[k]; } catch (e) { }
    return d;
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

  // ---------- helpers ----------
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function plain(s) { return String(s || "").replace(/<br\s*\/?>/g, " ").replace(/\\\[[\s\S]*?\\\]/g, " [formula] ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); }
  function imgSrc(p) { return "../" + PAGES[p - 1][0]; }
  function letter(i) { return "abcde"[i]; }
  function hasLesson(it) { return it.kind === "work" ? !!(PROBLEMS[it.pid] && !PROBLEMS[it.pid].unsolvable) : !!CORE.lessonFor(it.g, LESSONS); }
  function setLabel(pid) { var a = pid.split("-"); return (a[0] === "HT" ? "HT question" : "Set " + a[0]) + (a[1] && a[1][0] === "Q" ? " · " + a[1] : ""); }
  function method(it) { var p = PROBLEMS[it.pid]; return METHODS[p ? p.type : "plu"]; }
  function itemTitle(it, short) {
    if (it.kind === "work") return method(it).name + " · " + setLabel(it.pid);
    var e = it.first, t = plain(e.s);
    if (short && t.length > 70) t = t.slice(0, 67).replace(/\s\S*$/, "") + " …";
    return t;
  }
  function itemHref(it) { return it.kind === "work" ? "#/w/" + it.pid : "#/q/" + it.first.p; }
  function topicItems(tid) { return ITEMS.filter(function (it) { return it.t === tid; }); }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function bar(a, b) { return '<div class="bar"><i style="width:' + pct(a, b) + '%"></i></div>'; }
  function pagesText(ps) { return ps.length > 1 ? "pages " + ps.join(", ") : "page " + ps[0]; }
  function sec(title, body, open, id) { return '<details class="sec"' + (open ? " open" : "") + (id ? ' id="' + id + '"' : "") + "><summary>" + title + '</summary><div class="body">' + body + "</div></details>"; }
  function noteBox(n) { if (!n) return ""; var f = /FLAG|QUIRK|cannot be solved|not visible|hidden|garbled|missing|did not render|cut off|IDENTICAL|stray/i.test(n); return '<div class="' + (f ? "flag" : "note") + '">' + (f ? "<b>Source note.</b> " : "") + n + "</div>"; }
  function toolbar(it) {
    return '<div class="toolbar">' +
      '<button class="btn' + (S.done[it.id] ? " on" : "") + '" data-act="done" data-id="' + it.id + '">' + (S.done[it.id] ? "✓ Understood" : "Mark as understood") + "</button>" +
      '<button class="btn' + (S.bm[it.id] ? " on" : "") + '" data-act="bm" data-id="' + it.id + '">' + (S.bm[it.id] ? "★ Bookmarked" : "☆ Bookmark") + "</button>" +
      '<button class="btn' + (S.rv[it.id] ? " on" : "") + '" data-act="rv" data-id="' + it.id + '">' + (S.rv[it.id] ? "↻ On revisit list" : "↻ Revisit later") + "</button></div>";
  }
  function navRow(it) {
    var prev = ITEMS[it.pos - 1], next = ITEMS[it.pos + 1];
    var ti = topicItems(it.t), k = ti.indexOf(it), nt = ti[k + 1];
    return '<div class="navrow">' +
      (prev ? '<a class="btn" href="' + itemHref(prev) + '">← Previous</a>' : "<span></span>") +
      (nt ? '<a class="btn" href="' + itemHref(nt) + '">Next in ' + esc(TOP[it.t].short) + " →</a>" : '<a class="btn" href="#/topic/' + it.t + '">Back to topic</a>') +
      (next ? '<a class="btn primary" href="' + itemHref(next) + '">Next →</a>' : "<span></span>") + "</div>";
  }
  // The public online copy is built without the original photos (window.NO_IMAGES, set by tools/build_site.py --no-images).
  function sourceImages(pages, open) {
    if (window.NO_IMAGES) return '<p class="small muted">Source: ' + pagesText(pages) + " of the original past-paper collection (photos not included in this online copy).</p>";
    return sec("Original page" + (pages.length > 1 ? "s" : "") + " (" + pagesText(pages) + ")",
      '<div class="src">' + pages.map(function (p) { var d = PAGES[p - 1]; return '<figure><figcaption>Page ' + p + " of 310</figcaption><img loading=\"lazy\" alt=\"Source page " + p + '" width="' + d[1] + '" height="' + d[2] + '" src="' + imgSrc(p) + '"></figure>'; }).join("") + "</div>", open);
  }

  // ---------- sidebar ----------
  function renderSide() {
    var r = location.hash || "#/";
    function link(href, label, count) { return '<a href="' + href + '"' + (r === href ? ' class="active"' : "") + "><span>" + label + "</span>" + (count !== undefined ? '<span class="count">' + count + "</span>" : "") + "</a>"; }
    var h = "<h3>Study</h3>" + link("#/", "Dashboard") + link("#/path", "Start here: learning path") + link("#/formulas", "Formula sheet") + link("#/glossary", "Glossary") +
      link("#/bookmarks", "Bookmarks", Object.keys(S.bm).length) + link("#/revisit", "Revisit list", Object.keys(S.rv).length) + link("#/progress", "Progress") + link("#/pages", "All 310 pages");
    h += "<h3>Topics (in learning order)</h3>";
    TOPICS.forEach(function (t) {
      var ti = topicItems(t.id), d = ti.filter(function (it) { return S.done[it.id]; }).length;
      h += link("#/topic/" + t.id, t.order + ". " + esc(t.name), d + "/" + ti.length);
    });
    h += "<h3>End-of-semester prep</h3>" + link("#/fchecklist", "Checklist: one method at a time", ckPassed(ENDSEM.checklist) + "/" + ENDSEM.checklist.stages.length) + link("#/final", "End-of-sem guide: rules and plan") + link("#/fmock", "Mock end-of-sem paper") + link("#/build/det", "Build it step by step") +
      FINAL_DRILLS.map(function (k) { return link("#/drill/" + k, ENDSEM.drills[k].short); }).join("");
    h += "<h3>Midsem prep</h3>" + link("#/checklist", "Checklist: one algorithm at a time", ckPassed() + "/" + MIDSEM.checklist.stages.length) + link("#/likely", "8 likely objectives (LU)", S.lk ? S.lk.best + "/" + MIDSEM.likely.items.length : undefined) + link("#/build/gauss", "Build it step by step") + link("#/midsem", "Midsem guide: rules and plan") + link("#/theory", "Theory questions: how to solve them") + link("#/mock", "Mock midsem (timed paper)") + link("#/drill/gauss", "Gaussian elimination (5×5)") + link("#/drill/lu", "LU: m, l and unknowns") + link("#/drill/crout", "Crout (A = LU, uᵢᵢ = 1)") + link("#/drill/cholesky", "Cholesky (A = HᵀH)") + link("#/drill/qr", "Gram–Schmidt QR") + link("#/drill/angle", "Angle between vectors (rad)");
    $("#side").innerHTML = h;
  }

  // ---------- pages ----------
  function viewDashboard() {
    var nm = IDX.groups.length, nw = ITEMS.filter(function (i) { return i.kind === "work"; }).length;
    var lessonsM = IDX.groups.filter(function (g) { return CORE.lessonFor(g, LESSONS); }).length;
    var done = ITEMS.filter(function (i) { return S.done[i.id]; }).length;
    var last = S.last && BY_ID[S.last];
    var h = "<h1>CSM 273 · Linear and Numerical Algebra</h1><p class=\"muted\">Every question from the 310 past-paper pages (quizzes and mock exams), transcribed, solved, checked and explained step by step for beginners.</p>";
    var ti0 = TOPICS.map(function (t) { var x = topicItems(t.id); return { t: t, n: x.length, d: x.filter(function (it) { return S.done[it.id]; }).length }; });
    var nx0 = ti0.filter(function (x) { return x.d < x.n; })[0];
    h += '<div class="card midsem"><b>' + (done ? "Carry on" : "Start here") + "</b>" + (nx0 ? '<div style="font-size:1.15rem;margin:4px 0">Topic ' + nx0.t.order + " of " + TOPICS.length + ": " + esc(nx0.t.name) + '</div><div class="small muted">' + nx0.t.summary + "</div>" + bar(nx0.d, nx0.n) + '<div class="small muted">' + nx0.d + " / " + nx0.n + ' questions understood. The next topic comes up here when you have ticked them all.</div><div class="toolbar"><a class="btn primary" href="#/topic/' + nx0.t.id + '">Open the lesson</a><a class="btn" href="#/path">See all ' + TOPICS.length + " topics in order</a></div>" : '<div class="small">You have understood every topic. Use the exam prep below.</div>') + "</div>";
    if (last) h += '<div class="note">Continue where you left off: <a href="' + itemHref(last) + '">' + esc(itemTitle(last, true)) + "</a></div>";
    h += '<div class="grid">' +
      '<div class="card"><div class="stat">' + (nm + nw) + ' <small>distinct questions</small></div><div class="small muted">' + nm + " multiple choice + " + nw + " worked problems, from 310 pages</div></div>" +
      '<div class="card"><div class="stat">' + done + " <small>/ " + (nm + nw) + ' understood</small></div>' + bar(done, nm + nw) + '<div class="small muted">Tick “Mark as understood” on each question</div></div>' +
      '<div class="card"><div class="stat">' + (nw - 1) + " <small>/ " + nw + ' worked lessons</small></div><div class="small muted">1 problem cannot be solved: its system is not visible in the photos</div></div>' +
      '<div class="card"><div class="stat">' + lessonsM + " <small>/ " + nm + ' MCQ lessons</small></div>' + bar(lessonsM, nm) + '<div class="small muted">Every MCQ already shows its verified answer; full lessons are added in batches</div></div></div>';
    h += "<h2>Topics</h2>";
    TOPICS.forEach(function (t) {
      var ti = topicItems(t.id), d = ti.filter(function (it) { return S.done[it.id]; }).length, w = ti.filter(function (i) { return i.kind === "work"; }).length;
      h += '<div class="card"><a href="#/topic/' + t.id + '"><b>' + t.order + ". " + esc(t.name) + "</b></a> " + (w ? '<span class="pill acc">' + w + " worked</span>" : "") + '<span class="pill">' + (ti.length - w) + " MCQ</span><div class=\"small muted\">" + t.summary + "</div>" + bar(d, ti.length) + '<div class="small muted">' + d + " / " + ti.length + " understood</div></div>";
    });
    h += "<h2>Exam prep, once you know the topics</h2>";
    h += '<div class="card midsem"><b>End-of-semester prep</b> ' + rulePills("end") + '<div class="small"><b>Whole course; the format is not announced yet</b>, so these pages prepare you for both objective questions and written computations. New since the midsem: determinants (cofactors, properties, Cramer\'s rule, the adjoint inverse, the pseudoinverse), iterative methods (Jacobi, Gauss–Seidel, SOR) and eigenvalues (2×2, 3×3 and the past papers\' 4×4 question). The same rules as the midsem: 4 d.p., truncated.</div>' +
      '<div class="toolbar"><a class="btn primary" href="#/fchecklist">Checklist</a><a class="btn primary" href="#/final">End-of-sem guide</a><a class="btn primary" href="#/fmock">Mock end-of-sem paper</a><a class="btn primary" href="#/build/det">Build it step by step</a>' + FINAL_DRILLS.map(function (k) { return '<a class="btn" href="#/drill/' + k + '">' + esc(ENDSEM.drills[k].short) + "</a>"; }).join("") + "</div></div>";
    h += '<div class="card midsem"><b>Midsem prep</b> ' + rulePills() + '<div class="small"><b>Format: 8 objectives + 2 theory questions × 12 marks.</b> Gaussian elimination (naive, or with partial pivoting) on 5×5 systems, LU with m values, l values and unknowns, and angles in radians. The theory-questions page works through your lecturer\'s sample questions in his notation. Every formula is derived, every procedure is written out step by step, and the timed drills check your answers.</div>' +
      '<div class="toolbar"><a class="btn primary" href="#/checklist">Checklist</a><a class="btn primary" href="#/likely">8 likely objectives</a><a class="btn primary" href="#/build/gauss">Build it step by step</a><a class="btn primary" href="#/midsem">Midsem guide</a><a class="btn primary" href="#/theory">Theory questions</a><a class="btn primary" href="#/mock">Mock midsem</a><a class="btn" href="#/drill/gauss">Gaussian elimination</a><a class="btn" href="#/drill/lu">LU: m, l, unknowns</a><a class="btn" href="#/drill/crout">Crout</a><a class="btn" href="#/drill/cholesky">Cholesky</a><a class="btn" href="#/drill/qr">Gram–Schmidt QR</a><a class="btn" href="#/drill/angle">Angle (rad)</a></div></div>';
    h += '<h3>Where the marks are</h3><div class="card">A mock exam has 25 questions. About 19 are 1-mark multiple-choice questions. About 6 are computations worth 11–13 marks each: an LU factorisation (Doolittle, Crout or Cholesky), PLU, QR, Jacobi or Gauss–Seidel, and a 4×4 eigenvalue problem. <b>The computations carry roughly three-quarters of the marks</b>, and the same six types come back every time with new numbers. Master the worked problems first, then sweep the MCQs topic by topic.</div>';
    return h;
  }

  function viewPath() {
    var h = "<h1>Start here: the learning path</h1><p>Each topic builds on the ones before it. If a lesson uses an idea you do not know, its “What you need first” section links back to the topic that teaches it.</p>";
    TOPICS.forEach(function (t) {
      h += '<div class="card"><b>' + t.order + '. <a href="#/topic/' + t.id + '">' + esc(t.name) + "</a></b>" +
        (t.prereq.length ? ' <span class="small muted">needs: ' + t.prereq.map(function (p) { return '<a href="#/topic/' + p + '">' + esc(TOP[p].short) + "</a>"; }).join(", ") + "</span>" : ' <span class="small muted">no prerequisites</span>') +
        '<div class="small">' + t.summary + "</div></div>";
    });
    h += '<h2>How to use each question page</h2><ol><li>Read the question and try it yourself first. For MCQs, click an option to see if you were right.</li><li>Open “Understand the question” and “What you need first” if you were unsure.</li><li>Follow the step-by-step solution. On worked problems, use <b>Step-through mode</b> to reveal one step at a time and predict each step before you see it.</li><li>Do the practice question without looking, then check the hidden solution.</li><li>Tick “Mark as understood”, or add the question to your revisit list.</li></ol>';
    return h;
  }

  function viewTopic(id) {
    var t = TOP[id]; if (!t) return "<h1>Not found</h1>";
    var ti = topicItems(id), w = ti.filter(function (i) { return i.kind === "work"; }), m = ti.filter(function (i) { return i.kind === "mcq"; });
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › Topic ' + t.order + "</div><h1>" + esc(t.name) + "</h1><p class=\"muted\">" + t.summary + "</p>";
    if (t.prereq.length) h += '<div class="note"><b>What you need first:</b> ' + t.prereq.map(function (p) { return '<a href="#/topic/' + p + '">' + esc(TOP[p].name) + "</a>"; }).join(", ") + "</div>";
    var dks = { systems: ["gauss"], lu: ["lu", "crout", "cholesky"], qr: ["qr"], vectors: ["angle"] }[id];
    if (dks) h += '<div class="note"><b>Timed drills with the midsem rules</b> (4 d.p., truncated, new numbers each time): ' + dks.map(function (dk) { return '<a href="#/drill/' + dk + '">' + esc(MIDSEM.drills[dk].name) + "</a>"; }).join("; ") + ".</div>";
    h += sec("Lesson: " + esc(t.name), t.body, true);
    if (t.formulas && t.formulas.length) h += sec("Key formulas and rules", formulaTable(t.formulas), true);
    if (t.mistakes && t.mistakes.length) h += sec("Common mistakes", "<ul>" + t.mistakes.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>", false);
    if (w.length) h += "<h2>Worked problems (" + w.length + ")</h2>" + itemList(w);
    h += "<h2>Multiple-choice questions (" + m.length + ")</h2>" + itemList(m);
    var pv = TOPICS[t.order - 2], nx = TOPICS[t.order];
    h += '<div class="navrow">' + (pv ? '<a class="btn" href="#/topic/' + pv.id + '">← ' + pv.order + ". " + esc(pv.short) + "</a>" : "<span></span>") + (nx ? '<a class="btn primary" href="#/topic/' + nx.id + '">Next topic: ' + nx.order + ". " + esc(nx.short) + " →</a>" : '<a class="btn primary" href="#/fchecklist">All topics read: end-of-semester checklist →</a>') + "</div>";
    return h;
  }
  function itemList(list) {
    if (!list.length) return '<p class="muted">Nothing here yet.</p>';
    return '<ul class="list">' + list.map(function (it) {
      var e = it.first;
      return "<li><span class=\"tick\">" + (S.done[it.id] ? "✓" : "&nbsp;&nbsp;") + '</span><span class="grow"><a href="' + itemHref(it) + '">' + esc(itemTitle(it, true)) + '</a><br><span class="small muted">' +
        (it.kind === "work" ? (e.m || 12) + " marks · " : "") + pagesText(it.pages) + (it.pages.length > 1 && it.kind === "mcq" ? " (asked " + it.pages.length + " times)" : "") + "</span></span>" +
        (hasLesson(it) ? '<span class="pill ok">lesson</span>' : '<span class="pill">answer only</span>') + (S.bm[it.id] ? '<span class="pill acc">★</span>' : "") + "</li>";
    }).join("") + "</ul>";
  }
  function formulaTable(list) {
    return '<table class="formulas">' + list.map(function (f) { return "<tr><td><b>" + f[0] + "</b></td><td>" + f[1] + (f[2] ? '<div class="small muted">' + f[2] + "</div>" : "") + "</td></tr>"; }).join("") + "</table>";
  }

  // ----- MCQ page -----
  function viewPage(p) {
    p = +p; var e = CAT_BY_PAGE[p];
    if (!e) return "<h1>Page not found</h1>";
    if (e.k === "dup") {
      var o = IDX.byPage[e.of];
      return '<div class="crumbs"><a href="#/pages">All pages</a> › Page ' + p + "</div><h1>Page " + p + ": repeated screenshot</h1>" +
        '<div class="note">This page is a second screenshot of the same question as <a href="#/q/' + e.of + '">page ' + e.of + "</a>. Nothing new appears on it" + (e.n ? " (" + e.n + ")" : "") + '.</div><p><a class="btn primary" href="' + itemHref(o) + '">Go to the question →</a></p>' + sourceImages([p], true);
    }
    var it = IDX.byPage[p];
    if (it.kind === "work") { location.replace("#/w/" + it.pid + "/" + p); return null; }
    S.last = it.id; save();
    var L = CORE.lessonFor(it.g, LESSONS), t = TOP[e.t];
    var others = it.pages.filter(function (x) { return x !== p; });
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › <a href="#/topic/' + e.t + '">' + esc(t.name) + "</a> › Page " + p + "</div>" +
      "<h1>" + (e.q ? "Question " + esc(e.q) : "Question") + ' <span class="small muted">(page ' + p + " of 310)</span></h1>" +
      '<div><span class="pill acc">' + esc(t.short) + '</span><span class="pill">' + (e.m || 1) + " mark</span>" + (e.off ? '<span class="pill ok">official Moodle answer visible</span>' : "") +
      (others.length ? '<span class="pill warn">also asked on ' + pagesText(others) + "</span>" : "") + "</div>" + toolbar(it);
    h += '<div class="card"><div class="qtext">' + e.s + '</div><div class="opts" id="opts">' +
      e.o.map(function (o, i) { return '<button class="opt" data-act="opt" data-l="' + letter(i) + '"><b>' + letter(i) + ".</b><span>" + o + '<span class="why" hidden></span></span></button>'; }).join("") +
      '</div><div id="fb"></div><div class="small muted">Choose an option to check your answer.</div></div>';
    h += noteBox(e.n);
    others.forEach(function (x) { var n = CAT_BY_PAGE[x].n; if (n && n !== e.n && /FLAG|missing|did not render/.test(n)) h += noteBox("Page " + x + ": " + n); });
    var ans = e.o[e.a.charCodeAt(0) - 97];
    if (L) {
      h += sec("1. Understand the question", "<p><b>Topic:</b> " + esc(t.name) + ". <b>Concept tested:</b> " + L.concept + "</p><p><b>What is being asked:</b> " + L.asked + "</p>" + (L.terms ? "<p><b>Words to know:</b> " + L.terms + "</p>" : ""), false, "s-understand");
      h += sec("2. What you need first", "<ul>" + (L.prereq || []).map(function (x) { return "<li>" + x + "</li>"; }).join("") + '<li>Topic lesson: <a href="#/topic/' + e.t + '">' + esc(t.name) + "</a></li></ul>", false);
      h += sec("3. Key idea", L.idea, false, "s-idea");
      h += sec("4. Step-by-step reasoning", "<ol>" + L.steps.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>", false, "s-steps");
      h += sec("5. Answer", "<p><b>(" + e.a + ") " + ans + "</b></p>" + (L.answerNote ? "<p>" + L.answerNote + "</p>" : ""), false, "s-answer");
      h += sec("6. Why the other options are wrong", "<ul>" + e.o.map(function (o, i) {
        if (letter(i) === e.a) return "";
        if (CORE.sameOpt(o, ans)) return "<li><b>(" + letter(i) + ") " + o + "</b>: identical to the correct option in the original paper (a setting error), so it is equally correct.</li>";
        var w = CORE.whyWrong(L, o);
        return "<li><b>(" + letter(i) + ") " + o + "</b>: " + (w || (CORE.norm(o) === "none" ? "“None” is only right when no listed option is correct, and here one is." : "Does not match the rule in the key idea above.")) + "</li>";
      }).join("") + "</ul>", false, "s-wrong");
      h += sec("7. Exam technique", L.tip, false);
      if (L.practice) h += sec("8. Practice question (similar)", practiceMCQ(L.practice), false);
    } else {
      h += sec("Answer (verified)", "<p><b>(" + e.a + ") " + ans + "</b></p><div class=\"note\">The full step-by-step lesson for this question is scheduled for a later batch (see PLAN.md). The topic lesson already teaches the idea: <a href=\"#/topic/" + e.t + "\">" + esc(t.name) + "</a>.</div>", false, "s-answer");
    }
    h += sourceImages([p], false);
    h += navRow(it);
    return h;
  }
  function practiceMCQ(P) {
    return '<div class="qtext">' + P.q + '</div><div class="opts" data-pa="' + P.a + '">' + P.o.map(function (o, i) { return '<button class="opt" data-act="popt" data-l="' + letter(i) + '"><b>' + letter(i) + ".</b><span>" + o + "</span></button>"; }).join("") + "</div>" +
      '<div class="pfb"></div><details><summary>Hint</summary><p>' + P.hint + "</p></details><details><summary>Show the solution</summary><p><b>Answer: (" + P.a + ")</b> " + P.sol + "</p></details>";
  }

  // ----- worked problem page -----
  function viewWork(pid, focusPage) {
    var it = BY_ID["w" + pid]; if (!it) return "<h1>Not found</h1>";
    S.last = it.id; save();
    var P = PROBLEMS[pid], M = method(it), e = it.first, t = TOP[it.t];
    var own = it.entries.filter(function (x) { return CORE.problemId(x.g, PROBLEMS) === pid && x.g === e.g; });
    var alias = it.entries.filter(function (x) { return x.g !== e.g; });
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › <a href="#/topic/' + it.t + '">' + esc(t.name) + "</a> › Worked problem</div>" +
      "<h1>" + esc(M.name) + ' <span class="small muted">' + esc(setLabel(pid)) + "</span></h1>" +
      '<div><span class="pill acc">' + esc(t.short) + '</span><span class="pill">' + (e.m || 12) + " marks</span>" + (P && P.official ? '<span class="pill ok">official Moodle answers visible</span>' : "") + '<span class="pill">' + pagesText(it.pages) + "</span></div>" + toolbar(it);
    if (focusPage && +focusPage !== e.p) h += '<div class="note">You opened page ' + focusPage + ". It is one part of this multi-page question, so the whole question is shown here.</div>";
    // transcription
    var tx = '<div class="qtext">' + e.s + '</div><p class="small muted">Page ' + e.p + "</p>";
    own.filter(function (x) { return x !== e; }).forEach(function (x) { tx += '<div class="qtext">' + x.s + '</div><p class="small muted">Page ' + x.p + "</p>"; });
    h += '<div class="card">' + tx + "</div>";
    if (alias.length) h += '<div class="note"><b>Asked again:</b> the identical problem (same numbers) also appears on ' + pagesText(alias.map(function (x) { return x.p; }).sort(function (a, b) { return a - b; })) + ". One lesson covers both.</div>";
    it.entries.forEach(function (x) { h += noteBox(x.n && (x.n.length > 0) ? "<span class=\"small muted\">Page " + x.p + ":</span> " + x.n : ""); });
    if (!P || P.unsolvable) {
      h += '<div class="flag"><b>This instance cannot be solved.</b> The system of equations is not visible on any of its pages (only the answer boxes were photographed). Below is the full PLU method, applied to a practice system of exactly the same form, so you can still learn the method here.</div>';
      h += methodSections(M, null, null);
      h += sec("Practice: the same kind of question with fresh numbers", '<div id="practice" data-type="plu" data-seed="' + (seedOf(pid) % 997) + '"></div>', true);
      h += sourceImages(it.pages, false) + navRow(it);
      return h;
    }
    var dw = P && { doolittle: "lu", plu: "lu", crout: "crout", cholesky: "cholesky", qr: "qr" }[P.type];
    if (dw) h += '<div class="note"><b>Timed drill:</b> <a href="#/drill/' + dw + '">' + esc(MIDSEM.drills[dw].name) + "</a>, with new numbers each time and every written number truncated to 4 d.p." + (dw === "lu" ? (P.type === "plu" ? " (choose Version: with partial pivoting)" : " (choose Version: without pivoting for Doolittle)") : "") + ".</div>";
    var sol = NM.solve(P);
    h += methodSections(M, P, sol);
    h += sec("Practice: the same kind of question with fresh numbers", '<div id="practice" data-type="' + P.type + '" data-seed="' + (seedOf(pid) % 997) + '"></div>', false);
    h += sourceImages(it.pages, false);
    h += navRow(it);
    return h;
  }
  function seedOf(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function givenHtml(P) {
    if (P.type === "eigen") return "\\[A=" + NM.bm(P.A) + "\\]";
    var s = "\\[A=" + NM.bm(P.A) + ",\\qquad b=" + NM.colv(P.b) + (P.x0 ? ",\\qquad x^{(0)}=" + NM.colv(P.x0) : "") + "\\]";
    return s;
  }
  // Long "a = b = c = d" lines are shown as aligned rows (one "=" per line) so nothing scrolls sideways.
  function splitEq(s) { var out = [], d = 0, last = 0; for (var i = 0; i < s.length; i++) { var c = s[i]; if (c === "{") d++; else if (c === "}") d--; else if (d === 0 && s.substr(i, 3) === " = ") { out.push(s.slice(last, i)); last = i + 3; i += 2; } } out.push(s.slice(last)); return out; }
  function mathBlock(m) {
    if (m.length > 70 && m.indexOf("bmatrix") < 0 && m.indexOf("\\text") < 0 && m.indexOf("aligned") < 0 && m.indexOf("array") < 0) {
      var p = splitEq(m);
      if (p.length >= 3) return "\\[\\begin{aligned}" + p[0] + " &= " + p.slice(1).join(" \\\\ &= ") + "\\end{aligned}\\]";
    }
    return "\\[" + m + "\\]";
  }
  function stepsHtml(steps) {
    return steps.map(function (s, i) {
      return '<div class="step" data-i="' + i + '"><h4>Step ' + (i + 1) + ". " + s.h + '</h4><p class="why">' + s.why + "</p>" + s.math.map(function (m) { return '<div class="m">' + mathBlock(m) + "</div>"; }).join("") + "</div>";
    }).join("");
  }
  function answersHtml(sol) {
    return '<div class="answers">' + sol.answers.map(function (a) {
      return "<p><b>" + esc(a.part) + "</b></p><table><tr>" + a.items.map(function (x) { return "<th>\\(" + x[0] + "\\)</th>"; }).join("") + "</tr><tr>" + a.items.map(function (x) { return "<td>" + NM.fmt(x[1]) + "</td>"; }).join("") + "</tr></table>";
    }).join("") + '<p class="small muted">Type answers with a decimal POINT (7.7954, not 7,7954) and 4 decimal places. Moodle accepts a small tolerance in the last digit.</p></div>';
  }
  function methodSections(M, P, sol) {
    var h = "";
    h += sec("1. Understand the question", "<p><b>Concept tested:</b> " + M.concept + "</p><p><b>What is being asked:</b> " + M.asked + "</p>" + (P ? "<p><b>What is given:</b></p>" + givenHtml(P) : "") + "<p><b>What must be found:</b> " + M.find + "</p>", true);
    h += sec("2. What you need first", "<ul>" + M.prereq.map(function (x) { return "<li>" + x[1] + (x[0] ? ' (<a href="#/topic/' + x[0] + '">' + esc(TOP[x[0]].short) + "</a>)" : "") + "</li>"; }).join("") + "</ul>", false);
    h += sec("3. The method: formulas, symbols and why it works", M.method, false);
    if (sol) {
      h += sec("4. Step-by-step solution", '<div class="toolbar"><button class="btn" data-act="stepmode">Step-through mode (reveal one step at a time)</button><button class="btn" data-act="nextstep" hidden>Reveal next step</button></div><div class="steps">' + stepsHtml(sol.steps) + "</div>", true, "s-steps");
      h += sec("5. Final answers (in the order Moodle asks)", answersHtml(sol), true);
    }
    h += sec("6. Exam technique and common mistakes", "<ul>" + M.technique.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>", false);
    return h;
  }
  function renderPractice(box) {
    var type = box.dataset.type, seed = +box.dataset.seed, base = Object.values(PROBLEMS).filter(function (p) { return p.type === type; })[0];
    var P = NM.generate(type, seed + 1, base), sol = NM.solve(P), M = METHODS[type];
    box.innerHTML = '<p><b>Practice question.</b> ' + M.practice + "</p>" + givenHtml(P) +
      (type === "eigen" ? "<p>Use the eigenvector layout from the original question (component fixed to 10 as shown in the answers table).</p>" : "") +
      '<details><summary>Hint</summary><p>' + M.hint + '</p></details><details><summary>Show the full solution</summary>' + stepsHtml(sol.steps) + answersHtml(sol) + "</details>" +
      '<div class="toolbar"><button class="btn" data-act="newnums">New numbers</button><span class="small muted">Practice set #' + (seed + 1) + "</span></div>";
    typeset(box);
  }

  // ----- midsem: guide, drills, timer, answer checker (numbers from midsem.js, text from data/midsem-content.js) -----
  var FORMULA_DRILLS = { crout: 1, cholesky: 1, qr: 1 };
  // End-of-semester methods (final.js, text in data/endsem-content.js) share the drill, checker, checklist and mock code.
  var FINAL_DRILLS = ["det", "cramer", "inverse", "pinv", "jacobi", "gs", "sor", "eig2", "eig3", "eig4"];
  function isFinal(kind) { return typeof FINAL !== "undefined" && !!FINAL.KINDS[kind]; }
  function engine(kind) { return isFinal(kind) ? FINAL : EXAM; }
  function drillText(kind) { return MIDSEM.drills[kind] || (typeof ENDSEM !== "undefined" && ENDSEM.drills[kind]); }
  function drillSizes(kind) { return isFinal(kind) ? FINAL.SIZES[kind] : kind === "angle" ? [2, 3, 4, 5] : kind === "qr" ? [3, 4] : [3, 4, 5]; }
  function sizeLabel(kind, s, piv) { return kind === "angle" ? s + " components" : kind === "pinv" ? (piv ? s + "×2 (tall)" : "2×" + s + " (wide)") : s + "×" + s; }
  function rulePills(kind) { return (kind === "end" || isFinal(kind) ? ["4 d.p.", "truncate, never round", "whole numbers stay exact", "divide once, at the end"] : FORMULA_DRILLS[kind] ? ["4 d.p.", "truncate, never round", "square roots truncated too"] : ["4 d.p.", "truncate, never round", "partial pivoting", "5×5", "radians"]).map(function (p) { return '<span class="pill acc">' + p + "</span>"; }).join(""); }
  function viewMidsem() {
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › Midsem</div><h1>Midsem guide: rules and plan of attack</h1><div>' + rulePills() + "</div>" +
      '<p class="muted">The midsem format as you described it, turned into exact working rules. Every midsem drill on this site follows these rules.</p>' +
      '<div class="note"><b>Starting from zero?</b> Follow the <a href="#/checklist">midsem checklist</a>: naive Gaussian elimination first, then partial pivoting, then LU and Gram–Schmidt. Passing a stage opens the next, and you can open any stage early.</div>' +
      '<div class="note"><b>Section A.</b> Learn the <a href="#/likely">8 likely objectives on LU</a> (answer sheet and a quiz).</div>';
    MIDSEM.guide.forEach(function (s) { h += sec(s[0], s[1], !!s[2]); });
    return h;
  }
  // The lecturer's sample theory questions: his working (transcribed in data/midsem-content.js) next to the full
  // working under the midsem rules, generated here by midsem.js from the same A and b.
  function sysTex(A, b) {
    return "\\begin{aligned}" + A.map(function (row, i) {
      var s = "";
      row.forEach(function (a, j) {
        if (a === 0) return;
        var v = Math.abs(a);
        s += (a < 0 ? "-" : s ? "+" : "") + (v === 1 ? "" : v) + "x_{" + (j + 1) + "}";
      });
      return s + "&=" + b[i];
    }).join("\\\\") + "\\end{aligned}";
  }
  function viewTheory() {
    var T = MIDSEM.theory;
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › <a href="#/midsem">Midsem</a> › Theory questions</div><h1>' + esc(T.name) + "</h1><div>" + rulePills() + "</div>" + T.intro +
      '<div class="toolbar">' + T.samples.map(function (X) { return '<button class="btn" data-act="goto" data-id="' + X.id + '">' + esc(X.title.split(":")[0]) + "</button>"; }).join("") + "</div>";
    T.before.forEach(function (s) { h += sec(s[0], s[1], !!s[2]); });
    T.samples.forEach(function (X) {
      var sol = EXAM.solve({ kind: X.kind, A: X.A, b: X.b, pivot: X.pivot });
      h += '<h2 id="' + X.id + '" class="thq">' + esc(X.title) + '</h2><div class="card"><p class="small muted">' + esc(X.source) + "</p><p><b>" + esc(X.q) + "</b></p>\\[" + sysTex(X.A, X.b) + "\\]" +
        (WALK.KINDS[X.kind] ? '<div class="toolbar"><a class="btn primary" href="#/build/' + X.kind + "/" + X.id + '">Build it step by step</a></div>' : "") + "</div>";
      h += sec("The recipe (works for any size)", X.recipe, true);
      h += sec("How your lecturer wrote it", X.lecturer, true);
      h += sec("The full working under the midsem rules (4 d.p., truncated)", '<div class="toolbar"><button class="btn" data-act="stepmode">Step-through mode (reveal one step at a time)</button><button class="btn" data-act="nextstep" hidden>Reveal next step</button></div><div class="steps">' + stepsHtml(sol.steps) + "</div><h3>Final answers</h3>" + exAnswers(sol), false);
      h += sec("His working and yours: what differs", X.compare, true);
    });
    T.after.forEach(function (s) { h += sec(s[0], s[1], !!s[2]); });
    return h + '<div class="navrow"><a class="btn" href="#/midsem">← Midsem guide</a><a class="btn primary" href="#/drill/gauss">' + esc(MIDSEM.drills.gauss.short) + " →</a></div>";
  }
  var DRILLS = ["gauss", "lu", "crout", "cholesky", "qr", "angle"];
  function viewDrill(kind) {
    var D = drillText(kind); if (!D) return "<h1>Not found</h1>";
    var fin = isFinal(kind), st = S.ex[kind] || {}, n = st.n || D.n || (kind === "angle" ? 3 : 5), piv = st.piv === undefined ? "1" : st.piv, seed = st.seed || 2;
    if (drillSizes(kind).indexOf(n) < 0) n = D.n || 5;
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › ' + (fin ? '<a href="#/final">End of semester</a>' : '<a href="#/midsem">Midsem</a>') + " › " + esc(D.short) + "</div><h1>" + esc(D.name) + "</h1><div>" + rulePills(kind) + "</div><p>" + esc(D.intro) + "</p>";
    if (FORMULA_DRILLS[kind]) h += '<div class="note">Your midsem notes list Gaussian elimination and LU by elimination. This method comes from the past papers; it is drilled here with the same rule: every written number truncated to 4 d.p.</div>';
    if (typeof WALK !== "undefined" && WALK.KINDS[kind]) h += '<div class="toolbar"><a class="btn primary" href="#/build/' + kind + '">Build it step by step</a><span class="small muted">one piece of the working per step, think first</span></div>';
    D.sections.forEach(function (s) { h += sec(s[0], s[1], !!s[2]); });
    h += sec("5. Worked example: every step written out", exBox(kind, "example", n, piv, 1), true, "s-example");
    h += sec("6. Timed drill: new numbers, check your answers", exBox(kind, "drill", n, piv, seed), true, "s-drill");
    if (fin) {
      var fi = FINAL_DRILLS.indexOf(kind), fnx = FINAL_DRILLS[fi + 1];
      return h + '<div class="navrow"><a class="btn" href="#/final">← End-of-semester guide</a>' + (fnx ? '<a class="btn primary" href="#/drill/' + fnx + '">' + esc(drillText(fnx).short) + " →</a>" : '<a class="btn primary" href="#/fmock">End-of-semester mock →</a>') + "</div>";
    }
    var i = DRILLS.indexOf(kind), nx = DRILLS[i + 1];
    return h + '<div class="navrow"><a class="btn" href="#/midsem">← Midsem guide</a>' + (nx ? '<a class="btn primary" href="#/drill/' + nx + '">' + esc(MIDSEM.drills[nx].short) + " →</a>" : '<a class="btn primary" href="#/mock">Mock midsem →</a>') + "</div>";
  }
  // ---------- midsem checklist: one algorithm at a time; passing a stage unlocks the next ----------
  // State: S.ck[stageId] = { seed, tries, graded (the seed already marked), passed (date), ms }
  var CK_SEED = 301;
  function ckGet(id) { S.ck = S.ck || {}; return S.ck[id] || {}; }
  function ckSet(id, x) { S.ck = S.ck || {}; S.ck[id] = x; save(); }
  function ckList(id) { return typeof ENDSEM !== "undefined" && ENDSEM.checklist.stages.some(function (s) { return s.id === id; }) ? ENDSEM.checklist : MIDSEM.checklist; }
  function ckCurrent(C) { var st = (C || MIDSEM.checklist).stages; for (var i = 0; i < st.length; i++) if (!ckGet(st[i].id).passed) return i; return st.length; }
  function ckPassed(C) { return (C || MIDSEM.checklist).stages.filter(function (s) { return ckGet(s.id).passed; }).length; }
  function ckPiv(s) { return ((s.kind === "gauss" || s.kind === "lu") && !s.piv) || (s.kind === "pinv" && s.piv === false) ? "0" : "1"; }
  function ckLearn(s) {
    return s.learn.map(function (l) {
      var dk = l[0].match(/^#\/drill\/(\w+)/);
      return '<a class="btn" href="' + l[0] + '"' + (dk ? ' data-ckset="' + dk[1] + "," + s.n + "," + ckPiv(s) + '"' : "") + ">" + esc(l[1]) + "</a>";
    }).join("");
  }
  // ---------- 8 likely objectives (LU): answer sheet with a cover, and a quiz that shuffles questions and options ----------
  var LK = null;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lkNew() { var it = MIDSEM.likely.items; LK = { order: shuffle(it.map(function (_, i) { return i; })), opts: it.map(function (x) { return shuffle([x.a].concat(x.o)); }), ans: {}, pick: {}, saved: false }; }
  function lkPages(x) { return x.pages.length ? "In the past papers: " + x.pages.map(function (p) { return '<a href="#/q/' + p + '">page ' + p + "</a>"; }).join(", ") + "." : "Not in the 310 past-paper pages: it is one of the questions you heard will come."; }
  function viewLikely() {
    var L = MIDSEM.likely, lk = S.lk || {};
    lkNew();
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › <a href="#/midsem">Midsem</a> › Likely objectives</div><h1>8 likely objectives: LU</h1><p>' + esc(L.intro) + "</p>" +
      (lk.runs ? '<div class="card"><b>Best quiz score: ' + lk.best + " of " + L.items.length + "</b> · last " + lk.last + " of " + L.items.length + " · " + lk.runs + (lk.runs === 1 ? " quiz" : " quizzes") + " taken</div>" : "") +
      '<div class="card"><h2>Five lines that answer all eight</h2><ul>' + L.hooks.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><p class="small muted">' + L.note + "</p></div>" +
      '<h2>The answers</h2><div class="toolbar"><button class="btn" data-act="lkcover">Cover the answers</button><span class="small muted">Covered answers show when you tap them.</span></div><div id="lklist">' +
      L.items.map(function (x, i) { return '<div class="card"><p><b>' + (i + 1) + ".</b> " + x.q + '</p><div class="lkans" data-act="lkshow"><p class="lka"><b>' + x.a + '</b></p><p class="small">' + x.why + '</p></div><p class="small muted">' + lkPages(x) + "</p></div>"; }).join("") + "</div>" +
      '<h2 id="lkq">Quiz yourself</h2><p class="small muted">Tap an option. The questions and options are in a new order every time.</p><p class="small" id="lkscore"></p><div id="lkquiz"></div><div id="lkend"></div>';
    return h;
  }
  function lkCard(qi, pos) {
    var x = MIDSEM.likely.items[qi], done = qi in LK.ans;
    return "<p><b>" + (pos + 1) + ".</b> " + x.q + '</p><div class="opts">' + LK.opts[qi].map(function (o, oi) {
      var cls = "opt"; if (done) { if (o === x.a) cls += " right"; else if (LK.pick[qi] === oi) cls += " wrong"; }
      return '<button class="' + cls + '" data-act="lkopt" data-q="' + qi + '" data-o="' + oi + '"' + (done ? " disabled" : "") + "><b>" + String.fromCharCode(97 + oi) + ".</b><span>" + o + "</span></button>";
    }).join("") + "</div>" + (done ? '<div class="feedback ' + (LK.ans[qi] ? "ok" : "bad") + '">' + (LK.ans[qi] ? "Right." : "Not this one. The answer is: " + x.a) + '</div><p class="small">' + x.why + "</p>" : "");
  }
  function lkScore() {
    var it = MIDSEM.likely.items, n = Object.keys(LK.ans).length, right = 0, k;
    for (k in LK.ans) if (LK.ans[k]) right++;
    $("#lkscore").textContent = n + " of " + it.length + " answered · " + right + " right";
    var end = $("#lkend"); if (n < it.length) { end.innerHTML = ""; return; }
    if (!LK.saved) { LK.saved = true; var s = S.lk || { runs: 0, best: 0 }; s.runs++; s.last = right; s.best = Math.max(s.best || 0, right); S.lk = s; save(); renderSide(); }
    end.innerHTML = '<div class="feedback ' + (right === it.length ? "ok" : "bad") + '">You got ' + right + " of " + it.length + (right === it.length ? ". All eight. Take the quiz again later today to make it stick." : ". Read the reasons under the ones you missed, then take it again.") +
      '</div><div class="toolbar"><button class="btn primary" data-act="lknew">Take the quiz again (new order)</button></div>';
  }
  function renderLk(noTypeset) {
    var box = $("#lkquiz"); if (!box) return;
    box.innerHTML = LK.order.map(function (qi, pos) { return '<div class="card" id="lkc-' + qi + '" data-pos="' + pos + '">' + lkCard(qi, pos) + "</div>"; }).join("");
    lkScore(); if (!noTypeset) typeset(box);
  }
  // ---------- build it step by step: one piece of the working per step, like the ER-diagram lessons of the database kit ----------
  var WK = { pos: {}, cur: null };
  function wkSet(kind) {
    S.wk = S.wk || {}; var D = WALK.KINDS[kind];
    var first = WALK.sources(kind)[0], dn = drillText(kind) && drillText(kind).n;
    return S.wk[kind] || (S.wk[kind] = { src: first ? first.id : "rand", n: D.sizes.indexOf(dn) >= 0 ? dn : D.sizes[0], piv: kind === "gauss" || kind === "pinv", seed: 1 });
  }
  var WK_TABS = [["Midsem", [["gauss", "Gaussian"], ["lu", "LU"], ["crout", "Crout"], ["cholesky", "Cholesky"], ["qr", "Gram–Schmidt"]]],
    ["End of semester", [["det", "Determinant"], ["cramer", "Cramer"], ["inverse", "Inverse"], ["pinv", "Pseudoinverse"], ["jacobi", "Jacobi"], ["gs", "Gauss–Seidel"], ["sor", "SOR"], ["eig2", "Eigen 2×2"], ["eig3", "Eigen 3×3"], ["eig4", "Eigen 4×4"]]]];
  function wkTabs(kind) {
    return WK_TABS.map(function (grp) {
      return '<div class="wktabs"><span class="wkgrp">' + grp[0] + "</span>" + grp[1].map(function (a) {
        return WALK.KINDS[a[0]] ? '<a class="btn' + (a[0] === kind ? " primary" : "") + '" href="#/build/' + a[0] + '">' + a[1] + "</a>" : '<span class="btn wksoon" title="Being built">' + a[1] + " (coming)</span>";
      }).join("") + "</div>";
    }).join("");
  }
  function wkQuestion(kind, P) {
    return esc(P.sample ? P.sample.q : WALK.KINDS[kind].ask(P));
  }
  function viewBuild(kind, src) {
    if (!WALK.KINDS[kind]) kind = "gauss";
    var D = WALK.KINDS[kind], set = wkSet(kind), samples = WALK.sources(kind), ids = samples.map(function (X) { return X.id; });
    if (src && (src === "rand" || ids.indexOf(src) >= 0) && set.src !== src) { set.src = src; save(); }
    if (set.src !== "rand" && ids.indexOf(set.src) < 0) set.src = ids[0] || "rand";
    var P = WALK.problem(kind, set), res = D.build(P), sig = [set.src, set.n, set.piv, set.seed].join("|");
    WK.cur = { kind: kind, res: res, P: P };
    if (!WK.pos[kind] || WK.pos[kind].sig !== sig) WK.pos[kind] = { k: 0, rev: false, sig: sig };
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › ' + (D.final ? '<a href="#/final">End of semester</a>' : '<a href="#/theory">Theory questions</a>') + " › Build it step by step</div><h1>Build it step by step: " + esc(D.name) + "</h1>" + wkTabs(kind) +
      '<p>Each step asks you to <b>think first</b>: work it out on paper, then press <b>Show this step</b>. The piece it adds appears in the working, highlighted, and <b>Next step →</b> moves on. The arrow keys work too (→ show or next, ← back).</p>' +
      '<div class="toolbar wkctl"><label>Numbers <select data-wk="src">' + samples.map(function (X) { return '<option value="' + X.id + '"' + (set.src === X.id ? " selected" : "") + ">" + esc(X.title) + "</option>"; }).join("") +
      '<option value="rand"' + (set.src === "rand" ? " selected" : "") + ">Random numbers</option></select></label>" +
      (set.src === "rand" ? (D.sizes.length > 1 ? '<label>Size <select data-wk="n">' + D.sizes.map(function (s) { return '<option value="' + s + '"' + (set.n === s ? " selected" : "") + ">" + sizeLabel(kind, s, set.piv) + "</option>"; }).join("") + "</select></label>" : "") +
        (D.pivot || D.versions ? '<label>Version <select data-wk="piv">' + (D.versions || [["1", "with partial pivoting"], ["0", "naive (no swaps)"]]).map(function (o) { return '<option value="' + o[0] + '"' + ((o[0] === "1") === !!set.piv ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" : "") +
        '<button class="btn" data-act="wknew">New numbers</button><span class="small muted">set #' + set.seed + "</span>" : "") + "</div>" +
      '<div class="card">' + (P.sample ? '<p class="small muted">' + esc(P.sample.source) + (P.sample.href ? ' <a href="' + P.sample.href + '">Open the original question</a>' : "") + "</p>" : "") + "<p><b>" + wkQuestion(kind, P) + "</b></p>" + (D.given ? D.given(P) : "\\[" + sysTex(P.A, P.b) + "\\]") + "</div>";
    if (res.error) return h + '<div class="flag">' + esc(res.error) + " Take new numbers.</div>";
    return h + '<div id="wk"></div>';
  }
  function wkMat(b, pb, hl) {
    var prevRows = {}; if (pb) pb.rows.forEach(function (r, i) { prevRows[r.key] = { r: r, i: i }; });
    return '<div class="wkmatwrap">' + (b.rl === false ? "" : '<div class="wkrl">' + b.rows.map(function (_, i) { return "<span>R" + (i + 1) + "</span>"; }).join("") + "</div>") + '<div class="wkmat">' +
      b.rows.map(function (r, i) {
        var pr = prevRows[r.key], moved = hl && pb && pr && pr.i !== i;
        return '<div class="wkrow' + (moved ? " moved" : "") + '" data-key="' + b.id + "-" + r.key + '">' + r.cells.map(function (c, j) {
          var isNew = hl && (!pb || !pr || pr.r.cells[j].t !== c.t);
          return '<span class="wkc' + (j === b.bar ? " wkb" : "") + (c.c ? " " + c.c : "") + (isNew ? " new" : "") + '">' + c.t + "</span>";
        }).join("") + "</div>";
      }).join("") + "</div></div>";
  }
  function wkList(b, pb, hl) {
    if (!b.items.length) return '<div class="wklist"><span class="small muted">none yet</span></div>';
    return '<div class="wklist">' + b.items.map(function (it) {
      var pi = pb && pb.items.filter(function (x) { return x.k === it.k; })[0], isNew = hl && (!pb || !pi || pi.t !== it.t);
      return '<span class="wki' + (isNew ? " new" : "") + '"><i>' + it.name + "</i>" + (b.sep || " = ") + it.t + "</span>";
    }).join("") + "</div>";
  }
  function wkRender(noTypeset) {
    var box = $("#wk"); if (!box || !WK.cur || WK.cur.res.error) return;
    var fr = WK.cur.res.frames, kind = WK.cur.kind, pos = WK.pos[kind], n = fr.length, st = fr[pos.k], last = pos.k === n - 1;
    var shown = pos.rev ? fr[pos.k].snap : pos.k > 0 ? fr[pos.k - 1].snap : null, prev = pos.rev && pos.k > 0 ? fr[pos.k - 1].snap : null;
    var panel = !shown ? '<p class="small muted">Your working will appear here, one piece per step.</p>' : shown.map(function (b) {
      var pb = prev && prev.filter(function (x) { return x.id === b.id; })[0];
      return '<div class="wkblk"><div class="wklab' + (pos.rev && pb && pb.label !== b.label ? " new" : "") + '">' + b.label + "</div>" + (b.type === "mat" ? wkMat(b, pb, pos.rev) : wkList(b, pb, pos.rev)) + "</div>";
    }).join("");
    var old = {}; box.querySelectorAll(".wkrow").forEach(function (r) { old[r.dataset.key] = r.getBoundingClientRect().top; });
    box.innerHTML = '<ol class="wkdots" aria-label="Steps">' + fr.map(function (f, i) {
        return '<li class="' + (i < pos.k || (i === pos.k && pos.rev) ? "done" : "") + (i === pos.k ? " cur" : "") + '"><button data-act="wkgo" data-i="' + i + '" aria-label="Step ' + (i + 1) + '">' + (i + 1) + "</button></li>"; }).join("") + "</ol>" +
      '<div class="card wkpanel"><div class="wkhead">Your working so far</div>' + panel + '<p class="small muted"><span class="wkkey"></span>highlighted = added in this step</p></div>' +
      '<div class="card wkstep"><p class="small muted">Step ' + (pos.k + 1) + " of " + n + "</p><h3>" + st.t + '</h3><p class="wkq"><b>Think first:</b> ' + st.q + "</p>" +
      (pos.rev ? '<div class="wksay">' + st.say + "</div>" : '<p class="small muted">Work it out on paper (or say it out loud), then show this step.</p>') +
      '<div class="toolbar"><button class="btn" data-act="wkback"' + (pos.k === 0 && !pos.rev ? " disabled" : "") + ">← Back</button>" +
      (!pos.rev ? '<button class="btn primary" data-act="wkshow">Show this step</button>' : !last ? '<button class="btn primary" data-act="wknext">Next step →</button>' : "") +
      (!(last && pos.rev) ? '<button class="btn" data-act="wkall">Show the finished working</button>' : "") +
      (pos.k > 0 || pos.rev ? '<button class="btn" data-act="wkrestart">Start over</button>' : "") + "</div>" +
      (last && pos.rev ? '<div class="feedback ok">Done. Cover the working and do the whole question again on paper from the system above: if you can, you have it. Then practise with new numbers in the <a href="#/drill/' + kind + '">' + esc(drillText(kind).name) + " drill</a>.</div>" : "") + "</div>";
    box.querySelectorAll(".wkrow").forEach(function (r) {      // a swapped row slides to its new place
      var o = old[r.dataset.key]; if (o === undefined) return; var dy = o - r.getBoundingClientRect().top; if (Math.abs(dy) < 1) return;
      r.style.transition = "none"; r.style.transform = "translateY(" + dy + "px)"; r.getBoundingClientRect(); r.style.transition = "transform .45s ease"; r.style.transform = "";
    });
    if (!noTypeset) typeset(box);
  }
  function wkMove(a, i) {
    if (!WK.cur || WK.cur.res.error) return; var pos = WK.pos[WK.cur.kind], n = WK.cur.res.frames.length;
    if (a === "wkshow") pos.rev = true;
    else if (a === "wknext") { if (pos.k < n - 1) { pos.k++; pos.rev = false; } }
    else if (a === "wkback") { if (pos.rev && pos.k === 0) pos.rev = false; else if (pos.k > 0) { pos.k--; pos.rev = true; } }
    else if (a === "wkall") { pos.k = n - 1; pos.rev = true; }
    else if (a === "wkrestart") { pos.k = 0; pos.rev = false; }
    else if (a === "wkgo") { pos.k = i; pos.rev = false; }
    wkRender();
  }
  function viewChecklist(C) {
    C = C || MIDSEM.checklist; var end = C !== MIDSEM.checklist;
    var st = C.stages, cur = ckCurrent(C), np = ckPassed(C), lastQ = "";
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › ' + (end ? '<a href="#/final">End of semester</a>' : '<a href="#/midsem">Midsem</a>') + " › Checklist</div><h1>" + (end ? "End-of-semester checklist: one method at a time" : "Midsem checklist: one algorithm at a time") + "</h1><div>" + rulePills(end ? "end" : undefined) + "</div><p>" + esc(C.intro) + "</p>" +
      '<div class="card"><b>' + np + " of " + st.length + " stages passed</b>" + bar(np, st.length) + "</div>";
    h += sec("How each stage works", C.rules || MIDSEM.checklist.rules, cur === 0 && !ckGet(st[0].id).tries);
    st.forEach(function (s, i) {
      if (s.q !== lastQ) { h += '<h2 class="ckq">' + esc(C.parts[s.q]) + "</h2>"; lastQ = s.q; }
      // A stage is open when it is the first one not passed, when the stage before it is passed, or when you opened it early.
      var x = ckGet(s.id), state = x.passed ? "done" : (i === cur || x.open || (i > 0 && ckGet(st[i - 1].id).passed)) ? "now" : "locked";
      h += '<div class="card ckstage ' + state + '" id="ck-' + s.id + '"><div class="ckhead"><span class="cknum">' + (x.passed ? "✓" : i + 1) + "</span><b>" + esc(s.title) + "</b>" +
        (state === "done" ? '<span class="pill ok">passed</span>' : state === "now" ? (i === cur ? '<span class="pill acc">your stage</span>' : '<span class="pill acc">open</span>') : '<span class="pill">locked</span>') + "</div>";
      if (state === "locked") h += '<p class="small muted">The suggested order is to pass stage ' + i + ' first. To go straight to this one: <button class="btn" data-act="ckopen" data-id="' + s.id + '">Open this stage now</button></p>';
      else {
        h += "<p>" + s.focus + '</p><div class="toolbar">' + ckLearn(s) + "</div>";
        if (state === "done") h += '<p class="small muted">Passed on ' + esc(x.passed) + (x.ms ? " in " + mmss(x.ms) : "") + ", attempt " + (x.tries || 1) + ". For more practice, use the drill page.</p>";
        else h += sec("Worked example: the same kind and size, every step", exBox(s.kind, "example", s.n, ckPiv(s), 1), false) +
          '<h3>Stage test</h3><div class="exam" data-kind="' + s.kind + '" data-mode="test" data-stage="' + s.id + '" data-n="' + s.n + '" data-piv="' + ckPiv(s) + '" data-seed="' + (x.seed || S.ckBase || CK_SEED) + '"></div>';
      }
      h += "</div>";
    });
    if (cur === st.length) h += '<div class="feedback ok">Every stage passed. Now put it together under time: ' + (end ? '<a href="#/fmock">take an end-of-semester mock</a>' : '<a href="#/mock">take a mock midsem</a>') + ".</div>";
    return h + '<div class="toolbar"><button class="btn" data-act="ckreset" data-which="' + (end ? "end" : "mid") + '">Start the checklist again from stage 1</button></div>';
  }
  function solDetails(sol, open) { return '<details class="sub"' + (open ? " open" : "") + '><summary>Show the full solution</summary><div class="steps">' + stepsHtml(sol.steps) + "</div><h3>Final answers</h3>" + exAnswers(sol) + "</details>"; }
  function ckSubmit(bx) {
    var id = bx.dataset.stage, seed = +bx.dataset.seed, x = ckGet(id), fb = bx.querySelector(".exfb");
    var empty = 0; bx.querySelectorAll(".exin input").forEach(function (inp) { if (!inp.value.trim()) empty++; });
    var counted = x.graded !== seed;
    if (counted && empty) { fb.innerHTML = '<div class="feedback bad">Fill every box before you submit (' + empty + " still empty). Nothing has been marked yet.</div>"; return; }
    var ms = TIMER && TIMER.box === bx ? Date.now() - TIMER.t0 : 0;
    var r = checkExam(bx), bad = r.tot - r.ok - r.near;
    if (!counted) { fb.insertAdjacentHTML("beforeend", '<div class="small">Practice only: this set of numbers was already marked. Take new numbers for an attempt that counts.</div>'); return; }
    x.graded = seed; x.seed = seed; x.tries = (x.tries || 0) + 1;
    var st = ckList(id).stages, i = st.map(function (s) { return s.id; }).indexOf(id), nx = st[i + 1];
    if (bad === 0) {
      x.passed = new Date().toISOString().slice(0, 10); if (ms > 5000) x.ms = ms; ckSet(id, x); renderSide();
      fb.innerHTML = '<div class="feedback ok">Passed: ' + r.ok + " of " + r.tot + " correct" + (r.wm ? " (" + r.wm + " within the margin of error)" : "") + (ms > 5000 ? ", in " + mmss(ms) : "") + ".</div>" +
        '<div class="toolbar"><button class="btn primary" data-act="cknext" data-to="' + (nx ? "ck-" + nx.id : "") + '">' + (nx ? "Go to stage " + (i + 2) + ": " + esc(nx.title) + " →" : "Finish the checklist") + "</button></div>";
    } else {
      ckSet(id, x);
      fb.innerHTML = '<div class="feedback bad">Not yet: ' + bad + " of " + r.tot + (bad === 1 ? " box is" : " boxes are") + " wrong (red). This attempt does not pass.</div>" +
        '<div class="small">The full solution is open below. Find the FIRST step where your working differs from it: later values are usually wrong only because they were built on that one. Then take new numbers and try again.</div>' +
        '<div class="toolbar"><button class="btn primary" data-act="exnew">New numbers: try again</button></div>';
      var sp = bx.querySelector(".cksol"); sp.innerHTML = solDetails(bx._sol, true); typeset(sp);
    }
  }
  function exBox(kind, mode, n, piv, seed) { return '<div class="exam" data-kind="' + kind + '" data-mode="' + mode + '" data-n="' + n + '" data-piv="' + piv + '" data-seed="' + seed + '"></div>'; }
  function mmss(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function bestKey(bx) { var k = bx.dataset.kind, p = bx.dataset.piv === "1"; return k + bx.dataset.n + (k === "lu" ? (p ? "p" : "n") : k === "gauss" && !p ? "n" : k === "pinv" ? (p ? "t" : "w") : ""); }
  function exAnswers(sol) {
    return '<div class="answers">' + sol.answers.map(function (a) {
      return "<p><b>" + esc(a.part) + '</b></p><div class="exgrid">' + a.items.map(function (x) { return '<div class="excell"><span>\\(' + x[0] + "\\)</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>";
    }).join("") + "</div>";
  }
  // Whole-number answers (determinants, cofactors, eigenvalues) cannot drift through truncation: they are marked exactly.
  function itemMargin(it) { return it[3] === 1 ? 0n : EXAM.margin(it[2]); }
  function inputGroups(sol) { return sol.answers.filter(function (a) { return !a.ref && a.items.some(function (x) { return x[2] !== null; }); }); }
  function exInputs(sol) {
    return '<div class="exin">' + inputGroups(sol).map(function (a, gi) {
      return "<p><b>" + esc(a.part) + '</b></p><div class="exgrid">' + a.items.map(function (x, i) {
        return '<label class="excell"><span>\\(' + x[0] + '\\)</span><input inputmode="decimal" autocomplete="off" spellcheck="false" data-g="' + gi + '" data-i="' + i + '"><small class="exp"></small></label>';
      }).join("") + "</div>";
    }).join("") + "</div>";
  }
  function renderExam(box, noTypeset) {
    var kind = box.dataset.kind, mode = box.dataset.mode, n = +box.dataset.n, piv = box.dataset.piv === "1", seed = +box.dataset.seed;
    var E = engine(kind), fin = isFinal(kind), P = E.generate(kind, n, seed, piv), sol = E.solve(P), D = drillText(kind);
    var sizes = drillSizes(kind);
    var h = mode === "test" ? '<div class="toolbar exctl"><span class="small muted">Test numbers: set #' + seed + '</span><button class="btn" data-act="exnew">Different numbers</button></div>' : '<div class="toolbar exctl"><label>Size <select data-exsel="n">' + sizes.map(function (s) { return '<option value="' + s + '"' + (s === n ? " selected" : "") + ">" + sizeLabel(kind, s, piv) + "</option>"; }).join("") + "</select></label>" +
      (kind === "lu" ? '<label>Version <select data-exsel="piv"><option value="1"' + (piv ? " selected" : "") + '>with partial pivoting (PA = LU)</option><option value="0"' + (piv ? "" : " selected") + ">without pivoting (A = LU)</option></select></label>" : "") +
      (kind === "pinv" ? '<label>Version <select data-exsel="piv"><option value="1"' + (piv ? " selected" : "") + '>tall: least squares</option><option value="0"' + (piv ? "" : " selected") + ">wide: minimum norm</option></select></label>" : "") +
      (kind === "gauss" ? '<label>Version <select data-exsel="piv"><option value="1"' + (piv ? " selected" : "") + '>with partial pivoting</option><option value="0"' + (piv ? "" : " selected") + ">naive (no row interchanges)</option></select></label>" : "") +
      '<button class="btn" data-act="exnew">' + (mode === "drill" ? "New numbers" : "Another example") + '</button><span class="small muted">set #' + seed + "</span></div>";
    var given = fin ? FINAL.given(P) : kind === "angle" ? "\\[u=\\left(" + P.u.join(",\\ ") + "\\right),\\qquad v=\\left(" + P.v.join(",\\ ") + "\\right)\\]" : "\\[A=" + NM.bm(P.A) + "\\]\\[b=" + NM.colv(P.b) + "\\]";
    h += "<p><b>" + (mode === "example" ? "Question." : mode === "test" ? "Your test." : "Your turn.") + "</b> " + (fin ? FINAL.question(P) : esc(!piv && D.practiceNaive ? D.practiceNaive : D.practice)) + "</p>" + given;
    if (mode === "example") {
      h += '<div class="toolbar"><button class="btn" data-act="stepmode">Step-through mode (reveal one step at a time)</button><button class="btn" data-act="nextstep" hidden>Reveal next step</button></div><div class="steps">' + stepsHtml(sol.steps) + "</div><h3>Final answers</h3>" + exAnswers(sol);
    } else {
      var best = S.best[bestKey(box)];
      h += '<div class="toolbar"><button class="btn" data-act="extimer">Start timer</button><span class="timer kbd">0:00</span><span class="small muted best">' + (best ? "your best: " + mmss(best) : "no best time yet") + "</span></div>";
      var test = mode === "test";
      h += "<p class=\"small muted\">" + (test ? "Work it out on paper with the exam rules, then fill EVERY box (4 d.p., decimal point, e.g. -0.4285). Only your first submission on these numbers counts; the full solution opens after it." : "Work it out on paper, then type your values (4 d.p., decimal point, e.g. -0.4285). Empty boxes are skipped. Checking also stops the timer.") + "</p>" + exInputs(sol) +
        '<div class="toolbar"><button class="btn primary" data-act="excheck">' + (test ? "Submit for marking" : "Check my answers") + '</button></div><div class="exfb"></div>' +
        (test ? '<div class="cksol">' + (ckGet(box.dataset.stage).graded === seed ? solDetails(sol, false) : "") + "</div>" : solDetails(sol, false));
    }
    box.innerHTML = h; box._sol = sol;
    if (!noTypeset) typeset(box);
  }
  function saveEx(bx) { S.ex[bx.dataset.kind] = { n: +bx.dataset.n, piv: bx.dataset.piv, seed: +bx.dataset.seed }; save(); }
  var TIMER = null;
  function stopTimer(record) {
    if (!TIMER) return; clearInterval(TIMER.id);
    var ms = Date.now() - TIMER.t0, bx = TIMER.box; TIMER = null;
    var b = bx.querySelector('[data-act="extimer"]'); if (b) { b.textContent = "Start timer"; b.classList.remove("on"); }
    if (record && ms > 5000) {
      var k = bestKey(bx), better = !S.best[k] || ms < S.best[k]; if (better) { S.best[k] = ms; save(); }
      var el = bx.querySelector(".best"); if (el) el.textContent = "time " + mmss(ms) + (better ? " (new best)" : " · your best: " + mmss(S.best[k]));
    }
  }
  function checkExam(bx) {
    var groups = inputGroups(bx._sol), tot = 0, ok = 0, near = 0, wm = 0;
    bx.querySelectorAll(".exin input").forEach(function (inp) {
      var cell = inp.closest(".excell"), exp = cell.querySelector(".exp"); cell.classList.remove("ok", "near", "bad"); exp.textContent = "";
      if (!inp.value.trim()) return;
      tot++;
      var it = groups[+inp.dataset.g].items[+inp.dataset.i], got = EXAM.parse(inp.value);
      if (it[2] === null) { tot--; return; }
      if (got === null) { cell.classList.add("bad"); exp.textContent = "not a number (use a decimal point)"; return; }
      var d = got > it[2] ? got - it[2] : it[2] - got;
      if (d === 0n) { ok++; cell.classList.add("ok"); }
      else if (d <= itemMargin(it)) { ok++; wm++; cell.classList.add("ok"); exp.textContent = "correct, within the margin (ours: " + it[1] + ")"; }
      else { cell.classList.add("bad"); exp.textContent = "expected " + it[1]; }
    });
    if (TIMER && TIMER.box === bx) stopTimer(true);
    var fbx = bx.querySelector(".exfb"); fbx.innerHTML = tot ? '<div class="feedback ' + (ok === tot ? "ok" : "bad") + '">' + ok + " of " + tot + " correct" + (wm ? " (" + wm + " within the margin of error)" : "") + ".</div>" + (ok < tot ? '<div class="small">Open “Show the full solution” and compare the step where your value first differs.</div>' : "") : '<div class="feedback bad">Type at least one answer first.</div>';
    return { tot: tot, ok: ok, near: near, wm: wm };
  }

  // (checkExam returns the counts for the checklist)
  // ----- mock midsem: Section A (8 objectives from the past papers) + Section B (Gaussian, LU), one clock, marked on submit.
  // State: S.mockSet (settings), S.mockNo (next paper number), S.mockCur (paper in progress or just marked), S.mocks (history).
  var MOCK_POOL = [["systems", 2], ["lu", 2], ["vectors", 2], ["basics", 1], ["special", 1]];
  var MOCK_SKIP = /FLAG|ambiguous|missing|did not render|cursor|watermark/i;   // pages whose source has a known problem
  var MOCKP = null, MOCKT = null, MCQG = null;
  function mrng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function mockSettings() { var d = S.mockSet || {}; return { n: +d.n || 5, gpiv: d.gpiv !== "0", piv: d.piv !== "0", limit: +d.limit || 0 }; }
  function half(x) { return String(Math.round(x * 2) / 2); }
  function objRight(e, l) { return !!l && (l === e.a || CORE.sameOpt(e.o[l.charCodeAt(0) - 97], e.o[e.a.charCodeAt(0) - 97])); }
  function mockPaper(cur) {
    var gpiv = cur.gpiv !== false, key = cur.no + ":" + cur.n + ":" + gpiv + ":" + cur.piv;
    if (MOCKP && MOCKP.key === key) return MOCKP;
    MCQG = MCQG || CORE.mcqGroups(CATALOGUE);
    var R = mrng(cur.no * 9973 + 17), objs = [];
    function clean(g) { return g.items.filter(function (e) { return !MOCK_SKIP.test(e.n || ""); }); }
    MOCK_POOL.forEach(function (tp) {
      var cand = MCQG.filter(function (g) { return g.items[0].t === tp[0] && clean(g).length; });
      for (var k = 0; k < tp[1] && cand.length; k++) { var c = clean(cand.splice(Math.floor(R() * cand.length), 1)[0]); objs.push(c[Math.floor(R() * c.length)]); }
    });
    for (var i = objs.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = objs[i]; objs[i] = objs[j]; objs[j] = t; }   // mix the topics
    function pick(sol, spec) { return spec.map(function (sp) { var a = sol.answers.filter(function (x) { return !x.ref && x.part.indexOf(sp[0]) === 0; })[0]; return { part: a.part, label: sp[0], items: a.items, w: sp[1] }; }); }
    var P1 = EXAM.generate("gauss", cur.n, 1000 + cur.no, gpiv), P2 = EXAM.generate("lu", cur.n, 1000 + cur.no, cur.piv), s1 = EXAM.solve(P1), s2 = EXAM.solve(P2);
    MOCKP = { key: key, objs: objs, th: [
      { P: P1, sol: s1, groups: pick(s1, [["m values", 6], ["Unknowns", 6]]),
        q: "Solve \\(Ax=b\\) by " + (gpiv ? "Gaussian elimination with partial pivoting" : "naive Gaussian elimination (no row interchanges)") + ". Truncate every number you write to 4 d.p. Give the multipliers \\(m=a_{ik}/a_{kk}\\) in the order you compute them, and the unknowns." },
      { P: P2, sol: s2, groups: pick(s2, [["m values", 4], ["l values", 4], ["Unknowns", 4]]),
        q: (cur.piv ? "Using partial pivoting, find \\(PA=LU\\) by elimination" : "Without pivoting, find \\(A=LU\\) (Doolittle) by elimination") +
          ". Give the \\(m\\) values in the order you compute them and the \\(l\\) values (the entries of \\(L\\) below the diagonal" + (cur.piv ? ", after all interchanges" : "") +
          "). Then solve \\(Ax=b\\) using \\(L\\) and \\(U\\). Truncate every number you write to 4 d.p." }] };
    return MOCKP;
  }
  function mockMark(cur, paper) {
    var r = { obj: 0, objN: paper.objs.length, q: [] };
    paper.objs.forEach(function (e, i) { if (objRight(e, cur.o[i])) r.obj++; });
    paper.th.forEach(function (Q, t) {
      var tot = 0, parts = Q.groups.map(function (gr, gi) {
        var ex = 0, near = 0;
        gr.items.forEach(function (it, ii) {
          var s = cur.v[t + "-" + gi + "-" + ii], got = s ? EXAM.parse(s) : null; if (got === null) return;
          var d = got > it[2] ? got - it[2] : it[2] - got; if (d === 0n) ex++; else if (d <= itemMargin(it)) near++;
        });
        var sc = gr.w * (ex + near) / gr.items.length; tot += sc;
        return { label: gr.label, ex: ex, near: near, n: gr.items.length, w: gr.w, sc: sc };
      });
      r.q.push({ tot: Math.round(tot * 2) / 2, parts: parts });
    });
    return r;
  }
  function partsText(q) { return q.parts.map(function (p) { return p.label + ": " + (p.ex + p.near) + " of " + p.n + " correct" + (p.near ? " (" + p.near + " within the margin)" : ""); }).join("; "); }
  // ----- end-of-semester mock: the same machinery (mockBody, mockMark, the handlers) with its own paper and state -----
  // State: S.fmSet (settings), S.fmNo, S.fmCur, S.fms (history). Short = 8 objectives + 2 computations (the midsem's shape);
  // long = 19 objectives + 6 computations (the past papers' shape). Topics: whole course, or after the midsem only.
  var MK = "mid";
  function mockKeys() { return MK === "end" ? { cur: "fmCur", hist: "fms", no: "fmNo", set: "fmSet" } : { cur: "mockCur", hist: "mocks", no: "mockNo", set: "mockSet" }; }
  function fmSettings() { var d = S.fmSet || {}; return { fmt: d.fmt === "long" ? "long" : "short", scope: d.scope === "post" ? "post" : "whole", limit: +d.limit || 0 }; }
  var FM_OBJ = {
    "short-whole": [["det", 2], ["eigen", 2], ["iter", 1], ["qr", 1], ["lu", 1], ["systems", 1]],
    "short-post": [["det", 3], ["iter", 2], ["eigen", 3]],
    "long-whole": [["det", 3], ["iter", 3], ["eigen", 3], ["qr", 2], ["lu", 2], ["systems", 2], ["vectors", 2], ["basics", 1], ["special", 1]],
    "long-post": [["det", 7], ["iter", 6], ["eigen", 6]] };
  // Each computation slot lists the questions it may draw; one is picked per paper.
  var FM_COMP = {
    "short-whole": [["jacobi4", "gs4", "eig4", "inverse3"], ["lu4p", "crout4", "cholesky4", "qr3"]],
    "short-post": [["jacobi4", "gs4", "sor3"], ["eig4", "inverse3", "cramer3", "det4", "pinvt", "eig3"]],
    "long-whole": [["lu4p", "lu4n"], ["crout4", "cholesky4"], ["qr3"], ["jacobi4", "gs4"], ["eig4"], ["inverse3", "cramer3", "det4"]],
    "long-post": [["jacobi4", "gs4"], ["sor3"], ["eig4"], ["eig2", "eig3"], ["inverse3", "cramer3"], ["det4", "pinvt", "pinvw"]] };
  // kind, size, version, marked parts: [answer-part prefix, marks, label]; 12 marks per question
  var FM_Q = {
    jacobi4: ["jacobi", 4, true, [["Iteration 1", 4], ["Iteration 2", 4], ["Iteration 3", 4]]],
    gs4: ["gs", 4, true, [["Iteration 1", 4], ["Iteration 2", 4], ["Iteration 3", 4]]],
    sor3: ["sor", 3, true, [["Iteration 1", 4], ["Iteration 2", 4], ["Iteration 3", 4]]],
    eig4: ["eig4", 4, true, [["Eigenvalues", 4], ["The unknown components", 8, "Eigenvector components"]]],
    eig3: ["eig3", 3, true, [["Eigenvalues", 3], ["Eigenvector for λ₁", 3, "v₁"], ["Eigenvector for λ₂", 3, "v₂"], ["Eigenvector for λ₃", 3, "v₃"]]],
    eig2: ["eig2", 2, true, [["Eigenvalues", 3], ["Eigenvector for λ₁", 2, "v₁"], ["Eigenvector for λ₂", 2, "v₂"], ["A^", 5, "Aᵏ"]]],
    inverse3: ["inverse", 3, true, [["The determinant", 2, "|A|"], ["Cofactors", 3], ["Entries of A⁻¹", 4, "A⁻¹"], ["Unknowns", 3]]],
    cramer3: ["cramer", 3, true, [["Determinants", 6], ["Unknowns", 6]]],
    det4: ["det", 4, true, [["Minors", 4], ["Cofactors", 4], ["The determinant", 4, "|A|"]]],
    pinvt: ["pinv", 3, true, [["A", 4, "AᵀA"], ["Entries of A⁺", 4, "A⁺"], ["Unknowns", 4]]],
    pinvw: ["pinv", 3, false, [["A", 4, "AAᵀ"], ["Entries of A⁺", 4, "A⁺"], ["Unknowns", 4]]],
    lu4p: ["lu", 4, true, [["m values", 4], ["l values", 4], ["Unknowns", 4]]],
    lu4n: ["lu", 4, false, [["m values", 4], ["l values", 4], ["Unknowns", 4]]],
    crout4: ["crout", 4, true, [["l values", 4], ["u values", 4], ["Unknowns", 4]]],
    cholesky4: ["cholesky", 4, true, [["h values", 6], ["Unknowns", 6]]],
    qr3: ["qr", 3, true, [["R (r", 6, "R"], ["Unknowns", 6]]] };
  function objDraw(pool, R) {
    MCQG = MCQG || CORE.mcqGroups(CATALOGUE);
    var objs = [];
    function clean(g) { return g.items.filter(function (e) { return !MOCK_SKIP.test(e.n || ""); }); }
    pool.forEach(function (tp) {
      var cand = MCQG.filter(function (g) { return g.items[0].t === tp[0] && clean(g).length; });
      for (var k = 0; k < tp[1] && cand.length; k++) { var c = clean(cand.splice(Math.floor(R() * cand.length), 1)[0]); objs.push(c[Math.floor(R() * c.length)]); }
    });
    for (var i = objs.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = objs[i]; objs[i] = objs[j]; objs[j] = t; }   // mix the topics
    return objs;
  }
  function pickParts(sol, spec) {
    return spec.map(function (sp) {
      var a = sol.answers.filter(function (x) { return !x.ref && x.part.indexOf(sp[0]) === 0; })[0];
      if (!a) throw new Error("no answer part " + sp[0]);
      return { part: a.part, label: sp[2] || sp[0], items: a.items, w: sp[1] };
    });
  }
  function fmPaper(cur) {
    var key = "end:" + cur.no + ":" + cur.fmt + ":" + cur.scope;
    if (MOCKP && MOCKP.key === key) return MOCKP;
    var R = mrng(cur.no * 7919 + 101), fk = cur.fmt + "-" + cur.scope, objs = objDraw(FM_OBJ[fk], R);
    var th = FM_COMP[fk].map(function (slot, t) {
      var spec = FM_Q[slot[Math.floor(R() * slot.length)]], kind = spec[0], E = engine(kind), fin = isFinal(kind);
      var P = E.generate(kind, spec[1], 2000 + cur.no * 7 + t, spec[2]), sol = E.solve(P);
      var q = fin ? FINAL.question(P) : kind === "lu" ? (spec[2] ? "Using partial pivoting, find \\(PA=LU\\) by elimination" : "Without pivoting, find \\(A=LU\\) (Doolittle) by elimination") +
        ". Give the \\(m\\) values in the order you compute them and the \\(l\\) values (the entries of \\(L\\) below the diagonal" + (spec[2] ? ", after all interchanges" : "") + "). Then solve \\(Ax=b\\) using \\(L\\) and \\(U\\). Truncate every number you write to 4 d.p." : esc(MIDSEM.drills[kind].practice);
      return { P: P, sol: sol, q: q, given: fin ? FINAL.given(P) : null, title: drillText(kind).short, groups: pickParts(sol, spec[3]) };
    });
    MOCKP = { key: key, objs: objs, th: th };
    return MOCKP;
  }
  function fmDesc(c, short) { return (short ? "" : "Paper #" + c.no + " · ") + (c.fmt === "long" ? "long" : "short") + " · " + (c.scope === "post" ? "after the midsem only" : "whole course"); }
  function fmMarks(Q) { return Q.groups.reduce(function (t, g) { return t + g.w; }, 0); }
  function fmHistory() {
    var hs = S.fms || []; if (!hs.length) return "";
    return '<h2>Your past papers</h2><div class="card answers" style="overflow-x:auto"><table><tr><th>Paper</th><th>Date</th><th>Format</th><th>Section A</th><th>Section B</th><th>Time</th></tr>' +
      hs.map(function (h) { return "<tr><td>#" + h.no + "</td><td>" + h.d + "</td><td>" + fmDesc(h, true) + "</td><td>" + h.obj + " / " + h.objN + "</td><td>" + half(h.sb) + " / " + h.sbN + "</td><td>" + mmss(h.ms) + "</td></tr>"; }).join("") + "</table></div>";
  }
  function fmSetup() {
    var st = fmSettings(), no = S.fmNo || 1;
    function opt(v, cur, label) { return '<option value="' + v + '"' + (String(v) === String(cur) ? " selected" : "") + ">" + label + "</option>"; }
    return '<div class="card"><table class="formulas">' +
      "<tr><td><b>Short paper</b></td><td>The midsem's shape: 8 objectives from the past papers and 2 computations of 12 marks.</td></tr>" +
      "<tr><td><b>Long paper</b></td><td>The past papers' shape: 19 objectives and 6 computations of 12 marks. Whole course: LU, Crout or Cholesky, QR, Jacobi or Gauss–Seidel, the 4×4 eigen question, and an inverse, Cramer or determinant question.</td></tr>" +
      "<tr><td><b>Topics</b></td><td><b>Whole course</b> mixes the midsem methods with the new ones. <b>After the midsem only</b> takes everything from determinants, iterative methods and eigenvalues.</td></tr></table>" +
      "<p>Work on paper with the exam rules (4 d.p., truncate), then type the values each question asks for. Nothing is marked until you submit. Your answers are saved as you type, so leaving this page does not lose them; the clock keeps running while you are away.</p>" +
      '<div class="toolbar exctl"><label>Format <select data-mockset="fmt">' + opt("short", st.fmt, "short: 8 objectives + 2 computations") + opt("long", st.fmt, "long: 19 objectives + 6 computations") + "</select></label>" +
      '<label>Topics <select data-mockset="scope">' + opt("whole", st.scope, "whole course") + opt("post", st.scope, "after the midsem only") + "</select></label>" +
      '<label>Time limit <select data-mockset="limit">' + opt(0, st.limit, "none (the clock counts up)") + opt(60, st.limit, "1 hour") + opt(90, st.limit, "1 hour 30 minutes") + opt(120, st.limit, "2 hours") + opt(180, st.limit, "3 hours") + "</select></label></div>" +
      '<p class="small muted">The exam\'s format and length have not been announced. When they are, set the format and the limit to match.</p>' +
      '<div class="toolbar"><button class="btn primary" data-act="mockstart">Start paper #' + no + "</button></div></div>" + fmHistory();
  }
  function fmResult(cur, paper) {
    var res = cur.res, over = cur.limit && cur.ms > cur.limit * 60000, tot = 0, max = 0, rows = "";
    paper.th.forEach(function (Q, t) {
      var m = fmMarks(Q); tot += res.q[t].tot; max += m;
      rows += "<tr><td><b>B" + (t + 1) + "</b> " + esc(Q.title) + "</td><td><b>" + half(res.q[t].tot) + " / " + m + "</b> (" + partsText(res.q[t]) + ")</td></tr>";
    });
    return '<div class="card midsem"><h2 style="margin-top:0">Result: paper #' + cur.no + '</h2><table class="formulas">' +
      "<tr><td><b>Section A</b></td><td><b>" + res.obj + " of " + res.objN + "</b> objectives correct</td></tr>" + rows +
      "<tr><td><b>Section B total</b></td><td><b>" + half(tot) + " / " + max + "</b></td></tr>" +
      "<tr><td><b>Time</b></td><td>" + mmss(cur.ms) + (cur.limit ? (over ? " (over the " + cur.limit + "-minute limit by " + mmss(cur.ms - cur.limit * 60000) + ")" : " (within the " + cur.limit + "-minute limit)") : "") + "</td></tr></table>" +
      '<p class="small muted"><b>How Section B is scored here.</b> Each computation is worth 12 marks, shared among its parts as shown next to each part; a part\'s marks are shared equally among its values. A value scores in full when it is exactly right or within the margin of error (0.002, or 0.1% of the value for values above 2). This is only an indication: your lecturer marks the written working and may share the marks differently.</p>' +
      '<div class="toolbar"><button class="btn primary" data-act="mocknew">New paper (#' + (S.fmNo || cur.no + 1) + ')</button><a class="btn" href="#/final">End-of-semester guide</a></div></div>';
  }
  function viewFMock() { MK = "end"; return '<div class="crumbs"><a href="#/">Dashboard</a> › <a href="#/final">End of semester</a> › Mock paper</div><h1>Mock end-of-semester paper</h1><div>' + rulePills("end") + '</div><div id="mock"></div>'; }
  function viewFinal() {
    var h = '<div class="crumbs"><a href="#/">Dashboard</a> › End of semester</div><h1>End-of-semester guide: rules and plan</h1><div>' + rulePills("end") + "</div>" +
      '<p class="muted">The whole course, the same truncation rules as the midsem, and drills for every method taught after it.</p>' +
      '<div class="note"><b>Where to start:</b> the <a href="#/fchecklist">end-of-semester checklist</a> takes you through every method in order, with a test on new numbers at each stage. Put it together under time with the <a href="#/fmock">mock paper</a>.</div>';
    ENDSEM.guide.forEach(function (x) { h += sec(x[0], x[1], !!x[2]); });
    h += '<h2>The drills</h2><div class="card"><table class="formulas">' + FINAL_DRILLS.map(function (k) { var D = ENDSEM.drills[k]; return '<tr><td><a href="#/drill/' + k + '"><b>' + esc(D.short) + "</b></a></td><td>" + esc(D.intro) + "</td></tr>"; }).join("") + "</table></div>";
    return h + '<div class="navrow"><a class="btn" href="#/">← Dashboard</a><a class="btn primary" href="#/drill/det">' + esc(ENDSEM.drills.det.short) + " →</a></div>";
  }
  function viewMock() { MK = "mid"; return '<div class="crumbs"><a href="#/">Dashboard</a> › <a href="#/midsem">Midsem</a> › Mock paper</div><h1>Mock midsem</h1><div>' + rulePills() + '</div><div id="mock"></div>'; }
  function mockHistory() {
    var hs = S.mocks || []; if (!hs.length) return "";
    return '<h2>Your past papers</h2><div class="card answers" style="overflow-x:auto"><table><tr><th>Paper</th><th>Date</th><th>Size</th><th>Section A</th><th>B1 / 12</th><th>B2 / 12</th><th>Time</th></tr>' +
      hs.map(function (h) { return "<tr><td>#" + h.no + "</td><td>" + h.d + "</td><td>" + h.n + "×" + h.n + (h.gpiv === false ? ", naive B1" : "") + (h.piv ? "" : ", LU without pivoting") + "</td><td>" + h.obj + " / " + h.objN + "</td><td>" + half(h.q1) + "</td><td>" + half(h.q2) + "</td><td>" + mmss(h.ms) + "</td></tr>"; }).join("") + "</table></div>";
  }
  function mockSetup() {
    var st = mockSettings(), no = S.mockNo || 1;
    function opt(v, cur, label) { return '<option value="' + v + '"' + (String(v) === String(cur) ? " selected" : "") + ">" + label + "</option>"; }
    return '<div class="card"><table class="formulas">' +
      "<tr><td><b>Section A</b></td><td>8 objectives taken from the past papers: 2 on linear systems, 2 on LU, 2 on vectors, 1 on matrix basics and 1 on special matrices, in mixed order. No determinants.</td></tr>" +
      "<tr><td><b>Section B</b></td><td><b>B1</b>: Gaussian elimination, naive or with partial pivoting (you choose below). <b>B2</b>: LU decomposition, giving the m values, l values and unknowns. 12 marks each. Both use \\(m=a_{ik}/a_{kk}\\), \\(l=m\\), \\(Lz=b\\), \\(Ux=z\\).</td></tr></table>" +
      "<p>Work on paper exactly as in the exam (4 d.p., truncate), then type the values each question asks for. Nothing is marked until you submit. Your answers are saved as you type, so leaving this page does not lose them; the clock keeps running while you are away.</p>" +
      '<div class="toolbar exctl">' +
      '<label>Size <select data-mockset="n">' + opt(5, st.n, "5×5 (as in the midsem)") + opt(4, st.n, "4×4") + opt(3, st.n, "3×3 (short practice)") + "</select></label>" +
      '<label>B1 version <select data-mockset="gpiv">' + opt(1, st.gpiv ? 1 : 0, "Gaussian with partial pivoting") + opt(0, st.gpiv ? 1 : 0, "naive Gaussian elimination") + "</select></label>" +
      '<label>B2 version <select data-mockset="piv">' + opt(1, st.piv ? 1 : 0, "LU with partial pivoting") + opt(0, st.piv ? 1 : 0, "LU without pivoting") + "</select></label>" +
      '<label>Time limit <select data-mockset="limit">' + opt(0, st.limit, "none (the clock counts up)") + opt(60, st.limit, "1 hour") + opt(90, st.limit, "1 hour 30 minutes") + opt(120, st.limit, "2 hours") + "</select></label></div>" +
      '<p class="small muted">Your notes do not give the length of the exam. If you know it, set the limit to match.</p>' +
      '<div class="toolbar"><button class="btn primary" data-act="mockstart">Start paper #' + no + "</button></div></div>" + mockHistory();
  }
  function mockBody(cur, paper, done) {
    var res = cur.res, h = "";
    if (done && MK === "end") h += fmResult(cur, paper);
    else if (done) {
      var over = cur.limit && cur.ms > cur.limit * 60000;
      h += '<div class="card midsem"><h2 style="margin-top:0">Result: paper #' + cur.no + '</h2><table class="formulas">' +
        "<tr><td><b>Section A</b></td><td><b>" + res.obj + " of " + res.objN + "</b> objectives correct</td></tr>" +
        "<tr><td><b>B1</b> Gaussian elimination</td><td><b>" + half(res.q[0].tot) + " / 12</b> (" + partsText(res.q[0]) + ")</td></tr>" +
        "<tr><td><b>B2</b> LU</td><td><b>" + half(res.q[1].tot) + " / 12</b> (" + partsText(res.q[1]) + ")</td></tr>" +
        "<tr><td><b>Section B total</b></td><td><b>" + half(res.q[0].tot + res.q[1].tot) + " / 24</b></td></tr>" +
        "<tr><td><b>Time</b></td><td>" + mmss(cur.ms) + (cur.limit ? (over ? " (over the " + cur.limit + "-minute limit by " + mmss(cur.ms - cur.limit * 60000) + ")" : " (within the " + cur.limit + "-minute limit)") : "") + "</td></tr></table>" +
        '<p class="small muted"><b>How Section B is scored here.</b> B1: 6 marks for the multipliers and 6 for the unknowns. B2: 4 each for the m values, the l values and the unknowns. A part\'s marks are shared equally among its values. A value is marked correct and scores in full when it is exactly right or within the margin of error (0.002, or 0.1% of the value for values above 2), because your lecturer accepts a margin of error. This is only an indication: your lecturer marks the written working and may share the marks differently. Your notes do not give the marks per objective, so Section A is shown as a count.</p>' +
        '<div class="toolbar"><button class="btn primary" data-act="mocknew">New paper (#' + (S.mockNo || cur.no + 1) + ')</button><a class="btn" href="#/midsem">Midsem guide</a></div></div>';
    } else {
      h += '<div class="mockbar"><span class="timer kbd" id="mockclock">0:00</span><span class="small muted grow">' + (MK === "end" ? fmDesc(cur) : "Paper #" + cur.no + " · " + cur.n + "×" + cur.n + (cur.gpiv === false ? " · B1 naive" : "") + " · B2 " + (cur.piv ? "with" : "without") + " pivoting") + (cur.limit ? " · limit " + cur.limit + " min" : "") +
        '</span><button class="btn primary" data-act="mocksubmit">Submit paper</button></div>';
    }
    h += "<h2>Section A: objectives</h2>";
    paper.objs.forEach(function (e, i) {
      var ch = cur.o[i];
      h += '<div class="card mobj"><div class="qtext"><b>A' + (i + 1) + ".</b> " + e.s + '</div><div class="opts">' + e.o.map(function (o, k) {
        var l = letter(k), cls = "opt";
        if (!done && ch === l) cls += " sel";
        if (done) { if (objRight(e, l)) cls += " right"; else if (ch === l) cls += " wrong"; }
        return '<button class="' + cls + '"' + (done ? " disabled" : ' data-act="mockopt" data-q="' + i + '" data-l="' + l + '"') + "><b>" + l + ".</b><span>" + o + "</span></button>";
      }).join("") + "</div>" +
        (done ? '<div class="small">' + (objRight(e, ch) ? '<span class="tick">✓ Correct.</span> ' : (ch ? "✗ You chose (" + ch + "). " : "✗ Not answered. ") + "The answer is (" + e.a + "). ") +
          '<a href="#/q/' + e.p + '">Full lesson for this question (page ' + e.p + ")</a></div>" : "") + "</div>";
    });
    h += MK === "end" ? "<h2>Section B: computations (12 marks each)</h2>" : "<h2>Section B: theory (12 marks each)</h2>";
    paper.th.forEach(function (Q, t) {
      h += '<div class="card"><p><b>B' + (t + 1) + ".</b> " + (Q.title ? "<i>" + esc(Q.title) + ".</i> " : "") + Q.q + "</p>" + (Q.given || "\\[A=" + NM.bm(Q.P.A) + ",\\qquad b=" + NM.colv(Q.P.b) + "\\]");
      Q.groups.forEach(function (gr, gi) {
        h += "<p><b>" + esc(gr.part) + '</b> <span class="small muted">(' + gr.w + " marks" + (done ? "; you scored " + half(res.q[t].parts[gi].sc) : "") + ')</span></p><div class="exgrid">' + gr.items.map(function (it, ii) {
          var key = t + "-" + gi + "-" + ii, s = cur.v[key] || "", cls = "excell", exp = "";
          if (done) {
            var got = s ? EXAM.parse(s) : null, d = got === null ? null : (got > it[2] ? got - it[2] : it[2] - got);
            if (!s) { cls += " bad"; exp = "blank; answer " + it[1]; }
            else if (d === null) { cls += " bad"; exp = "not a number; answer " + it[1]; }
            else if (d === 0n) cls += " ok";
            else if (d <= itemMargin(it)) { cls += " ok"; exp = "correct, within the margin (ours: " + it[1] + ")"; }
            else { cls += " bad"; exp = "answer " + it[1]; }
          }
          return '<label class="' + cls + '"><span>\\(' + it[0] + '\\)</span><input inputmode="decimal" autocomplete="off" spellcheck="false" data-mk="' + key + '" value="' + esc(s) + '"' + (done ? " disabled" : "") + '><small class="exp">' + esc(exp) + "</small></label>";
        }).join("") + "</div>";
      });
      if (done) h += '<details class="sub"><summary>Full worked solution for B' + (t + 1) + '</summary><div class="steps">' + stepsHtml(Q.sol.steps) + "</div></details>";
      h += "</div>";
    });
    if (!done) h += '<div class="toolbar"><button class="btn primary" data-act="mocksubmit">Submit paper</button><button class="btn" data-act="mockquit">Discard this attempt</button></div>';
    return h;
  }
  function renderMock(box, noTypeset) {
    if (MOCKT) { clearInterval(MOCKT); MOCKT = null; }
    var cur = S[mockKeys().cur], end = MK === "end";
    if (!cur) box.innerHTML = end ? fmSetup() : mockSetup();
    else {
      var done = cur.state === "done";
      box.innerHTML = mockBody(cur, end ? fmPaper(cur) : mockPaper(cur), done) + (done ? (end ? fmHistory() : mockHistory()) : "");
      if (!done) { tickMock(); MOCKT = setInterval(tickMock, 500); }
    }
    if (!noTypeset) typeset(box);
  }
  function tickMock() {
    var el = document.getElementById("mockclock"), cur = S[mockKeys().cur];
    if (!el || !cur || cur.state !== "run") { if (MOCKT) { clearInterval(MOCKT); MOCKT = null; } return; }
    var ms = Date.now() - cur.t0;
    if (cur.limit) { var left = cur.limit * 60000 - ms; el.textContent = left >= 0 ? "time left " + mmss(left) : "time is up +" + mmss(-left); el.classList.toggle("over", left < 0); }
    else el.textContent = mmss(ms);
  }
  function mockScroll() { var m = $("#mock"); if (m) window.scrollTo(0, Math.max(0, m.getBoundingClientRect().top + window.scrollY - 70)); }

  // ----- reference pages -----
  function viewFormulas() {
    var h = "<h1>Formula sheet</h1><p class=\"muted\">Everything you need for the exam, by topic. Each row links back to its lesson.</p>";
    TOPICS.forEach(function (t) { if (t.formulas && t.formulas.length) h += '<h2><a href="#/topic/' + t.id + '">' + esc(t.name) + "</a></h2>" + formulaTable(t.formulas); });
    return h;
  }
  function viewGlossary() {
    var g = GLOSSARY.slice().sort(function (a, b) { return a[0].localeCompare(b[0]); });
    return "<h1>Glossary</h1><p><input id=\"gq\" placeholder=\"Filter terms…\" style=\"padding:8px;border:1px solid var(--line);border-radius:8px;width:100%;max-width:360px;background:var(--panel);color:var(--ink)\"></p><dl class=\"gloss\" id=\"gl\">" +
      g.map(function (x) { return '<div data-k="' + esc(x[0].toLowerCase()) + '"><dt>' + x[0] + "</dt><dd>" + x[1] + (x[2] ? ' <a class="small" href="#/topic/' + x[2] + '">(' + esc(TOP[x[2]].short) + ")</a>" : "") + "</dd></div>"; }).join("") + "</dl>";
  }
  function viewSaved(kind) {
    var map = kind === "bm" ? S.bm : S.rv, list = ITEMS.filter(function (it) { return map[it.id]; });
    return "<h1>" + (kind === "bm" ? "Bookmarks" : "Revisit list") + "</h1><p class=\"muted\">" + (kind === "bm" ? "Questions you starred." : "Questions you marked to come back to. A wrong MCQ answer is added here automatically.") + "</p>" + itemList(list);
  }
  function viewProgress() {
    var h = "<h1>Progress</h1>", tot = 0, dn = 0;
    TOPICS.forEach(function (t) {
      var ti = topicItems(t.id), d = ti.filter(function (it) { return S.done[it.id]; }).length; tot += ti.length; dn += d;
      var ls = ti.filter(hasLesson).length;
      h += '<div class="card"><b><a href="#/topic/' + t.id + '">' + esc(t.name) + "</a></b>" + bar(d, ti.length) + '<div class="small muted">' + d + " / " + ti.length + " understood · lessons written: " + ls + " / " + ti.length + "</div></div>";
    });
    var tries = Object.keys(S.tries), right = tries.filter(function (k) { return S.tries[k] === 1; }).length;
    h = h.replace("<h1>Progress</h1>", "<h1>Progress</h1><div class=\"card\"><div class=\"stat\">" + dn + " <small>/ " + tot + " understood</small></div>" + bar(dn, tot) +
      '<div class="small muted">MCQ first attempts: ' + right + " correct out of " + tries.length + "</div></div>");
    h += '<p><button class="btn" data-act="reset">Reset all progress</button></p>';
    return h;
  }
  function viewPages() {
    var h = "<h1>All 310 source pages</h1><p class=\"muted\">" + (window.NO_IMAGES ? "Page numbers of the original collection (the photos themselves are not included online). " : "") + "Click a page to open its question. Green = understood, faded = repeated screenshot. Numbers match the original <span class=\"kbd\">index.html</span>.</p><div class=\"pagegrid\">";
    for (var p = 1; p <= 310; p++) {
      var e = CAT_BY_PAGE[p], it = IDX.byPage[p], cls = e.k === "dup" ? "dup" : (it && S.done[it.id] ? "done" : "");
      h += '<a class="' + cls + '" href="#/q/' + p + '" title="' + esc(e.k === "dup" ? "repeat of page " + e.of : (it ? itemTitle(it, true) : "")) + '">' + p + "</a>";
    }
    return h + "</div>";
  }
  function viewSearch(q) {
    q = (q || "").trim(); var h = "<h1>Search: “" + esc(q) + "”</h1>", res = [];
    var m = q.match(/^(?:p(?:age)?\s*)?(\d{1,3})$/i);
    if (m && +m[1] >= 1 && +m[1] <= 310) res.push({ href: "#/q/" + m[1], label: "Page " + m[1], sub: "open the question on this page" });
    var qm = q.match(/^q(?:uestion)?\s*(\d{1,2})$/i);
    var nq = CORE.norm(q);
    ITEMS.forEach(function (it) {
      var hit = false;
      if (qm) hit = it.kind === "mcq" ? it.g.items.some(function (e) { return e.q === qm[1]; }) : it.entries.some(function (e) { return e.q === qm[1]; });
      else if (nq.length >= 2) {
        var text = it.kind === "mcq" ? it.g.items.map(function (e) { return e.s + " " + e.o.join(" "); }).join(" ") : it.entries.map(function (e) { return e.s; }).join(" ") + " " + method(it).name + " " + it.pid;
        hit = CORE.norm(text + " " + TOP[it.t].name).indexOf(nq) >= 0;
      }
      if (hit) res.push({ href: itemHref(it), label: itemTitle(it, true), sub: TOP[it.t].short + " · " + pagesText(it.pages) });
    });
    TOPICS.forEach(function (t) { if (nq && CORE.norm(t.name + " " + t.short).indexOf(nq) >= 0) res.unshift({ href: "#/topic/" + t.id, label: "Topic: " + t.name, sub: "lesson, formulas and all its questions" }); });
    if (nq.length >= 3 && CORE.norm("build it step by step walkthrough gaussian elimination lu decomposition crout cholesky gram schmidt qr think first").indexOf(nq) >= 0) res.unshift({ href: "#/build/gauss", label: "Build it step by step: Gaussian, LU, Crout, Cholesky, Gram–Schmidt", sub: "one piece of the working per step" });
    if (nq.length >= 3 && CORE.norm("build it step by step walkthrough determinant cofactor cramer inverse adjoint pseudoinverse jacobi gauss seidel sor eigenvalues eigenvectors think first end of semester").indexOf(nq) >= 0) res.unshift({ href: "#/build/det", label: "Build it step by step: determinant, Cramer, inverse, pseudoinverse, Jacobi, Gauss–Seidel, SOR, eigen", sub: "end of semester; one piece of the working per step" });
    if (nq.length >= 3 && CORE.norm("8 likely objectives lu upper lower triangular partial pivoting doolittle forward back substitution pa=lu ly=b quiz").indexOf(nq) >= 0) res.unshift({ href: "#/likely", label: "8 likely objectives: LU", sub: MIDSEM.likely.intro });
    if (nq.length >= 3 && CORE.norm("midsem checklist stages start from zero one algorithm at a time").indexOf(nq) >= 0) res.unshift({ href: "#/checklist", label: "Midsem checklist: one algorithm at a time", sub: MIDSEM.checklist.intro });
    FINAL_DRILLS.forEach(function (k) { var D = ENDSEM.drills[k]; if (nq.length >= 3 && CORE.norm(D.name + " " + D.short + " " + D.intro + " end of semester final exam drill").indexOf(nq) >= 0) res.unshift({ href: "#/drill/" + k, label: "End-of-sem drill: " + D.name, sub: D.intro }); });
    if (nq.length >= 3 && CORE.norm("end of semester final exam guide rules plan checklist mock paper").indexOf(nq) >= 0) { res.unshift({ href: "#/fmock", label: "Mock end-of-semester paper", sub: "short (8 objectives + 2 computations) or long (19 + 6), marked when you submit" }); res.unshift({ href: "#/fchecklist", label: "End-of-semester checklist: one method at a time", sub: ENDSEM.checklist.intro }); res.unshift({ href: "#/final", label: "End-of-semester guide: rules and plan", sub: "Whole course; objectives and computations; 4 d.p., truncated" }); }
    DRILLS.forEach(function (k) { var D = MIDSEM.drills[k]; if (nq.length >= 3 && CORE.norm(D.name + " " + D.short + " " + D.intro + " midsem drill").indexOf(nq) >= 0) res.unshift({ href: "#/drill/" + k, label: "Midsem drill: " + D.name, sub: D.intro }); });
    if (nq.length >= 3 && CORE.norm("theory questions how to solve lecturer samples naive gaussian elimination partial pivoting lu decomposition").indexOf(nq) >= 0) res.unshift({ href: "#/theory", label: "Theory questions: how to solve them", sub: "Your lecturer's sample questions, his notation, and the full working under the midsem rules" });
    if (nq.length >= 3 && "mockmidsemexampapertimedtest".indexOf(nq) >= 0) res.unshift({ href: "#/mock", label: "Mock midsem: a full timed paper", sub: "8 objectives + Gaussian elimination + LU, marked when you submit" });
    if (nq.length >= 3 && "midsemexamrulestruncatepivotingradians".indexOf(nq) >= 0) res.unshift({ href: "#/midsem", label: "Midsem guide: rules and plan of attack", sub: "4 d.p. truncation, partial pivoting, 5×5, radians" });
    GLOSSARY.forEach(function (g) { if (nq.length >= 3 && CORE.norm(g[0]).indexOf(nq) >= 0) res.push({ href: "#/glossary", label: "Glossary: " + plain(g[0]), sub: plain(g[1]).slice(0, 90) }); });
    h += '<p class="muted">' + res.length + ' result(s). Tips: type a page number (<span class="kbd">145</span>), a question number (<span class="kbd">Q12</span>), a topic (<span class="kbd">Cholesky</span>) or any words from a question.</p>';
    return h + '<ul class="list">' + res.slice(0, 200).map(function (r) { return '<li><span class="grow"><a href="' + r.href + '">' + esc(r.label) + '</a><br><span class="small muted">' + esc(r.sub) + "</span></span></li>"; }).join("") + "</ul>";
  }

  // ---------- router ----------
  function render(scrollId) {
    var parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean), v = parts[0] || "", html;
    try {
      if (!v) html = viewDashboard();
      else if (v === "path") html = viewPath();
      else if (v === "topic") html = viewTopic(parts[1]);
      else if (v === "q") html = viewPage(parts[1]);
      else if (v === "w") html = viewWork(parts[1], parts[2]);
      else if (v === "formulas") html = viewFormulas();
      else if (v === "glossary") html = viewGlossary();
      else if (v === "bookmarks") html = viewSaved("bm");
      else if (v === "revisit") html = viewSaved("rv");
      else if (v === "progress") html = viewProgress();
      else if (v === "pages") html = viewPages();
      else if (v === "search") html = viewSearch(decodeURIComponent(parts.slice(1).join("/")));
      else if (v === "midsem") html = viewMidsem();
      else if (v === "drill") html = viewDrill(parts[1]);
      else if (v === "mock") html = viewMock();
      else if (v === "theory") html = viewTheory();
      else if (v === "checklist") html = viewChecklist();
      else if (v === "fchecklist") html = viewChecklist(ENDSEM.checklist);
      else if (v === "final") html = viewFinal();
      else if (v === "fmock") html = viewFMock();
      else if (v === "likely") html = viewLikely();
      else if (v === "build") html = viewBuild(parts[1] || "gauss", parts[2]);
      else html = "<h1>Not found</h1>";
    } catch (err) { html = '<div class="flag">Something went wrong while building this page: ' + esc(err.message) + "</div>"; console.error(err); }
    if (html === null) return;
    stopTimer(false); if (MOCKT) { clearInterval(MOCKT); MOCKT = null; }
    var main = $("#main"); main.innerHTML = html; window.scrollTo(0, 0);
    var pr = $("#practice"); if (pr && pr.closest("details").open) renderPractice(pr);
    main.querySelectorAll(".exam").forEach(function (bx) { try { renderExam(bx, true); } catch (err) { bx.innerHTML = '<div class="flag">Could not build this exercise: ' + esc(err.message) + "</div>"; console.error(err); } });
    if ($("#lkquiz")) renderLk(true);
    if ($("#wk")) wkRender(true);
    var mk = $("#mock"); if (mk) { try { renderMock(mk, true); } catch (err) { mk.innerHTML = '<div class="flag">Could not build the mock paper: ' + esc(err.message) + "</div>"; console.error(err); } }
    var gq = $("#gq"); if (gq) gq.addEventListener("input", function () { var k = gq.value.toLowerCase(); document.querySelectorAll("#gl>div").forEach(function (d) { d.hidden = k && d.dataset.k.indexOf(k) < 0 && d.textContent.toLowerCase().indexOf(k) < 0; }); });
    renderSide(); document.body.classList.remove("menu"); var tp = typeset(main);
    var sid = typeof scrollId === "string" ? scrollId : v === "theory" && parts[1], tg = sid && document.getElementById(sid);
    if (tg) { tg.scrollIntoView({ block: "start" }); Promise.resolve(tp).then(function () { tg.scrollIntoView({ block: "start" }); }); }   // again once the maths has its final height
  }
  function typeset(el) {
    var M = window.MathJax;
    if (M && M.typesetPromise) { if (M.typesetClear) M.typesetClear([el]); return M.typesetPromise([el]).catch(function (e) { console.warn(e); }); }
  }
  window.__typesetMain = function () { typeset($("#main")); };

  // ---------- actions ----------
  document.addEventListener("click", function (ev) {
    var cs = ev.target.closest && ev.target.closest("a[data-ckset]");
    if (cs) { var cp = cs.dataset.ckset.split(","), old = S.ex[cp[0]] || {}; S.ex[cp[0]] = { n: +cp[1], piv: cp[2], seed: old.seed || 2 }; save(); }
    var t = ev.target.closest("[data-act]"); if (!t) return;
    var a = t.dataset.act, id = t.dataset.id;
    if (a === "done" || a === "bm" || a === "rv") {
      var map = S[a]; if (map[id]) delete map[id]; else map[id] = 1; save();
      var lab = { done: ["Mark as understood", "✓ Understood"], bm: ["☆ Bookmark", "★ Bookmarked"], rv: ["↻ Revisit later", "↻ On revisit list"] }[a];
      t.classList.toggle("on", !!map[id]); t.textContent = lab[map[id] ? 1 : 0]; renderSide();
    } else if (a === "opt") {
      var p = +location.hash.split("/")[2], e = CAT_BY_PAGE[p], it = IDX.byPage[p], L = CORE.lessonFor(it.g, LESSONS), chosen = t.dataset.l;
      var keyText = e.o[e.a.charCodeAt(0) - 97];
      var isRight = function (l) { return l === e.a || CORE.sameOpt(e.o[l.charCodeAt(0) - 97], keyText); }; // identical duplicate options (page 293)
      document.querySelectorAll("#opts .opt").forEach(function (b, i) {
        var l = letter(i); b.classList.toggle("right", isRight(l)); b.classList.toggle("wrong", l === chosen && !isRight(l));
        var w = b.querySelector(".why"); if (L && !isRight(l) && (l === chosen)) { var x = CORE.whyWrong(L, e.o[i]); if (x) { w.innerHTML = x; w.hidden = false; } }
      });
      var ok = isRight(chosen);
      if (!(it.id in S.tries)) S.tries[it.id] = ok ? 1 : 0;
      if (!ok) S.rv[it.id] = 1;
      save(); renderSide();
      $("#fb").innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + '">' + (ok ? "Correct!" : "Not quite. The correct answer is (" + e.a + "). It has been added to your revisit list.") + "</div>" + (L ? '<div class="small">Open the sections below to see why.</div>' : "");
      ["s-answer", "s-wrong", "s-idea"].forEach(function (s) { var d = document.getElementById(s); if (d) d.open = true; });
      typeset($("#main"));
    } else if (a === "popt") {
      var box = t.closest(".opts"), ans = box.dataset.pa;
      box.querySelectorAll(".opt").forEach(function (b) { b.classList.toggle("right", b.dataset.l === ans); b.classList.toggle("wrong", b === t && t.dataset.l !== ans); });
      box.nextElementSibling.innerHTML = '<div class="feedback ' + (t.dataset.l === ans ? "ok" : "bad") + '">' + (t.dataset.l === ans ? "Correct!" : "Not quite. Check the hint, then the solution.") + "</div>";
    } else if (a === "goto") {
      ev.preventDefault(); var gt = document.getElementById(t.dataset.id); if (gt) gt.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (a === "stepmode") {
      var on = !t.classList.contains("on"); t.classList.toggle("on", on);
      var st = t.closest(".body").querySelectorAll(".step"); st.forEach(function (s, i) { s.classList.toggle("hidden", on && i > 0); });
      t.nextElementSibling.hidden = !on;
    } else if (a === "nextstep") {
      var hid = t.closest(".body").querySelector(".step.hidden"); if (hid) { hid.classList.remove("hidden"); hid.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      if (!t.closest(".body").querySelector(".step.hidden")) t.hidden = true;
    } else if (a === "mockstart") {
      if (MK === "end") { var fs0 = fmSettings(); S.fmCur = { no: S.fmNo || 1, fmt: fs0.fmt, scope: fs0.scope, limit: fs0.limit, t0: Date.now(), o: {}, v: {}, state: "run" }; }
      else { var ms0 = mockSettings(); S.mockCur = { no: S.mockNo || 1, n: ms0.n, gpiv: ms0.gpiv, piv: ms0.piv, limit: ms0.limit, t0: Date.now(), o: {}, v: {}, state: "run" }; }
      save();
      renderMock($("#mock")); mockScroll();
    } else if (a === "mockopt") {
      var mc = S[mockKeys().cur], mq = t.dataset.q; if (!mc || mc.state !== "run") return;
      if (mc.o[mq] === t.dataset.l) delete mc.o[mq]; else mc.o[mq] = t.dataset.l; save();
      t.parentNode.querySelectorAll(".opt").forEach(function (b) { b.classList.toggle("sel", b.dataset.l === mc.o[mq]); });
    } else if (a === "mocksubmit") {
      var mc2 = S[mockKeys().cur]; if (!mc2 || mc2.state !== "run") return;
      if (!confirm("Submit paper #" + mc2.no + "? You cannot change your answers afterwards.")) return;
      mc2.ms = Date.now() - mc2.t0; mc2.state = "done";
      if (MK === "end") {
        var fp = fmPaper(mc2), sb = 0, sbN = 0; mc2.res = mockMark(mc2, fp);
        fp.th.forEach(function (Q, q) { sb += mc2.res.q[q].tot; sbN += fmMarks(Q); });
        S.fms = [{ no: mc2.no, d: new Date().toISOString().slice(0, 10), fmt: mc2.fmt, scope: mc2.scope, obj: mc2.res.obj, objN: mc2.res.objN, sb: sb, sbN: sbN, ms: mc2.ms }].concat(S.fms || []).slice(0, 20);
        S.fmNo = Math.max(S.fmNo || 1, mc2.no + 1);
      } else {
        mc2.res = mockMark(mc2, mockPaper(mc2));
        S.mocks = [{ no: mc2.no, d: new Date().toISOString().slice(0, 10), n: mc2.n, gpiv: mc2.gpiv !== false, piv: mc2.piv, obj: mc2.res.obj, objN: mc2.res.objN, q1: mc2.res.q[0].tot, q2: mc2.res.q[1].tot, ms: mc2.ms }].concat(S.mocks || []).slice(0, 20);
        S.mockNo = Math.max(S.mockNo || 1, mc2.no + 1);
      }
      save(); renderMock($("#mock")); mockScroll();
    } else if (a === "mocknew") {
      S[mockKeys().cur] = null; save(); renderMock($("#mock")); mockScroll();
    } else if (a === "mockquit") {
      var mq0 = S[mockKeys().cur]; if (!mq0 || !confirm("Discard paper #" + mq0.no + "? Your answers to it will be deleted.")) return;
      S[mockKeys().cur] = null; save(); renderMock($("#mock")); mockScroll();
    } else if (a === "exnew") {
      var eb = t.closest(".exam"); eb.dataset.seed = +eb.dataset.seed + 1; if (eb.dataset.mode === "drill") saveEx(eb);
      if (eb.dataset.mode === "test") { var cx = ckGet(eb.dataset.stage); cx.seed = +eb.dataset.seed; ckSet(eb.dataset.stage, cx); }
      if (TIMER && TIMER.box === eb) stopTimer(false);
      renderExam(eb);
    } else if (a === "extimer") {
      var tb = t.closest(".exam"), disp = tb.querySelector(".timer");
      if (TIMER) { var same = TIMER.box === tb; stopTimer(false); if (same) return; }
      var t0 = Date.now(); disp.textContent = "0:00";
      TIMER = { t0: t0, box: tb, id: setInterval(function () { disp.textContent = mmss(Date.now() - t0); }, 500) };
      t.textContent = "Stop timer"; t.classList.add("on");
    } else if (a === "excheck") {
      var cb = t.closest(".exam"); if (cb.dataset.mode === "test") ckSubmit(cb); else checkExam(cb);
    } else if (a === "cknext") {
      render(t.dataset.to);
    } else if (a === "wkshow" || a === "wknext" || a === "wkback" || a === "wkall" || a === "wkrestart" || a === "wkgo") {
      wkMove(a, +t.dataset.i);
    } else if (a === "wknew") {
      var wset = wkSet(WK.cur.kind); wset.seed++; save(); render();
    } else if (a === "lkopt") {
      var lq = +t.dataset.q, lo = +t.dataset.o, lx = MIDSEM.likely.items[lq];
      if (!LK || lq in LK.ans) return;
      LK.pick[lq] = lo; LK.ans[lq] = LK.opts[lq][lo] === lx.a;
      var lc = $("#lkc-" + lq); lc.innerHTML = lkCard(lq, +lc.dataset.pos); typeset(lc); lkScore();
    } else if (a === "lknew") {
      lkNew(); renderLk(); $("#lkq").scrollIntoView({ block: "start" });
    } else if (a === "lkcover") {
      var ll = $("#lklist"), on = ll.classList.toggle("covered"); t.textContent = on ? "Show all the answers" : "Cover the answers";
      ll.querySelectorAll(".lkans.shown").forEach(function (e) { e.classList.remove("shown"); });
    } else if (a === "lkshow") {
      if ($("#lklist").classList.contains("covered")) t.classList.toggle("shown");
    } else if (a === "ckopen") {
      var ox = ckGet(t.dataset.id); ox.open = true; ckSet(t.dataset.id, ox); renderSide(); render("ck-" + t.dataset.id);
    } else if (a === "ckreset") {
      var RC = t.dataset.which === "end" ? ENDSEM.checklist : MIDSEM.checklist;
      if (confirm("Start the checklist again? Your passes on all " + RC.stages.length + " stages will be cleared.")) { var mx = S.ckBase || CK_SEED; for (var k in S.ck || {}) mx = Math.max(mx, (S.ck[k].seed || 0) + 1); S.ckBase = mx; RC.stages.forEach(function (rs) { if (S.ck) delete S.ck[rs.id]; }); save(); renderSide(); render(); }   // fresh numbers after a restart; the other checklist is kept
    } else if (a === "newnums") {
      var pbox = $("#practice"); pbox.dataset.seed = +pbox.dataset.seed + 1; renderPractice(pbox);
    } else if (a === "reset") {
      if (confirm("Reset all progress, bookmarks and the revisit list?")) { S.done = {}; S.bm = {}; S.rv = {}; S.tries = {}; save(); render(); }
    }
  });
  document.addEventListener("change", function (ev) {
    var wsel = ev.target.closest && ev.target.closest("select[data-wk]");
    if (wsel && WK.cur) { var ws = wkSet(WK.cur.kind), wf = wsel.dataset.wk; ws[wf] = wf === "n" ? +wsel.value : wf === "piv" ? wsel.value === "1" : wsel.value; save(); render(); return; }
    var mset = ev.target.closest && ev.target.closest("select[data-mockset]");
    if (mset) { var mks = mockKeys().set; S[mks] = S[mks] || {}; S[mks][mset.dataset.mockset] = mset.value; save(); return; }
    var s = ev.target.closest && ev.target.closest("select[data-exsel]"); if (!s) return;
    var bx = s.closest(".exam"); bx.dataset[s.dataset.exsel] = s.value;
    if (bx.dataset.mode === "drill") saveEx(bx);
    if (TIMER && TIMER.box === bx) stopTimer(false);
    renderExam(bx);
  });
  document.addEventListener("input", function (ev) {
    var inp = ev.target.closest && ev.target.closest("input[data-mk]"), mcur = S[mockKeys().cur]; if (!inp || !mcur || mcur.state !== "run") return;
    mcur.v[inp.dataset.mk] = inp.value; save();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target.matches && ev.target.matches("input[data-mk]")) {
      ev.preventDefault(); var all = Array.prototype.slice.call(document.querySelectorAll("#mock input[data-mk]:not([disabled])")), nx = all[all.indexOf(ev.target) + 1]; if (nx) nx.focus(); return;
    }
    if (ev.key === "Enter" && ev.target.closest && ev.target.closest(".exin input")) {
      ev.preventDefault(); var eb2 = ev.target.closest(".exam");
      if (eb2.dataset.mode !== "test") { checkExam(eb2); return; }
      var ins = Array.prototype.slice.call(eb2.querySelectorAll(".exin input")), nx2 = ins[ins.indexOf(ev.target) + 1]; if (nx2) nx2.focus();   // never submit a counted test by accident
    }
  });
  document.addEventListener("toggle", function (ev) {
    var d = ev.target; if (d.tagName === "DETAILS" && d.open) { var pr = d.querySelector("#practice"); if (pr && !pr.innerHTML) renderPractice(pr); }
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if ($("#wk") && WK.cur && (ev.key === "ArrowRight" || ev.key === "ArrowLeft")) {
      var wp = WK.pos[WK.cur.kind]; ev.preventDefault();
      wkMove(ev.key === "ArrowLeft" ? "wkback" : wp.rev ? "wknext" : "wkshow"); return;
    }
    var nx = ev.key === "ArrowRight" ? ".navrow .btn.primary" : ev.key === "ArrowLeft" ? ".navrow a.btn:first-child" : null;
    if (nx && $(nx) && $(nx).href) location.href = $(nx).href;
  });
  var sq = $("#search"), tm;
  sq.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(function () { if (sq.value.trim()) location.hash = "#/search/" + encodeURIComponent(sq.value.trim()); }, 300); });
  $("#menuBtn").addEventListener("click", function () { document.body.classList.toggle("menu"); });
  function applyTheme() { document.documentElement.dataset.theme = S.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
  $("#themeBtn").addEventListener("click", function () { S.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; save(); applyTheme(); });
  applyTheme();
  window.addEventListener("hashchange", function () { render(); });
  render();
})();
