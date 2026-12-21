/* walk-final.js: "Build it step by step" for the end-of-semester methods: determinant, Cramer's rule, the adjoint
   inverse, the pseudoinverse, Jacobi, Gauss–Seidel, SOR and eigenvalues (2×2, 3×3, 4×4). Same page and format as
   walk.js: each step is { t, q, say, snap }, and the page highlights whatever is new in the snap.
   The numbers are not worked out again here: each walkthrough takes them, and each step's working, from final.js,
   the engine of the drills and the mock. So a walkthrough cannot disagree with them. tools/check.js confirms that the
   finished working shows every number the question asks for. Blocks marked given: true hold the question's data. */
(function () {
  "use strict";
  if (typeof WALK === "undefined" || typeof FINAL === "undefined") return;
  var H = EXAM._h, S = H.S, f4 = EXAM.f4, g = EXAM.g, U = EXAM.U, al = H.al, par = H.par, bmS = H.bmS, fchop = H.fchop, abs = H.abs;

  // ---------- helpers ----------
  function sub(i, j) { return "<sub>" + (i + 1) + (j === undefined ? "" : String(j + 1)) + "</sub>"; }
  function dm(m) { return "\\[" + m + "\\]"; }
  function lit(t, c) { return { t: String(t), c: c || "" }; }
  function ph(name, i, j) { return { t: name + sub(i, j), c: "ph" }; }
  function mat(id, label, M, cell, opt) {
    var b = { id: id, label: label, type: "mat", bar: -1, rl: false, rows: M.map(function (r, i) { return { key: "r" + i, cells: r.map(function (v, j) { return cell ? cell(i, j, v) : lit(v); }) }; }) };
    if (opt) { if (opt.bar !== undefined) b.bar = opt.bar; if (opt.given) b.given = true; }
    return b;
  }
  function list(id, label, items, opt) { var b = { id: id, label: label, type: "list", items: items.slice() }; if (opt && opt.given) b.given = true; return b; }
  function it(k, name, t) { return { k: k, name: name, t: String(t) }; }
  function frt(a) { return a.d === 1n ? String(a.n) : a.n + "/" + a.d; }       // an exact fraction, as text
  function bmI(M) { return bmS(M.map(function (r) { return r.map(String); })); }
  function T(M) { return M[0].map(function (_, j) { return M.map(function (r) { return r[j]; }); }); }
  function big(M) { return M.map(function (r) { return r.map(function (v) { return BigInt(v); }); }); }
  function mulB(A, B) { return A.map(function (r) { return B[0].map(function (_, j) { return r.reduce(function (s, a, k) { return s + a * B[k][j]; }, 0n); }); }); }
  function gathered(lines) { return "\\[\\begin{gathered}" + lines.join("\\\\ ") + "\\end{gathered}\\]"; }
  function rows3(items) { var out = []; for (var i = 0; i < items.length; i += 3) out.push(items.slice(i, i + 3).join(",\\ ")); return out; }
  // The last step: every answer, in the order the question lists them.
  function answersSay(r, extra) {
    var lines = []; r.answers.forEach(function (p) { lines = lines.concat(rows3(p.items.map(function (x) { return x[0] + "=" + x[1]; }))); });
    return "In the order the question lists them. Decimals to 4 d.p., truncated; whole numbers (determinants, cofactors, eigenvalues) exactly." + (extra || "") + gathered(lines);
  }
  function walker(snap) { var frames = []; return { frames: frames, add: function (t, q, say) { frames.push({ t: t, q: q, say: say, snap: snap() }); } }; }
  function bList(b) { return list("b", "b", b.map(function (v, i) { return it("b" + i, "b" + sub(i), v); }), { given: true }); }

  // ---------- determinant by cofactor expansion along row 1 ----------
  function det(P) {
    var r = FINAL.det(P.A, true), n = r.n, A = P.A, st = r.steps, cur = -1, row1 = false, sg = [], Ms = [], Cs = [], dv = [];
    var W = walker(function () {
      return [mat("A", cur >= 0 ? "A, with row 1 and column " + (cur + 1) + " crossed out" : "A", A, function (i, j, v) {
        return lit(v, cur >= 0 ? (i === 0 && j === cur ? "piv" : i === 0 || j === cur ? "del" : "") : row1 && i === 0 ? "piv" : "");
      }, { given: true }), list("sg", "Signs along row 1", sg), list("M", "Minors", Ms), list("C", "Cofactors", Cs), list("d", "Determinant", dv)];
    });
    sg = A[0].map(function (_, j) { return it("s" + j, "C" + sub(0, j), (j % 2 ? "−" : "+") + "M" + sub(0, j)); });
    W.add("Choose the row and the signs", "You will expand along row 1. Which sign goes with each entry of row 1?",
      "Expand along row 1, as your notes and the past papers do. The signs follow a chessboard that starts with + in the top-left corner, so along row 1 they go + − + " + (n === 4 ? "−" : "") + "." + dm(st[0].math[1]) +
      "So \\(|A|=a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}" + (n === 4 ? "-a_{14}M_{14}" : "") + "\\), where the minor \\(M_{1j}\\) is the determinant left when you cross out row 1 and column \\(j\\).");
    for (var j = 0; j < n; j++) {
      cur = j; Ms.push(it("M" + j, "M" + sub(0, j), r.M[j]));
      W.add("The minor \\(M_{1" + (j + 1) + "}\\)",
        n === 3 ? "Cross out row 1 and column " + (j + 1) + ". What is the 2×2 determinant that is left?" : "Cross out row 1 and column " + (j + 1) + ". Expand the 3×3 that is left along its own first row. What is it?",
        dm(st[1].math[j]) + (j > 0 ? "" : n === 3 ? "For a 2×2: (top-left)(bottom-right) − (top-right)(bottom-left)." : "Inside it, three 2×2 determinants with the signs + − +. Take your time: this is where most marks are lost.") +
        (A[0][j] === 0 ? " Its entry \\(a_{1" + (j + 1) + "}\\) is 0, so this term of \\(|A|\\) will be 0, but the question still asks for the minor." : ""));
    }
    cur = -1; row1 = true; Cs = r.C.map(function (v, k) { return it("C" + k, "C" + sub(0, k), v); });
    W.add("The cofactors \\(C_{1j}\\)", "Attach the signs to the minors. What is each cofactor?", dm(st[2].math[0]) + "Only the minors in the − positions change sign.");
    dv = [it("d", "|A|", r.det)];
    W.add("The determinant \\(|A|\\)", "Multiply each entry of row 1 by its cofactor and add. What is \\(|A|\\)?", dm(st[2].math[1]) + "A whole number, written exactly.");
    if (n === 3) W.add("Check with the diagonal rule", "Copy columns 1 and 2 to the right of \\(A\\). Do the three products going down, minus the three going up, give the same number?", st[3].why + dm(st[3].math[0]));
    W.add("Write the answers", "Which values does the question ask for?", answersSay(r));
    return { frames: W.frames, res: r };
  }

  // ---------- Cramer's rule ----------
  function cramer(P) {
    var r = FINAL.cramer(P.A, P.b, true);
    if (r.singular) return { error: "|A| = 0, so Cramer's rule does not apply (there is no unique solution)." };
    var n = r.n, A = P.A, b = P.b, st = r.steps, cur = -1, dets = [], xs = [];
    var W = walker(function () {
      var out = [mat("Ab", "[A | b]", A.map(function (row, i) { return row.concat([b[i]]); }), null, { bar: n, given: true })];
      if (cur >= 0) out.push(mat("A" + cur, "A" + sub(cur) + ": column " + (cur + 1) + " replaced by b", A.map(function (row, i) { return row.map(function (v, j) { return j === cur ? b[i] : v; }); }), function (i, j, v) { return lit(v, j === cur ? "piv" : ""); }));
      out.push(list("d", "Determinants", dets), list("x", "Unknowns", xs));
      return out;
    });
    W.add("Plan: \\(x_i=|A_i|\\div|A|\\)", "How many determinants do you need, and which one do you work out first?", st[0].why);
    dets.push(it("d", "|A|", r.det));
    W.add("The determinant \\(|A|\\)", "What is \\(|A|\\)? If it is 0, stop: Cramer's rule does not apply.", st[1].why + dm(st[1].math[0]));
    for (var i = 0; i < n; i++) {
      cur = i;
      W.add("Build \\(A_{" + (i + 1) + "}\\)", "Which column of \\(A\\) do you replace by \\(b\\), and what happens to the other columns?",
        "Copy \\(A\\) and put \\(b\\) in column " + (i + 1) + " (boxed). The other columns are copied unchanged." + dm(st[2 + i].math[0]));
      dets.push(it("d" + i, "|A" + sub(i) + "|", r.dets[i]));
      W.add("The determinant \\(|A_{" + (i + 1) + "}|\\)", "Take the determinant of \\(A_{" + (i + 1) + "}\\) the same way as \\(|A|\\). What is it?", dm(st[2 + i].math[1]));
    }
    cur = -1;
    for (i = 0; i < n; i++) {
      xs.push(it("x" + i, "x" + sub(i), f4(r.x[i])));
      W.add("The unknown \\(x_{" + (i + 1) + "}\\)", "\\(x_{" + (i + 1) + "}=|A_{" + (i + 1) + "}|\\div|A|\\). Divide once and truncate to 4 d.p. What is it?",
        dm("x_{" + (i + 1) + "}=\\dfrac{|A_{" + (i + 1) + "}|}{|A|}=\\dfrac{" + r.dets[i] + "}{" + r.det + "}=" + f4(r.x[i])) + (i ? "" : "Divide the two whole numbers in one go: no rounding along the way."));
    }
    W.add("Check: substitute back", "Put the unknowns back into the equations. Does \\(Ax\\) give \\(b\\)?", st[n + 3].why + dm(st[n + 3].math[0]));
    W.add("Write the answers", "Which values does the question ask for?", answersSay(r));
    return { frames: W.frames, res: r };
  }

  // ---------- inverse by the adjoint, then x = A⁻¹b ----------
  function inverse(P) {
    var r = FINAL.inverse(P.A, P.b, true);
    if (r.singular) return { error: "|A| = 0, so A has no inverse." };
    var A = P.A, b = P.b, st = r.steps, dets = [], crow = 0, showAdj = false, showInv = false, xs = [];
    var W = walker(function () {
      var out = [mat("A", "A", A, null, { given: true }), bList(b), list("d", "Determinant", dets),
        mat("C", "Cofactor matrix C", r.C, function (i, j, v) { return i < crow ? lit(v) : ph("C", i, j); })];
      if (showAdj) out.push(mat("adj", "adj A = C<sup>T</sup> (row i of adj A is column i of C)", r.adj));
      if (showInv) out.push(mat("inv", "A<sup>−1</sup> = adj A ÷ " + r.det, r.inv, function (i, j, v) { return lit(f4(v)); }));
      out.push(list("x", "Unknowns x = A<sup>−1</sup>b", xs));
      return out;
    });
    W.add("Plan: \\(A^{-1}=\\frac{1}{|A|}\\,\\text{adj}\\,A\\)", "Which four pieces do you need, and in which order?", st[0].why);
    dets = [it("d", "|A|", r.det)];
    W.add("The determinant \\(|A|\\)", "Expand along row 1. What is \\(|A|\\)? (If it is 0, \\(A\\) has no inverse.)", st[1].why + dm(st[1].math[0]));
    var SIGNS = ["+ − +", "− + −", "+ − +"];
    for (var i = 0; i < 3; i++) {
      crow = i + 1;
      W.add("Cofactors: row " + (i + 1) + " of \\(C\\)",
        "For each entry of row " + (i + 1) + ": cross out its row and column, take the 2×2 determinant that is left, and attach the sign (" + SIGNS[i] + "). What are \\(C_{" + (i + 1) + "1}, C_{" + (i + 1) + "2}, C_{" + (i + 1) + "3}\\)?",
        dm(st[2].math[i]) + (i === 0 ? "These are the cofactors you already used for \\(|A|\\): copy them." : "Watch the signs: row " + (i + 1) + " goes " + SIGNS[i] + "."));
    }
    showAdj = true;
    W.add("The adjoint: transpose \\(C\\)", "Row 1 of adj \\(A\\) is column 1 of \\(C\\). What is adj \\(A\\)?", st[3].why + dm(st[3].math[1]));
    showInv = true;
    W.add("The inverse \\(A^{-1}\\)", "Divide every entry of adj \\(A\\) by \\(|A|=" + r.det + "\\), once each, and truncate to 4 d.p. What is \\(A^{-1}\\)?", st[4].why + dm(st[4].math[0]));
    for (i = 0; i < 3; i++) {
      var row = r.adj[i], ab = row.reduce(function (s, a, k) { return s + a * BigInt(b[k]); }, 0n);
      xs.push(it("x" + i, "x" + sub(i), f4(r.x[i])));
      W.add("The unknown \\(x_{" + (i + 1) + "}\\)", "Row " + (i + 1) + " of adj \\(A\\) times \\(b\\) (whole numbers), then divide by \\(|A|\\) once. What is \\(x_{" + (i + 1) + "}\\)?",
        dm("x_{" + (i + 1) + "}=\\big[" + row.map(function (a, k) { return (k ? "+" : "") + par(a) + par(b[k]); }).join("") + "\\big]\\div" + par(r.det) + "=" + ab + "\\div" + par(r.det) + "=" + f4(r.x[i])) +
        (i ? "" : "The same as row 1 of \\(A^{-1}\\) times \\(b\\), but without carrying the truncated decimals of \\(A^{-1}\\) into the sum, which can move the last digit."));
    }
    W.add("Check: substitute back", "Put the unknowns back into the equations. Does \\(Ax\\) give \\(b\\)?", st[6].why + dm(st[6].math[0]));
    W.add("Write the answers", "Which values does the question ask for?", answersSay(r));
    return { frames: W.frames, res: r };
  }

  // ---------- pseudoinverse: tall (least squares) or wide (minimum norm) ----------
  function pinv(P) {
    var r = FINAL.pinv(P.A, P.b, true);
    if (r.singular) return { error: "The 2×2 matrix AᵀA (or AAᵀ) has determinant 0, so this formula does not apply." };
    var A = P.A, b = P.b, tall = r.tall, m = A.length, nn = A[0].length, st = r.steps, Ab = big(A), At = T(Ab), bb = b.map(BigInt);
    var Gs = tall ? "A^TA" : "AA^T", Gh = tall ? "A<sup>T</sup>A" : "AA<sup>T</sup>";
    var adj = [[r.G[1][1], -r.G[0][1]], [-r.G[1][0], r.G[0][0]]], N = tall ? mulB(adj, At) : mulB(At, adj);
    var w = tall ? At.map(function (row) { return row.reduce(function (s, a, k) { return s + a * bb[k]; }, 0n); }) : adj.map(function (row) { return row[0] * bb[0] + row[1] * bb[1]; });
    var rowsX = tall ? adj : At, xn = rowsX.map(function (row) { return row[0] * w[0] + row[1] * w[1]; });
    var showAt = false, Gr = 0, dets = [], showAdj = false, showN = false, showP = false, ws = [], xs = [];
    var W = walker(function () {
      var out = [mat("A", "A (" + m + "×" + nn + ", " + (tall ? "tall" : "wide") + ")", A, null, { given: true }), bList(b)];
      if (showAt) out.push(mat("At", "A<sup>T</sup> (" + nn + "×" + m + ")", At));
      out.push(mat("G", Gh + " (2×2)", r.G, function (i, j, v) { return i < Gr ? lit(v) : ph("g", i, j); }));
      if (showAdj) out.push(list("dG", "Determinant", dets), mat("adj", "adj(" + Gh + ")", adj));
      if (showN) out.push(mat("N", (tall ? "adj(A<sup>T</sup>A) A<sup>T</sup>" : "A<sup>T</sup> adj(AA<sup>T</sup>)") + " (whole numbers)", N));
      if (showP) out.push(mat("P", "A<sup>+</sup> = that ÷ " + r.det + " (" + nn + "×" + m + ")", r.P, function (i, j, v) { return lit(f4(v)); }));
      if (ws.length) out.push(list("w", tall ? "A<sup>T</sup>b" : "w = adj(AA<sup>T</sup>) b", ws));
      out.push(list("x", "Unknowns x = A<sup>+</sup>b", xs));
      return out;
    });
    W.add(tall ? "Plan: least squares" : "Plan: the minimum-norm solution", "\\(A\\) is " + m + "×" + nn + ". Is it tall or wide, and which formula for \\(A^+\\) does that give?", st[0].why);
    showAt = true;
    W.add("Transpose: \\(A^T\\)", "What is \\(A^T\\)?", "The rows of \\(A\\) become the columns of \\(A^T\\)." + dm("A^T=" + bmI(At)));
    var cols = tall ? T(Ab) : Ab;
    for (var i = 0; i < 2; i++) {
      Gr = i + 1;
      var lines = [0, 1].map(function (j) { return "(" + Gs + ")_{" + (i + 1) + (j + 1) + "}&=" + cols[i].map(function (a, k) { return (k ? "+" : "") + par(a) + par(cols[j][k]); }).join("") + "=" + r.G[i][j]; });
      W.add("Row " + (i + 1) + " of \\(" + Gs + "\\)",
        (tall ? "Entry \\((i,j)\\) is column \\(i\\) of \\(A\\) dotted with column \\(j\\)." : "Entry \\((i,j)\\) is row \\(i\\) of \\(A\\) dotted with row \\(j\\).") + " What are the two entries of row " + (i + 1) + "?",
        dm("\\begin{aligned}" + lines.join("\\\\ ") + "\\end{aligned}") + (i ? "The matrix is symmetric: entry (2,1) equals entry (1,2), a free check." : ""));
    }
    showAdj = true; dets = [it("dG", "|" + Gh + "|", r.det)];
    W.add("Determinant and adjoint of \\(" + Gs + "\\)", "For a 2×2 \\(\\begin{bmatrix}p&q\\\\r&s\\end{bmatrix}\\): the determinant is \\(ps-qr\\); the adjoint swaps \\(p\\) and \\(s\\) and changes the signs of \\(q\\) and \\(r\\). What are they here?",
      dm(st[2].math[0]) + dm(st[2].math[1]) + "The inverse itself would be the adjoint divided by " + r.det + dm(st[2].math[2]) + "but you do not need its decimals: the next steps divide once, at the end.");
    showN = true;
    W.add(tall ? "Multiply: \\(\\text{adj}(A^TA)\\,A^T\\)" : "Multiply: \\(A^T\\,\\text{adj}(AA^T)\\)", "Multiply the whole numbers first. What is the product?", dm(st[3].math[0]) + "It has the shape of \\(A^T\\): " + nn + "×" + m + ".");
    showP = true;
    W.add("\\(A^+\\): divide once", "Divide each entry by " + r.det + " once and truncate to 4 d.p. What is \\(A^+\\)?", dm(st[3].math[1]));
    ws = w.map(function (v, k) { return it("w" + k, (tall ? "(A<sup>T</sup>b)" : "w") + sub(k), v); });
    W.add(tall ? "\\(A^Tb\\)" : "\\(w=\\text{adj}(AA^T)\\,b\\)", tall ? "Multiply \\(A^T\\) by \\(b\\). What do you get (whole numbers)?" : "Multiply adj\\((AA^T)\\) by \\(b\\). What do you get (whole numbers)?", dm(st[4].math[0]));
    for (i = 0; i < nn; i++) {
      xs.push(it("x" + i, "x" + sub(i), f4(r.x[i])));
      W.add("The unknown \\(x_{" + (i + 1) + "}\\)", (tall ? "Row " + (i + 1) + " of adj\\((A^TA)\\)" : "Row " + (i + 1) + " of \\(A^T\\)") + " times that vector, then divide by " + r.det + " once. What is \\(x_{" + (i + 1) + "}\\)?",
        dm("x_{" + (i + 1) + "}=\\big[" + par(rowsX[i][0]) + par(w[0]) + "+" + par(rowsX[i][1]) + par(w[1]) + "\\big]\\div" + par(r.det) + "=" + xn[i] + "\\div" + par(r.det) + "=" + f4(r.x[i])));
    }
    W.add(tall ? "Check: the leftover error" : "Check: \\(Ax=b\\)", tall ? "Least squares does not make \\(Ax=b\\) exactly. How close does it get?" : "Does \\(Ax\\) give \\(b\\)?", st[5].why + dm(st[5].math[0]));
    W.add("Write the answers", "Which values does the question ask for?", answersSay(r));
    return { frames: W.frames, res: r };
  }

  // ---------- Jacobi, Gauss–Seidel, SOR ----------
  function iter(P) {
    var kind = P.kind, r = FINAL.iter(kind, P.A, P.b, P.x0, P.K || 3, P.omega, true);
    if (r.singular) return { error: "A diagonal entry is 0, so this method cannot start." };
    var n = P.A.length, K = r.K, st = r.steps, showX0 = false, its = [];
    var W = walker(function () {
      var out = [mat("Ab", "[A | b] (the diagonal is boxed)", P.A.map(function (row, i) { return row.concat([P.b[i]]); }), function (i, j, v) { return lit(v, i === j ? "piv" : ""); }, { bar: n, given: true })];
      if (showX0) out.push(list("x0", "x<sup>(0)</sup>, the start" + (kind === "sor" ? ", with ω = " + P.omega : ""), P.x0.map(function (v, i) { return it("a" + i, "x" + sub(i), g(U(v))); }), { given: true }));
      its.forEach(function (items, k) { out.push(list("x" + (k + 1), "Iteration " + (k + 1) + ": x<sup>(" + (k + 1) + ")</sup>", items)); });
      return out;
    });
    W.add("Check diagonal dominance", "In each row, is \\(|a_{ii}|\\) bigger than the sum of the other \\(|a_{ij}|\\)?", st[0].why + dm(st[0].math[0]));
    showX0 = true;
    W.add("Make each \\(x_i\\) the subject",
      kind === "jacobi" ? "Rewrite equation \\(i\\) to give \\(x_i\\). In Jacobi, which iteration do the values on the right come from?" :
        kind === "gs" ? "Rewrite equation \\(i\\) to give \\(x_i\\). In Gauss–Seidel, which values on the right are new and which are old?" : "What does SOR add to Gauss–Seidel, and what does \\(\\omega\\) do?",
      st[1].why + dm(st[1].math[0]) + dm(st[1].math[1]));
    for (var k = 0; k < K; k++) {
      its.push([]);
      for (var i = 0; i < n; i++) {
        its[k].push(it("x" + i, "x" + sub(i), f4(r.its[k].x[i])));
        var X = "x_{" + (i + 1) + "}^{(" + (k + 1) + ")}", q;
        if (kind === "jacobi") q = "Jacobi uses only the values of iteration " + k + ". What is \\(" + X + "\\)?";
        else if (i === 0) q = "Nothing new exists yet in this iteration, so \\(x_1\\) uses the values of iteration " + k + (kind === "sor" ? ", then the blend with ω" : "") + ". What is \\(" + X + "\\)?";
        else q = "Use the new value" + (i > 1 ? "s" : "") + " you have just written (" + (i > 1 ? "\\(x_1\\) to \\(x_{" + i + "}\\)" : "\\(x_1\\)") + ") and the old ones after \\(x_{" + (i + 1) + "}\\)" + (kind === "sor" ? ", then blend with ω" : "") + ". What is \\(" + X + "\\)?";
        var say = dm(st[2 + k].math[i]);
        if (k === 0 && i === 0) say += "Type the whole expression into the calculator in one go, then truncate the result to 4 d.p.";
        if (i === n - 1 && k > 0) say += "Iteration " + (k + 1) + " is done. The largest change from iteration " + k + " is " + f4(r.its[k].change) + ": you stop when it is below the tolerance the question gives, or after the number of iterations it asks for.";
        W.add("Iteration " + (k + 1) + ": \\(x_{" + (i + 1) + "}\\)", q, say);
      }
    }
    W.add("The table of iterations", "Put the iterations side by side. Are the values settling down?", st[2 + K].why + dm(st[2 + K].math[0]));
    W.add("Write the answers", "Which values does the question ask for?", answersSay(r));
    return { frames: W.frames, res: r };
  }

  // ---------- eigenvalues and eigenvectors (2×2, 3×3, the past papers' 4×4) ----------
  var LETTERS = ["p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z<sub>1</sub>", "z<sub>2</sub>"];
  function eigen(P) {
    var kind = P.kind, r = FINAL.eigen(kind, P.A, P.layout || null, P.k || 0, true);
    if (r.bad) return { error: "These numbers do not give whole-number eigenvalues with one free unknown each." };
    var n = P.A.length, A = P.A, cf = FINAL.charFactor(big(A)), st = r.steps;
    var showAL = false, gone = [], poly = "", lams = [], cur = -1, reduced = false, vecs = [], comps = [], e2 = 0;
    var W = walker(function () {
      var out = [mat("A", "A", A, null, { given: true })];
      if (showAL) out.push(mat("AL", "A − λI" + (gone.length ? " (crossed out: the rows and columns already expanded along)" : ""), A, function (i, j, v) {
        return lit(i === j ? (v === 0 ? "−λ" : v + "−λ") : v, gone.indexOf(i) >= 0 || gone.indexOf(j) >= 0 ? "del" : "");
      }));
      if (poly) out.push(list("p", "Characteristic polynomial", [it("p", "p(λ)", poly)]));
      if (lams.length) out.push(list("l", "Eigenvalues (ascending)", lams));
      if (cur >= 0) {
        var e = r.vecs[cur];
        out.push(reduced ? mat("R" + cur, "A − (" + e.lam + ")I, row reduced (boxed: the free column)", e.R, function (i, j, v) { return lit(frt(v), j === e.free ? "piv" : ""); })
          : mat("M" + cur, "A − (" + e.lam + ")I", e.M, function (i, j, v) { return lit(frt(v)); }));
      }
      if (vecs.length) out.push(list("v", "Eigenvectors (free unknown = 1)", vecs));
      if (comps.length) out.push(list("c", "The unknowns p, q, … (each V scaled so the component shown as 10 is 10)", comps));
      if (e2 >= 1) out.push(mat("X", "X (eigenvectors in the columns)", r.X), mat("Dk", "D<sup>" + r.k + "</sup>", [[r.Dk[0], 0n], [0n, r.Dk[1]]]));
      if (e2 >= 2) out.push(list("dX", "Determinant of X", [it("dX", "|X|", r.dX)]), mat("adjX", "adj X", r.adjX));
      if (e2 >= 3) out.push(mat("XD", "XD<sup>" + r.k + "</sup>", r.XD));
      if (e2 >= 4) out.push(mat("Ak", "A<sup>" + r.k + "</sup>", r.Ak));
      return out;
    });
    function lin(m) { return cf.lin.slice(0, m).map(function (l) { return "(" + l + " − λ)"; }).join(""); }
    var quad = "λ²" + (cf.t === 0n ? "" : (cf.t > 0n ? " − " : " + ") + abs(cf.t) + "λ") + (cf.det === 0n ? "" : (cf.det > 0n ? " + " : " − ") + abs(cf.det));
    showAL = true;
    W.add("Set up \\(A-\\lambda I\\)", "What do you subtract from \\(A\\) to get \\(A-\\lambda I\\), and where?",
      "Subtract \\(\\lambda\\) from each diagonal entry; every other entry stays. The eigenvalues are the roots of \\(p(\\lambda)=\\det(A-\\lambda I)=0\\)." + dm(st[0].math[0]));
    cf.text.forEach(function (t, q) {
      var d = A[t.k][t.k];
      gone.push(t.k); poly = lin(q + 1) + " × |" + (t.size - 1) + "×" + (t.size - 1) + " block|";
      W.add("Expand along " + t.how + " " + (t.k + 1), "Which " + (q ? "" : "row or column of \\(A-\\lambda I\\) ") + "has only one nonzero entry left? Expand along it: what survives?",
        "In " + t.how + " " + (t.k + 1) + " every entry except the diagonal one, \\(" + d + "-\\lambda\\), is 0 (ignoring what is already crossed out). So the expansion along it has a single term: \\((" + d + "-\\lambda)\\) times the determinant left when you cross out row " + (t.k + 1) + " and column " + (t.k + 1) + ". Its sign is +, because it sits on the diagonal.");
    });
    poly = (cf.lin.length ? lin(cf.lin.length) + " × " : "") + "(" + quad + ")";
    W.add(cf.lin.length ? "The 2×2 block that is left" : "The characteristic polynomial", "For a 2×2 block \\(\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\), \\((a-\\lambda)(d-\\lambda)-bc=\\lambda^2-(a+d)\\lambda+(ad-bc)\\). What is it here?",
      dm(st[0].math[1]) + dm(st[0].math[2]) + "So \\(p(\\lambda)\\) is a product of simple factors: no cubic or quartic to solve.");
    lams = r.lams.map(function (l, q) { return it("l" + q, "λ" + sub(q), l); });
    W.add("The eigenvalues", "Set \\(p(\\lambda)=0\\). What are the roots, in ascending order?", st[1].why + dm(st[1].math[0]) + dm(st[1].math[1]));
    var li = 0;
    r.vecs.forEach(function (e, q) {
      var vs = st[2 + q], L = "\\lambda_{" + (q + 1) + "}=" + e.lam;
      cur = q; reduced = false;
      W.add("\\(" + L + "\\): the matrix \\(A-(" + e.lam + ")I\\)", "Subtract " + e.lam + " from each diagonal entry of \\(A\\). What matrix do you get?", dm(vs.math[0]));
      reduced = true;
      W.add("\\(" + L + "\\): row reduce", "Row reduce \\(A-(" + e.lam + ")I\\). Which row becomes all zeros, and which unknown is free?",
        "Gaussian elimination, down to reduced row echelon form (exact fractions, no decimals). A row of zeros appears: that is what makes " + e.lam + " an eigenvalue. The column without a leading 1 (boxed) belongs to the free unknown." + dm(vs.math[1]));
      vecs.push(it("v" + q, "v" + sub(q), "(" + e.v.map(frt).join(", ") + ")"));
      W.add("\\(" + L + "\\): read off \\(v_{" + (q + 1) + "}\\)", "Set the free unknown to 1. What are the other components?",
        dm(vs.math[2]) + dm(vs.math[3]) + (kind === "eig4" ? "" : "Write each component as a decimal to 4 d.p. (truncated) in the answers."));
      if (kind === "eig4") {
        e.w.forEach(function (z, c) { if (c !== e.fix) { comps.push(it("c" + li, LETTERS[li] + " (V" + sub(q) + ")", f4(fchop(z)))); li++; } });
        W.add("\\(" + L + "\\): scale \\(V_{" + (q + 1) + "}\\)", "Component " + (e.fix + 1) + " must be 10. What do you multiply \\(v_{" + (q + 1) + "}\\) by, and what are the unknown components?",
          "Any nonzero multiple of an eigenvector is still an eigenvector, so multiply the whole vector by \\(10\\div" + par(frt(e.v[e.fix]).replace(/^(-?\d+)\/(\d+)$/, "\\tfrac{$1}{$2}")) + "\\). Then truncate each unknown component to 4 d.p." + dm(vs.math[4]));
      }
    });
    cur = -1;
    if (kind === "eig2") {
      var sd = st[2 + n];
      e2 = 1; W.add("\\(X\\) and \\(D^{" + r.k + "}\\)", "Put the eigenvectors (as whole numbers) in the columns of \\(X\\), and the eigenvalues on the diagonal of \\(D\\). What is \\(D^{" + r.k + "}\\)?", sd.why + dm(sd.math[0]));
      e2 = 2; W.add("\\(|X|\\) and \\(\\text{adj}\\,X\\)", "What are the determinant and the adjoint of \\(X\\)? (Swap the diagonal, negate the other two.)", dm(sd.math[1]));
      e2 = 3; W.add("\\(XD^{" + r.k + "}\\)", "Multiply column \\(j\\) of \\(X\\) by \\(\\lambda_j^{" + r.k + "}\\). What is \\(XD^{" + r.k + "}\\)?", dm(sd.math[2]));
      e2 = 4; W.add("\\(A^{" + r.k + "}=XD^{" + r.k + "}X^{-1}\\)", "Multiply \\(XD^{" + r.k + "}\\) by adj \\(X\\), then divide by \\(|X|\\). What is \\(A^{" + r.k + "}\\)?", dm(sd.math[3]) + "Whole numbers: the division by \\(|X|\\) always comes out exactly.");
    }
    W.add("Write the answers", "Which values does the question ask for?", answersSay(r));
    return { frames: W.frames, res: r };
  }

  // ---------- the numbers to choose from: your notes' worked examples, the past papers, or random ----------
  var SOR_SYS = { A: [[20, 1, -2], [3, 20, -1], [2, -3, 20]], b: [17, -18, 25] };
  var NOTES = {
    det: [{ title: "Your notes' example (|A| = −23)", A: [[1, 2, -1], [0, 4, 1], [3, 5, -9]] }, { title: "Your notes' example (|A| = 5)", A: [[5, -3, 2], [1, 0, 2], [2, -1, 3]] }],
    cramer: [{ title: "Your notes' example: 2x + 3y = 2, −5x + 7y = 3", A: [[2, 3], [-5, 7]], b: [2, 3] }],
    inverse: [{ title: "Your notes' example (|A| = −3)", A: [[1, 2, 3], [4, 5, 6], [8, 8, 9]], b: [6, 15, 24] }],
    pinv: [{ title: "Your notes' example (3×2, tall)", A: [[1, 2], [3, 4], [5, 6]], b: [7, 8, 9] }],
    jacobi: [{ title: "Your notes' example (3×3, 5 iterations)", A: [[4, 1, 1], [1, 5, 2], [1, 2, 3]], b: [2, -6, -4], x0: [0, 0, 0], K: 5 }],
    gs: [{ title: "Your notes' example (3×3, from (1, 1, 1))", A: SOR_SYS.A, b: SOR_SYS.b, x0: [1, 1, 1], K: 3 }],
    sor: [{ title: "Your notes' example (ω = 1.25, 4 iterations)", A: SOR_SYS.A, b: SOR_SYS.b, x0: [1, 1, 1], K: 4, omega: 1.25 }],
    eig2: [{ title: "Your notes' example: [[4, 1], [0, 2]] and A⁵", A: [[4, 1], [0, 2]], k: 5 }, { title: "Your notes' example: [[2, 1], [1, 2]] (A³ added for practice)", A: [[2, 1], [1, 2]], k: 3 }],
    eig3: [{ title: "Your notes' example (λ = −1, 2, 4)", A: [[4, 8, 3], [0, -1, 0], [0, -2, 2]] }]
  };
  var NOTE_SRC = { jacobi: " Your notes round, so a last digit there can differ by 1 from the truncated numbers here.", sor: " Your notes round, so a last digit there can differ by 1 from the truncated numbers here." };
  var PAST = { eig4: ["A-Q22", "B-eig1", "C-Q5", "E-Q24", "G-eig", "H-eig", "K-Q23"], gs: ["A-Q11", "E-GS", "G-GS"], jacobi: ["H-Q11", "J-Q8", "K-Q19"] };
  function firstPage(pid) { var ps = (typeof CATALOGUE !== "undefined" ? CATALOGUE : []).filter(function (c) { return c.g === pid; }).map(function (c) { return c.p; }); return ps.length ? Math.min.apply(null, ps) : null; }
  function pastOK(kind, pid) { var PP = typeof PROBLEMS !== "undefined" && PROBLEMS[pid]; return !!PP && (kind === "eig4" ? PP.type === "eigen" : PP.type === kind); }
  function sourceList(kind) {
    var out = (NOTES[kind] || []).map(function (X, i) { return { id: "nt-" + (i + 1), title: X.title }; });
    (PAST[kind] || []).forEach(function (pid) { if (pastOK(kind, pid)) out.push({ id: "pp-" + pid, title: "Past paper: " + WALK.setLabel(pid) + " (page " + firstPage(pid) + ")" }); });
    return out;
  }
  function makeProblem(kind, set) {
    var src = set.src || "rand", P;
    if (src.indexOf("nt-") === 0) {
      var X = (NOTES[kind] || [])[+src.slice(3) - 1];
      if (X) { P = { kind: kind, n: X.A.length, A: X.A, b: X.b, x0: X.x0, K: X.K, omega: X.omega, k: X.k };
        P.sample = { q: FINAL.question(P), source: X.title.replace(/ \(.*\)$|: .*$/, "") + ", worked here with the exam rules (4 d.p., truncated)." + (NOTE_SRC[kind] || "") }; return P; }
    } else if (src.indexOf("pp-") === 0 && pastOK(kind, src.slice(3))) {
      var pid = src.slice(3), PP = PROBLEMS[pid];
      P = kind === "eig4" ? { kind: kind, n: 4, A: PP.A, layout: PP.layout } : { kind: kind, n: 4, A: PP.A, b: PP.b, x0: PP.x0, K: 3 };
      P.sample = { q: FINAL.question(P), href: "#/w/" + pid, source: "Past paper, " + WALK.setLabel(pid) + ", page " + firstPage(pid) + "." + (kind === "eig4" ? "" : " The paper says rounded; here every number is truncated, so a last digit can differ by 1 (inside the margin).") };
      return P;
    }
    return FINAL.generate(kind, set.n, set.seed, set.piv);
  }

  // ---------- register the methods ----------
  var BUILD = { det: det, cramer: cramer, inverse: inverse, pinv: pinv, jacobi: iter, gs: iter, sor: iter, eig2: eigen, eig3: eigen, eig4: eigen };
  var NAMES = { det: "Determinant by cofactor expansion", cramer: "Cramer's rule", inverse: "Inverse by the adjoint, then x = A⁻¹b", pinv: "Pseudoinverse A⁺",
    jacobi: "Jacobi (Gauss–Jacobi) iteration", gs: "Gauss–Seidel iteration", sor: "SOR (successive over-relaxation)", eig2: "Eigenvalues and eigenvectors (2×2) and Aᵏ",
    eig3: "Eigenvalues and eigenvectors (3×3)", eig4: "Eigenvalues and eigenvectors (the past papers' 4×4)" };
  Object.keys(BUILD).forEach(function (kind) {
    WALK.KINDS[kind] = { name: NAMES[kind], final: true, build: BUILD[kind], samples: [], sizes: FINAL.SIZES[kind],
      versions: kind === "pinv" ? [["1", "tall (least squares)"], ["0", "wide (minimum norm)"]] : null,
      ask: function (P) { return FINAL.question(P); }, given: function (P) { return FINAL.given(P); },
      sourceList: function () { return sourceList(kind); }, makeProblem: function (set) { return makeProblem(kind, set); } };
  });
})();
