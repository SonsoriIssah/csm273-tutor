/* midsem.js: exam-mode arithmetic and step-by-step solvers for CSM 273 (first written for the midsem).
   Exam rules: answers to 4 decimal places, no fractions; a number with more than 4 decimal places is TRUNCATED
   (chopped); Gaussian elimination with partial pivoting on 5×5 systems; LU with the multipliers (m), the entries
   of L (l) and the unknowns; angles in radians.
   Sign of m (the student's choice, 2026-12-12): m_ik = a_ik / a_kk, the row operation is R_i → R_i − m_ik R_k,
   and in LU l_ik = m_ik. (The lecturer's LU sample writes m_ik = −a_ik/a_kk and l_ik = −m_ik: the same rows and
   the same L, only the sign of the reported m differs. The pages say so.)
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
        var r = M[i][k] * S / M[k][k], m = r;           // m = a_ik / a_kk (truncated)
        ms.push(r); mults.push({ i: i, k: k, m: m });
        mlines.push("m_" + ix(i, k) + "&=\\dfrac{a_" + ix(i, k) + "}{a_" + ix(k, k) + "}=\\dfrac{" + (W[i][k] ? f4(M[i][k]) : g(M[i][k])) + "}{" + (W[k][k] ? f4(M[k][k]) : g(M[k][k])) + "}=" + f4(m));
      }
      if (write) steps.push({ h: "Stage " + (k + 1) + ": the multipliers",
        why: "For each row below the pivot: \\(m_{ik}=a_{ik}\\div a_{kk}\\) (the entry to remove divided by the pivot), truncated to 4 d.p. Write each one down: that written value is used for the whole row. (Your lecturer's LU sample writes \\(m\\) with a minus sign, \\(m_{ik}=-a_{ik}/a_{kk}\\). The rows come out the same; only the sign of \\(m\\) differs.)" +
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
      if (write) steps.push({ h: "Stage " + (k + 1) + ": row operations \\(R_i\\to R_i-m_{i" + (k + 1) + "}R_{" + (k + 1) + "}\\)",
        why: "New entry = old entry − m × (pivot-row entry in the same column), for every column to the right of column " + (k + 1) + ", including \\(b\\). When \\(m\\) is negative, subtracting it is an addition, so the operation is written with + (for example \\(R_3\\to R_3+(0.3684)R_2\\) when \\(m_{32}=-0.3684\\)). Type each entry as ONE calculator expression and truncate the result. Do not compute the entries under the pivot: they are exactly 0 by the choice of \\(m\\), so just write 0.",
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
      { part: "m values (m = a/a, in the order they are computed)", items: mults.map(function (e) { return ["m_" + ix(e.i, e.k), f4(e.m), e.m]; }) },
      { part: "Unknowns (truncated working)", items: x.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }) },
      { part: "Exact solution, truncated (for comparison only)", items: res.xExactChop.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }), ref: true },
      { part: "Determinant (for free; not marked here)", items: [["\\det A\\ \\text{from pivots}", f4(res.detWork), res.detWork], ["\\det A\\ \\text{exact}", fstr(res.det), null]], ref: true }];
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
      why: (pivot ? "Do Gaussian elimination with partial pivoting on \\(A\\) (no \\(b\\) column yet). Each multiplier \\(m_{ik}=a_{ik}/a_{kk}\\) is also the entry \\(l_{ik}=m_{ik}\\) of \\(L\\), at the position of the zero it creates. Each row interchange is recorded in \\(P\\), and it also moves the \\(l\\) values already stored in those two rows. At the end \\(PA=LU\\)." :
        "Do Gaussian elimination WITHOUT row interchanges on \\(A\\) (no \\(b\\) column yet). Each multiplier \\(m_{ik}=a_{ik}/a_{kk}\\) is also \\(l_{ik}=m_{ik}\\), stored in \\(L\\) at the position of the zero it creates. At the end \\(A=LU\\) (Doolittle: ones on the diagonal of \\(L\\)).") ,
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
        var rr0 = M[i][k] * S / M[k][k], m = rr0;         // m_ik = l_ik = a_ik / a_kk (truncated)
        L[i][k] = rr0; mlog.push({ i: i, k: k, m: m });
        mlines.push("m_" + ix(i, k) + "&=\\dfrac{" + (W[i][k] ? f4(M[i][k]) : g(M[i][k])) + "}{" + (W[k][k] ? f4(M[k][k]) : g(M[k][k])) + "}=" + f4(m) + ",\\quad l_" + ix(i, k) + "=m_" + ix(i, k) + "=" + f4(rr0));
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
        why: "\\(m_{ik}=a_{ik}\\div a_{kk}\\) (truncated to 4 d.p.), and \\(l_{ik}=m_{ik}\\): store the same number in \\(L\\) in the same position (row \\(i\\), column " + (k + 1) + "). The row operation is \\(R_i\\to R_i-m_{ik}R_k\\): subtract \\(m_{ik}\\times\\) the pivot row (add it when \\(m_{ik}\\) is negative), for the columns to the right. The entry under the pivot becomes exactly 0. (Your lecturer's LU sample writes \\(m_{ik}=-a_{ik}/a_{kk}\\) and \\(l_{ik}=-m_{ik}\\): the same \\(L\\), only the sign of \\(m\\) differs.)" + (pivot ? " Check: every \\(|m|\\le1\\)." : ""),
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
        "\\(L\\) has ones on its diagonal and the \\(l\\) values (\\(l_{ik}=m_{ik}\\)) below it. \\(U\\) is the final upper-triangular working matrix." + (pivot ? " Then \\(PA=LU\\)." : " Then \\(A=LU\\)."),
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
      { part: "m values (m = a/a, in the order they are computed)", items: mItems },
      { part: "l values (l = m; entries of L below the diagonal" + (pivot ? ", after all interchanges" : "") + ")", items: lItems },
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

  // ---------- formula methods: Crout, Cholesky, Gram–Schmidt QR (same rule: one expression per written number) ----------
  function al(lines) { return "\\begin{aligned}" + lines.join("\\\\") + "\\end{aligned}"; }
  function pairs(items, sep) { var out = []; for (var i = 0; i < items.length; i += 2) out.push(items.slice(i, i + 2).join(sep)); return out.join("\\\\"); }
  function bmS(rows) { return "\\begin{bmatrix}" + rows.map(function (r) { return r.join("&"); }).join("\\\\") + "\\end{bmatrix}"; }
  // lhs = [head − (Σ sym)] ÷ div, then the same with numbers, then the truncated value written down.
  function formula(lhs, head, sym, headN, terms, div, divN, val) {
    if (!sym.length) return div ? lhs + "&=\\dfrac{" + head + "}{" + div + "}=\\dfrac{" + headN + "}{" + divN + "}=" + val : lhs + "&=" + head + "=" + val;
    var o = div ? "\\big[\\," : "", c = div ? "\\big)\\big]\\div " : "\\big)";
    // the line with numbers takes one product per line, so it fits a phone screen
    return chunked(lhs + "&=" + o + head + "-\\big(", sym, c + (div || "")) + "\\\\&=" + o + headN + "-\\big(" + terms.join("\\\\&\\qquad+") + c + (divN || "") + "\\\\&=" + val;
  }
  // lhs = √(head − Σ squares): never split across lines (a line break inside \sqrt{} is not valid TeX).
  function rootLine(lhs, head, sym, headN, terms, val) {
    if (!sym.length) return lhs + "&=\\sqrt{" + head + "}=\\sqrt{" + headN + "}=" + val;
    return lhs + "&=\\sqrt{" + head + "-\\big(" + sym.join("+") + "\\big)}\\\\&=\\sqrt{" + headN + "-\\big(" + terms.join("+") + "\\big)}\\\\&=" + val;
  }
  function checkAx(A0, x, bu) {
    var Ax = A0.map(function (r) { return r.reduce(function (s, a, j) { return s + a * num(x[j]); }, 0); });
    return "Ax\\approx\\begin{bmatrix}" + Ax.map(function (v) { return v.toFixed(4); }).join("\\\\") + "\\end{bmatrix},\\quad b=" + colv(bu);
  }
  function exactPart(res) { return { part: "Exact solution, truncated (for comparison only)", items: res.xExactChop.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }), ref: true }; }

  // Crout: A = LU with u_ii = 1. Column k of L, then row k of U; then Lz = b (divide by l_ii) and Ux = z (no division).
  function crout(A0, b0, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(U); }), bu = b0.map(U), steps = [], L = [], Uu = [], i, j, k, s, minPivot = null;
    for (i = 0; i < n; i++) { L.push([]); Uu.push([]); for (j = 0; j < n; j++) { L[i].push(0n); Uu[i].push(i === j ? S : 0n); } }
    if (write) steps.push({ h: "Plan: \\(A=LU\\) with ones on the diagonal of \\(U\\)",
      why: "Crout's method: \\(L\\) is lower triangular and its diagonal is NOT 1; \\(U\\) is upper triangular with 1s on its diagonal. Entry \\((i,j)\\) of \\(LU\\) is row \\(i\\) of \\(L\\) times column \\(j\\) of \\(U\\). Setting it equal to \\(a_{ij}\\), one entry at a time, gives every unknown in turn: column 1 of \\(L\\), row 1 of \\(U\\), column 2 of \\(L\\), row 2 of \\(U\\), and so on. Each new number uses only numbers you have already written.",
      math: ["A=" + mat(A), "L=" + bmS(A.map(function (r, i) { return r.map(function (v, j) { return j <= i ? "l_" + ix(i, j) : "0"; }); })), "U=" + bmS(A.map(function (r, i) { return r.map(function (v, j) { return j < i ? "0" : j === i ? "1" : "u_" + ix(i, j); }); }))] });
    for (k = 0; k < n; k++) {
      var lc = [], ur = [];
      for (i = k; i < n; i++) {
        var acc = A[i][k] * S, sym = [], terms = [];
        for (s = 0; s < k; s++) { acc -= L[i][s] * Uu[s][k]; sym.push("l_" + ix(i, s) + "u_" + ix(s, k)); terms.push(par(f4(L[i][s])) + par(f4(Uu[s][k]))); }
        L[i][k] = acc / S;
        lc.push(formula("l_" + ix(i, k), "a_" + ix(i, k), sym, g(A[i][k]), terms, null, null, f4(L[i][k])));
      }
      if (L[k][k] === 0n) return { singular: true, steps: steps };
      if (minPivot === null || abs(L[k][k]) < minPivot) minPivot = abs(L[k][k]);
      for (j = k + 1; j < n; j++) {
        var acc2 = A[k][j] * S, sym2 = [], terms2 = [];
        for (s = 0; s < k; s++) { acc2 -= L[k][s] * Uu[s][j]; sym2.push("l_" + ix(k, s) + "u_" + ix(s, j)); terms2.push(par(f4(L[k][s])) + par(f4(Uu[s][j]))); }
        Uu[k][j] = acc2 / L[k][k];
        ur.push(formula("u_" + ix(k, j), "a_" + ix(k, j), sym2, g(A[k][j]), terms2, "l_" + ix(k, k), f4(L[k][k]), f4(Uu[k][j])));
      }
      if (write) steps.push({ h: "Stage " + (k + 1) + ": column " + (k + 1) + " of \\(L\\)" + (k < n - 1 ? ", then row " + (k + 1) + " of \\(U\\)" : " (the last entry)"),
        why: k === 0 ? "Column 1: \\(a_{i1}=l_{i1}\\cdot1\\), so \\(l_{i1}=a_{i1}\\): copy column 1 of \\(A\\). Row 1: \\(a_{1j}=l_{11}u_{1j}\\), so \\(u_{1j}=a_{1j}\\div l_{11}\\), truncated." :
          "Column " + (k + 1) + " of \\(L\\), from row " + (k + 1) + " down: \\(l_{i" + (k + 1) + "}=a_{i" + (k + 1) + "}-\\sum_{s\\lt " + (k + 1) + "}l_{is}u_{s" + (k + 1) + "}\\) (no division, because \\(u_{" + (k + 1) + (k + 1) + "}=1\\))." +
          (k < n - 1 ? " Then row " + (k + 1) + " of \\(U\\), right of the diagonal: \\(u_{" + (k + 1) + "j}=\\big[a_{" + (k + 1) + "j}-\\sum_{s\\lt " + (k + 1) + "}l_{" + (k + 1) + "s}u_{sj}\\big]\\div l_{" + (k + 1) + (k + 1) + "}\\)." : "") +
          " Type each as ONE calculator expression using the numbers you have written, then truncate.",
        math: [al(lc)].concat(ur.length ? [al(ur)] : []) });
    }
    var z = [], zl = [], x = [], xl = [];
    for (i = 0; i < n; i++) {
      var a3 = bu[i] * S, sy3 = [], te3 = [];
      for (j = 0; j < i; j++) { a3 -= L[i][j] * z[j]; sy3.push("l_" + ix(i, j) + "z_" + ix(j)); te3.push(par(f4(L[i][j])) + par(f4(z[j]))); }
      z[i] = a3 / L[i][i];
      zl.push(formula("z_" + ix(i), "b_" + ix(i), sy3, g(bu[i]), te3, "l_" + ix(i, i), f4(L[i][i]), f4(z[i])));
    }
    for (i = n - 1; i >= 0; i--) {
      var a4 = z[i] * S, sy4 = [], te4 = [];
      for (j = i + 1; j < n; j++) { a4 -= Uu[i][j] * x[j]; sy4.push("u_" + ix(i, j) + "x_" + ix(j)); te4.push(par(f4(Uu[i][j])) + par(f4(x[j]))); }
      x[i] = a4 / S;
      xl.push(formula("x_" + ix(i), "z_" + ix(i), sy4, f4(z[i]), te4, null, null, f4(x[i])));
    }
    var xe = solveExact(A, bu); if (!xe) return { singular: true, steps: steps };
    var res = { n: n, A: A0, b: b0, L: L, U: Uu, z: z, x: x, minPivot: minPivot, xExact: xe, xExactChop: xe.map(fchop) };
    if (!write) return res;
    steps.push({ h: "Read off \\(L\\) and \\(U\\)",
      why: "Check one entry if you have time: row \\(i\\) of \\(L\\) times column \\(j\\) of \\(U\\) should give \\(a_{ij}\\), up to truncation in the last decimal place.",
      math: ["L=" + bmS(L.map(function (r, i) { return r.map(function (v, j) { return j <= i ? f4(v) : "0"; }); })), "U=" + bmS(Uu.map(function (r, i) { return r.map(function (v, j) { return j < i ? "0" : j === i ? "1" : f4(v); }); }))] });
    steps.push({ h: "Forward substitution: solve \\(Lz=b\\)",
      why: "Let \\(Ux=z\\) (the past papers call this vector \\(y\\)). Then \\(LUx=b\\) becomes \\(Lz=b\\). In Crout the diagonal of \\(L\\) is NOT 1, so every step DIVIDES: \\(z_i=\\big[b_i-\\sum_{j\\lt i}l_{ij}z_j\\big]\\div l_{ii}\\), from the top down.",
      math: zl.map(function (l) { return al([l]); }) });
    steps.push({ h: "Back substitution: solve \\(Ux=z\\)",
      why: "\\(U\\) has 1s on its diagonal, so there is NO division: \\(x_" + n + "=z_" + n + "\\) (a free check), and \\(x_i=z_i-\\sum_{j\\gt i}u_{ij}x_j\\) from the bottom up.",
      math: xl.map(function (l) { return al([l]); }) });
    steps.push({ h: "Check: substitute into the original equations", why: "\\(Ax\\) should reproduce \\(b\\) to within a few units in the last decimal places (truncation).", math: [checkAx(A0, x, bu)] });
    res.steps = steps;
    var li = [], ui = []; for (i = 0; i < n; i++) for (j = 0; j < n; j++) { if (j <= i) li.push(["l_" + ix(i, j), f4(L[i][j]), L[i][j]]); else ui.push(["u_" + ix(i, j), f4(Uu[i][j]), Uu[i][j]]); }
    res.answers = [{ part: "l values (entries of L, diagonal included)", items: li }, { part: "u values (entries of U above the diagonal; the diagonal is 1)", items: ui },
      { part: "z from Lz = b", items: z.map(function (v, i) { return ["z_" + ix(i), f4(v), v]; }) }, { part: "Unknowns x from Ux = z", items: x.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }) }, exactPart(res)];
    return res;
  }

  // Cholesky: A = HᵀH, h_ij = entry (i, j) of the lower-triangular Hᵀ. Then Hᵀz = b and Hx = z.
  function cholesky(A0, b0, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(U); }), bu = b0.map(U), steps = [], H = [], i, j, k, s, minPivot = null;
    for (i = 0; i < n; i++) for (j = 0; j < i; j++) if (A[i][j] !== A[j][i]) return { notSym: true };
    for (i = 0; i < n; i++) { H.push([]); for (j = 0; j < n; j++) H[i].push(0n); }
    if (write) steps.push({ h: "Plan: \\(A=H^TH\\)",
      why: "\\(A\\) is symmetric (\\(a_{ij}=a_{ji}\\): check it) and positive definite, so \\(A=H^TH\\) with \\(H^T\\) lower triangular and its diagonal positive. Write \\(h_{ij}\\) for the entry of \\(H^T\\) in row \\(i\\), column \\(j\\) (\\(i\\ge j\\)). Entry \\((i,k)\\) of \\(H^TH\\) is row \\(i\\) of \\(H^T\\) times row \\(k\\) of \\(H^T\\): \\(a_{ik}=\\sum_{s\\le k}h_{is}h_{ks}\\). With \\(i=k\\) this gives the diagonal entry (a square root); with \\(i\\gt k\\) it gives the entries below it (a division). Work column by column.",
      math: ["A=" + mat(A), "H^T=" + bmS(A.map(function (r, i) { return r.map(function (v, j) { return j <= i ? "h_" + ix(i, j) : "0"; }); }))] });
    for (k = 0; k < n; k++) {
      var lines = [], acc = A[k][k] * S, sym = [], terms = [];
      for (s = 0; s < k; s++) { acc -= H[k][s] * H[k][s]; sym.push("h_" + ix(k, s) + "^2"); terms.push(par(f4(H[k][s])) + "^2"); }
      if (acc <= 0n) return { notPD: true, steps: steps };
      H[k][k] = isqrtChop(acc);
      if (H[k][k] === 0n) return { notPD: true, steps: steps };
      if (minPivot === null || H[k][k] < minPivot) minPivot = H[k][k];
      lines.push(rootLine("h_" + ix(k, k), "a_" + ix(k, k), sym, g(A[k][k]), terms, f4(H[k][k])));
      for (i = k + 1; i < n; i++) {
        var a2 = A[i][k] * S, sy2 = [], te2 = [];
        for (s = 0; s < k; s++) { a2 -= H[i][s] * H[k][s]; sy2.push("h_" + ix(i, s) + "h_" + ix(k, s)); te2.push(par(f4(H[i][s])) + par(f4(H[k][s]))); }
        H[i][k] = a2 / H[k][k];
        lines.push(formula("h_" + ix(i, k), "a_" + ix(i, k), sy2, g(A[i][k]), te2, "h_" + ix(k, k), f4(H[k][k]), f4(H[i][k])));
      }
      if (write) steps.push({ h: "Column " + (k + 1) + " of \\(H^T\\)",
        why: (k === 0 ? "\\(a_{11}=h_{11}^2\\), so \\(h_{11}=\\sqrt{a_{11}}\\). Below it, \\(a_{i1}=h_{i1}h_{11}\\), so \\(h_{i1}=a_{i1}\\div h_{11}\\)." :
          "Diagonal: \\(h_{" + (k + 1) + (k + 1) + "}=\\sqrt{a_{" + (k + 1) + (k + 1) + "}-\\sum_{s\\lt " + (k + 1) + "}h_{" + (k + 1) + "s}^2}\\)." + (k < n - 1 ? " Below it: \\(h_{i" + (k + 1) + "}=\\big[a_{i" + (k + 1) + "}-\\sum_{s\\lt " + (k + 1) + "}h_{is}h_{" + (k + 1) + "s}\\big]\\div h_{" + (k + 1) + (k + 1) + "}\\)." : "")) +
          " One calculator expression each (square root included), then truncate. The number under a square root must be positive: if it is not, look for a slip.",
        math: [al(lines)] });
    }
    var z = [], zl = [], x = [], xl = [];
    for (i = 0; i < n; i++) {
      var a3 = bu[i] * S, sy3 = [], te3 = [];
      for (j = 0; j < i; j++) { a3 -= H[i][j] * z[j]; sy3.push("h_" + ix(i, j) + "z_" + ix(j)); te3.push(par(f4(H[i][j])) + par(f4(z[j]))); }
      z[i] = a3 / H[i][i];
      zl.push(formula("z_" + ix(i), "b_" + ix(i), sy3, g(bu[i]), te3, "h_" + ix(i, i), f4(H[i][i]), f4(z[i])));
    }
    for (i = n - 1; i >= 0; i--) {
      var a4 = z[i] * S, sy4 = [], te4 = [];
      for (j = i + 1; j < n; j++) { a4 -= H[j][i] * x[j]; sy4.push("h_" + ix(j, i) + "x_" + ix(j)); te4.push(par(f4(H[j][i])) + par(f4(x[j]))); }
      x[i] = a4 / H[i][i];
      xl.push(formula("x_" + ix(i), "z_" + ix(i), sy4, f4(z[i]), te4, "h_" + ix(i, i), f4(H[i][i]), f4(x[i])));
    }
    var xe = solveExact(A, bu); if (!xe) return { singular: true, steps: steps };
    var res = { n: n, A: A0, b: b0, H: H, z: z, x: x, minPivot: minPivot, xExact: xe, xExactChop: xe.map(fchop) };
    if (!write) return res;
    steps.push({ h: "Read off \\(H^T\\) and \\(H\\)",
      why: "\\(H\\) is \\(H^T\\) flipped across the diagonal: row \\(i\\) of \\(H\\) is column \\(i\\) of \\(H^T\\). So the entry of \\(H\\) in row \\(i\\), column \\(j\\) is \\(h_{ji}\\).",
      math: ["H^T=" + bmS(H.map(function (r, i) { return r.map(function (v, j) { return j <= i ? f4(v) : "0"; }); })), "H=" + bmS(H.map(function (r, i) { return r.map(function (v, j) { return j >= i ? f4(H[j][i]) : "0"; }); }))] });
    steps.push({ h: "Forward substitution: solve \\(H^Tz=b\\)",
      why: "Let \\(Hx=z\\) (the past papers call this vector \\(y\\)). Then \\(H^THx=b\\) becomes \\(H^Tz=b\\). From the top: \\(z_i=\\big[b_i-\\sum_{j\\lt i}h_{ij}z_j\\big]\\div h_{ii}\\).",
      math: zl.map(function (l) { return al([l]); }) });
    steps.push({ h: "Back substitution: solve \\(Hx=z\\)",
      why: "From the bottom: \\(x_i=\\big[z_i-\\sum_{j\\gt i}h_{ji}x_j\\big]\\div h_{ii}\\). Note \\(h_{ji}\\), not \\(h_{ij}\\): you read DOWN column \\(i\\) of \\(H^T\\). This is the most common mistake in Cholesky.",
      math: xl.map(function (l) { return al([l]); }) });
    steps.push({ h: "Check: substitute into the original equations", why: "\\(Ax\\) should reproduce \\(b\\) to within a few units in the last decimal places (truncation).", math: [checkAx(A0, x, bu)] });
    res.steps = steps;
    var hi = []; for (i = 0; i < n; i++) for (j = 0; j <= i; j++) hi.push(["h_" + ix(i, j), f4(H[i][j]), H[i][j]]);
    res.answers = [{ part: "h values (entries of Hᵀ, diagonal included)", items: hi },
      { part: "z from Hᵀz = b", items: z.map(function (v, i) { return ["z_" + ix(i), f4(v), v]; }) }, { part: "Unknowns x from Hx = z", items: x.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }) }, exactPart(res)];
    return res;
  }

  // Gram–Schmidt QR (classical: r_ij = e_i · a_j), then z = Qᵀb and Rx = z.
  function qr(A0, b0, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(U); }), bu = b0.map(U), steps = [], E = [], R = [], i, j, k, minPivot = null;
    for (i = 0; i < n; i++) { R.push([]); for (j = 0; j < n; j++) R[i].push(0n); }
    var col = function (j) { return A.map(function (r) { return r[j]; }); };
    if (write) steps.push({ h: "Plan: \\(A=QR\\) by Gram–Schmidt",
      why: "Gram–Schmidt turns the columns \\(a_1,\\dots,a_" + n + "\\) of \\(A\\) into orthonormal vectors \\(e_1,\\dots,e_" + n + "\\) (each of length 1, each pair perpendicular). For each column: remove the parts along the earlier \\(e\\)'s (\\(r_{ij}=e_i\\cdot a_j\\)), measure what is left (\\(r_{jj}\\)) and scale it to length 1. Then \\(Q=[e_1\\ \\cdots\\ e_" + n + "]\\) and \\(R\\) is upper triangular with the \\(r\\)'s, and \\(A=QR\\).",
      math: ["A=" + mat(A), "\\begin{gathered}" + pairs(A.map(function (r, j) { return "a_" + ix(j) + "=" + colv(col(j)); }), ",\\quad ") + "\\end{gathered}"] });
    for (j = 0; j < n; j++) {
      var mth = [], rl = [], aj = col(j);
      for (i = 0; i < j; i++) {
        var acc = 0n, terms = [];
        for (k = 0; k < n; k++) { acc += E[i][k] * A[k][j]; terms.push(par(f4(E[i][k])) + par(g(A[k][j]))); }
        R[i][j] = acc / S;
        rl.push(chunked("r_" + ix(i, j) + "&=e_" + ix(i) + "\\cdot a_" + ix(j) + "=", terms, "") + "\\\\&=" + f4(R[i][j]));
      }
      var u = [];
      for (k = 0; k < n; k++) { var a2 = A[k][j] * S; for (i = 0; i < j; i++) a2 -= R[i][j] * E[i][k]; u.push(a2 / S); }
      var nn2 = u.reduce(function (t, v) { return t + v * v; }, 0n);
      if (nn2 === 0n) return { singular: true, steps: steps };
      R[j][j] = isqrtChop(nn2);
      if (R[j][j] === 0n) return { singular: true, steps: steps };
      if (minPivot === null || R[j][j] < minPivot) minPivot = R[j][j];
      E.push(u.map(function (v) { return v * S / R[j][j]; }));
      if (write) {
        if (rl.length) mth.push(al(rl));
        var sub = ""; for (i = 0; i < j; i++) sub += "-r_" + ix(i, j) + "e_" + ix(i);
        var subN = []; for (i = 0; i < j; i++) subN.push("&\\quad-" + par(f4(R[i][j])) + colv(E[i], true));
        mth.push(j === 0 ? "u_1=a_1=" + colv(aj) : al(["u_" + ix(j) + "&=a_" + ix(j) + sub, "&=" + colv(aj)].concat(subN, ["&=" + colv(u, true)])));
        mth.push(al(["r_" + ix(j, j) + "&=\\|u_" + ix(j) + "\\|=\\sqrt{" + u.map(function (v) { return par(j ? f4(v) : g(v)) + "^2"; }).join("+") + "}", "&=" + f4(R[j][j])]));
        mth.push("e_" + ix(j) + "=\\dfrac{u_" + ix(j) + "}{r_" + ix(j, j) + "}=\\dfrac{1}{" + f4(R[j][j]) + "}" + colv(u, j > 0) + "=" + colv(E[j], true));
        steps.push({ h: "Column " + (j + 1) + ": " + (j ? "\\(r_{" + "ij}\\), " : "") + "\\(u_" + (j + 1) + "\\), \\(r_{" + (j + 1) + (j + 1) + "}\\) and \\(e_" + (j + 1) + "\\)",
          why: j === 0 ? "Nothing to remove yet: \\(u_1=a_1\\). Its length is \\(r_{11}=\\|u_1\\|=\\sqrt{\\text{sum of the squares}}\\), and \\(e_1=u_1\\div r_{11}\\) (divide each component, truncate)." :
            "First the projections: \\(r_{ij}=e_i\\cdot a_j\\) for each earlier \\(e_i\\), one expression each. Then remove them: \\(u_" + (j + 1) + "=a_" + (j + 1) + "-\\sum_{i\\lt " + (j + 1) + "}r_{i" + (j + 1) + "}e_i\\), one expression per component. Then \\(r_{" + (j + 1) + (j + 1) + "}=\\|u_" + (j + 1) + "\\|\\) and \\(e_" + (j + 1) + "=u_" + (j + 1) + "\\div r_{" + (j + 1) + (j + 1) + "}\\). Always use the e's you WROTE (truncated), and \\(a_j\\) (not \\(u_j\\)) in the dot products.",
          math: mth });
      }
    }
    var z = [], zl = [], x = [], xl = [];
    for (i = 0; i < n; i++) {
      var a3 = 0n, te3 = [];
      for (k = 0; k < n; k++) { a3 += E[i][k] * bu[k]; te3.push(par(f4(E[i][k])) + par(g(bu[k]))); }
      z[i] = a3 / S;
      zl.push(chunked("z_" + ix(i) + "&=e_" + ix(i) + "\\cdot b=", te3, "") + "\\\\&=" + f4(z[i]));
    }
    for (i = n - 1; i >= 0; i--) {
      var a4 = z[i] * S, sy4 = [], te4 = [];
      for (j = i + 1; j < n; j++) { a4 -= R[i][j] * x[j]; sy4.push("r_" + ix(i, j) + "x_" + ix(j)); te4.push(par(f4(R[i][j])) + par(f4(x[j]))); }
      x[i] = a4 / R[i][i];
      xl.push(formula("x_" + ix(i), "z_" + ix(i), sy4, f4(z[i]), te4, "r_" + ix(i, i), f4(R[i][i]), f4(x[i])));
    }
    var xe = solveExact(A, bu); if (!xe) return { singular: true, steps: steps };
    var res = { n: n, A: A0, b: b0, E: E, R: R, z: z, x: x, minPivot: minPivot, xExact: xe, xExactChop: xe.map(fchop) };
    if (!write) return res;
    var chk = [];
    for (i = 0; i < n; i++) for (j = i; j < n; j++) {
      var d = E[i].reduce(function (t, v, q) { return t + num(v) * num(E[j][q]); }, 0);
      chk.push((i === j ? "\\|e_" + ix(i) + "\\|^2" : "e_" + ix(i) + "\\cdot e_" + ix(j)) + "\\approx " + d.toFixed(4));
    }
    steps.push({ h: "Check the e's, then read off \\(Q\\) and \\(R\\)",
      why: "Each \\(\\|e_j\\|^2\\) should be 1 and each \\(e_i\\cdot e_j\\) should be 0, up to a few units in the 4th decimal place (truncation). It takes seconds and catches most slips. \\(Q\\) has the e's as its COLUMNS: \\(q_{ij}\\) is component \\(i\\) of \\(e_j\\).",
      math: ["\\begin{gathered}" + pairs(chk, ",\\quad ") + "\\end{gathered}"].concat(["Q=" + bmS(A.map(function (r, i) { return r.map(function (v, j) { return f4(E[j][i]); }); })), "R=" + bmS(R.map(function (r, i) { return r.map(function (v, j) { return j < i ? "0" : f4(v); }); }))]) });
    steps.push({ h: "\\(z=Q^Tb\\)",
      why: "\\(Ax=b\\) is \\(QRx=b\\). Multiply both sides by \\(Q^T\\): since \\(Q^TQ=I\\), \\(Rx=Q^Tb\\). Put \\(z=Q^Tb\\) (the past papers call it \\(y\\)): \\(z_i=e_i\\cdot b\\), one expression each.",
      math: zl.map(function (l) { return al([l]); }) });
    steps.push({ h: "Back substitution: solve \\(Rx=z\\)",
      why: "\\(R\\) is upper triangular: from the bottom, \\(x_i=\\big[z_i-\\sum_{j\\gt i}r_{ij}x_j\\big]\\div r_{ii}\\).",
      math: xl.map(function (l) { return al([l]); }) });
    steps.push({ h: "Check: substitute into the original equations", why: "\\(Ax\\) should reproduce \\(b\\) to within a few units in the last decimal places. Gram–Schmidt carries more truncation than elimination, so expect slightly larger differences.", math: [checkAx(A0, x, bu)] });
    res.steps = steps;
    var qi = [], rI = [];
    for (j = 0; j < n; j++) { for (k = 0; k < n; k++) qi.push(["q_" + ix(k, j), f4(E[j][k]), E[j][k]]); for (i = 0; i <= j; i++) rI.push(["r_" + ix(i, j), f4(R[i][j]), R[i][j]]); }
    res.answers = [{ part: "Q (q_ij = component i of e_j), column by column", items: qi }, { part: "R (r_ij), column by column", items: rI },
      { part: "z = Qᵀb", items: z.map(function (v, i) { return ["z_" + ix(i), f4(v), v]; }) }, { part: "Unknowns x from Rx = z", items: x.map(function (v, i) { return ["x_" + ix(i), f4(v), v]; }) }, exactPart(res)];
    return res;
  }
  // Practice systems in the past papers' style: a large diagonal, small off-diagonal entries, whole-number answers.
  function genFormula(kind, n, R) {
    for (var tries = 1; ; tries++) {
      var A = [], x = [], i, j;
      for (i = 0; i < n; i++) { A.push([]); for (j = 0; j < n; j++) A[i].push(0); }
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
        if (kind === "cholesky" && j < i) continue;
        var v = i === j ? ri(R, kind === "cholesky" ? 40 : 20, 90) : ri(R, -9, 9);
        A[i][j] = v; if (kind === "cholesky") A[j][i] = v;
      }
      for (i = 0; i < n; i++) x.push(ri(R, -30, 30));
      if (x.every(function (t) { return t === 0; })) continue;
      var b = A.map(function (r) { return r.reduce(function (t, a, q) { return t + a * x[q]; }, 0); });
      var r = kind === "crout" ? crout(A, b, false) : kind === "cholesky" ? cholesky(A, b, false) : qr(A, b, false);
      if (r.singular || r.notPD || r.notSym || !r.xExact) continue;
      if (r.minPivot < 10000n && tries < 400) continue;
      var drift = 0n; r.x.forEach(function (v, q) { var d = abs(v - r.xExactChop[q]); if (d > drift) drift = d; });
      if (drift > (kind === "qr" ? 20n : 10n) && tries < 400) continue;
      return { kind: kind, n: n, A: A, b: b };
    }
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
    var R = rng(seed * 7919 + n * 104729 + (pivot === false ? 13 : 0) + ({ lu: 31, crout: 37, cholesky: 41, qr: 43 }[kind] || 0)), A, b, r, tries = 0;
    if (kind === "crout" || kind === "cholesky" || kind === "qr") return genFormula(kind, n, R);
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
    if (P.kind === "crout") return crout(P.A, P.b, true);
    if (P.kind === "cholesky") return cholesky(P.A, P.b, true);
    if (P.kind === "qr") return qr(P.A, P.b, true);
    throw new Error("Unknown kind " + P.kind);
  }
  // Parse what a student typed (e.g. "-0.4285", "2,5" is rejected like Moodle) into units, truncating extra digits.
  function parse(s) {
    s = String(s || "").trim(); if (!/^[-+]?\d*\.?\d+$/.test(s)) return null;
    var neg = s[0] === "-", t = s.replace(/^[-+]/, ""), parts = t.split("."), ip = parts[0] || "0", fp = (parts[1] || "").slice(0, 4).padEnd(4, "0");
    var v = BigInt(ip) * S + BigInt(fp); return neg ? -v : v;
  }
  // Margin of error. The lecturer accepts answers close to his (the exact figure is not in the notes), so an
  // answer counts when it is within 0.002 of ours, or within 0.1% of it when that is bigger (answers above 2).
  // Measured over 27,000 values: this accepts working done in full precision, rounded or to 6 figures almost
  // every time, while a lost sign, a wrong m or a wrong digit in the first 2 decimals is still caught.
  function margin(v) { var r = abs(v) / 1000n; return r > 20n ? r : 20n; }
  // shared helpers for final.js (end-of-semester methods)
  var _h = { S: S, F: F, fsub: fsub, fmul: fmul, fdiv: fdiv, fchop: fchop, mat: mat, bmS: bmS, al: al, ix: ix, par: par, chunked: chunked, abs: abs, num: num, checkAx: checkAx, rng: rng, ri: ri, detExact: detExact };
  return { _h: _h, margin: margin, U: U, f4: f4, g: g, formula: formula, rootLine: rootLine, isqrtChop: isqrtChop, colv: colv, gauss: gauss, lu: lu, angle: angle, crout: crout, cholesky: cholesky, qr: qr, generate: generate, solve: solve, parse: parse, solveExact: solveExact, fchop: fchop };
})();
if (typeof module !== "undefined") module.exports = EXAM;
