/* midsem.js: exam-mode arithmetic and step-by-step solvers for the CSM 273 midsem.
   Exam rules: answers to 4 decimal places, no fractions; a number with more than 4 decimal places is TRUNCATED
   (chopped); Gaussian elimination with partial pivoting on 5×5 systems; LU with the multipliers (m), the entries
   of L (l) and the unknowns; angles in radians.
   Sign of m (the lecturer's convention, from the class samples): m_ik = −a_ik / a_kk, the row operation is
   R_i → R_i + m_ik R_k (written R_i → R_i − (a_ik/a_kk) R_k), and in LU l_ik = −m_ik.
   Convention used everywhere (and stated on every page): every number you write down has at most 4 decimal
   places, and each new number is computed in ONE calculator expression from numbers already written, then
   truncated. All arithmetic below is exact integer arithmetic in units of 0.0001 (BigInt), so the truncation
   is exactly what a careful student gets. There are no floating-point slips such as 2.9999999 → 2.9999. */
var EXAM = (function () {
  "use strict";
  var S = 10000n;                                   // 1 unit = 0.0001
  // ---------- numbers ----------
  function U(x) { return BigInt(Math.round(Number(x) * 1e4)); }        // given data (at most 4 d.p.) → exact units
  function abs(v) { return v < 0n ? -v : v; }
  function f4(v) { var a = abs(v); return (v < 0n ? "-" : "") + (a / S) + "." + String(a % S).padStart(4, "0"); }
  function g(v) { return f4(v).replace(/\.?0+$/, ""); }               // given data, shown as written (2.5, not 2.5000)
  function num(v) { return Number(v) / 1e4; }
  function par(s) { return "(" + s + ")"; }
  // Fractions with BigInt, for the exact solution shown next to the truncated working.
  function gcd(a, b) { a = abs(a); b = abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function F(n, d) { if (d === undefined) d = 1n; if (d < 0n) { n = -n; d = -d; } var k = gcd(n, d) || 1n; return { n: n / k, d: d / k }; }
  function fsub(a, b) { return F(a.n * b.d - b.n * a.d, a.d * b.d); }
  function fmul(a, b) { return F(a.n * b.n, a.d * b.d); }
  function fdiv(a, b) { return F(a.n * b.d, a.d * b.n); }
  function fchop(a) { return a.n * S / a.d; }                          // exact value truncated to 4 d.p. (units)
  function solveExact(A, b) {                                         // A, b in units → exact solution (fractions)
    var n = A.length, M = A.map(function (r, i) { return r.map(function (v) { return F(v, S); }).concat([F(b[i], S)]); });
    for (var k = 0; k < n; k++) {
      var p = k; while (p < n && M[p][k].n === 0n) p++;
      if (p === n) return null;
      var t = M[k]; M[k] = M[p]; M[p] = t;
      for (var i = k + 1; i < n; i++) { var m = fdiv(M[i][k], M[k][k]); for (var j = k; j <= n; j++) M[i][j] = fsub(M[i][j], fmul(m, M[k][j])); }
    }
    var x = [];
    for (i = n - 1; i >= 0; i--) { var s = M[i][n]; for (j = i + 1; j < n; j++) s = fsub(s, fmul(M[i][j], x[j])); x[i] = fdiv(s, M[i][i]); }
    return x;
  }
  function detExact(A) {
    var n = A.length, M = A.map(function (r) { return r.map(function (v) { return F(v, S); }); }), d = F(1n);
    for (var k = 0; k < n; k++) {
      var p = k; while (p < n && M[p][k].n === 0n) p++;
      if (p === n) return F(0n);
      if (p !== k) { var t = M[k]; M[k] = M[p]; M[p] = t; d = F(-d.n, d.d); }
      d = fmul(d, M[k][k]);
      for (var i = k + 1; i < n; i++) { var m = fdiv(M[i][k], M[k][k]); for (var j = k; j < n; j++) M[i][j] = fsub(M[i][j], fmul(m, M[k][j])); }
    }
    return d;
  }
  function fstr(a) { return a.d === 1n ? String(a.n) : a.n + "/" + a.d; }

  // ---------- display helpers (TeX) ----------
  // A matrix of units; W[i][j] = true where the value was computed in the working (shown with 4 d.p.).
  function mat(M, W, opt) {
    opt = opt || {}; var n = M.length, cols = M[0].length, bar = opt.bar ? cols - 1 : -1;
    var spec = ""; for (var j = 0; j < cols; j++) spec += (j === bar ? "|" : "") + "r";
    var body = M.map(function (r, i) {
      return r.map(function (v, j) {
        var s = W && W[i][j] ? f4(v) : g(v);
        return opt.box && opt.box[0] === i && opt.box[1] === j ? "\\boxed{" + s + "}" : s;
      }).join("&");
    }).join("\\\\");
    return "\\left[\\begin{array}{" + spec + "}" + body + "\\end{array}\\right]";
  }
  function colv(v, w) { return "\\begin{bmatrix}" + v.map(function (x) { return w ? f4(x) : g(x); }).join("\\\\") + "\\end{bmatrix}"; }
  function ix(i, j) { return j === undefined ? "{" + (i + 1) + "}" : "{" + (i + 1) + (j + 1) + "}"; }
  // "[c − (t1 + t2 + …)] ÷ d" laid out two products per line, so long rows never run off a phone screen.
  function chunked(lead, terms, tail) {
    var lines = [], cur = "";
    terms.forEach(function (t, i) { cur += (i ? "+" : "") + t; if (i % 2 === 1 && i < terms.length - 1) { lines.push(cur); cur = ""; } });
    if (cur) lines.push(cur);
    return lead + lines.join("\\\\&\\qquad ") + tail;
  }

  // ---------- Gaussian elimination with partial pivoting (augmented matrix) ----------
  function gauss(A0, b0, write, pivot) {
    pivot = pivot !== false;                        // false = naive Gaussian elimination (no row interchanges)
    var n = A0.length, steps = [];
    var M = A0.map(function (r, i) { return r.map(U).concat([U(b0[i])]); });
    var W = M.map(function (r) { return r.map(function () { return false; }); });
    var eq = []; for (var i = 0; i < n; i++) eq.push(i);
    var swaps = 0, ties = false, tieAt = [], mults = [], pivots = [], minPivot = null, after = [];
    if (write) steps.push({ h: "Write the augmented matrix \\([A\\,|\\,b]\\)",
      why: "Put the right-hand sides \\(b\\) as an extra last column, after a vertical bar. From now on every elementary row operation (ERO) acts on the WHOLE row, bar column included, so both sides of each equation always change together.",
      math: ["[A\\,|\\,b]=" + mat(M, W, { bar: true })] });
    for (var k = 0; k < n - 1; k++) {
      // 1) pivot
      var p = k, cand = [];
      if (pivot) {
        for (i = k; i < n; i++) { cand.push("|" + (W[i][k] ? f4(M[i][k]) : g(M[i][k])) + "|"); if (abs(M[i][k]) > abs(M[p][k])) p = i; }
        for (i = k; i < n; i++) if (i !== p && abs(M[i][k]) === abs(M[p][k]) && M[p][k] !== 0n) { ties = true; tieAt.push(k); }
      }
      if (M[p][k] === 0n) return { singular: true, zeroPivot: !pivot, steps: steps };
      if (p !== k) { var t = M[k]; M[k] = M[p]; M[p] = t; t = W[k]; W[k] = W[p]; W[p] = t; t = eq[k]; eq[k] = eq[p]; eq[p] = t; swaps++; }
      pivots.push(M[k][k]);
      if (minPivot === null || abs(M[k][k]) < minPivot) minPivot = abs(M[k][k]);
      if (write && !pivot) steps.push({ h: "Stage " + (k + 1) + ": the pivot is \\(a_{" + (k + 1) + (k + 1) + "}\\)",
        why: "Naive Gaussian elimination: NO row interchanges. The pivot is simply the diagonal entry \\(a_{" + (k + 1) + (k + 1) + "}=" + (W[k][k] ? f4(M[k][k]) : g(M[k][k])) + "\\), used as it stands. (If it were 0, naive elimination would break down; partial pivoting exists to avoid that.)" +
          (k > 0 ? " Rows 1 to " + k + " are finished: they are never changed again." : ""),
        math: [mat(M, W, { bar: true, box: [k, k] })] });
      if (write && pivot) steps.push({ h: "Stage " + (k + 1) + ": choose the pivot in column " + (k + 1),
        why: "Compare the ABSOLUTE values in column " + (k + 1) + " from row " + (k + 1) + " down: " + cand.join(", ") + ". The largest is in row " + (p + 1) + ", so " + (W[k][k] ? f4(M[k][k]) : g(M[k][k])) + " is the pivot." +
          (tieAt.indexOf(k) >= 0 ? " Two rows tie for the largest absolute value: take the one HIGHER UP (the first one found)." : "") +
          (p !== k ? " Interchange the whole rows \\(R_{" + (k + 1) + "}\\leftrightarrow R_{" + (p + 1) + "}\\) (ERO 1), bar column included." : " It is already in row " + (k + 1) + ", so no interchange is needed.") +
          (k > 0 ? " Rows 1 to " + k + " are finished: they are never changed again." : ""),
        math: [(p !== k ? "R_{" + (k + 1) + "}\\leftrightarrow R_{" + (p + 1) + "}:\\quad " : "\\text{no interchange:}\\quad ") + mat(M, W, { bar: true, box: [k, k] })] });
      // 2) multipliers
      var ms = [], mlines = [];
      for (i = k + 1; i < n; i++) {
        var r = M[i][k] * S / M[k][k], m = -r;          // r = a_ik / a_kk (truncated); the lecturer's m is −r
        ms.push(r); mults.push({ i: i, k: k, m: m });
        mlines.push("m_" + ix(i, k) + "&=-\\dfrac{a_" + ix(i, k) + "}{a_" + ix(k, k) + "}=-\\dfrac{" + (W[i][k] ? f4(M[i][k]) : g(M[i][k])) + "}{" + (W[k][k] ? f4(M[k][k]) : g(M[k][k])) + "}=" + f4(m));
      }
      if (write) steps.push({ h: "Stage " + (k + 1) + ": the multipliers",
        why: "For each row below the pivot: \\(m_{ik}=-\\,a_{ik}\\div a_{kk}\\), truncated to 4 d.p. (your lecturer's sign: the row operation is \\(R_i\\to R_i+m_{ik}R_k\\)). Write each one down: that written value is used for the whole row." +
          (pivot ? " Check: with partial pivoting every \\(|m|\\le1\\). A bigger one means the wrong pivot was chosen." : ""),
        math: ["\\begin{aligned}" + mlines.join("\\\\") + "\\end{aligned}"] });
      // 3) row operations
      var blocks = [];
      for (i = k + 1; i < n; i++) {
        var mm = ms[i - k - 1], op = mm < 0n ? "+" : "-", rr = par(f4(abs(mm))), lines = ["&R_{" + (i + 1) + "}\\to R_{" + (i + 1) + "}" + op + rr + "R_{" + (k + 1) + "}:"];
        for (var j = k + 1; j <= n; j++) {
          var old = M[i][j], piv = M[k][j];
          M[i][j] = (old * S - mm * piv) / S;
          lines.push((j === n ? "b_" + ix(i) : "a_" + ix(i, j)) + "&\\leftarrow " + (W[i][j] ? f4(old) : g(old)) + op + rr + par(W[k][j] ? f4(piv) : g(piv)) + "=" + f4(M[i][j]));
          W[i][j] = true;
        }
        M[i][k] = 0n; W[i][k] = false;
        blocks.push("\\begin{aligned}" + lines.join("\\\\") + "\\end{aligned}");
      }
      after.push(M.map(function (r) { return r.slice(); }));
      if (write) steps.push({ h: "Stage " + (k + 1) + ": row operations \\(R_i\\to R_i+m_{i" + (k + 1) + "}R_{" + (k + 1) + "}\\)",
        why: "New entry = old entry + m × (pivot-row entry in the same column), for every column to the right of column " + (k + 1) + ", including \\(b\\). Written the way your lecturer writes it: SUBTRACT (a_ik ÷ a_kk) × the pivot row, or ADD it when that ratio is negative. Type each entry as ONE calculator expression and truncate the result. Do not compute the entries under the pivot: they are exactly 0 by the choice of \\(m\\), so just write 0.",
        math: blocks.concat(["\\text{After stage " + (k + 1) + ":}\\quad " + mat(M, W, { bar: true })]) });
    }
    if (M[n - 1][n - 1] === 0n) return { singular: true, steps: steps };
    pivots.push(M[n - 1][n - 1]);
    if (abs(M[n - 1][n - 1]) < minPivot) minPivot = abs(M[n - 1][n - 1]);
    // back substitution
    var x = [], xl = [];
    for (i = n - 1; i >= 0; i--) {
      var numr = M[i][n] * S, terms = [], sym = [];
      for (j = i + 1; j < n; j++) { numr -= M[i][j] * x[j]; terms.push(par(W[i][j] ? f4(M[i][j]) : g(M[i][j])) + par(f4(x[j]))); sym.push("a_" + ix(i, j) + "x_" + ix(j)); }
      x[i] = numr / M[i][i];
      var cS = W[i][n] ? f4(M[i][n]) : g(M[i][n]), dS = W[i][i] ? f4(M[i][i]) : g(M[i][i]);
      if (!terms.length) xl.push("x_" + ix(i) + "&=\\dfrac{b_" + ix(i) + "}{a_" + ix(i, i) + "}=\\dfrac{" + cS + "}{" + dS + "}=" + f4(x[i]));
      else xl.push(chunked("x_" + ix(i) + "&=\\big[\\,b_" + ix(i) + "-\\big(", sym, "\\big)\\big]\\div a_" + ix(i, i)) + "\\\\" +
        chunked("&=\\big[\\," + cS + "-\\big(", terms, "\\big)\\big]\\div " + dS) + "\\\\&=" + f4(x[i]));
    }
    var res = { n: n, A: A0, b: b0, pivot: pivot, U: M, W: W, x: x, swaps: swaps, ties: ties, tieAt: tieAt, mults: mults, pivots: pivots, minPivot: minPivot, after: after, eq: eq };
    var Au = A0.map(function (r) { return r.map(U); }), bu = b0.map(U), xe = solveExact(Au, bu);
    if (!xe) return { singular: true, steps: steps };                  // exactly singular: truncation only hid it
    res.xExact = xe; res.xExactChop = xe.map(fchop);
    res.det = detExact(Au);
    var prod = pivots.reduce(function (a, v) { return a * v; }, 1n);
    res.detWork = (swaps % 2 ? -1n : 1n) * prod / (S ** BigInt(n - 1));
    if (!write) return res;
    steps.push({ h: "The system is now upper triangular",
      why: "Every entry below the diagonal is 0, so the last row has one unknown, the row above it two, and so on. Each row of the matrix is one equation of the form \\(a_{ii}x_i+\\dots+a_{in}x_n=b_i\\), with the current values.",
      math: [mat(M, W, { bar: true })] });
    steps.push({ h: "Back substitution: from the last row upwards",
      why: "Row " + n + " has one unknown: \\(x_" + n + "=b_" + n + "\\div a_{" + n + n + "}\\). In each row above, move the known terms to the right and divide by the diagonal entry: \\(x_i=\\big[b_i-\\sum_{j\\gt i}a_{ij}x_j\\big]\\div a_{ii}\\). Type each \\(x_i\\) as one calculator expression using the \\(x\\) values you have written, then truncate.",
      math: xl.map(function (l) { return "\\begin{aligned}" + l + "\\end{aligned}"; }) });
    var Ax = A0.map(function (r) { return r.reduce(function (s, a, j) { return s + a * num(x[j]); }, 0); });
    steps.push({ h: "Check: substitute into the ORIGINAL equations",
      why: "Multiply the original rows of \\(A\\) by your \\(x\\) (left-hand sides, shown rounded). They should reproduce \\(b\\) to within a few units in the 3rd or 4th decimal place, because every written number was truncated. A row that is far off points to a slip in that row's working.",
      math: ["Ax\\approx" + "\\begin{bmatrix}" + Ax.map(function (v) { return v.toFixed(4); }).join("\\\\") + "\\end{bmatrix},\\quad b=" + colv(b0.map(U))] });
    if (n >= 3) {
      // After stage n−3, the last three rows involve only the last three unknowns (for n = 3: the original system).
      var s0 = n - 3, sub = s0 === 0 ? Au.map(function (r, i) { return r.concat([bu[i]]); }) : after[s0 - 1].slice(s0).map(function (r) { return r.slice(s0); });
      var subx = solveExact(sub.map(function (r) { return r.slice(0, 3); }), sub.map(function (r) { return r[3]; }));
      var subW = sub.map(function (r) { return r.map(function () { return s0 > 0; }); });
      steps.push({ h: "Calculator check with your 3×3 equation solver",
        why: (s0 === 0 ? "This system is only 3×3, so the calculator's 3-unknown equation solver (EQN mode) can solve it directly. Use it to CHECK your hand working, not instead of it." :
          "After stage " + s0 + ", rows " + (s0 + 1) + " to " + n + " contain only \\(x_" + (s0 + 1) + ",x_" + (s0 + 2) + ",x_" + (s0 + 3) + "\\): they form a 3×3 system your calculator CAN solve (EQN mode, 3 unknowns). Enter those three rows exactly as you wrote them. The answers should match your \\(x_" + (s0 + 1) + ",x_" + (s0 + 2) + ",x_" + (s0 + 3) + "\\) up to the last digit or two (the calculator does not truncate).") +
          " This takes under a minute and catches most slips.",
        math: [(s0 === 0 ? "" : "\\text{rows } " + (s0 + 1) + "\\text{ to }" + n + "\\text{ after stage } " + s0 + ":\\quad ") + mat(sub, subW, { bar: true }),
          "\\text{calculator: }" + subx.map(function (v, i) { return "x_" + (s0 + i + 1) + "\\approx " + f4(fchop(v)); }).join(",\\ ")] });
    }
    res.steps = steps;
    res.answers = [
      { part: "m values (m = −a/a, in the order they are computed)", items: mults.map(function (e) { return ["m_" + ix(e.i, e.k), f4(e.m), e.m]; }) },
      { part: "Unknowns (truncated working)", items: x.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }) },
      { part: "Exact solution, truncated (for comparison only)", items: res.xExactChop.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }), ref: true },
      { part: "Determinant (not on the midsem; reference only)", items: [["\\det A\\ \\text{from pivots}", f4(res.detWork), res.detWork], ["\\det A\\ \\text{exact}", fstr(res.det), null]], ref: true }];
    return res;
  }

  // ---------- LU by elimination: m values, L, U (with or without partial pivoting), then Lz = Pb and Ux = z ----------
  // (res.y holds z: the lecturer calls the intermediate vector z.)
  function lu(A0, b0, pivot, write) {
    var n = A0.length, steps = [];
    var M = A0.map(function (r) { return r.map(U); });
    var W = M.map(function (r) { return r.map(function () { return false; }); });
    var L = []; for (var i = 0; i < n; i++) { L.push([]); for (var j = 0; j < n; j++) L[i].push(i === j ? S : 0n); }
    var perm = []; for (i = 0; i < n; i++) perm.push(i);
    var mlog = [], swaps = 0, ties = false, minPivot = null, swapLog = [];
    if (write) steps.push({ h: "Plan: eliminate on \\(A\\) only and keep every multiplier",
      why: (pivot ? "Do Gaussian elimination with partial pivoting on \\(A\\) (no \\(b\\) column yet). Each multiplier \\(m_{ik}=-a_{ik}/a_{kk}\\) gives the entry \\(l_{ik}=-m_{ik}\\) of \\(L\\), at the position of the zero it creates. Each row interchange is recorded in \\(P\\), and it also moves the \\(l\\) values already stored in those two rows. At the end \\(PA=LU\\)." :
        "Do Gaussian elimination WITHOUT row interchanges on \\(A\\) (no \\(b\\) column yet). Each multiplier \\(m_{ik}=-a_{ik}/a_{kk}\\) gives \\(l_{ik}=-m_{ik}\\), stored in \\(L\\) at the position of the zero it creates. At the end \\(A=LU\\) (Doolittle: ones on the diagonal of \\(L\\)).") ,
      math: ["A=" + mat(M, W)] });
    for (var k = 0; k < n - 1; k++) {
      var p = k, cand = [];
      if (pivot) {
        for (i = k; i < n; i++) { cand.push("|" + (W[i][k] ? f4(M[i][k]) : g(M[i][k])) + "|"); if (abs(M[i][k]) > abs(M[p][k])) p = i; }
        for (i = k; i < n; i++) if (i !== p && abs(M[i][k]) === abs(M[p][k]) && M[p][k] !== 0n) ties = true;
      }
      if (M[p][k] === 0n) return { singular: true, steps: steps };
      if (p !== k) {
        var t = M[k]; M[k] = M[p]; M[p] = t; t = W[k]; W[k] = W[p]; W[p] = t; t = perm[k]; perm[k] = perm[p]; perm[p] = t;
        for (j = 0; j < k; j++) { t = L[k][j]; L[k][j] = L[p][j]; L[p][j] = t; }
        swaps++; swapLog.push([k, p]);
      }
      if (minPivot === null || abs(M[k][k]) < minPivot) minPivot = abs(M[k][k]);
      if (write) {
        var why = pivot ? "Compare the absolute values in column " + (k + 1) + " from row " + (k + 1) + " down: " + cand.join(", ") + ". The largest is in row " + (p + 1) + "." +
          (p !== k ? " Interchange \\(R_{" + (k + 1) + "}\\leftrightarrow R_{" + (p + 1) + "}\\) in the working matrix" + (k > 0 ? " AND swap the \\(l\\) values already stored in rows " + (k + 1) + " and " + (p + 1) + " of \\(L\\) (columns 1 to " + k + "): they belong to their row and travel with it." : ".") : " No interchange is needed.")
          : "No pivoting in this version: the pivot is simply the diagonal entry \\(a_{" + (k + 1) + (k + 1) + "}\\) (it must not be 0).";
        var mth = [(p !== k ? "R_{" + (k + 1) + "}\\leftrightarrow R_{" + (p + 1) + "}:\\quad " : "") + mat(M, W, { box: [k, k] })];
        if (p !== k && k > 0) mth.push("L\\text{ so far}=" + lmat(L, k));
        steps.push({ h: "Stage " + (k + 1) + ": pivot in column " + (k + 1), why: why, math: mth });
      }
      var mlines = [], blocks = [];
      for (i = k + 1; i < n; i++) {
        var rr0 = M[i][k] * S / M[k][k], m = -rr0;        // l_ik = a_ik / a_kk (truncated); the lecturer's m_ik = −l_ik
        L[i][k] = rr0; mlog.push({ i: i, k: k, m: m });
        mlines.push("m_" + ix(i, k) + "&=-\\dfrac{" + (W[i][k] ? f4(M[i][k]) : g(M[i][k])) + "}{" + (W[k][k] ? f4(M[k][k]) : g(M[k][k])) + "}=" + f4(m) + ",\\quad l_" + ix(i, k) + "=-m_" + ix(i, k) + "=" + f4(rr0));
        var op = rr0 < 0n ? "+" : "-", rr = par(f4(abs(rr0)));
        var lines = ["&R_{" + (i + 1) + "}\\to R_{" + (i + 1) + "}" + op + rr + "R_{" + (k + 1) + "}:"];
        for (j = k + 1; j < n; j++) {
          var old = M[i][j], pv = M[k][j];
          M[i][j] = (old * S - rr0 * pv) / S;
          lines.push("a_" + ix(i, j) + "&\\leftarrow " + (W[i][j] ? f4(old) : g(old)) + op + rr + par(W[k][j] ? f4(pv) : g(pv)) + "=" + f4(M[i][j]));
          W[i][j] = true;
        }
        M[i][k] = 0n; W[i][k] = false;
        blocks.push("\\begin{aligned}" + lines.join("\\\\") + "\\end{aligned}");
      }
      if (write) steps.push({ h: "Stage " + (k + 1) + ": multipliers and row operations",
        why: "Your lecturer's convention: \\(m_{ik}=-\\,a_{ik}\\div a_{kk}\\) (truncated to 4 d.p.) and \\(l_{ik}=-m_{ik}\\). Store \\(l_{ik}\\) in \\(L\\) in the same position (row \\(i\\), column " + (k + 1) + "). The row operation is \\(R_i\\to R_i+m_{ik}R_k\\): subtract \\(l_{ik}\\times\\) the pivot row (add it when \\(l_{ik}\\) is negative), for the columns to the right. The entry under the pivot becomes exactly 0." + (pivot ? " Check: every \\(|m|\\le1\\)." : ""),
        math: ["\\begin{aligned}" + mlines.join("\\\\") + "\\end{aligned}"].concat(blocks, ["\\text{After stage " + (k + 1) + ":}\\quad " + mat(M, W)]) });
    }
    if (M[n - 1][n - 1] === 0n) return { singular: true, steps: steps };
    if (abs(M[n - 1][n - 1]) < minPivot) minPivot = abs(M[n - 1][n - 1]);
    var Pb = perm.map(function (r) { return U(b0[r]); });
    // forward substitution Ly = Pb (unit diagonal: no division)
    var y = [], yl = [];
    for (i = 0; i < n; i++) {
      var acc = Pb[i] * S, terms = [], sym = [];
      for (j = 0; j < i; j++) { acc -= L[i][j] * y[j]; terms.push(par(f4(L[i][j])) + par(f4(y[j]))); sym.push("l_" + ix(i, j) + "z_" + ix(j)); }
      y[i] = acc / S;
      if (!terms.length) yl.push("z_" + ix(i) + "&=c_" + ix(i) + "=" + f4(y[i]));
      else yl.push(chunked("z_" + ix(i) + "&=c_" + ix(i) + "-\\big(", sym, "\\big)") + "\\\\" + chunked("&=" + g(Pb[i]) + "-\\big(", terms, "\\big)") + "\\\\&=" + f4(y[i]));
    }
    // back substitution Ux = z
    var x = [], xl = [];
    for (i = n - 1; i >= 0; i--) {
      var numr = y[i] * S; terms = []; sym = [];
      for (j = i + 1; j < n; j++) { numr -= M[i][j] * x[j]; terms.push(par(W[i][j] ? f4(M[i][j]) : g(M[i][j])) + par(f4(x[j]))); sym.push("u_" + ix(i, j) + "x_" + ix(j)); }
      x[i] = numr / M[i][i];
      var dS = W[i][i] ? f4(M[i][i]) : g(M[i][i]);
      if (!terms.length) xl.push("x_" + ix(i) + "&=\\dfrac{z_" + ix(i) + "}{u_" + ix(i, i) + "}=\\dfrac{" + f4(y[i]) + "}{" + dS + "}=" + f4(x[i]));
      else xl.push(chunked("x_" + ix(i) + "&=\\big[\\,z_" + ix(i) + "-\\big(", sym, "\\big)\\big]\\div u_" + ix(i, i)) + "\\\\" + chunked("&=\\big[\\," + f4(y[i]) + "-\\big(", terms, "\\big)\\big]\\div " + dS) + "\\\\&=" + f4(x[i]));
    }
    var Au = A0.map(function (r) { return r.map(U); }), bu = b0.map(U), xe = solveExact(Au, bu);
    if (!xe) return { singular: true, steps: steps };                  // exactly singular: truncation only hid it
    var res = { n: n, A: A0, b: b0, pivot: pivot, L: L, U: M, W: W, perm: perm, Pb: Pb, y: y, x: x, mlog: mlog, swaps: swaps, ties: ties, minPivot: minPivot,
      xExact: xe, xExactChop: xe.map(fchop) };
    if (!write) return res;
    var P = perm.map(function (r) { var row = []; for (var c = 0; c < n; c++) row.push(c === r ? 1 : 0); return row; });
    steps.push({ h: "Read off " + (pivot ? "\\(P\\), " : "") + "\\(L\\) and \\(U\\)",
      why: (pivot ? "\\(P\\) is the identity matrix with its rows in the final order of the equations (row " + perm.map(function (r) { return r + 1; }).join(", ") + " of the original system). " : "") +
        "\\(L\\) has ones on its diagonal and the \\(l\\) values (\\(l_{ik}=-m_{ik}\\)) below it. \\(U\\) is the final upper-triangular working matrix." + (pivot ? " Then \\(PA=LU\\)." : " Then \\(A=LU\\)."),
      math: (pivot ? ["P=\\begin{bmatrix}" + P.map(function (r) { return r.join("&"); }).join("\\\\") + "\\end{bmatrix}"] : []).concat(["L=" + lmat(L, n), "U=" + mat(M.map(function (r, i) { return r.map(function (v, j) { return j < i ? 0n : v; }); }), W)]) });
    steps.push({ h: "Forward substitution: solve \\(Lz=" + (pivot ? "Pb" : "b") + "\\)",
      why: (pivot ? "First reorder \\(b\\) with the same interchanges: \\(c=Pb\\) (no arithmetic, just reordering). " : "Here \\(c=b\\). ") +
        "Write \\(Ux=z\\), so \\(L(Ux)=Lz\\). \\(L\\) has ones on its diagonal, so there is NO division: \\(z_1=c_1\\) and \\(z_i=c_i-\\sum_{j\\lt i}l_{ij}z_j\\), from the top down.",
      math: [(pivot ? "c=Pb=" : "c=b=") + colv(Pb)].concat(yl.map(function (l) { return "\\begin{aligned}" + l + "\\end{aligned}"; })) });
    steps.push({ h: "Back substitution: solve \\(Ux=z\\)",
      why: "From the last row upwards: \\(x_n=z_n\\div u_{nn}\\) and \\(x_i=\\big[z_i-\\sum_{j\\gt i}u_{ij}x_j\\big]\\div u_{ii}\\). Each \\(x_i\\) is one calculator expression, truncated.",
      math: xl.map(function (l) { return "\\begin{aligned}" + l + "\\end{aligned}"; }) });
    var Ax = A0.map(function (r) { return r.reduce(function (s, a, j) { return s + a * num(x[j]); }, 0); });
    steps.push({ h: "Check: substitute into the original equations",
      why: "\\(Ax\\) should reproduce \\(b\\) to within a few units in the last decimal places (truncation). You can also check one entry of \\(LU\\) against " + (pivot ? "\\(PA\\)" : "\\(A\\)") + ": row \\(i\\) of \\(L\\) times column \\(j\\) of \\(U\\).",
      math: ["Ax\\approx\\begin{bmatrix}" + Ax.map(function (v) { return v.toFixed(4); }).join("\\\\") + "\\end{bmatrix},\\quad b=" + colv(bu)] });
    res.steps = steps;
    var mItems = mlog.map(function (e) { return ["m_" + ix(e.i, e.k), f4(e.m), e.m]; });
    var lItems = []; for (i = 1; i < n; i++) for (j = 0; j < i; j++) lItems.push(["l_" + ix(i, j), f4(L[i][j]), L[i][j]]);
    var uItems = []; for (i = 0; i < n; i++) for (j = i; j < n; j++) uItems.push(["u_" + ix(i, j), W[i][j] ? f4(M[i][j]) : g(M[i][j]), M[i][j]]);
    res.answers = [
      { part: "m values (m = −a/a, in the order they are computed)", items: mItems },
      { part: "l values (l = −m; entries of L below the diagonal" + (pivot ? ", after all interchanges" : "") + ")", items: lItems },
      { part: "u values (entries of U)", items: uItems },
      { part: "z from Lz = " + (pivot ? "Pb" : "b"), items: y.map(function (v, i) { return ["z_" + ix(i), f4(v), v]; }) },
      { part: "Unknowns x from Ux = z", items: x.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }) },
      { part: "Exact solution, truncated (for comparison only)", items: res.xExactChop.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }), ref: true }];
    if (pivot) res.answers.splice(5, 0, { part: "Final row order (P)", items: perm.map(function (r, i) { return ["\\text{row } " + (i + 1), "eq. " + (r + 1), null]; }) });
    return res;
  }
  function lmat(L, upto) {
    var n = L.length;
    return "\\begin{bmatrix}" + L.map(function (r, i) {
      return r.map(function (v, j) { return i === j ? "1" : j > i ? "0" : j < upto ? f4(v) : "\\ast"; }).join("&");
    }).join("\\\\") + "\\end{bmatrix}";
  }

  // ---------- angle between two vectors, in radians ----------
  function isqrtChop(sumUnits2) {            // sumUnits2 = Σ u_i² in units² (1e-8); returns √ truncated, in units
    var t = BigInt(Math.floor(Math.sqrt(Number(sumUnits2)))); // √(units²) = units
    while (t * t > sumUnits2) t -= 1n;
    while ((t + 1n) * (t + 1n) <= sumUnits2) t += 1n;
    return t;
  }
  function angle(u0, v0, write) {
    var n = u0.length, u = u0.map(U), v = v0.map(U);
    var dot2 = 0n, uu2 = 0n, vv2 = 0n;                                  // in units²
    for (var i = 0; i < n; i++) { dot2 += u[i] * v[i]; uu2 += u[i] * u[i]; vv2 += v[i] * v[i]; }
    var dot = dot2 / S, nu = isqrtChop(uu2), nv = isqrtChop(vv2);       // written values (units)
    if (nu === 0n || nv === 0n) return { zero: true };
    var c = dot * S * S / (nu * nv);                                     // cos θ from the written numbers, truncated
    if (c > S) c = S; if (c < -S) c = -S;
    var th = BigInt(Math.floor(Math.acos(num(c)) * 1e4 + 1e-9));
    var oneGo = BigInt(Math.floor(Math.acos(Math.max(-1, Math.min(1, num(dot2 / S) / Math.sqrt(num(uu2 / S) * num(vv2 / S))))) * 1e4 + 1e-9));
    var res = { u: u0, v: v0, dot: dot, nu: nu, nv: nv, c: c, theta: th, oneGo: oneGo };
    if (!write) return res;
    var steps = [];
    steps.push({ h: "Dot product \\(u\\cdot v\\)", why: "Multiply matching components and add: \\(u\\cdot v=u_1v_1+u_2v_2+\\dots+u_nv_n\\).",
      math: ["\\begin{aligned}" + chunked("u\\cdot v&=", u.map(function (a, i) { return par(g(a)) + par(g(v[i])); }), "") + "\\\\&=" + g(dot) + "\\end{aligned}"] });
    steps.push({ h: "Lengths \\(\\|u\\|\\) and \\(\\|v\\|\\)", why: "\\(\\|u\\|=\\sqrt{u_1^2+u_2^2+\\dots+u_n^2}\\). Truncate each length to 4 d.p. and write it down.",
      math: ["\\|u\\|=\\sqrt{" + g(uu2 / S) + "}=" + f4(nu), "\\|v\\|=\\sqrt{" + g(vv2 / S) + "}=" + f4(nv)] });
    steps.push({ h: "\\(\\cos\\theta\\)", why: "From \\(u\\cdot v=\\|u\\|\\|v\\|\\cos\\theta\\): \\(\\cos\\theta=\\dfrac{u\\cdot v}{\\|u\\|\\,\\|v\\|}\\), using the written lengths, truncated.",
      math: ["\\cos\\theta=\\dfrac{" + g(dot) + "}{" + par(f4(nu)) + par(f4(nv)) + "}=" + f4(c)] });
    steps.push({ h: "\\(\\theta\\) in RADIANS", why: "Calculator in RAD mode (an R on the display), then \\(\\theta=\\cos^{-1}(\\cos\\theta)\\). The answer always lies between 0 and \\(\\pi\\approx3.1415\\). Do NOT convert to degrees." +
        (oneGo !== th ? " (Typing the whole formula in one go gives " + f4(oneGo) + ". The difference comes only from truncating the lengths first; if your lecturer computes it in one go, use that value.)" : ""),
      math: ["\\theta=\\cos^{-1}" + par(f4(c)) + "=" + f4(th) + "\\ \\text{rad}"] });
    res.steps = steps;
    res.answers = [{ part: "Answers", items: [["u\\cdot v", g(dot), dot], ["\\|u\\|", f4(nu), nu], ["\\|v\\|", f4(nv), nv], ["\\cos\\theta", f4(c), c], ["\\theta\\ (\\text{rad})", f4(th), th]] }];
    return res;
  }

  // ---------- seeded practice generators ----------
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ri(R, lo, hi) { return lo + Math.floor(R() * (hi - lo + 1)); }
  // A clean practice system: invertible, no ties when choosing pivots (so the pivot is never ambiguous), enough row
  // interchanges to practise pivoting, and truncation drift of at most 0.0010 in x.
  function generate(kind, n, seed, pivot) {
    var R = rng(seed * 7919 + n * 104729 + (pivot === false ? 13 : 0) + (kind === "lu" ? 31 : 0)), A, b, r, tries = 0;
    if (kind === "angle") {
      var u, v;
      do { u = []; v = []; for (var i = 0; i < n; i++) { u.push(ri(R, -9, 9)); v.push(ri(R, -9, 9)); } }
      while (u.every(function (z) { return z === 0; }) || v.every(function (z) { return z === 0; }));
      return { kind: kind, n: n, u: u, v: v };
    }
    var plain = pivot === false;                                            // naive GE or LU without pivoting
    for (;;) {
      tries++;
      A = []; b = [];
      for (i = 0; i < n; i++) {
        A.push([]);
        for (var j = 0; j < n; j++) A[i].push(plain ? (i === j ? (R() < 0.5 ? -1 : 1) * ri(R, 10, 20) : ri(R, -6, 6)) : ri(R, -9, 9));
        b.push(ri(R, -30, 30));
      }
      if (b.every(function (z) { return z === 0; })) continue;
      r = kind === "lu" ? lu(A, b, !plain, false) : gauss(A, b, false, !plain);
      if (r.singular || !r.xExact) continue;
      if (r.ties) continue;
      if (!plain && r.swaps < Math.ceil((n - 1) / 2)) continue;
      if (r.minPivot < 10000n && tries < 400) continue;                     // keep every pivot at least 1 in size
      var drift = 0n; r.x.forEach(function (x, i) { var d = abs(x - r.xExactChop[i]); if (d > drift) drift = d; });
      if (drift > 10n && tries < 400) continue;
      if (r.xExactChop.some(function (x) { return abs(x) > 99999999n; })) continue;   // |x| ≤ 9999
      return { kind: kind, n: n, A: A, b: b, pivot: !plain };
    }
  }
  function solve(P) {
    if (P.kind === "gauss") return gauss(P.A, P.b, true, P.pivot !== false);
    if (P.kind === "lu") return lu(P.A, P.b, P.pivot !== false, true);
    if (P.kind === "angle") return angle(P.u, P.v, true);
    throw new Error("Unknown kind " + P.kind);
  }
  // Parse what a student typed (e.g. "-0.4285", "2,5" is rejected like Moodle) into units, truncating extra digits.
  function parse(s) {
    s = String(s || "").trim(); if (!/^[-+]?\d*\.?\d+$/.test(s)) return null;
    var neg = s[0] === "-", t = s.replace(/^[-+]/, ""), parts = t.split("."), ip = parts[0] || "0", fp = (parts[1] || "").slice(0, 4).padEnd(4, "0");
    var v = BigInt(ip) * S + BigInt(fp); return neg ? -v : v;
  }
  return { U: U, f4: f4, g: g, gauss: gauss, lu: lu, angle: angle, generate: generate, solve: solve, parse: parse, solveExact: solveExact, fchop: fchop };
})();
if (typeof module !== "undefined") module.exports = EXAM;
