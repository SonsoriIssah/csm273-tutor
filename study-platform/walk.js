/* walk.js: "build it step by step" walkthroughs for the Section B (theory) methods.
   Like the ER-diagram lessons of the database kit: each step asks you to think first, then "Show this step"
   adds ONE piece to the working on the right (a swapped row, a multiplier, a new row, an unknown), and the
   pieces added in that step are highlighted. The arithmetic is exactly that of midsem.js (BigInt units of
   0.0001, every written number truncated); tools/check.js confirms the numbers match the drills.
   A step is { t: title, q: "think first" question, say: explanation (HTML + TeX), snap: the working after it }.
   A snap is a list of blocks: { id, label, type: "mat", bar, rows: [{ key, cells: [{ t, c }] }] }
   or { id, label, type: "list", items: [{ k, name, t }] }. The page compares each snap with the one before it
   to decide what is new, so the builders only describe the state. */
var WALK = (function () {
  "use strict";
  var S = 10000n, f4 = EXAM.f4, g = EXAM.g, U = EXAM.U;
  function abs(v) { return v < 0n ? -v : v; }
  function ix(i, j) { return j === undefined ? "{" + (i + 1) + "}" : "{" + (i + 1) + (j + 1) + "}"; }
  function hs(i, j) { return "<sub>" + (i + 1) + (j === undefined ? "" : String(j + 1)) + "</sub>"; }
  function par(s) { return "(" + s + ")"; }
  function aligned(lines) { return "\\[\\begin{aligned}" + lines.join("\\\\") + "\\end{aligned}\\]"; }
  // "[c − (t1 + t2 + …)] ÷ d" with two products per line, so it fits a phone screen
  function chunked(lead, terms, tail) {
    var lines = [], cur = "";
    terms.forEach(function (t, i) { cur += (i ? "+" : "") + t; if (i % 2 === 1 && i < terms.length - 1) { lines.push(cur); cur = ""; } });
    if (cur) lines.push(cur);
    return lead + lines.join("\\\\&\\qquad ") + tail;
  }
  function copyItems(a) { return a.map(function (o) { return { k: o.k, name: o.name, t: o.t }; }); }

  // ---------- Gaussian elimination (naive or with partial pivoting) on [A | b] ----------
  function gauss(P) {
    var A0 = P.A, b0 = P.b, pivot = P.pivot !== false, n = A0.length, frames = [];
    var M = A0.map(function (r, i) { return r.map(U).concat([U(b0[i])]); });
    var W = M.map(function (r) { return r.map(function () { return false; }); });
    var eq = M.map(function (_, i) { return i; });          // row keys (original equation numbers), so a swap can be animated
    var mlist = [], xlist = [], mvals = [], x = [];
    function val(i, j) { return W[i][j] ? f4(M[i][j]) : g(M[i][j]); }
    function snap(box) {
      return [{ id: "aug", label: "Working matrix [A | b]", type: "mat", bar: n, rows: M.map(function (r, i) {
        return { key: "e" + eq[i], cells: r.map(function (v, j) { return { t: val(i, j), c: box && box[0] === i && box[1] === j ? "piv" : "" }; }) }; }) },
        { id: "m", label: "Multipliers m", type: "list", items: copyItems(mlist) },
        { id: "x", label: "Unknowns x", type: "list", items: copyItems(xlist) }];
    }
    frames.push({ t: "Write the augmented matrix [A | b]", q: "The right-hand sides \\(b\\): where do they go, and why?",
      say: "Copy \\(A\\) and put \\(b\\) as an extra last column after a bar. Every row operation from now on changes the WHOLE row, bar column included, so both sides of each equation always change together.", snap: snap() });
    for (var k = 0; k < n - 1; k++) {
      var p = k, cand = [];
      if (pivot) for (var i = k; i < n; i++) { cand.push("|" + val(i, k) + "|"); if (abs(M[i][k]) > abs(M[p][k])) p = i; }
      if (M[p][k] === 0n) return { error: "A zero pivot appeared: this system cannot be done without " + (pivot ? "a different method" : "partial pivoting") + "." };
      var swapTxt = "";
      if (p !== k) {
        var t = M[k]; M[k] = M[p]; M[p] = t; t = W[k]; W[k] = W[p]; W[p] = t; t = eq[k]; eq[k] = eq[p]; eq[p] = t;
        swapTxt = " Interchange the whole rows \\(R_{" + (k + 1) + "}\\leftrightarrow R_{" + (p + 1) + "}\\), bar column included.";
      }
      var done = k === 1 ? " Row 1 is finished: it never changes again." : k > 1 ? " Rows 1 to " + k + " are finished: they never change again." : "";
      if (pivot) frames.push({ t: "Stage " + (k + 1) + ": choose the pivot", q: "Look down column " + (k + 1) + " from row " + (k + 1) + ": which entry has the largest ABSOLUTE value?",
        say: "Compare " + cand.join(", ") + ". The largest is in row " + (p + 1) + ", so the pivot is " + val(k, k) + "." + (p !== k ? swapTxt : " It is already in row " + (k + 1) + ": no interchange.") + done, snap: snap([k, k]) });
      // multipliers
      var ml = [], ms = [];
      for (i = k + 1; i < n; i++) {
        var m = M[i][k] * S / M[k][k];
        ms.push(m); mvals.push({ i: i, k: k, m: m });
        ml.push("m_" + ix(i, k) + "&=\\dfrac{a_" + ix(i, k) + "}{a_" + ix(k, k) + "}=\\dfrac{" + val(i, k) + "}{" + val(k, k) + "}=" + f4(m));
        mlist.push({ k: "m" + i + "-" + k, name: "m" + hs(i, k), t: f4(m) });
      }
      frames.push({ t: "Stage " + (k + 1) + ": the multipliers", q: (pivot ? "" : "No swaps in naive elimination: the pivot is \\(a_{" + (k + 1) + (k + 1) + "}=" + val(k, k) + "\\). ") + "For each row below the pivot, what is \\(m_{i" + (k + 1) + "}=a_{i" + (k + 1) + "}\\div a_{" + (k + 1) + (k + 1) + "}\\), truncated to 4 d.p.?",
        say: aligned(ml) + "Write each \\(m\\) down: that written value is used for the whole row." + (pivot ? " Check: with partial pivoting every \\(|m|\\le1\\)." : "") + (pivot ? "" : done), snap: snap([k, k]) });
      // one step per row operation
      for (i = k + 1; i < n; i++) {
        var mm = ms[i - k - 1], op = mm < 0n ? "+" : "-", rr = par(f4(abs(mm)));
        var lines = ["&R_{" + (i + 1) + "}\\to R_{" + (i + 1) + "}" + op + rr + "R_{" + (k + 1) + "}:"];
        for (var j = k + 1; j <= n; j++) {
          var old = val(i, j), pv = val(k, j);
          M[i][j] = (M[i][j] * S - mm * M[k][j]) / S; W[i][j] = true;
          lines.push((j === n ? "b_" + ix(i) : "a_" + ix(i, j)) + "&\\leftarrow " + old + op + rr + par(pv) + "=" + f4(M[i][j]));
        }
        M[i][k] = 0n; W[i][k] = false;
        frames.push({ t: "Stage " + (k + 1) + ": row " + (i + 1), q: "\\(R_{" + (i + 1) + "}\\to R_{" + (i + 1) + "}" + (mm < 0n ? "+" : "-") + rr + "R_{" + (k + 1) + "}\\): new entry = old entry − \\(m_{" + (i + 1) + (k + 1) + "}\\) × the pivot-row entry in the same column. What is the new row?",
          say: aligned(lines) + "The entry under the pivot becomes exactly 0: write 0, do not compute it." + (mm < 0n ? " (\\(m\\) is negative, so subtracting it is an addition.)" : ""), snap: snap([k, k]) });
      }
    }
    if (M[n - 1][n - 1] === 0n) return { error: "The last pivot is 0: the system has no unique solution." };
    // back substitution, one unknown per step
    for (i = n - 1; i >= 0; i--) {
      var numr = M[i][n] * S, terms = [], sym = [];
      for (j = i + 1; j < n; j++) { numr -= M[i][j] * x[j]; terms.push(par(val(i, j)) + par(f4(x[j]))); sym.push("a_" + ix(i, j) + "x_" + ix(j)); }
      x[i] = numr / M[i][i];
      xlist.unshift({ k: "x" + i, name: "x" + hs(i), t: f4(x[i]) });
      var line = !terms.length ? "x_" + ix(i) + "&=\\dfrac{b_" + ix(i) + "}{a_" + ix(i, i) + "}=\\dfrac{" + val(i, n) + "}{" + val(i, i) + "}=" + f4(x[i]) :
        chunked("x_" + ix(i) + "&=\\big[\\,b_" + ix(i) + "-\\big(", sym, "\\big)\\big]\\div a_" + ix(i, i)) + "\\\\" + chunked("&=\\big[\\," + val(i, n) + "-\\big(", terms, "\\big)\\big]\\div " + val(i, i)) + "\\\\&=" + f4(x[i]);
      frames.push({ t: "Back substitution: \\(x_" + ix(i) + "\\)",
        q: i === n - 1 ? "The matrix is upper triangular. The last row has only one unknown: what is \\(x_" + ix(i) + "\\)?" : "Row " + (i + 1) + ": the unknowns after \\(x_" + ix(i) + "\\) are known. Move them to the right and divide by \\(a_" + ix(i, i) + "\\). What is \\(x_" + ix(i) + "\\)?",
        say: aligned([line]) + "Type it as ONE calculator expression using the \\(x\\) values you wrote, then truncate.", snap: snap() });
    }
    frames.push({ t: "Write the answers", q: "Which values does the question ask for, and in what order?",
      say: "The multipliers in the order you computed them, then the unknowns, all to 4 d.p. and truncated:" +
        aligned([mvals.map(function (e) { return "m_" + ix(e.i, e.k) + "=" + f4(e.m); }).join(",\\ "), x.map(function (v, i) { return "x_" + ix(i) + "=" + f4(v); }).join(",\\ ")]), snap: snap() });
    return { frames: frames, x: x, m: mvals };
  }

  // ---------- LU (Doolittle by elimination), naive or with partial pivoting; then Lz = c and Ux = z ----------
  function lu(P) {
    var A0 = P.A, b0 = P.b, pivot = P.pivot !== false, n = A0.length, frames = [];
    var M = A0.map(function (r) { return r.map(U); });
    var W = M.map(function (r) { return r.map(function () { return false; }); });
    var L = M.map(function (r, i) { return r.map(function (_, j) { return i === j ? S : null; }); });   // null = not found yet
    var eq = M.map(function (_, i) { return i; }), perm = eq.slice();
    var mvals = [], c = null, z = [], x = [], zlist = [], xlist = [], clist = [], uLabel = "Working matrix (becomes U)";
    function val(i, j) { return W[i][j] ? f4(M[i][j]) : g(M[i][j]); }
    function snap(box) {
      var out = [{ id: "U", label: uLabel, type: "mat", bar: -1, rows: M.map(function (r, i) {
        return { key: "e" + eq[i], cells: r.map(function (v, j) { return { t: val(i, j), c: box && box[0] === i && box[1] === j ? "piv" : "" }; }) }; }) },
        { id: "L", label: "L (ones on the diagonal)", type: "mat", bar: -1, rows: L.map(function (r, i) {
          return { key: "L" + i, cells: r.map(function (v, j) { return j > i ? { t: "0", c: "" } : v === null ? { t: "l" + hs(i, j), c: "ph" } : { t: i === j ? "1" : f4(v), c: "" }; }) }; }) }];
      if (pivot) out.push({ id: "P", label: "Row order (P)", type: "list", sep: ": ", items: perm.map(function (r, i) { return { k: "p" + i, name: "row " + (i + 1), t: "eq. " + (r + 1) }; }) });
      if (c) out.push({ id: "c", label: pivot ? "c = Pb" : "c = b", type: "list", items: copyItems(clist) });
      out.push({ id: "z", label: "z (Lz = c)", type: "list", items: copyItems(zlist) }, { id: "x", label: "x (Ux = z)", type: "list", items: copyItems(xlist) });
      return out;
    }
    frames.push({ t: "Start from A: no b column", q: "In LU, which matrix do you eliminate on, and where will each multiplier go?",
      say: "Eliminate on \\(A\\) only (\\(b\\) is used at the end). \\(L\\) starts as the identity: ones on the diagonal, and its empty places below the diagonal will hold the multipliers, \\(l_{ik}=m_{ik}\\), each at the position of the zero it creates." + (pivot ? " Each row interchange is recorded in \\(P\\) (the row order)." : ""), snap: snap() });
    for (var k = 0; k < n - 1; k++) {
      var p = k, cand = [], i, j, t;
      if (pivot) for (i = k; i < n; i++) { cand.push("|" + val(i, k) + "|"); if (abs(M[i][k]) > abs(M[p][k])) p = i; }
      if (M[p][k] === 0n) return { error: "A zero pivot appeared: this system needs " + (pivot ? "a different method" : "partial pivoting") + "." };
      if (pivot) {
        var moved = "";
        if (p !== k) {
          t = M[k]; M[k] = M[p]; M[p] = t; t = W[k]; W[k] = W[p]; W[p] = t; t = eq[k]; eq[k] = eq[p]; eq[p] = t; t = perm[k]; perm[k] = perm[p]; perm[p] = t;
          for (j = 0; j < k; j++) { t = L[k][j]; L[k][j] = L[p][j]; L[p][j] = t; }
          moved = " Interchange \\(R_{" + (k + 1) + "}\\leftrightarrow R_{" + (p + 1) + "}\\) in the working matrix and in the row order." + (k > 0 ? " The \\(l\\) values already in rows " + (k + 1) + " and " + (p + 1) + " of \\(L\\) (columns 1 to " + k + ") swap too: they travel with their row." : "");
        }
        frames.push({ t: "Stage " + (k + 1) + ": choose the pivot", q: "Look down column " + (k + 1) + " from row " + (k + 1) + ": which entry has the largest ABSOLUTE value?",
          say: "Compare " + cand.join(", ") + ". The largest is in row " + (p + 1) + ", so the pivot is " + val(k, k) + "." + (p !== k ? moved : " It is already in row " + (k + 1) + ": no interchange."), snap: snap([k, k]) });
      }
      var ml = [], ms = [];
      for (i = k + 1; i < n; i++) {
        var m = M[i][k] * S / M[k][k];
        ms.push(m); mvals.push({ i: i, k: k, m: m }); L[i][k] = m;
        ml.push("m_" + ix(i, k) + "&=\\dfrac{" + val(i, k) + "}{" + val(k, k) + "}=" + f4(m) + ",\\quad l_" + ix(i, k) + "=" + f4(m));
      }
      frames.push({ t: "Stage " + (k + 1) + ": multipliers into L", q: (pivot ? "" : "No swaps: the pivot is \\(a_{" + (k + 1) + (k + 1) + "}=" + val(k, k) + "\\). ") + "What is each \\(m_{i" + (k + 1) + "}=a_{i" + (k + 1) + "}\\div a_{" + (k + 1) + (k + 1) + "}\\), and where does it go in \\(L\\)?",
        say: aligned(ml) + "Truncate each to 4 d.p. The same number is \\(l_{i" + (k + 1) + "}\\): write it in \\(L\\), row \\(i\\), column " + (k + 1) + "." + (pivot ? " Check: every \\(|m|\\le1\\)." : ""), snap: snap([k, k]) });
      for (i = k + 1; i < n; i++) {
        var mm = ms[i - k - 1], op = mm < 0n ? "+" : "-", rr = par(f4(abs(mm)));
        var lines = ["&R_{" + (i + 1) + "}\\to R_{" + (i + 1) + "}" + op + rr + "R_{" + (k + 1) + "}:"];
        for (j = k + 1; j < n; j++) {
          var old = val(i, j), pv = val(k, j);
          M[i][j] = (M[i][j] * S - mm * M[k][j]) / S; W[i][j] = true;
          lines.push("a_" + ix(i, j) + "&\\leftarrow " + old + op + rr + par(pv) + "=" + f4(M[i][j]));
        }
        M[i][k] = 0n; W[i][k] = false;
        frames.push({ t: "Stage " + (k + 1) + ": row " + (i + 1), q: "\\(R_{" + (i + 1) + "}\\to R_{" + (i + 1) + "}" + op + rr + "R_{" + (k + 1) + "}\\) on the working matrix (no \\(b\\) column). What is the new row?",
          say: aligned(lines) + "The entry under the pivot becomes exactly 0." + (mm < 0n ? " (\\(m\\) is negative, so subtracting it is an addition.)" : ""), snap: snap([k, k]) });
      }
    }
    if (M[n - 1][n - 1] === 0n) return { error: "The last pivot is 0: the system has no unique solution." };
    // read off L and U, and the right-hand side c
    uLabel = "U"; c = perm.map(function (r) { return U(b0[r]); });
    clist = c.map(function (v, i) { return { k: "c" + i, name: "c" + hs(i), t: g(v) }; });
    frames.push({ t: "Read off L and U", q: "Elimination is finished. Which matrix is \\(U\\)? What do you solve next, and with which right-hand side?",
      say: "\\(U\\) is the final working matrix (zeros below the diagonal); \\(L\\) has ones on its diagonal and the \\(l\\) values below it, so " + (pivot ? "\\(PA=LU\\)" : "\\(A=LU\\)") + ". Write \\(Ux=z\\): then \\(Lz=c\\), with " +
        (pivot ? "\\(c=Pb\\): \\(b\\) in the final row order (no arithmetic, just reorder)." : "\\(c=b\\).") + " Solve \\(Lz=c\\) first (forward), then \\(Ux=z\\) (back).", snap: snap() });
    for (i = 0; i < n; i++) {
      var acc = c[i] * S, terms = [], sym = [];
      for (j = 0; j < i; j++) { acc -= L[i][j] * z[j]; terms.push(par(f4(L[i][j])) + par(f4(z[j]))); sym.push("l_" + ix(i, j) + "z_" + ix(j)); }
      z[i] = acc / S;
      zlist.push({ k: "z" + i, name: "z" + hs(i), t: f4(z[i]) });
      var zl = !terms.length ? "z_" + ix(i) + "&=c_" + ix(i) + "=" + f4(z[i]) : chunked("z_" + ix(i) + "&=c_" + ix(i) + "-\\big(", sym, "\\big)") + "\\\\" + chunked("&=" + g(c[i]) + "-\\big(", terms, "\\big)") + "\\\\&=" + f4(z[i]);
      frames.push({ t: "Forward substitution: \\(z_" + ix(i) + "\\)", q: i === 0 ? "Row 1 of \\(L\\) is \\([1\\ 0\\ \\dots]\\). What is \\(z_1\\)?" : "Row " + (i + 1) + " of \\(L\\): the \\(z\\) values above are known and the diagonal is 1. What is \\(z_" + ix(i) + "\\)?",
        say: aligned([zl]) + (i === 0 ? "The diagonal of \\(L\\) is 1, so there is never a division in forward substitution." : "No division: the diagonal of \\(L\\) is 1."), snap: snap() });
    }
    for (i = n - 1; i >= 0; i--) {
      var numr = z[i] * S; terms = []; sym = [];
      for (j = i + 1; j < n; j++) { numr -= M[i][j] * x[j]; terms.push(par(val(i, j)) + par(f4(x[j]))); sym.push("u_" + ix(i, j) + "x_" + ix(j)); }
      x[i] = numr / M[i][i];
      xlist.unshift({ k: "x" + i, name: "x" + hs(i), t: f4(x[i]) });
      var xl = !terms.length ? "x_" + ix(i) + "&=\\dfrac{z_" + ix(i) + "}{u_" + ix(i, i) + "}=\\dfrac{" + f4(z[i]) + "}{" + val(i, i) + "}=" + f4(x[i]) :
        chunked("x_" + ix(i) + "&=\\big[\\,z_" + ix(i) + "-\\big(", sym, "\\big)\\big]\\div u_" + ix(i, i)) + "\\\\" + chunked("&=\\big[\\," + f4(z[i]) + "-\\big(", terms, "\\big)\\big]\\div " + val(i, i)) + "\\\\&=" + f4(x[i]);
      frames.push({ t: "Back substitution: \\(x_" + ix(i) + "\\)", q: i === n - 1 ? "Last row of \\(U\\): one unknown. What is \\(x_" + ix(i) + "\\)?" : "Row " + (i + 1) + " of \\(U\\): the \\(x\\) values below are known. What is \\(x_" + ix(i) + "\\)?",
        say: aligned([xl]) + "One calculator expression, then truncate.", snap: snap() });
    }
    var lv = [], uv = [];
    for (i = 1; i < n; i++) for (j = 0; j < i; j++) lv.push("l_" + ix(i, j) + "=" + f4(L[i][j]));
    frames.push({ t: "Write the answers", q: "Which values does the question ask for?",
      say: "In the order the question lists them, all to 4 d.p. and truncated: the \\(m\\) values (the same numbers as the \\(l\\) values), the \\(l\\) values, the entries of \\(U\\), then \\(z\\) and \\(x\\)." +
        aligned([mvals.map(function (e) { return "m_" + ix(e.i, e.k) + "=" + f4(e.m); }).join(",\\ "), lv.join(",\\ "), z.map(function (v, i) { return "z_" + ix(i) + "=" + f4(v); }).join(",\\ "), x.map(function (v, i) { return "x_" + ix(i) + "=" + f4(v); }).join(",\\ ")]), snap: snap() });
    return { frames: frames, x: x, z: z, m: mvals, L: L, U: M, perm: perm };
  }

  var KINDS = {
    gauss: { name: "Gaussian elimination", short: "Gaussian", build: gauss, samples: ["th-s1", "th-s2"], sizes: [3, 4, 5] },
    lu: { name: "LU decomposition", short: "LU", build: lu, samples: ["th-s3", "th-s4"], sizes: [3, 4, 5] }
  };
  // Problems: a lecturer's sample, or random numbers from the same generator as the drills.
  function problem(kind, set) {
    if (set.src && set.src !== "rand") {
      var X = (MIDSEM.theory.samples || []).filter(function (s) { return s.id === set.src; })[0];
      if (X) return { kind: X.kind, A: X.A, b: X.b, pivot: X.pivot, sample: X };
    }
    return EXAM.generate(kind, set.n, set.seed, set.piv);
  }
  return { KINDS: KINDS, problem: problem, gauss: gauss, lu: lu };
})();
if (typeof module !== "undefined") module.exports = WALK;
