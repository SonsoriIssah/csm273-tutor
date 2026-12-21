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
  function gathered(lines) { return "\\[\\begin{gathered}" + lines.join("\\\\") + "\\end{gathered}\\]"; }
  function rows3(items) { var out = []; for (var i = 0; i < items.length; i += 3) out.push(items.slice(i, i + 3).join(",\\ ")); return out; }
  function pairs(items) { var out = []; for (var i = 0; i < items.length; i += 2) out.push(items.slice(i, i + 2).join(",\\quad ")); return out; }
  var formula = EXAM.formula, rootLine = EXAM.rootLine, isqrt = EXAM.isqrtChop, colv = EXAM.colv;
  function lit(t) { return { t: t, c: "" }; }
  function ph(name, i, j) { return { t: name + hs(i, j), c: "ph" }; }
  // an n×n block with no row labels (Crout, Cholesky and QR have no row operations)
  function matBlock(id, label, n, cell) {
    var rows = []; for (var i = 0; i < n; i++) { var cells = []; for (var j = 0; j < n; j++) cells.push(cell(i, j)); rows.push({ key: "r" + i, cells: cells }); }
    return { id: id, label: label, type: "mat", bar: -1, rl: false, rows: rows };
  }
  function vecList(id, label, name, v, fmt) { return { id: id, label: label, type: "list", items: v.map(function (t, i) { return { k: name + i, name: name + hs(i), t: fmt(t) }; }) }; }
  function nulls(n) { var M = []; for (var i = 0; i < n; i++) { M.push([]); for (var j = 0; j < n; j++) M[i].push(null); } return M; }
  function zeroFill(M) { return M.map(function (r) { return r.map(function (v) { return v === null ? 0n : v; }); }); }
  function num(v) { return Number(v) / 1e4; }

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
        gathered(rows3(mvals.map(function (e) { return "m_" + ix(e.i, e.k) + "=" + f4(e.m); })).concat(rows3(x.map(function (v, i) { return "x_" + ix(i) + "=" + f4(v); })))), snap: snap() });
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
        gathered(rows3(mvals.map(function (e) { return "m_" + ix(e.i, e.k) + "=" + f4(e.m); })).concat(rows3(lv), rows3(z.map(function (v, i) { return "z_" + ix(i) + "=" + f4(v); })), rows3(x.map(function (v, i) { return "x_" + ix(i) + "=" + f4(v); })))), snap: snap() });
    return { frames: frames, x: x, z: z, m: mvals, L: L, U: M, perm: perm };
  }

  // ---------- Crout: A = LU with ones on the diagonal of U; then Lz = b (divide by l_ii) and Ux = z (no division) ----------
  function crout(P) {
    var n = P.A.length, A = P.A.map(function (r) { return r.map(U); }), bu = P.b.map(U), frames = [], i, j, s, k;
    var L = nulls(n), Uu = nulls(n), z = [], x = [], zlist = [], xlist = [], showB = false;
    for (i = 0; i < n; i++) Uu[i][i] = S;
    function snap() {
      var out = [matBlock("L", "L (its diagonal is NOT 1)", n, function (i, j) { return j > i ? lit("0") : L[i][j] === null ? ph("l", i, j) : lit(f4(L[i][j])); }),
        matBlock("U", "U (ones on the diagonal)", n, function (i, j) { return j < i ? lit("0") : i === j ? lit("1") : Uu[i][j] === null ? ph("u", i, j) : lit(f4(Uu[i][j])); })];
      if (showB) out.push(vecList("b", "b (the right-hand side)", "b", bu, g));
      out.push({ id: "z", label: "z (Lz = b)", type: "list", items: copyItems(zlist) }, { id: "x", label: "x (Ux = z)", type: "list", items: copyItems(xlist) });
      return out;
    }
    frames.push({ t: "Set up \\(L\\) and \\(U\\)", q: "In Crout's method, which of \\(L\\) and \\(U\\) has 1s on its diagonal? Which entries are the unknowns?",
      say: "Crout: \\(U\\) has 1s on its diagonal and \\(L\\) does not. The unknowns are the \\(l_{ij}\\) (on and below the diagonal of \\(L\\)) and the \\(u_{ij}\\) (above the diagonal of \\(U\\)). Entry \\((i,j)\\) of \\(LU\\) is row \\(i\\) of \\(L\\) times column \\(j\\) of \\(U\\). Setting it equal to \\(a_{ij}\\) gives one unknown at a time, in this order: column 1 of \\(L\\), row 1 of \\(U\\), column 2 of \\(L\\), row 2 of \\(U\\), and so on. Each new number uses only numbers already written.", snap: snap() });
    for (k = 0; k < n; k++) {
      var K = k + 1, lines = [];
      for (i = k; i < n; i++) {
        var acc = A[i][k] * S, sym = [], terms = [];
        for (s = 0; s < k; s++) { acc -= L[i][s] * Uu[s][k]; sym.push("l_" + ix(i, s) + "u_" + ix(s, k)); terms.push(par(f4(L[i][s])) + par(f4(Uu[s][k]))); }
        L[i][k] = acc / S;
        lines.push(formula("l_" + ix(i, k), "a_" + ix(i, k), sym, g(A[i][k]), terms, null, null, f4(L[i][k])));
      }
      if (L[k][k] === 0n) return { error: "l" + K + K + " came out as 0, so Crout's method cannot continue with these numbers." };
      frames.push({ t: "Column " + K + " of \\(L\\)",
        q: k === 0 ? "Row \\(i\\) of \\(L\\) times column 1 of \\(U\\) is just \\(l_{i1}\\cdot1\\). So what is each \\(l_{i1}\\)?" : "\\(a_{i" + K + "}=l_{i1}u_{1" + K + "}+\\dots+l_{i" + K + "}\\cdot1\\), and every product but the last is known. What is each \\(l_{i" + K + "}\\), from row " + K + " down?",
        say: aligned(lines) + (k === 0 ? "Column 1 of \\(L\\) is column 1 of \\(A\\): copy it." : "No division, because \\(u_{" + K + K + "}=1\\). One calculator expression per entry, then truncate."), snap: snap() });
      if (k < n - 1) {
        lines = [];
        for (j = k + 1; j < n; j++) {
          var acc2 = A[k][j] * S, sym2 = [], terms2 = [];
          for (s = 0; s < k; s++) { acc2 -= L[k][s] * Uu[s][j]; sym2.push("l_" + ix(k, s) + "u_" + ix(s, j)); terms2.push(par(f4(L[k][s])) + par(f4(Uu[s][j]))); }
          Uu[k][j] = acc2 / L[k][k];
          lines.push(formula("u_" + ix(k, j), "a_" + ix(k, j), sym2, g(A[k][j]), terms2, "l_" + ix(k, k), f4(L[k][k]), f4(Uu[k][j])));
        }
        frames.push({ t: "Row " + K + " of \\(U\\)",
          q: k === 0 ? "Row 1 of \\(L\\) times column \\(j\\) of \\(U\\) is \\(l_{11}u_{1j}\\). So what is each \\(u_{1j}\\)?" : "\\(a_{" + K + "j}=l_{" + K + "1}u_{1j}+\\dots+l_{" + K + K + "}u_{" + K + "j}\\), and every product but the last is known. What is each \\(u_{" + K + "j}\\), right of the diagonal?",
          say: aligned(lines) + "Divide by \\(l_{" + K + K + "}=" + f4(L[k][k]) + "\\), the number you have just written, and truncate each.", snap: snap() });
      }
    }
    showB = true;
    frames.push({ t: "\\(L\\) and \\(U\\) are done: what next?", q: "Which triangular system do you solve first, and what does each step divide by?",
      say: "Put \\(Ux=z\\) (the past papers call it \\(y\\)). Then \\(LUx=b\\) becomes \\(Lz=b\\): forward substitution from the top, and each step DIVIDES by \\(l_{ii}\\), because the diagonal of \\(L\\) is not 1. Then \\(Ux=z\\): back substitution from the bottom, with NO division (the diagonal of \\(U\\) is 1).", snap: snap() });
    for (i = 0; i < n; i++) {
      var a3 = bu[i] * S, sy3 = [], te3 = [];
      for (j = 0; j < i; j++) { a3 -= L[i][j] * z[j]; sy3.push("l_" + ix(i, j) + "z_" + ix(j)); te3.push(par(f4(L[i][j])) + par(f4(z[j]))); }
      z[i] = a3 / L[i][i];
      zlist.push({ k: "z" + i, name: "z" + hs(i), t: f4(z[i]) });
      frames.push({ t: "Forward substitution: \\(z_" + ix(i) + "\\)", q: i === 0 ? "Row 1 of \\(Lz=b\\) is \\(l_{11}z_1=b_1\\). What is \\(z_1\\)?" : "Row " + (i + 1) + " of \\(Lz=b\\): the \\(z\\) values above are known. What is \\(z_" + ix(i) + "\\)?",
        say: aligned([formula("z_" + ix(i), "b_" + ix(i), sy3, g(bu[i]), te3, "l_" + ix(i, i), f4(L[i][i]), f4(z[i]))]) + "In Crout every forward step divides by \\(l_{ii}\\).", snap: snap() });
    }
    for (i = n - 1; i >= 0; i--) {
      var a4 = z[i] * S, sy4 = [], te4 = [];
      for (j = i + 1; j < n; j++) { a4 -= Uu[i][j] * x[j]; sy4.push("u_" + ix(i, j) + "x_" + ix(j)); te4.push(par(f4(Uu[i][j])) + par(f4(x[j]))); }
      x[i] = a4 / S;
      xlist.unshift({ k: "x" + i, name: "x" + hs(i), t: f4(x[i]) });
      frames.push({ t: "Back substitution: \\(x_" + ix(i) + "\\)", q: i === n - 1 ? "The last row of \\(Ux=z\\) is \\(1\\cdot x_" + n + "=z_" + n + "\\). What is \\(x_" + ix(i) + "\\)?" : "Row " + (i + 1) + " of \\(Ux=z\\): the \\(x\\) values below are known. What is \\(x_" + ix(i) + "\\)?",
        say: aligned([formula("x_" + ix(i), "z_" + ix(i), sy4, f4(z[i]), te4, null, null, f4(x[i]))]) + (i === n - 1 ? "A free answer: no arithmetic." : "No division: the diagonal of \\(U\\) is 1."), snap: snap() });
    }
    var lv = [], uv = [];
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) { if (j <= i) lv.push("l_" + ix(i, j) + "=" + f4(L[i][j])); else uv.push("u_" + ix(i, j) + "=" + f4(Uu[i][j])); }
    frames.push({ t: "Write the answers", q: "Which values does the question ask for?",
      say: "In the order the question lists them, all to 4 d.p. and truncated: the \\(l\\) values (diagonal included), the \\(u\\) values, then \\(z\\) (the papers' \\(y\\)) and \\(x\\)." +
        gathered(rows3(lv).concat(rows3(uv), rows3(z.map(function (v, i) { return "z_" + ix(i) + "=" + f4(v); })), rows3(x.map(function (v, i) { return "x_" + ix(i) + "=" + f4(v); })))), snap: snap() });
    return { frames: frames, x: x, z: z, L: zeroFill(L), U: zeroFill(Uu) };
  }

  // ---------- Cholesky: A = HᵀH, h_ij = entry (i, j) of the lower-triangular Hᵀ; then Hᵀz = b and Hx = z ----------
  function cholesky(P) {
    var n = P.A.length, A = P.A.map(function (r) { return r.map(U); }), bu = P.b.map(U), frames = [], i, j, s, k;
    for (i = 0; i < n; i++) for (j = 0; j < i; j++) if (A[i][j] !== A[j][i]) return { error: "A is not symmetric (a" + (i + 1) + (j + 1) + " ≠ a" + (j + 1) + (i + 1) + "), so Cholesky's method does not apply." };
    var H = nulls(n), z = [], x = [], zlist = [], xlist = [], showH = false;
    function snap() {
      var out = [matBlock("HT", "H<sup>T</sup> (lower triangular)", n, function (i, j) { return j > i ? lit("0") : H[i][j] === null ? ph("h", i, j) : lit(f4(H[i][j])); })];
      if (showH) out.push(matBlock("H", "H (H<sup>T</sup> flipped: row i of H is column i of H<sup>T</sup>)", n, function (i, j) { return j < i ? lit("0") : lit(f4(H[j][i])); }), vecList("b", "b (the right-hand side)", "b", bu, g));
      out.push({ id: "z", label: "z (H<sup>T</sup>z = b)", type: "list", items: copyItems(zlist) }, { id: "x", label: "x (Hx = z)", type: "list", items: copyItems(xlist) });
      return out;
    }
    var sym0 = []; for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) sym0.push("a_" + ix(i, j) + "=a_" + ix(j, i) + "=" + g(A[i][j]));
    frames.push({ t: "Check \\(A\\), then set up \\(H^T\\)", q: "Cholesky only works when \\(A\\) is symmetric. Is it? And what shape is \\(H^T\\)?",
      say: "Compare each entry with its mirror across the diagonal:" + gathered(pairs(sym0)) + "So \\(A\\) is symmetric. Write \\(A=H^TH\\) with \\(H^T\\) lower triangular and its diagonal positive; \\(h_{ij}\\) is the entry of \\(H^T\\) in row \\(i\\), column \\(j\\). Entry \\((i,k)\\) of \\(H^TH\\) is row \\(i\\) of \\(H^T\\) times row \\(k\\) of \\(H^T\\): \\(a_{ik}=\\sum_{s\\le k}h_{is}h_{ks}\\). Work column by column: the diagonal entry first (a square root), then the entries below it (a division).", snap: snap() });
    for (k = 0; k < n; k++) {
      var K = k + 1, acc = A[k][k] * S, sym = [], terms = [];
      for (s = 0; s < k; s++) { acc -= H[k][s] * H[k][s]; sym.push("h_" + ix(k, s) + "^2"); terms.push(par(f4(H[k][s])) + "^2"); }
      if (acc <= 0n) return { error: "The number under the square root for h" + K + K + " is not positive: A is not positive definite, so Cholesky's method does not apply." };
      H[k][k] = isqrt(acc);
      if (H[k][k] === 0n) return { error: "h" + K + K + " came out as 0, so Cholesky's method cannot continue with these numbers." };
      frames.push({ t: "Column " + K + ": the diagonal \\(h_{" + K + K + "}\\)",
        q: k === 0 ? "\\(a_{11}=h_{11}^2\\). What is \\(h_{11}\\)?" : "\\(a_{" + K + K + "}\\) is the sum of the squares of row " + K + " of \\(H^T\\), and every square but the last is known. What is \\(h_{" + K + K + "}\\)?",
        say: aligned([rootLine("h_" + ix(k, k), "a_" + ix(k, k), sym, g(A[k][k]), terms, f4(H[k][k]))]) + "Type the whole square root as one expression, then truncate. The number under the root must be positive: if it is not, look for a slip.", snap: snap() });
      if (k < n - 1) {
        var lines = [];
        for (i = k + 1; i < n; i++) {
          var a2 = A[i][k] * S, sy2 = [], te2 = [];
          for (s = 0; s < k; s++) { a2 -= H[i][s] * H[k][s]; sy2.push("h_" + ix(i, s) + "h_" + ix(k, s)); te2.push(par(f4(H[i][s])) + par(f4(H[k][s]))); }
          H[i][k] = a2 / H[k][k];
          lines.push(formula("h_" + ix(i, k), "a_" + ix(i, k), sy2, g(A[i][k]), te2, "h_" + ix(k, k), f4(H[k][k]), f4(H[i][k])));
        }
        frames.push({ t: "Column " + K + ": below the diagonal",
          q: k === 0 ? "\\(a_{i1}=h_{i1}h_{11}\\). What is each \\(h_{i1}\\)?" : "\\(a_{i" + K + "}=h_{i1}h_{" + K + "1}+\\dots+h_{i" + K + "}h_{" + K + K + "}\\), and every product but the last is known. What is each \\(h_{i" + K + "}\\) below the diagonal?",
          say: aligned(lines) + "Divide by \\(h_{" + K + K + "}=" + f4(H[k][k]) + "\\), the number you have just written, and truncate each.", snap: snap() });
      }
    }
    showH = true;
    frames.push({ t: "\\(H^T\\) is done: read off \\(H\\)", q: "What is \\(H\\)? Which system do you solve first, and what does each step divide by?",
      say: "\\(H\\) is \\(H^T\\) flipped across the diagonal: row \\(i\\) of \\(H\\) is column \\(i\\) of \\(H^T\\). Put \\(Hx=z\\) (the past papers call it \\(y\\)). Then \\(H^THx=b\\) becomes \\(H^Tz=b\\): forward substitution from the top, dividing by \\(h_{ii}\\). Then \\(Hx=z\\): back substitution from the bottom, also dividing by \\(h_{ii}\\).", snap: snap() });
    for (i = 0; i < n; i++) {
      var a3 = bu[i] * S, sy3 = [], te3 = [];
      for (j = 0; j < i; j++) { a3 -= H[i][j] * z[j]; sy3.push("h_" + ix(i, j) + "z_" + ix(j)); te3.push(par(f4(H[i][j])) + par(f4(z[j]))); }
      z[i] = a3 / H[i][i];
      zlist.push({ k: "z" + i, name: "z" + hs(i), t: f4(z[i]) });
      frames.push({ t: "Forward substitution: \\(z_" + ix(i) + "\\)", q: i === 0 ? "Row 1 of \\(H^Tz=b\\) is \\(h_{11}z_1=b_1\\). What is \\(z_1\\)?" : "Row " + (i + 1) + " of \\(H^Tz=b\\): the \\(z\\) values above are known. What is \\(z_" + ix(i) + "\\)?",
        say: aligned([formula("z_" + ix(i), "b_" + ix(i), sy3, g(bu[i]), te3, "h_" + ix(i, i), f4(H[i][i]), f4(z[i]))]) + "Use row " + (i + 1) + " of \\(H^T\\).", snap: snap() });
    }
    for (i = n - 1; i >= 0; i--) {
      var a4 = z[i] * S, sy4 = [], te4 = [];
      for (j = i + 1; j < n; j++) { a4 -= H[j][i] * x[j]; sy4.push("h_" + ix(j, i) + "x_" + ix(j)); te4.push(par(f4(H[j][i])) + par(f4(x[j]))); }
      x[i] = a4 / H[i][i];
      xlist.unshift({ k: "x" + i, name: "x" + hs(i), t: f4(x[i]) });
      frames.push({ t: "Back substitution: \\(x_" + ix(i) + "\\)", q: i === n - 1 ? "The last row of \\(Hx=z\\) has one unknown. What is \\(x_" + ix(i) + "\\)?" : "Row " + (i + 1) + " of \\(Hx=z\\): the \\(x\\) values below are known. What is \\(x_" + ix(i) + "\\)?",
        say: aligned([formula("x_" + ix(i), "z_" + ix(i), sy4, f4(z[i]), te4, "h_" + ix(i, i), f4(H[i][i]), f4(x[i]))]) + (i === n - 1 ? "Divide by \\(h_{" + n + n + "}\\)." : "Note \\(h_{ji}\\), not \\(h_{ij}\\): you read along row " + (i + 1) + " of \\(H\\), which is down column " + (i + 1) + " of \\(H^T\\). This is the most common Cholesky mistake."), snap: snap() });
    }
    var hv = []; for (i = 0; i < n; i++) for (j = 0; j <= i; j++) hv.push("h_" + ix(i, j) + "=" + f4(H[i][j]));
    frames.push({ t: "Write the answers", q: "Which values does the question ask for?",
      say: "In the order the question lists them, all to 4 d.p. and truncated (square roots too): the entries of \\(H^T\\), then \\(z\\) (the papers' \\(y\\)) and \\(x\\)." +
        gathered(rows3(hv).concat(rows3(z.map(function (v, i) { return "z_" + ix(i) + "=" + f4(v); })), rows3(x.map(function (v, i) { return "x_" + ix(i) + "=" + f4(v); })))), snap: snap() });
    return { frames: frames, x: x, z: z, H: zeroFill(H) };
  }

  // ---------- Gram–Schmidt QR (classical: r_ij = e_i · a_j), then z = Qᵀb and Rx = z ----------
  function qr(P) {
    var n = P.A.length, A = P.A.map(function (r) { return r.map(U); }), bu = P.b.map(U), frames = [], i, j, k;
    var E = [], R = nulls(n), u = null, uj = 0, showB = false, z = [], x = [], zlist = [], xlist = [];
    function col(j) { return A.map(function (r) { return r[j]; }); }
    function snap() {
      var out = [matBlock("Q", "Q (its columns are e<sub>1</sub>, e<sub>2</sub>, …)", n, function (i, j) { return E[j] ? lit(f4(E[j][i])) : ph("q", i, j); }),
        matBlock("R", "R (upper triangular)", n, function (i, j) { return j < i ? lit("0") : R[i][j] === null ? ph("r", i, j) : lit(f4(R[i][j])); })];
      if (u) out.push({ id: "u", label: "u" + hs(uj) + (uj ? " = a" + hs(uj) + " minus its parts along the earlier e's" : " = a<sub>1</sub>"), type: "mat", bar: -1, rl: false,
        rows: u.map(function (v, i) { return { key: "r" + i, cells: [lit(uj ? f4(v) : g(v))] }; }) });
      if (showB) out.push(vecList("b", "b (the right-hand side)", "b", bu, g));
      out.push({ id: "z", label: "z = Q<sup>T</sup>b", type: "list", items: copyItems(zlist) }, { id: "x", label: "x (Rx = z)", type: "list", items: copyItems(xlist) });
      return out;
    }
    frames.push({ t: "Plan: Gram–Schmidt on the columns of \\(A\\)", q: "Gram–Schmidt works on the columns of \\(A\\). What are \\(a_1,\\dots,a_" + n + "\\), and what will \\(Q\\) and \\(R\\) hold?",
      say: gathered(pairs(A.map(function (r, j) { return "a_" + ix(j) + "=" + colv(col(j)); }))) + "Gram–Schmidt turns the columns into orthonormal vectors \\(e_1,\\dots,e_" + n + "\\) (each of length 1, each pair perpendicular). For each column: remove its parts along the earlier \\(e\\)'s (\\(r_{ij}=e_i\\cdot a_j\\)), measure what is left (\\(r_{jj}\\)) and scale it to length 1. \\(Q\\) has the \\(e\\)'s as its columns, \\(R\\) holds the \\(r\\)'s, and \\(A=QR\\).", snap: snap() });
    for (j = 0; j < n; j++) {
      var J = j + 1, aj = col(j), nn2;
      if (j === 0) {
        u = aj.slice(); uj = 0; nn2 = u.reduce(function (t, v) { return t + v * v; }, 0n); R[0][0] = isqrt(nn2);
        if (R[0][0] === 0n) return { error: "The first column of A is zero, so Gram–Schmidt cannot start." };
        frames.push({ t: "Column 1: \\(u_1\\) and \\(r_{11}\\)", q: "Nothing to remove yet, so \\(u_1=a_1\\). What is its length \\(r_{11}=\\|u_1\\|\\)?",
          say: aligned(["u_1&=a_1=" + colv(u), "r_{11}&=\\|u_1\\|=\\sqrt{" + u.map(function (v) { return par(g(v)) + "^2"; }).join("+") + "}", "&=" + f4(R[0][0])]) + "Square each component, add, take the square root, truncate. It goes in the top-left corner of \\(R\\).", snap: snap() });
      } else {
        var rl = [];
        for (i = 0; i < j; i++) {
          var acc = 0n, terms = [];
          for (k = 0; k < n; k++) { acc += E[i][k] * A[k][j]; terms.push(par(f4(E[i][k])) + par(g(A[k][j]))); }
          R[i][j] = acc / S;
          rl.push(chunked("r_" + ix(i, j) + "&=e_" + ix(i) + "\\cdot a_" + ix(j) + "=", terms, "") + "\\\\&=" + f4(R[i][j]));
        }
        frames.push({ t: "Column " + J + ": the projections \\(r_{i" + J + "}\\)", q: "How much of \\(a_" + J + "\\) lies along each earlier \\(e_i\\)? Work out \\(r_{i" + J + "}=e_i\\cdot a_" + J + "\\) for \\(i=1\\)" + (j > 1 ? " to " + j : "") + ".",
          say: aligned(rl) + "Use \\(a_" + J + "\\) (column " + J + " of \\(A\\)), not \\(u_" + J + "\\), and the \\(e\\)'s exactly as you wrote them. These go in column " + J + " of \\(R\\), above the diagonal.", snap: snap() });
        u = [];
        for (k = 0; k < n; k++) { var a2 = A[k][j] * S; for (i = 0; i < j; i++) a2 -= R[i][j] * E[i][k]; u.push(a2 / S); }
        uj = j;
        var sub = "", subN = []; for (i = 0; i < j; i++) { sub += "-r_" + ix(i, j) + "e_" + ix(i); subN.push("&\\quad-" + par(f4(R[i][j])) + colv(E[i], true)); }
        frames.push({ t: "Column " + J + ": \\(u_" + J + "\\)", q: "Remove those parts: \\(u_" + J + "=a_" + J + sub + "\\). What are its components?",
          say: aligned(["u_" + ix(j) + "&=a_" + ix(j) + sub, "&=" + colv(aj)].concat(subN, ["&=" + colv(u, true)])) + "One calculator expression per component (go across the vectors row by row), then truncate.", snap: snap() });
        nn2 = u.reduce(function (t, v) { return t + v * v; }, 0n); R[j][j] = isqrt(nn2);
        if (R[j][j] === 0n) return { error: "u" + J + " came out as the zero vector: the columns of A are dependent, so Gram–Schmidt cannot continue." };
        frames.push({ t: "Column " + J + ": \\(r_{" + J + J + "}\\)", q: "What is the length \\(r_{" + J + J + "}=\\|u_" + J + "\\|\\)?",
          say: aligned(["r_" + ix(j, j) + "&=\\|u_" + ix(j) + "\\|=\\sqrt{" + u.map(function (v) { return par(f4(v)) + "^2"; }).join("+") + "}", "&=" + f4(R[j][j])]) + "It goes on the diagonal of \\(R\\).", snap: snap() });
      }
      E.push(u.map(function (v) { return v * S / R[j][j]; }));
      frames.push({ t: "Column " + J + ": \\(e_" + J + "\\)", q: "\\(e_" + J + "=u_" + J + "\\div r_{" + J + J + "}\\). What are its components?",
        say: "\\[e_" + J + "=\\dfrac{u_" + J + "}{r_{" + J + J + "}}=\\dfrac{1}{" + f4(R[j][j]) + "}" + colv(u, j > 0) + "=" + colv(E[j], true) + "\\]" + "Divide each component by \\(r_{" + J + J + "}\\) and truncate. This is column " + J + " of \\(Q\\)." + (j === n - 1 ? "" : " Write it down: the next columns use these truncated numbers."), snap: snap() });
    }
    showB = true; u = null;
    var chk = [];
    for (i = 0; i < n; i++) for (j = i; j < n; j++) {
      var d = E[i].reduce(function (t, v, q) { return t + num(v) * num(E[j][q]); }, 0);
      chk.push((i === j ? "\\|e_" + ix(i) + "\\|^2" : "e_" + ix(i) + "\\cdot e_" + ix(j)) + "\\approx " + d.toFixed(4));
    }
    frames.push({ t: "Check the \\(e\\)'s, then what next?", q: "How can you check the \\(e\\)'s in a few seconds? And once \\(A=QR\\), how do you get \\(x\\)?",
      say: gathered(pairs(chk)) + "Each \\(\\|e_j\\|^2\\) should be 1 and each \\(e_i\\cdot e_j\\) should be 0, up to a few units in the 4th decimal place (truncation). Then \\(Ax=b\\) is \\(QRx=b\\); multiply both sides by \\(Q^T\\) (since \\(Q^TQ=I\\)): \\(Rx=Q^Tb\\). Put \\(z=Q^Tb\\) (the past papers call it \\(y\\)), then solve \\(Rx=z\\) from the bottom.", snap: snap() });
    for (i = 0; i < n; i++) {
      var a3 = 0n, te3 = [];
      for (k = 0; k < n; k++) { a3 += E[i][k] * bu[k]; te3.push(par(f4(E[i][k])) + par(g(bu[k]))); }
      z[i] = a3 / S;
      zlist.push({ k: "z" + i, name: "z" + hs(i), t: f4(z[i]) });
      frames.push({ t: "\\(z_" + ix(i) + "=e_" + ix(i) + "\\cdot b\\)", q: "Row " + (i + 1) + " of \\(Q^T\\) is \\(e_" + (i + 1) + "\\). What is \\(z_" + ix(i) + "=e_" + ix(i) + "\\cdot b\\)?",
        say: aligned([chunked("z_" + ix(i) + "&=e_" + ix(i) + "\\cdot b=", te3, "") + "\\\\&=" + f4(z[i])]) + "One expression: multiply matching components and add, then truncate.", snap: snap() });
    }
    for (i = n - 1; i >= 0; i--) {
      var a4 = z[i] * S, sy4 = [], te4 = [];
      for (j = i + 1; j < n; j++) { a4 -= R[i][j] * x[j]; sy4.push("r_" + ix(i, j) + "x_" + ix(j)); te4.push(par(f4(R[i][j])) + par(f4(x[j]))); }
      x[i] = a4 / R[i][i];
      xlist.unshift({ k: "x" + i, name: "x" + hs(i), t: f4(x[i]) });
      frames.push({ t: "Back substitution: \\(x_" + ix(i) + "\\)", q: i === n - 1 ? "The last row of \\(Rx=z\\) has one unknown. What is \\(x_" + ix(i) + "\\)?" : "Row " + (i + 1) + " of \\(Rx=z\\): the \\(x\\) values below are known. What is \\(x_" + ix(i) + "\\)?",
        say: aligned([formula("x_" + ix(i), "z_" + ix(i), sy4, f4(z[i]), te4, "r_" + ix(i, i), f4(R[i][i]), f4(x[i]))]) + "Divide by \\(r_{" + (i + 1) + (i + 1) + "}\\), then truncate.", snap: snap() });
    }
    var qv = [], rv = [];
    for (j = 0; j < n; j++) { for (k = 0; k < n; k++) qv.push("q_" + ix(k, j) + "=" + f4(E[j][k])); for (i = 0; i <= j; i++) rv.push("r_" + ix(i, j) + "=" + f4(R[i][j])); }
    frames.push({ t: "Write the answers", q: "Which values does the question ask for, and in what order?",
      say: "In the order the question lists them, all to 4 d.p. and truncated: \\(Q\\) column by column (\\(q_{ij}\\) is component \\(i\\) of \\(e_j\\)), then \\(R\\), then \\(z\\) (the papers' \\(y\\)) and \\(x\\)." +
        gathered(rows3(qv).concat(rows3(rv), rows3(z.map(function (v, i) { return "z_" + ix(i) + "=" + f4(v); })), rows3(x.map(function (v, i) { return "x_" + ix(i) + "=" + f4(v); })))), snap: snap() });
    return { frames: frames, x: x, z: z, R: zeroFill(R), E: E };
  }

  var KINDS = {
    gauss: { name: "Gaussian elimination", short: "Gaussian", build: gauss, samples: ["th-s1", "th-s2"], sizes: [3, 4, 5], pivot: true,
      ask: function (P) { return "Solve the system by Gaussian elimination " + (P.pivot ? "with partial pivoting" : "without row interchanges (naive)") + ". Give every multiplier m and the unknowns x, 4 d.p., truncated."; } },
    lu: { name: "LU decomposition", short: "LU", build: lu, samples: ["th-s3", "th-s4"], sizes: [3, 4, 5], pivot: true,
      ask: function (P) { return "Solve the system by LU decomposition" + (P.pivot ? " with partial pivoting (PA = LU)" : " (Doolittle, no row interchanges)") + ". Give the m values, the l values, the entries of U, then z and x, 4 d.p., truncated."; } },
    crout: { name: "Crout's method (A = LU, ones on the diagonal of U)", short: "Crout", build: crout, samples: [], past: [{ g: "A-Q14", p: 13 }], sizes: [3, 4, 5],
      ask: function () { return "Solve the system by Crout's method (A = LU with ones on the diagonal of U). Give the l values, the u values, then z from Lz = b and x from Ux = z, 4 d.p., truncated."; } },
    cholesky: { name: "Cholesky's method (A = HᵀH)", short: "Cholesky", build: cholesky, samples: [], past: [{ g: "C-Q10", p: 63 }, { g: "J-Q15", p: 255 }, { g: "HT-Q12", p: 310 }], sizes: [3, 4, 5],
      ask: function () { return "Solve the system by Cholesky's method (A = HᵀH). Give the entries of Hᵀ, then z from Hᵀz = b and x from Hx = z, 4 d.p., truncated (square roots too)."; } },
    qr: { name: "Gram–Schmidt QR (A = QR)", short: "Gram–Schmidt", build: qr, samples: [], past: [{ g: "J-Q20", p: 266 }, { g: "G-QR", p: 159 }], sizes: [3, 4],
      ask: function () { return "Solve the system by Gram–Schmidt QR (A = QR). Give Q (its columns are e₁, e₂, …), R, then z = Qᵀb and x from Rx = z, 4 d.p., truncated."; } }
  };
  function setLabel(pid) { var a = pid.split("-"); return (a[0] === "HT" ? "HT question" : "Set " + a[0]) + (a[1] && a[1][0] === "Q" ? " · " + a[1] : ""); }
  function pastProblem(pid) { return typeof PROBLEMS !== "undefined" ? PROBLEMS[pid] : null; }
  // The numbers to choose from: the lecturer's samples, then systems from the past papers.
  function sources(kind) {
    var D = KINDS[kind], out = [];
    if (D.sourceList) return D.sourceList();
    D.samples.forEach(function (id) { var X = (MIDSEM.theory.samples || []).filter(function (s) { return s.id === id; })[0]; if (X) out.push({ id: id, title: X.title }); });
    (D.past || []).forEach(function (e) { var PP = pastProblem(e.g); if (PP) out.push({ id: "pp-" + e.g, title: "Past paper: " + setLabel(e.g) + " (page " + e.p + ", " + PP.A.length + "×" + PP.A.length + ")" }); });
    return out;
  }
  // Problems: a lecturer's sample, a past-paper system, or random numbers from the same generator as the drills.
  function problem(kind, set) {
    if (KINDS[kind].makeProblem) return KINDS[kind].makeProblem(set);
    if (set.src && set.src.indexOf("pp-") === 0) {
      var pid = set.src.slice(3), e = (KINDS[kind].past || []).filter(function (x) { return x.g === pid; })[0], PP = pastProblem(pid);
      if (e && PP) return { kind: kind, A: PP.A, b: PP.b, sample: { q: KINDS[kind].ask({}), href: "#/w/" + pid,
        source: "Past paper, " + setLabel(pid) + ", page " + e.p + "." + (kind === "cholesky" ? " The paper prints column 1 of Hᵀ for you, rounded; here every number is truncated, so a last digit can differ by 1 (inside the margin)." : "") } };
    } else if (set.src && set.src !== "rand") {
      var X = (MIDSEM.theory.samples || []).filter(function (s) { return s.id === set.src; })[0];
      if (X) return { kind: X.kind, A: X.A, b: X.b, pivot: X.pivot, sample: X };
    }
    return EXAM.generate(kind, set.n, set.seed, set.piv);
  }
  return { KINDS: KINDS, sources: sources, problem: problem, setLabel: setLabel, gauss: gauss, lu: lu, crout: crout, cholesky: cholesky, qr: qr };
})();
if (typeof module !== "undefined") module.exports = WALK;
