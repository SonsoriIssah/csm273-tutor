/* solvers.js: the numerical methods of CSM 273, written to EXPLAIN as well as compute.
   Every solver returns { steps:[{h,why,math:[latex...]}], answers:[{part, items:[[label,value]]}], ...results }.
   Intermediate values keep full precision; numbers are rounded to 4 d.p. only for display, except in the
   iterative methods, where the exam says "all computations rounded to four decimal places", so each new
   component is rounded as soon as it is computed (that is what the answer key does). */
var NM = (function () {
  "use strict";
  // ---------- formatting ----------
  function r4(x) { var v = Math.sign(x) * Math.round(Math.abs(x) * 1e4 + 1e-9) / 1e4; return v === 0 ? 0 : v; }
  function fmt(x) {
    if (x === null || x === undefined || !isFinite(x)) return "?";
    var v = r4(x);
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    return v.toFixed(4);
  }
  function pn(x) { return "(" + fmt(x) + ")"; }                 // number in brackets, safe for products
  function bm(M, f) { f = f || fmt; return "\\begin{bmatrix}" + M.map(function (r) { return r.map(f).join("&"); }).join("\\\\") + "\\end{bmatrix}"; }
  function colv(v, f) { return bm(v.map(function (x) { return [x]; }), f); }
  function zeros(n, m) { var M = []; for (var i = 0; i < n; i++) { M.push([]); for (var j = 0; j < (m || n); j++) M[i].push(0); } return M; }
  function eye(n) { var M = zeros(n); for (var i = 0; i < n; i++) M[i][i] = 1; return M; }
  function copy(M) { return M.map(function (r) { return r.slice(); }); }
  function sub(a, i, j) { return a + "_{" + (i + 1) + (j === undefined ? "" : String(j + 1)) + "}"; }
  function minusTerms(pairs) { // pairs [[coef, value]] → "- (c)(v) - (c)(v)"
    return pairs.map(function (p) { return " - " + pn(p[0]) + pn(p[1]); }).join("");
  }

  // ---------- triangular solves ----------
  // Forward substitution for lower-triangular L (any diagonal). names: {L:'l', y:'y', b:'b'}
  function forward(L, b, nm) {
    var n = L.length, y = [], lines = [];
    for (var i = 0; i < n; i++) {
      var s = 0, sym = [], pairs = [];
      for (var j = 0; j < i; j++) { s += L[i][j] * y[j]; sym.push(sub(nm.L, i, j) + sub(nm.y, j)); pairs.push([L[i][j], y[j]]); }
      y[i] = (b[i] - s) / L[i][i];
      var unit = Math.abs(L[i][i] - 1) < 1e-12;
      var lhs = sub(nm.y, i) + " = ";
      var symb = i === 0 ? sub(nm.b, i) : sub(nm.b, i) + " - (" + sym.join("+") + ")";
      if (!unit) symb = "\\dfrac{" + symb + "}{" + sub(nm.L, i, i) + "}";
      var num = fmt(b[i]) + minusTerms(pairs);
      if (!unit) num = "\\dfrac{" + num + "}{" + fmt(L[i][i]) + "}";
      lines.push(lhs + symb + (i === 0 && unit ? "" : " = " + num) + " = " + fmt(y[i]));
    }
    return { y: y, lines: lines };
  }
  // Back substitution for upper-triangular U (any diagonal). U given as function(i,j) name+value.
  function backward(U, y, nm) {
    var n = U.length, x = [], lines = [];
    for (var i = n - 1; i >= 0; i--) {
      var s = 0, sym = [], pairs = [];
      for (var j = i + 1; j < n; j++) { s += U[i][j] * x[j]; sym.push(nm.Uname(i, j) + sub(nm.x, j)); pairs.push([U[i][j], x[j]]); }
      x[i] = (y[i] - s) / U[i][i];
      var unit = Math.abs(U[i][i] - 1) < 1e-12;
      var symb = i === n - 1 ? sub(nm.y, i) : sub(nm.y, i) + " - (" + sym.join("+") + ")";
      if (!unit) symb = "\\dfrac{" + symb + "}{" + nm.Uname(i, i) + "}";
      var num = fmt(y[i]) + minusTerms(pairs);
      if (!unit) num = "\\dfrac{" + num + "}{" + fmt(U[i][i]) + "}";
      lines.push(sub(nm.x, i) + " = " + symb + " = " + num + " = " + fmt(x[i]));
    }
    return { x: x, lines: lines };
  }
  function matvec(A, x) { return A.map(function (r) { return r.reduce(function (s, a, j) { return s + a * x[j]; }, 0); }); }
  function checkStep(A, x, b) {
    var Ax = matvec(A, x);
    return { h: "Check your answer (always do this in the exam if time allows)",
      why: "Multiply the original matrix \\(A\\) by your \\(x\\). You should get back \\(b\\) (up to rounding). If one entry is far off, you made an arithmetic slip in that row.",
      math: ["A x = " + bm(A) + colv(x), "A x = " + colv(Ax) + " \\approx " + colv(b) + " = b"] };
  }

  // ---------- Doolittle ----------
  function doolittle(A, b) {
    var n = A.length, L = eye(n), U = zeros(n), steps = [];
    steps.push({ h: "Write down what Doolittle's method looks for",
      why: "Doolittle factorises \\(A=LU\\) with ones on the diagonal of \\(L\\). Multiplying \\(L\\) by \\(U\\) and matching each entry with \\(A\\) gives one equation per unknown. The equations are solved in a zig-zag order: row 1 of \\(U\\), column 1 of \\(L\\), row 2 of \\(U\\), column 2 of \\(L\\), and so on. In this order every equation has exactly one new unknown.",
      math: ["u_{kj} = a_{kj} - \\sum_{s=1}^{k-1} l_{ks}u_{sj}\\ (j\\ge k), \\qquad l_{ik} = \\dfrac{a_{ik} - \\sum_{s=1}^{k-1} l_{is}u_{sk}}{u_{kk}}\\ (i>k)"] });
    for (var k = 0; k < n; k++) {
      var lines = [];
      for (var j = k; j < n; j++) {
        var s = 0, sym = [], pairs = [];
        for (var t = 0; t < k; t++) { s += L[k][t] * U[t][j]; sym.push(sub("l", k, t) + sub("u", t, j)); pairs.push([L[k][t], U[t][j]]); }
        U[k][j] = A[k][j] - s;
        lines.push(k === 0 ? sub("u", k, j) + " = " + sub("a", k, j) + " = " + fmt(U[k][j])
          : sub("u", k, j) + " = " + sub("a", k, j) + " - (" + sym.join("+") + ") = " + fmt(A[k][j]) + minusTerms(pairs) + " = " + fmt(U[k][j]));
      }
      steps.push({ h: "Row " + (k + 1) + " of \\(U\\)",
        why: k === 0 ? "Row 1 of \\(L\\) is \\([1,0,0,0]\\), so (row 1 of \\(L\\))·(column \\(j\\) of \\(U\\)) is just \\(u_{1j}\\). Row 1 of \\(U\\) is therefore a copy of row 1 of \\(A\\)."
          : "Entry \\((" + (k + 1) + ",j)\\) of \\(LU\\) is \\(l_{" + (k + 1) + "1}u_{1j}+\\dots+1\\cdot u_{" + (k + 1) + "j}\\). Everything except \\(u_{" + (k + 1) + "j}\\) is already known, so subtract it from \\(a_{" + (k + 1) + "j}\\).",
        math: lines });
      if (k < n - 1) {
        lines = [];
        for (var i = k + 1; i < n; i++) {
          s = 0; sym = []; pairs = [];
          for (t = 0; t < k; t++) { s += L[i][t] * U[t][k]; sym.push(sub("l", i, t) + sub("u", t, k)); pairs.push([L[i][t], U[t][k]]); }
          L[i][k] = (A[i][k] - s) / U[k][k];
          lines.push(k === 0 ? sub("l", i, k) + " = \\dfrac{" + sub("a", i, k) + "}{u_{11}} = \\dfrac{" + fmt(A[i][k]) + "}{" + fmt(U[0][0]) + "} = " + fmt(L[i][k])
            : sub("l", i, k) + " = \\dfrac{" + sub("a", i, k) + " - (" + sym.join("+") + ")}{" + sub("u", k, k) + "} = \\dfrac{" + fmt(A[i][k]) + minusTerms(pairs) + "}{" + fmt(U[k][k]) + "} = " + fmt(L[i][k]));
        }
        steps.push({ h: "Column " + (k + 1) + " of \\(L\\)",
          why: "Entry \\((i," + (k + 1) + ")\\) of \\(LU\\) contains \\(l_{i" + (k + 1) + "}u_{" + (k + 1) + (k + 1) + "}\\) plus terms already known. Subtract the known terms and divide by the pivot \\(u_{" + (k + 1) + (k + 1) + "}\\). These numbers are exactly the multipliers Gaussian elimination would use.",
          math: lines });
      }
    }
    steps.push({ h: "Result of the factorisation", why: "Collect the numbers. A quick sanity check: \\(u_{11}\\) to \\(u_{1n}\\) must equal row 1 of \\(A\\), and every \\(l_{ii}=1\\).",
      math: ["L = " + bm(L), "U = " + bm(U)] });
    var f = forward(L, b, { L: "l", y: "y", b: "b" });
    steps.push({ h: "Solve \\(Ly=b\\) by forward substitution",
      why: "\\(Ax=b\\) becomes \\(L(Ux)=b\\). Call \\(Ux=y\\). Then \\(Ly=b\\) is lower-triangular, so the first equation gives \\(y_1\\) at once and each later equation has only one new unknown. Work from the top down.",
      math: f.lines });
    var bk = backward(U, f.y, { x: "x", y: "y", Uname: function (i, j) { return sub("u", i, j); } });
    steps.push({ h: "Solve \\(Ux=y\\) by back substitution",
      why: "\\(U\\) is upper-triangular, so the LAST equation contains only \\(x_n\\). Solve it, then move up one row at a time, substituting the \\(x\\)'s you already have.",
      math: bk.lines });
    steps.push(checkStep(A, bk.x, b));
    var n1 = [], n2 = [];
    for (var i2 = 1; i2 < n; i2++) for (var j2 = 0; j2 < i2; j2++) n1.push([sub("l", i2, j2), L[i2][j2]]);
    for (i2 = 0; i2 < n; i2++) for (j2 = i2; j2 < n; j2++) n2.push([sub("u", i2, j2), U[i2][j2]]);
    return { L: L, U: U, y: f.y, x: bk.x, steps: steps,
      answers: [{ part: "Entries of L", items: n1 }, { part: "Entries of U", items: n2 },
        { part: "y from Ly = b", items: f.y.map(function (v, i) { return [sub("y", i), v]; }) },
        { part: "x from Ux = y", items: bk.x.map(function (v, i) { return [sub("x", i), v]; }) }] };
  }

  // ---------- Crout ----------
  function crout(A, b) {
    var n = A.length, L = zeros(n), U = eye(n), steps = [];
    steps.push({ h: "Write down what Crout's method looks for",
      why: "Crout factorises \\(A=LU\\) with ones on the diagonal of \\(U\\) (the opposite of Doolittle). Match \\(LU\\) with \\(A\\) entry by entry in the order column 1 of \\(L\\), row 1 of \\(U\\), column 2 of \\(L\\), row 2 of \\(U\\), and so on.",
      math: ["l_{ik} = a_{ik} - \\sum_{s=1}^{k-1} l_{is}u_{sk}\\ (i\\ge k), \\qquad u_{kj} = \\dfrac{a_{kj} - \\sum_{s=1}^{k-1} l_{ks}u_{sj}}{l_{kk}}\\ (j>k)"] });
    for (var k = 0; k < n; k++) {
      var lines = [];
      for (var i = k; i < n; i++) {
        var s = 0, sym = [], pairs = [];
        for (var t = 0; t < k; t++) { s += L[i][t] * U[t][k]; sym.push(sub("l", i, t) + sub("u", t, k)); pairs.push([L[i][t], U[t][k]]); }
        L[i][k] = A[i][k] - s;
        lines.push(k === 0 ? sub("l", i, k) + " = " + sub("a", i, k) + " = " + fmt(L[i][k])
          : sub("l", i, k) + " = " + sub("a", i, k) + " - (" + sym.join("+") + ") = " + fmt(A[i][k]) + minusTerms(pairs) + " = " + fmt(L[i][k]));
      }
      steps.push({ h: "Column " + (k + 1) + " of \\(L\\)", why: k === 0 ? "Column 1 of \\(U\\) is \\([1,0,0,0]^T\\), so column 1 of \\(LU\\) is just column 1 of \\(L\\). Copy column 1 of \\(A\\)." :
        "Entry \\((i," + (k + 1) + ")\\) of \\(LU\\) is \\(l_{i1}u_{1" + (k + 1) + "}+\\dots+l_{i" + (k + 1) + "}\\cdot1\\). Subtract the known products from \\(a_{i" + (k + 1) + "}\\).", math: lines });
      if (k < n - 1) {
        lines = [];
        for (var j = k + 1; j < n; j++) {
          s = 0; sym = []; pairs = [];
          for (t = 0; t < k; t++) { s += L[k][t] * U[t][j]; sym.push(sub("l", k, t) + sub("u", t, j)); pairs.push([L[k][t], U[t][j]]); }
          U[k][j] = (A[k][j] - s) / L[k][k];
          lines.push(k === 0 ? sub("u", k, j) + " = \\dfrac{" + sub("a", k, j) + "}{l_{11}} = \\dfrac{" + fmt(A[k][j]) + "}{" + fmt(L[0][0]) + "} = " + fmt(U[k][j])
            : sub("u", k, j) + " = \\dfrac{" + sub("a", k, j) + " - (" + sym.join("+") + ")}{" + sub("l", k, k) + "} = \\dfrac{" + fmt(A[k][j]) + minusTerms(pairs) + "}{" + fmt(L[k][k]) + "} = " + fmt(U[k][j]));
        }
        steps.push({ h: "Row " + (k + 1) + " of \\(U\\)", why: "Entry \\((" + (k + 1) + ",j)\\) of \\(LU\\) contains \\(l_{" + (k + 1) + (k + 1) + "}u_{" + (k + 1) + "j}\\) plus known terms. Subtract the known terms and divide by \\(l_{" + (k + 1) + (k + 1) + "}\\).", math: lines });
      }
    }
    steps.push({ h: "Result of the factorisation", why: "Check: column 1 of \\(L\\) equals column 1 of \\(A\\), and every \\(u_{ii}=1\\).", math: ["L = " + bm(L), "U = " + bm(U)] });
    var f = forward(L, b, { L: "l", y: "y", b: "b" });
    steps.push({ h: "Solve \\(Ly=b\\) by forward substitution", why: "This time \\(L\\) does NOT have ones on its diagonal, so each step ends by dividing by \\(l_{ii}\\).", math: f.lines });
    var bk = backward(U, f.y, { x: "x", y: "y", Uname: function (i, j) { return sub("u", i, j); } });
    steps.push({ h: "Solve \\(Ux=y\\) by back substitution", why: "\\(U\\) has ones on the diagonal, so no division is needed. Note that \\(x_4=y_4\\) automatically.", math: bk.lines });
    steps.push(checkStep(A, bk.x, b));
    var n1 = [], n2 = [];
    for (var i2 = 0; i2 < n; i2++) for (var j2 = 0; j2 <= i2; j2++) n1.push([sub("l", i2, j2), L[i2][j2]]);
    for (i2 = 0; i2 < n; i2++) for (j2 = i2 + 1; j2 < n; j2++) n2.push([sub("u", i2, j2), U[i2][j2]]);
    return { L: L, U: U, y: f.y, x: bk.x, steps: steps,
      answers: [{ part: "Entries of L", items: n1 }, { part: "Entries of U", items: n2 },
        { part: "y from Ly = b", items: f.y.map(function (v, i) { return [sub("y", i), v]; }) },
        { part: "x from Ux = y", items: bk.x.map(function (v, i) { return [sub("x", i), v]; }) }] };
  }

  // ---------- Cholesky A = H^T H ----------
  function cholesky(A, b) {
    var n = A.length, G = zeros(n), steps = [];  // G = H^T (lower), entries h_ij
    steps.push({ h: "Check that Cholesky applies, then write down the formulas",
      why: "Cholesky needs \\(A\\) symmetric (\\(a_{ij}=a_{ji}\\)) and positive definite. Here every diagonal entry is positive and large compared with its row, so the square roots below are of positive numbers. We write \\(A=H^TH\\), where \\(H^T\\) is lower-triangular with entries \\(h_{ij}\\). Because \\(A=H^T(H^T)^T\\), entry \\((i,j)\\) of \\(A\\) is the dot product of rows \\(i\\) and \\(j\\) of \\(H^T\\).",
      math: ["h_{kk} = \\sqrt{a_{kk} - \\sum_{s=1}^{k-1} h_{ks}^2}, \\qquad h_{ik} = \\dfrac{a_{ik} - \\sum_{s=1}^{k-1} h_{is}h_{ks}}{h_{kk}}\\ (i>k)"] });
    for (var k = 0; k < n; k++) {
      var lines = [], s = 0, sq = [], vals = [];
      for (var t = 0; t < k; t++) { s += G[k][t] * G[k][t]; sq.push(sub("h", k, t) + "^2"); vals.push(" - " + pn(G[k][t]) + "^2"); }
      var under = A[k][k] - s;
      if (under <= 0) throw new Error("Matrix is not positive definite (pivot " + (k + 1) + " ≤ 0).");
      G[k][k] = Math.sqrt(under);
      lines.push(k === 0 ? "h_{11} = \\sqrt{a_{11}} = \\sqrt{" + fmt(A[0][0]) + "} = " + fmt(G[0][0])
        : sub("h", k, k) + " = \\sqrt{" + sub("a", k, k) + " - (" + sq.join("+") + ")} = \\sqrt{" + fmt(A[k][k]) + vals.join("") + "} = \\sqrt{" + fmt(under) + "} = " + fmt(G[k][k]));
      for (var i = k + 1; i < n; i++) {
        var s2 = 0, sym = [], pairs = [];
        for (t = 0; t < k; t++) { s2 += G[i][t] * G[k][t]; sym.push(sub("h", i, t) + sub("h", k, t)); pairs.push([G[i][t], G[k][t]]); }
        G[i][k] = (A[i][k] - s2) / G[k][k];
        lines.push(k === 0 ? sub("h", i, 0) + " = \\dfrac{" + sub("a", i, 0) + "}{h_{11}} = \\dfrac{" + fmt(A[i][0]) + "}{" + fmt(G[0][0]) + "} = " + fmt(G[i][0])
          : sub("h", i, k) + " = \\dfrac{" + sub("a", i, k) + " - (" + sym.join("+") + ")}{" + sub("h", k, k) + "} = \\dfrac{" + fmt(A[i][k]) + minusTerms(pairs) + "}{" + fmt(G[k][k]) + "} = " + fmt(G[i][k]));
      }
      steps.push({ h: "Column " + (k + 1) + " of \\(H^T\\)" + (k === 0 ? " (the question usually gives you this column; use it to check yourself)" : ""),
        why: k === 0 ? "\\(a_{11}=h_{11}^2\\), so \\(h_{11}=\\sqrt{a_{11}}\\). Then \\(a_{i1}=h_{i1}h_{11}\\), so divide."
          : "Diagonal entry: \\(a_{" + (k + 1) + (k + 1) + "}\\) is the sum of the squares of row " + (k + 1) + " of \\(H^T\\). Subtract the squares already known, then take the square root. Below the diagonal: \\(a_{i" + (k + 1) + "}\\) = (row \\(i\\))·(row " + (k + 1) + "). Subtract the known products and divide by \\(h_{" + (k + 1) + (k + 1) + "}\\).",
        math: lines });
    }
    steps.push({ h: "Result", why: "\\(H\\) is simply the transpose: its rows are the columns of \\(H^T\\).", math: ["H^T = " + bm(G)] });
    var f = forward(G, b, { L: "h", y: "y", b: "b" });
    steps.push({ h: "Solve \\(H^Ty=b\\) by forward substitution", why: "\\(Ax=b\\) becomes \\(H^T(Hx)=b\\). Let \\(y=Hx\\). \\(H^T\\) is lower-triangular, so solve from the top, dividing by the diagonal \\(h_{ii}\\) each time.", math: f.lines });
    var H = G.map(function (r, i) { return r.map(function (_, j) { return G[j][i]; }); });
    var bk = backward(H, f.y, { x: "x", y: "y", Uname: function (i, j) { return sub("h", j, i); } });
    steps.push({ h: "Solve \\(Hx=y\\) by back substitution", why: "\\(H\\) is upper-triangular, and its entry in row \\(i\\), column \\(j\\) is \\(h_{ji}\\) (transpose). Start with the last row.", math: bk.lines });
    steps.push(checkStep(A, bk.x, b));
    var items = [];
    for (var c = 1; c < n; c++) for (var r = c; r < n; r++) items.push([sub("h", r, c), G[r][c]]);
    return { HT: G, y: f.y, x: bk.x, steps: steps,
      answers: [{ part: "Missing entries of Hᵀ (column 1 is given)", items: items },
        { part: "y from Hᵀy = b", items: f.y.map(function (v, i) { return [sub("y", i), v]; }) },
        { part: "x from Hx = y", items: bk.x.map(function (v, i) { return [sub("x", i), v]; }) }] };
  }

  // ---------- PLU with partial pivoting ----------
  function plu(A, b) {
    var n = A.length, U = copy(A), L = eye(n), perm = [], steps = [];
    for (var i = 0; i < n; i++) perm.push(i);
    steps.push({ h: "Idea of PLU (partial pivoting)",
      why: "Gaussian elimination with partial pivoting: in each column, before eliminating, swap rows so that the entry with the LARGEST absolute value is the pivot. Dividing by a large pivot keeps the multipliers \\(|l_{ij}|\\le1\\), which limits rounding error. Record every swap; together the swaps form a permutation matrix. The multipliers become \\(L\\) and the final triangular matrix is \\(U\\).",
      math: ["\\text{Start: } A = " + bm(A)] });
    for (var k = 0; k < n - 1; k++) {
      var p = k;
      for (i = k + 1; i < n; i++) if (Math.abs(U[i][k]) > Math.abs(U[p][k]) + 1e-12) p = i;
      var cands = [];
      for (i = k; i < n; i++) cands.push("|" + fmt(U[i][k]) + "|");
      var swapLine;
      if (p !== k) {
        var tmp = U[k]; U[k] = U[p]; U[p] = tmp;
        tmp = perm[k]; perm[k] = perm[p]; perm[p] = tmp;
        for (var t = 0; t < k; t++) { tmp = L[k][t]; L[k][t] = L[p][t]; L[p][t] = tmp; }
        swapLine = "R_" + (k + 1) + " \\leftrightarrow R_" + (p + 1) + ": \\quad " + bm(U);
      } else swapLine = "\\text{No swap needed: the pivot is already the largest.}";
      steps.push({ h: "Column " + (k + 1) + ": choose the pivot",
        why: "Compare the absolute values in column " + (k + 1) + " from row " + (k + 1) + " down: " + cands.join(", ") + ". The largest is in row " + (p + 1) + "." + (p !== k ? " Swap it into row " + (k + 1) + (k > 0 ? ". Also swap the multipliers already stored in those two rows of \\(L\\): they travel with their rows." : ".") : ""),
        math: [swapLine] });
      var lines = [];
      for (i = k + 1; i < n; i++) {
        var m = U[i][k] / U[k][k];
        L[i][k] = m;
        var old = U[i].slice();
        for (var j = k; j < n; j++) U[i][j] = j === k ? 0 : U[i][j] - m * U[k][j];
        lines.push(sub("l", i, k) + " = \\dfrac{" + fmt(old[k]) + "}{" + fmt(U[k][k]) + "} = " + fmt(m) + ", \\qquad R_" + (i + 1) + " \\leftarrow R_" + (i + 1) + " - " + pn(m) + "R_" + (k + 1));
      }
      lines.push(bm(U));
      steps.push({ h: "Column " + (k + 1) + ": eliminate below the pivot",
        why: "For each row below, the multiplier is (entry to remove) ÷ (pivot). Subtract multiplier × pivot row; this puts a zero under the pivot. Store each multiplier in \\(L\\) at the same position as the zero it created.",
        math: lines });
    }
    var Pp = zeros(n); for (i = 0; i < n; i++) Pp[i][perm[i]] = 1;          // P_piv A = L U
    var P = zeros(n); for (i = 0; i < n; i++) P[perm[i]][i] = 1;            // A = P L U  (P = P_piv^T)
    var Pb = perm.map(function (r) { return b[r]; });
    steps.push({ h: "Read off \\(P\\), \\(L\\) and \\(U\\)",
      why: "Swapping rows of the identity in the same way gives the pivoting matrix \\(\\tilde P\\) with \\(\\tilde PA=LU\\). The question writes \\(A=PLU\\), so \\(P=\\tilde P^{-1}=\\tilde P^{T}\\) (a permutation matrix is orthogonal). The diagonal entries \\(\\alpha_1,\\alpha_5,\\alpha_9\\) are the same for \\(P\\) and \\(\\tilde P^T\\). Each is 1 if that row never moved and 0 if it did.",
      math: ["\\tilde P = " + bm(Pp) + ",\\quad P = \\tilde P^T = " + bm(P), "L = " + bm(L) + ",\\quad U = " + bm(U)] });
    var f = forward(L, Pb, { L: "l", y: "y", b: "c" });
    steps.push({ h: "Solve \\(PLy=b\\), i.e. \\(Ly=\\tilde Pb\\), by forward substitution",
      why: "Multiply both sides of \\(PLy=b\\) by \\(P^{-1}=\\tilde P\\). This just reorders \\(b\\) with the same row swaps. Call the reordered vector \\(c=\\tilde Pb\\), then solve the unit-lower system from the top.",
      math: ["c = \\tilde P b = " + colv(Pb)].concat(f.lines) });
    var bk = backward(U, f.y, { x: "x", y: "y", Uname: function (i, j) { return sub("u", i, j); } });
    steps.push({ h: "Solve \\(Ux=y\\) by back substitution", why: "Start from the last row, which has one unknown, and work upwards.", math: bk.lines });
    steps.push(checkStep(A, bk.x, b));
    var lit = [], uit = [];
    for (i = 1; i < n; i++) for (j = 0; j < i; j++) lit.push([sub("l", i, j), L[i][j]]);
    for (i = 0; i < n; i++) for (j = i; j < n; j++) uit.push([sub("u", i, j), U[i][j]]);
    return { P: P, L: L, U: U, y: f.y, x: bk.x, steps: steps,
      answers: [{ part: "Diagonal of P", items: [["\\alpha_1", P[0][0]], ["\\alpha_5", P[1][1]], ["\\alpha_9", P[2][2]]] },
        { part: "Entries of L", items: lit }, { part: "Entries of U", items: uit },
        { part: "y from PLy = b", items: f.y.map(function (v, i) { return [sub("y", i), v]; }) },
        { part: "x", items: bk.x.map(function (v, i) { return [sub("x", i), v]; }) }] };
  }

  // ---------- QR by classical Gram–Schmidt ----------
  function dot(u, v) { return u.reduce(function (s, a, i) { return s + a * v[i]; }, 0); }
  function qr(A, b) {
    var n = A.length, cols = [], Q = [], R = zeros(n), steps = [];
    for (var j = 0; j < n; j++) cols.push(A.map(function (r) { return r[j]; }));
    steps.push({ h: "Idea of QR by Gram–Schmidt",
      why: "Take the columns \\(a_1,a_2,a_3\\) of \\(A\\) one at a time. From each, remove its components along the unit vectors already built, then divide by the length of what is left. The unit vectors \\(e_1,e_2,e_3\\) are the columns of \\(Q\\). The numbers you remove and divide by are the entries of \\(R\\).",
      math: ["r_{ij} = e_i\\cdot a_j\\ (i\\lt j),\\qquad u_j = a_j - \\sum_{i\\lt j} r_{ij}e_i,\\qquad r_{jj} = \\|u_j\\|,\\qquad e_j = \\dfrac{u_j}{r_{jj}}"] });
    for (j = 0; j < n; j++) {
      var a = cols[j], u = a.slice(), lines = [];
      for (var i = 0; i < j; i++) {
        R[i][j] = dot(Q[i], a);
        lines.push(sub("r", i, j) + " = e_" + (i + 1) + "\\cdot a_" + (j + 1) + " = " + Q[i].map(function (q, t) { return pn(q) + pn(a[t]); }).join("+") + " = " + fmt(R[i][j]));
        for (var t = 0; t < n; t++) u[t] -= R[i][j] * Q[i][t];
      }
      if (j > 0) lines.push("u_" + (j + 1) + " = a_" + (j + 1) + Array.from({ length: j }, function (_, i) { return " - " + sub("r", i, j) + "e_" + (i + 1); }).join("") + " = " + colv(u));
      R[j][j] = Math.sqrt(dot(u, u));
      lines.push(sub("r", j, j) + " = \\|" + (j === 0 ? "a_1" : "u_" + (j + 1)) + "\\| = \\sqrt{" + u.map(function (x) { return pn(x) + "^2"; }).join("+") + "} = " + fmt(R[j][j]));
      Q.push(u.map(function (x) { return x / R[j][j]; }));
      lines.push("e_" + (j + 1) + " = \\dfrac{" + (j === 0 ? "a_1" : "u_" + (j + 1)) + "}{" + sub("r", j, j) + "} = " + colv(Q[j]));
      steps.push({ h: "Column " + (j + 1) + ": build \\(e_" + (j + 1) + "\\)",
        why: j === 0 ? "Nothing to remove yet: just normalise \\(a_1\\) (divide by its length)."
          : "Project \\(a_" + (j + 1) + "\\) onto each earlier unit vector (dot product) and subtract those parts. What remains, \\(u_" + (j + 1) + "\\), is perpendicular to the earlier \\(e\\)'s. Normalise it.",
        math: lines });
    }
    var Qm = A.map(function (_, r) { return Q.map(function (e) { return e[r]; }); });
    var y = Q.map(function (e) { return dot(e, b); });
    steps.push({ h: "Assemble \\(Q\\) and \\(R\\)", why: "The columns of \\(Q\\) are \\(e_1,e_2,e_3\\); \\(q_{ij}\\) is component \\(i\\) of \\(e_j\\). Check: each column has length 1, and \\(R\\) is upper-triangular with positive diagonal.",
      math: ["Q = " + bm(Qm), "R = " + bm(R)] });
    steps.push({ h: "Compute \\(y=Q^Tb\\)", why: "\\(QRx=b\\). Multiply by \\(Q^T\\): because \\(Q^TQ=I\\), this gives \\(Rx=Q^Tb\\). Each \\(y_i\\) is the dot product \\(e_i\\cdot b\\).",
      math: y.map(function (v, i) { return "y_" + (i + 1) + " = e_" + (i + 1) + "\\cdot b = " + Q[i].map(function (q, t) { return pn(q) + pn(b[t]); }).join("+") + " = " + fmt(v); }) });
    var bk = backward(R, y, { x: "x", y: "y", Uname: function (i, j) { return sub("r", i, j); } });
    steps.push({ h: "Solve \\(Rx=y\\) by back substitution", why: "\\(R\\) is upper-triangular, so start with \\(x_3\\).", math: bk.lines });
    steps.push(checkStep(A, bk.x, b));
    var qi = [];
    for (j = 0; j < n; j++) for (i = 0; i < n; i++) qi.push([sub("q", i, j), Qm[i][j]]);
    var ri = [];
    for (j = 0; j < n; j++) for (i = 0; i <= j; i++) ri.push([sub("r", i, j), R[i][j]]);
    return { Q: Qm, R: R, y: y, x: bk.x, steps: steps,
      answers: [{ part: "Entries of Q (column by column)", items: qi }, { part: "Entries of R", items: ri },
        { part: "y = Qᵀb", items: y.map(function (v, i) { return [sub("y", i), v]; }) },
        { part: "x", items: bk.x.map(function (v, i) { return [sub("x", i), v]; }) }] };
  }

  // ---------- Jacobi / Gauss–Seidel ----------
  function diagDom(A) {
    return A.map(function (r, i) { var off = r.reduce(function (s, a, j) { return j === i ? s : s + Math.abs(a); }, 0); return { d: Math.abs(r[i]), off: off, ok: Math.abs(r[i]) > off }; });
  }
  function iterRaw(A, b, x0, method, its, round) {
    var n = A.length, x = x0.slice(), out = [];
    for (var k = 0; k < its; k++) {
      var old = x.slice(), nx = method === "gs" ? x : old.slice();
      for (var i = 0; i < n; i++) {
        var s = 0;
        for (var j = 0; j < n; j++) if (j !== i) s += A[i][j] * (method === "gs" ? nx[j] : old[j]);
        var v = (b[i] - s) / A[i][i];
        nx[i] = round ? r4(v) : v;
      }
      x = nx; out.push(x.slice());
    }
    return out;
  }
  function iterative(A, b, x0, method, its) {
    its = its || 3;
    var n = A.length, steps = [], name = method === "gs" ? "Gauss–Seidel" : "Gauss–Jacobi";
    var dd = diagDom(A);
    steps.push({ h: "Check diagonal dominance (does the method converge?)",
      why: "If in every row the diagonal entry is larger in absolute value than the sum of the absolute values of the other entries, Jacobi and Gauss–Seidel are guaranteed to converge from ANY starting vector.",
      math: dd.map(function (r, i) { return "\\text{Row " + (i + 1) + ": } |" + fmt(A[i][i]) + "| = " + fmt(r.d) + (r.ok ? " > " : " \\le ") + A[i].filter(function (_, j) { return j !== i; }).map(function (a) { return "|" + fmt(a) + "|"; }).join("+") + " = " + fmt(r.off) + (r.ok ? "\\ \\checkmark" : "\\ \\times"); }) });
    var gen = [];
    for (var i = 0; i < n; i++) {
      var terms = [];
      for (var j = 0; j < n; j++) if (j !== i) terms.push(" - " + pn(A[i][j]) + "x_" + (j + 1) + "^{(" + (method === "gs" && j < i ? "k+1" : "k") + ")}");
      gen.push("x_" + (i + 1) + "^{(k+1)} = \\dfrac{" + fmt(b[i]) + terms.join("") + "}{" + fmt(A[i][i]) + "}");
    }
    steps.push({ h: "Rearrange each equation for its diagonal unknown",
      why: method === "gs" ? "Solve equation \\(i\\) for \\(x_i\\). Gauss–Seidel uses each new value AS SOON AS it is computed. That is why \\(x_1,\\dots,x_{i-1}\\) carry the superscript \\((k+1)\\) and the rest carry \\((k)\\)."
        : "Solve equation \\(i\\) for \\(x_i\\). Jacobi uses ONLY the values from the previous iteration \\((k)\\) for every component, so all four new values can be computed independently (even in parallel).",
      math: gen });
    var x = x0.slice(), rounded = iterRaw(A, b, x0, method, its, true), exact = iterRaw(A, b, x0, method, its, false);
    for (var k = 0; k < its; k++) {
      var old = x.slice(), cur = method === "gs" ? x.slice() : old.slice(), lines = [];
      for (i = 0; i < n; i++) {
        var pairs = [], s = 0;
        for (j = 0; j < n; j++) if (j !== i) { var xv = method === "gs" ? cur[j] : old[j]; pairs.push([A[i][j], xv]); s += A[i][j] * xv; }
        var v = r4((b[i] - s) / A[i][i]);
        lines.push("x_" + (i + 1) + "^{(" + (k + 1) + ")} = \\dfrac{" + fmt(b[i]) + minusTerms(pairs) + "}{" + fmt(A[i][i]) + "} = \\dfrac{" + fmt(b[i] - s) + "}{" + fmt(A[i][i]) + "} = " + fmt(v));
        cur[i] = v;
      }
      x = cur;
      lines.push("x^{(" + (k + 1) + ")} = " + colv(x));
      steps.push({ h: "Iteration " + (k + 1) + " (part (" + "abc"[k] + "))",
        why: k === 0 ? (method === "gs" ? "Start from \\(x^{(0)}=" + colv(x0) + "\\). Compute \\(x_1\\) first, then IMMEDIATELY use the new \\(x_1\\) when computing \\(x_2\\), and so on. Round each value to 4 d.p. before using it."
          : "Substitute \\(x^{(0)}=" + colv(x0) + "\\) into ALL four formulas. Do not use any new value until the whole iteration is finished. Round each value to 4 d.p.")
          : "Repeat with the values from iteration " + k + ".",
        math: lines });
    }
    var diffs = [];
    for (k = 0; k < its; k++) for (i = 0; i < n; i++) if (Math.abs(r4(exact[k][i]) - rounded[k][i]) > 5e-5) diffs.push("x_" + (i + 1) + "^{(" + (k + 1) + ")}: " + fmt(rounded[k][i]) + "\\text{ (rounded each step) vs } " + fmt(exact[k][i]) + "\\text{ (full precision)}");
    if (diffs.length) steps.push({ h: "Note on rounding", why: "If you keep full calculator precision instead of rounding every value, a few last digits differ. Moodle accepts a small tolerance, so both are marked correct, but follow the instruction: round to 4 d.p. as you go.", math: diffs });
    return { iters: rounded, exact: exact, steps: steps, dd: dd,
      answers: rounded.map(function (it, k) { return { part: "(" + "abc"[k] + ") iteration " + (k + 1), items: it.map(function (v, i) { return ["x_" + (i + 1), v]; }) }; }) };
  }

  // ---------- Eigenvalues / eigenvectors of the exam's 4×4 block-triangular matrix ----------
  var LETTERS = [["p", "q", "r"], ["s", "t", "u"], ["v", "w", "x"], ["y", "z_1", "z_2"]];
  function eigen(A, layout) {
    var steps = [], a11 = A[0][0], a44 = A[3][3], b11 = A[1][1], b12 = A[1][2], b21 = A[2][1], b22 = A[2][2];
    var T = b11 + b22, D = b11 * b22 - b12 * b21, disc = T * T - 4 * D;
    steps.push({ h: "Spot the structure of \\(A\\)",
      why: "Column 1 has zeros below \\(a_{11}\\), and row 4 is zero except for \\(a_{44}\\). So expanding \\(\\det(A-\\lambda I)\\) along column 1, and then along the last row, leaves only a \\(2\\times2\\) block \\(B\\) (rows and columns 2–3). This turns a quartic into one quadratic plus two eigenvalues you can read off.",
      math: ["\\det(A-\\lambda I) = (" + fmt(a11) + "-\\lambda)\\,(" + fmt(a44) + "-\\lambda)\\,\\det\\!\\left(B-\\lambda I\\right),\\qquad B = " + bm([[b11, b12], [b21, b22]])] });
    if (disc < 0) throw new Error("Complex eigenvalues: the block has no real eigenvalues.");
    var mu1 = (T - Math.sqrt(disc)) / 2, mu2 = (T + Math.sqrt(disc)) / 2;
    steps.push({ h: "Solve the characteristic equation",
      why: "Set each factor to zero. The two linear factors give \\(\\lambda=a_{11}\\) and \\(\\lambda=a_{44}\\) immediately. The block gives \\(\\lambda^2-(\\text{trace }B)\\lambda+\\det B=0\\); solve it with the quadratic formula.",
      math: ["\\lambda = " + fmt(a11) + ",\\qquad \\lambda = " + fmt(a44),
        "\\det(B-\\lambda I) = (" + fmt(b11) + "-\\lambda)(" + fmt(b22) + "-\\lambda) - " + pn(b12) + pn(b21) + " = \\lambda^2 - " + pn(T) + "\\lambda + " + pn(D) + " = 0",
        "\\lambda = \\dfrac{" + fmt(T) + " \\pm \\sqrt{" + pn(T) + "^2 - 4" + pn(D) + "}}{2} = \\dfrac{" + fmt(T) + " \\pm \\sqrt{" + fmt(disc) + "}}{2} = \\dfrac{" + fmt(T) + "\\pm" + fmt(Math.sqrt(disc)) + "}{2} \\Rightarrow \\lambda = " + fmt(mu1) + ",\\ " + fmt(mu2)] });
    var list = [{ l: a11, kind: "a11" }, { l: a44, kind: "a44" }, { l: mu1, kind: "blk" }, { l: mu2, kind: "blk" }].sort(function (p, q) { return p.l - q.l; });
    steps.push({ h: "Sort in ascending order", why: "The question asks for \\(\\lambda_1\\le\\lambda_2\\le\\lambda_3\\le\\lambda_4\\). Watch the signs: \\(-19<-4\\).",
      math: [list.map(function (e, i) { return "\\lambda_" + (i + 1) + " = " + fmt(e.l); }).join(",\\quad ")] });
    var vecs = [], items = [], fixedIdx = [];
    list.forEach(function (e, idx) {
      var lam = e.l, c, lines = [], M = A.map(function (r, i) { return r.map(function (v, j) { return i === j ? v - lam : v; }); });
      lines.push("(A - " + pn(lam) + "I)V = " + bm(M) + colv(["v_1", "v_2", "v_3", "v_4"], String) + " = 0");
      if (e.kind === "a11") {
        c = [1, 0, 0, 0];
        lines.push("\\text{Row 4: } " + pn(a44 - lam) + "v_4 = 0 \\Rightarrow v_4 = 0");
        lines.push("\\text{Rows 2,3: } \\det\\begin{bmatrix}" + fmt(b11 - lam) + "&" + fmt(b12) + "\\\\" + fmt(b21) + "&" + fmt(b22 - lam) + "\\end{bmatrix} = " + fmt((b11 - lam) * (b22 - lam) - b12 * b21) + " \\ne 0 \\Rightarrow v_2 = v_3 = 0");
        lines.push("\\text{Row 1: } 0\\cdot v_1 = 0 \\Rightarrow v_1 = t \\text{ (free)},\\qquad V = t" + colv(c));
      } else if (e.kind === "a44") {
        var m11 = b11 - lam, m22 = b22 - lam, det2 = m11 * m22 - b12 * b21, r2 = -A[1][3], r3 = -A[2][3];
        var v2 = (r2 * m22 - b12 * r3) / det2, v3 = (m11 * r3 - b21 * r2) / det2, v1 = -(A[0][1] * v2 + A[0][2] * v3 + A[0][3]) / (a11 - lam);
        c = [v1, v2, v3, 1];
        lines.push("\\text{Row 4: } 0\\cdot v_4 = 0 \\Rightarrow v_4 = t \\text{ (free)}");
        lines.push("\\text{Row 2: } " + fmt(m11) + "v_2 + " + pn(b12) + "v_3 = " + fmt(r2) + "t");
        lines.push("\\text{Row 3: } " + fmt(b21) + "v_2 + " + pn(m22) + "v_3 = " + fmt(r3) + "t");
        lines.push("\\text{Cramer's rule: } D = " + pn(m11) + pn(m22) + " - " + pn(b12) + pn(b21) + " = " + fmt(det2));
        lines.push("v_2 = \\dfrac{" + pn(r2) + pn(m22) + " - " + pn(b12) + pn(r3) + "}{" + fmt(det2) + "}t = " + fmt(v2) + "t");
        lines.push("v_3 = \\dfrac{" + pn(m11) + pn(r3) + " - " + pn(b21) + pn(r2) + "}{" + fmt(det2) + "}t = " + fmt(v3) + "t");
        lines.push("\\text{Row 1: } " + pn(a11 - lam) + "v_1 + " + pn(A[0][1]) + "v_2 + " + pn(A[0][2]) + "v_3 + " + pn(A[0][3]) + "t = 0 \\Rightarrow v_1 = " + fmt(v1) + "t");
        lines.push("V = t" + colv(c));
      } else {
        var m1 = b11 - lam, m2 = b22 - lam, d2, d3, how;
        if (Math.abs(b12) > 1e-12 || Math.abs(m1) > 1e-12) { d2 = b12; d3 = -m1; how = "row 2"; } else { d2 = -m2; d3 = b21; how = "row 3"; }
        if (Math.abs(d2) > 1e-12) { d3 = d3 / d2; d2 = 1; } else { d3 = 1; d2 = 0; }
        var w1 = -(A[0][1] * d2 + A[0][2] * d3) / (a11 - lam);
        c = [w1, d2, d3, 0];
        lines.push("\\text{Row 4: } " + pn(a44 - lam) + "v_4 = 0 \\Rightarrow v_4 = 0");
        lines.push("\\text{" + (how === "row 2" ? "Row 2" : "Row 3") + ": } " +(how === "row 2" ? fmt(m1) + "v_2 + " + pn(b12) + "v_3 = 0" : fmt(b21) + "v_2 + " + pn(m2) + "v_3 = 0"));
        lines.push(d2 === 1 ? "\\text{Let } v_2 = t \\Rightarrow v_3 = " + fmt(d3) + "t" : "v_2 = 0,\\ v_3 = t");
        lines.push("\\text{Row 1: } " + pn(a11 - lam) + "v_1 + " + pn(A[0][1]) + "v_2 + " + pn(A[0][2]) + "v_3 = 0 \\Rightarrow v_1 = " + fmt(w1) + "t");
        lines.push("V = t" + colv(c));
      }
      var fi = layout ? parseInt(layout[idx], 10) - 1 : c.findIndex(function (z) { return Math.abs(z) > 1e-9; });
      if (Math.abs(c[fi]) < 1e-9) fi = c.findIndex(function (z) { return Math.abs(z) > 1e-9; });
      var tt = 10 / c[fi], v = c.map(function (z) { return z * tt; });
      fixedIdx.push(fi);
      lines.push("v_" + (fi + 1) + " = 10 \\Rightarrow t = \\dfrac{10}{" + fmt(c[fi]) + "} = " + fmt(tt));
      lines.push("V_" + (idx + 1) + " = " + pn(tt) + colv(c) + " = " + colv(v));
      vecs.push(v);
      var L3 = LETTERS[idx], li = 0;
      v.forEach(function (z, comp) { if (comp !== fi) items.push([L3[li++], z]); });
      steps.push({ h: "Eigenvector \\(V_" + (idx + 1) + "\\) for \\(\\lambda_" + (idx + 1) + " = " + fmt(lam) + "\\)",
        why: e.kind === "a11" ? "Solve \\((A-\\lambda I)V=0\\) from the bottom row up. Only \\(v_1\\) survives." :
          e.kind === "a44" ? "Now the bottom row is all zeros, so \\(v_4\\) is free. Rows 2–3 then form a \\(2\\times2\\) system with right-hand side proportional to \\(t\\). Solve it, then use row 1 for \\(v_1\\)."
            : "\\(\\lambda\\) comes from the block, so \\(v_4=0\\). Because \\(\\det(B-\\lambda I)=0\\), rows 2 and 3 are dependent (one is a multiple of the other), so one of them is enough. Pick a free parameter, then get \\(v_1\\) from row 1.",
        math: lines });
    });
    var ans = [{ part: "Eigenvalues (ascending)", items: list.map(function (e, i) { return ["\\lambda_" + (i + 1), e.l]; }) }];
    for (var g = 0; g < 4; g++) ans.push({ part: "V" + (g + 1) + " (component " + (fixedIdx[g] + 1) + " fixed = 10)", items: items.slice(g * 3, g * 3 + 3) });
    return { lams: list.map(function (e) { return e.l; }), vecs: vecs, fixed: fixedIdx, steps: steps, answers: ans };
  }

  // ---------- random practice generators (seeded, so a practice set can be reproduced) ----------
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ri(R, lo, hi) { return lo + Math.floor(R() * (hi - lo + 1)); }
  function det3(M) { return M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]); }
  function generate(type, seed, base) {
    var R = rng(seed), p = { type: type };
    if (type === "doolittle") { p.A = [[ri(R, 40, 200), 2, -2, 4], [4, ri(R, 40, 200), 8, -4], [6, 1, ri(R, 40, 200), -5], [3, 4, -7, ri(R, 40, 200)]]; p.b = [0, 0, 0, 0].map(function () { return -ri(R, 100, 900); }); }
    else if (type === "crout") { p.A = [[ri(R, 40, 180), 5, -7, 6], [7, ri(R, 40, 180), 8, 2], [-4, -5, ri(R, 40, 180), 9], [1, -1, -3, ri(R, 40, 180)]]; p.b = [0, 0, 0, 0].map(function () { return ri(R, 200, 999); }); }
    else if (type === "cholesky") { p.A = [[ri(R, 30, 100), 4, -2, -7], [4, ri(R, 25, 100), 1, 8], [-2, 1, ri(R, 25, 100), -5], [-7, 8, -5, ri(R, 25, 100)]]; p.b = [0, 0, 0, 0].map(function () { return ri(R, 1000, 5000); }); }
    else if (type === "plu") {
      do { p.A = [[ri(R, 2, 14), -3, ri(R, 6, 17)], [ri(R, 2, 15), ri(R, 2, 6), ri(R, 2, 15)], [ri(R, 3, 18), 5, ri(R, 6, 12)]]; }
      while (Math.abs(det3(p.A)) < 20 || (Math.abs(p.A[0][0]) >= Math.abs(p.A[1][0]) && Math.abs(p.A[0][0]) >= Math.abs(p.A[2][0])));
      p.b = [0, 0, 0].map(function () { return ri(R, 100, 999); });
    }
    else if (type === "qr") { p.A = [[ri(R, 20, 80), 3, 7], [4, ri(R, 15, 80), 2], [-3, 1, ri(R, 20, 80)]]; p.b = [0, 0, 0].map(function () { return ri(R, 100, 999); }); }
    else if (type === "gs" || type === "jacobi") {
      p.A = [[ri(R, 20, 60), 7, 8, 2], [-2, ri(R, 15, 60), 4, 4], [6, -4, ri(R, 22, 60), 9], [3, 2, -1, ri(R, 12, 60)]]; p.b = [5000, -3000, 4000, 2000];
      p.x0 = type === "gs" ? [0, 0, 0, 0] : [1, 2, 3, 4];
    }
    else if (type === "eigen") {
      var vals, b11, b22, b12, b21, k, tries = 0;
      do {
        vals = [ri(R, -20, 20), ri(R, -20, 20), ri(R, -20, 20), ri(R, -20, 20)];
        var ok = new Set(vals).size === 4;
        b11 = ri(R, -20, 20); b22 = vals[2] + vals[3] - b11; k = b11 * b22 - vals[2] * vals[3];
        b12 = ri(R, -20, 20); b21 = b12 ? k / b12 : 0.5;
        ok = ok && b12 !== 0 && k !== 0 && Number.isInteger(b21) && Math.abs(b21) <= 20 && Math.abs(b22) <= 20;
        tries++;
      } while (!ok && tries < 5000);
      var o = function () { var z; do { z = ri(R, -20, 20); } while (z === 0); return z; };
      p.A = [[vals[0], o(), o(), o()], [0, b11, b12, o()], [0, b21, b22, o()], [0, 0, 0, vals[1]]];
      p.layout = base && base.layout;
    }
    return p;
  }
  function solve(p) {
    switch (p.type) {
      case "doolittle": return doolittle(p.A, p.b);
      case "crout": return crout(p.A, p.b);
      case "cholesky": return cholesky(p.A, p.b);
      case "plu": return plu(p.A, p.b);
      case "qr": return qr(p.A, p.b);
      case "gs": case "jacobi": return iterative(p.A, p.b, p.x0, p.type, 3);
      case "eigen": return eigen(p.A, p.layout);
    }
    throw new Error("Unknown type " + p.type);
  }
  return { fmt: fmt, r4: r4, bm: bm, colv: colv, solve: solve, generate: generate, diagDom: diagDom };
})();
if (typeof module !== "undefined") module.exports = NM;
