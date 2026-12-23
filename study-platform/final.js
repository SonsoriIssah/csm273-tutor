/* final.js: the end-of-semester methods of CSM 273, with the same exam rules as midsem.js.
   Methods (kinds): gj (Gauss–Jordan: solve, or invert with [A|I]), svd (singular value decomposition), det (cofactor expansion), inverse (adjoint method), cramer (Cramer's rule), pinv (pseudoinverse,
   tall or wide), jacobi, gs (Gauss–Seidel), sor (successive over-relaxation), eig2, eig3, eig4 (eigenvalues and
   eigenvectors; eig4 is the past papers' 4×4 question with one component of each eigenvector fixed at 10).
   Rules (the student's choice, 2026-12-21: "same rules" as the midsem): every written decimal is truncated to 4 d.p.,
   and each new number is ONE calculator expression of numbers already written. Determinants, cofactors and products
   of whole numbers are exact whole numbers. A quotient such as det(Aᵢ)/det(A) or adj/det is computed from the exact
   whole numbers and truncated once. Eigenvectors are exact fractions, written truncated to 4 d.p.
   Every step object has the same shape as midsem.js ({h, why, math}) and every answer item is [TeX label, shown value,
   value in units of 0.0001 (BigInt), or null], so the app's drill, checker and mock code work unchanged. */
var FINAL = (function () {
  var H = EXAM._h, S = H.S, U = EXAM.U, f4 = EXAM.f4, g = EXAM.g, F = H.F, fsub = H.fsub, fmul = H.fmul, fdiv = H.fdiv, fchop = H.fchop;
  var bmS = H.bmS, al = H.al, ix = H.ix, par = H.par, chunked = H.chunked, abs = H.abs, formula = EXAM.formula, checkAx = H.checkAx, rng = H.rng, ri = H.ri;
  var KINDS = { gj: 1, det: 1, inverse: 1, cramer: 1, pinv: 1, svd: 1, jacobi: 1, gs: 1, sor: 1, eig2: 1, eig3: 1, eig4: 1 };
  var SIZES = { gj: [3, 4], svd: [2, 3], det: [3, 4], inverse: [3], cramer: [2, 3], pinv: [3, 4], jacobi: [3, 4], gs: [3, 4], sor: [3, 4], eig2: [2], eig3: [3], eig4: [4] };
  var DEFN = { gj: 3, svd: 2, det: 3, inverse: 3, cramer: 3, pinv: 3, jacobi: 4, gs: 4, sor: 3, eig2: 2, eig3: 3, eig4: 4 };

  // ---------- small helpers ----------
  function B(v) { return BigInt(v); }
  function fadd(a, b) { return F(a.n * b.d + b.n * a.d, a.d * b.d); }
  function fneg(a) { return F(-a.n, a.d); }
  function isZ(a) { return a.n === 0n; }
  function fr(a) { return a.d === 1n ? String(a.n) : (a.n < 0n ? "-" : "") + "\\tfrac{" + abs(a.n) + "}{" + a.d + "}"; }   // a fraction, in TeX
  function frd(a) { return a.d === 1n ? String(a.n) : fr(a) + "\\approx" + f4(fchop(a)); }                                  // with its truncated decimal
  function vm(M) { return "\\begin{vmatrix}" + M.map(function (r) { return r.join("&"); }).join("\\\\") + "\\end{vmatrix}"; }
  function bmI(M) { return bmS(M.map(function (r) { return r.map(String); })); }
  function colI(v) { return "\\begin{bmatrix}" + v.join("\\\\") + "\\end{bmatrix}"; }
  function minorOf(M, i, j) { return M.filter(function (_, r) { return r !== i; }).map(function (row) { return row.filter(function (_, c) { return c !== j; }); }); }
  function detI(M) {                                    // exact determinant of a whole-number (BigInt) matrix
    var n = M.length; if (n === 1) return M[0][0]; if (n === 2) return M[0][0] * M[1][1] - M[0][1] * M[1][0];
    var d = 0n; for (var j = 0; j < n; j++) d += (j % 2 ? -1n : 1n) * M[0][j] * detI(minorOf(M, 0, j)); return d;
  }
  function T(M) { return M[0].map(function (_, j) { return M.map(function (r) { return r[j]; }); }); }
  function mul(A, Bm) { return A.map(function (r) { return Bm[0].map(function (_, j) { return r.reduce(function (s, a, k) { return s + a * Bm[k][j]; }, 0n); }); }); }
  function mulv(A, v) { return A.map(function (r) { return r.reduce(function (s, a, k) { return s + a * v[k]; }, 0n); }); }
  function quo(num, den) { return num * S / den; }      // num/den truncated to 4 d.p., in units (BigInt division truncates toward zero)
  function intItem(lab, v) { return [lab, String(v), v * S, 1]; }    // 4th element 1: a whole number, marked exactly (no margin)
  function decItem(lab, u) { return [lab, f4(u), u]; }
  function signed(c, first) { return c < 0n ? "-" : first ? "" : "+"; }
  // "(a)(d)−(b)(c)" for a 2×2 block of whole numbers
  function d2txt(M) { return par(M[0][0]) + par(M[1][1]) + "-" + par(M[0][1]) + par(M[1][0]); }
  // Row-1 expansion of a 3×3 (whole numbers): lines for an aligned block, and the value.
  function expand3(M, lhs) {
    var m = [0, 1, 2].map(function (j) { return detI(minorOf(M, 0, j)); }), v = detI(M);
    var terms = [0, 1, 2].map(function (j) { return (j === 1 ? "-" : j ? "+" : "") + par(M[0][j]) + "\\big[" + d2txt(minorOf(M, 0, j)) + "\\big]"; });
    var lines = [lhs + "&=" + terms[0], "&\\quad" + terms[1], "&\\quad" + terms[2],
      "&=" + par(M[0][0]) + par(m[0]) + "-" + par(M[0][1]) + par(m[1]) + "+" + par(M[0][2]) + par(m[2]), "&=" + v];
    return { lines: lines, minors: m, v: v };
  }
  // Expansion of |M| (2×2 or 3×3) in one aligned block.
  function detBlock(M, lhs) {
    if (M.length === 2) return { lines: [lhs + "&=" + d2txt(M) + "=" + detI(M)], v: detI(M) };
    return expand3(M, lhs + "=" + vm(M));
  }

  // ---------- determinant by cofactor expansion along row 1 ----------
  function det(A0, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(B); }), steps = [];
    var M = [], C = [], j;
    for (j = 0; j < n; j++) { M.push(detI(minorOf(A, 0, j))); C.push((j % 2 ? -1n : 1n) * M[j]); }
    var d = detI(A);
    var res = { n: n, A: A0, M: M, C: C, det: d };
    if (!write) return res;
    var signs = A.map(function (r, i) { return r.map(function (_, k) { return (i + k) % 2 ? "-" : "+"; }); });
    steps.push({ h: "Plan: expand along row 1",
      why: "\\(|A|=\\sum_j(-1)^{1+j}a_{1j}M_{1j}=\\sum_j a_{1j}C_{1j}\\). The minor \\(M_{1j}\\) is the determinant left when you delete row 1 and column \\(j\\); the cofactor \\(C_{1j}=(-1)^{1+j}M_{1j}\\) takes its sign from the chessboard pattern. Any row or column gives the same answer; the past papers and your notes expand along row 1." + (n === 4 ? " For a 4×4, each minor is itself a 3×3 determinant: expand it along its own first row." : ""),
      math: ["A=" + bmI(A), "\\text{signs}=" + bmS(signs)] });
    var ml = [];
    for (j = 0; j < n; j++) {
      var mm = minorOf(A, 0, j);
      if (n === 3) ml.push(al(["M_{1" + (j + 1) + "}&=" + vm(mm) + "=" + d2txt(mm) + "=" + M[j]]));
      else ml.push(al(expand3(mm, "M_{1" + (j + 1) + "}=" + vm(mm)).lines));
    }
    steps.push({ h: "The minors \\(M_{1j}\\)", why: n === 3 ? "Each minor is a 2×2 determinant: \\(\\begin{vmatrix}p&q\\\\r&s\\end{vmatrix}=ps-qr\\)." : "Each minor is a 3×3 determinant, expanded along its own first row: \\(p\\,[\\dots]-q\\,[\\dots]+r\\,[\\dots]\\), with a 2×2 determinant in each bracket.", math: ml });
    steps.push({ h: "Cofactors and the determinant",
      why: "Attach the chessboard signs (+ − + − along row 1) to get the cofactors, then multiply each by its entry of row 1 and add. A zero in row 1 saves you a minor: its term is 0 whatever the minor is.",
      math: [al(C.map(function (c, k) { return "C_{1" + (k + 1) + "}&=" + (k % 2 ? "-" : "+") + par(M[k]) + "=" + c; })),
        al(["|A|&=" + A[0].map(function (a, k) { return (k ? "+" : "") + "a_{1" + (k + 1) + "}C_{1" + (k + 1) + "}"; }).join(""),
          "&=" + A[0].map(function (a, k) { return (k ? "+" : "") + par(a) + par(C[k]); }).join(""), "&=" + d])] });
    if (n === 3) {
      var dn = [A[0][0] * A[1][1] * A[2][2], A[0][1] * A[1][2] * A[2][0], A[0][2] * A[1][0] * A[2][1]], up = [A[2][0] * A[1][1] * A[0][2], A[2][1] * A[1][2] * A[0][0], A[2][2] * A[1][0] * A[0][1]];
      steps.push({ h: "Check with the diagonal rule (3×3 only)",
        why: "Copy columns 1 and 2 to the right of \\(A\\). Add the three products down to the right and subtract the three products up to the right. It must give the same number.",
        math: [al(["|A|&=" + dn.map(par).join("+") + "\\\\&\\quad-" + par(up[0]) + "-" + par(up[1]) + "-" + par(up[2]), "&=" + (dn[0] + dn[1] + dn[2] - up[0] - up[1] - up[2])])] });
    }
    res.steps = steps;
    res.answers = [{ part: "Minors M₁ⱼ (delete row 1 and column j)", items: M.map(function (v, k) { return intItem("M_{1" + (k + 1) + "}", v); }) },
      { part: "Cofactors C₁ⱼ = (−1)¹⁺ʲ M₁ⱼ", items: C.map(function (v, k) { return intItem("C_{1" + (k + 1) + "}", v); }) },
      { part: "The determinant", items: [intItem("|A|", d)] }];
    return res;
  }

  // ---------- inverse by the adjoint (determinant–inverse approach), then x = A⁻¹b ----------
  function inverse(A0, b0, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(B); }), b = b0.map(B), steps = [], i, j;
    var d = detI(A); if (d === 0n) return { singular: true };
    var C = A.map(function (r, i) { return r.map(function (_, j) { return ((i + j) % 2 ? -1n : 1n) * detI(minorOf(A, i, j)); }); });
    var adj = T(C), inv = adj.map(function (r) { return r.map(function (v) { return quo(v, d); }); });
    var ab = mulv(adj, b), x = ab.map(function (v) { return quo(v, d); });
    var res = { n: n, A: A0, b: b0, det: d, C: C, adj: adj, inv: inv, x: x };
    if (!write) return res;
    steps.push({ h: "Plan: \\(A^{-1}=\\dfrac{1}{|A|}\\,\\text{adj}\\,A\\), then \\(x=A^{-1}b\\)",
      why: "Four pieces in order: the determinant (it must not be 0), the matrix of cofactors \\(C_{ij}=(-1)^{i+j}M_{ij}\\), the adjoint (the TRANSPOSE of the cofactor matrix), and the inverse. Then \\(Ax=b\\) gives \\(x=A^{-1}b\\).",
      math: ["A=" + bmI(A) + ",\\qquad b=" + colI(b)] });
    var e = expand3(A, "|A|");
    steps.push({ h: "The determinant \\(|A|\\)", why: "Expand along row 1. If it were 0, \\(A\\) would have no inverse and you would stop here.", math: [al(e.lines)] });
    var cl = [];
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var mm = minorOf(A, i, j); cl.push("C_{" + (i + 1) + (j + 1) + "}&=" + ((i + j) % 2 ? "-" : "+") + vm(mm) + "=" + ((i + j) % 2 ? "-" : "+") + "\\big[" + d2txt(mm) + "\\big]=" + C[i][j]); }
    steps.push({ h: "The nine cofactors \\(C_{ij}\\)",
      why: "For each entry: delete its row and column, take the 2×2 determinant that is left (the minor), and attach the chessboard sign \\((-1)^{i+j}\\): + on the diagonal and at the corners, − in between. Row 1's cofactors are the ones you already used for \\(|A|\\).",
      math: [al(cl.slice(0, 3)), al(cl.slice(3, 6)), al(cl.slice(6))] });
    steps.push({ h: "The cofactor matrix and the adjoint",
      why: "The adjoint is the transpose of the cofactor matrix: row \\(i\\) of \\(\\text{adj}\\,A\\) is column \\(i\\) of \\(C\\). Forgetting to transpose is the most common mistake. Check: \\(A\\cdot\\text{adj}\\,A=|A|\\,I\\) (row 1 of \\(A\\) times column 1 of adj A gives \\(|A|\\)).",
      math: ["C=" + bmI(C), "\\text{adj}\\,A=C^T=" + bmI(adj)] });
    steps.push({ h: "The inverse \\(A^{-1}=\\dfrac{1}{|A|}\\,\\text{adj}\\,A\\)",
      why: "Divide every entry of the adjoint by \\(|A|=" + d + "\\), one division each, and truncate to 4 d.p. (no fractions).",
      math: ["A^{-1}=\\frac{1}{" + d + "}" + bmI(adj) + "=" + bmS(inv.map(function (r) { return r.map(f4); }))] });
    steps.push({ h: "Solve: \\(x=A^{-1}b\\)",
      why: "Row \\(i\\) of \\(A^{-1}\\) times \\(b\\). Do it with the exact whole numbers of the adjoint and divide by \\(|A|\\) once at the end: \\(x_i=\\big[\\text{row } i\\text{ of adj }A\\big]\\cdot b\\div|A|\\). This is the same as row \\(i\\) of \\(A^{-1}\\) times \\(b\\), without carrying the truncated decimals of \\(A^{-1}\\) into the sum (which can move the last digits).",
      math: [al(adj.map(function (r, i) { return "x_{" + (i + 1) + "}&=\\big[" + r.map(function (a, k) { return (k ? "+" : "") + par(a) + par(b[k]); }).join("") + "\\big]\\div" + par(d) + "=" + ab[i] + "\\div" + par(d) + "=" + f4(x[i]); }))] });
    steps.push({ h: "Check: substitute into the original equations", why: "\\(Ax\\) should reproduce \\(b\\), up to the truncation in the last decimal places.", math: [checkAx(A0, x, b0.map(U))] });
    res.steps = steps;
    var ci = [], ii = []; for (i = 0; i < n; i++) for (j = 0; j < n; j++) { ci.push(intItem("C_{" + (i + 1) + (j + 1) + "}", C[i][j])); ii.push(decItem("(A^{-1})_{" + (i + 1) + (j + 1) + "}", inv[i][j])); }
    res.answers = [{ part: "The determinant", items: [intItem("|A|", d)] }, { part: "Cofactors Cᵢⱼ (row by row)", items: ci },
      { part: "Entries of A⁻¹ (row by row, 4 d.p.)", items: ii }, { part: "Unknowns x = A⁻¹b", items: x.map(function (v, i) { return decItem("x_{" + (i + 1) + "}", v); }) }];
    return res;
  }

  // ---------- Cramer's rule ----------
  function cramer(A0, b0, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(B); }), b = b0.map(B), steps = [], i;
    var d = detI(A); if (d === 0n) return { singular: true };
    var Ai = [], di = [], x = [];
    for (i = 0; i < n; i++) { var Mi = A.map(function (r, k) { return r.map(function (v, j) { return j === i ? b[k] : v; }); }); Ai.push(Mi); di.push(detI(Mi)); x.push(quo(di[i], d)); }
    var res = { n: n, A: A0, b: b0, det: d, dets: di, x: x };
    if (!write) return res;
    steps.push({ h: "Plan: \\(x_i=\\dfrac{|A_i|}{|A|}\\)",
      why: "\\(A_i\\) is \\(A\\) with column \\(i\\) replaced by \\(b\\). You need " + (n + 1) + " determinants: \\(|A|\\) first (if it is 0, Cramer's rule does not apply), then one for each unknown.",
      math: ["A=" + bmI(A) + ",\\qquad b=" + colI(b)] });
    steps.push({ h: "The determinant of the coefficient matrix", why: n === 2 ? "\\(\\begin{vmatrix}p&q\\\\r&s\\end{vmatrix}=ps-qr\\)." : "Expand along row 1.", math: [al(detBlock(A, "|A|").lines)] });
    for (i = 0; i < n; i++) steps.push({ h: "\\(|A_{" + (i + 1) + "}|\\): column " + (i + 1) + " replaced by \\(b\\)", why: "Copy \\(A\\), put \\(b\\) in column " + (i + 1) + ", and take the determinant the same way.", math: ["A_{" + (i + 1) + "}=" + bmI(Ai[i]), al(detBlock(Ai[i], "|A_{" + (i + 1) + "}|").lines)] });
    steps.push({ h: "The unknowns", why: "One division each, truncated to 4 d.p.", math: [al(x.map(function (v, i) { return "x_{" + (i + 1) + "}&=\\dfrac{|A_{" + (i + 1) + "}|}{|A|}=\\dfrac{" + di[i] + "}{" + d + "}=" + f4(v); }))] });
    steps.push({ h: "Check: substitute into the original equations", why: "\\(Ax\\) should reproduce \\(b\\), up to the truncation in the last decimal places.", math: [checkAx(A0, x, b0.map(U))] });
    res.steps = steps;
    res.answers = [{ part: "Determinants", items: [intItem("|A|", d)].concat(di.map(function (v, i) { return intItem("|A_{" + (i + 1) + "}|", v); })) },
      { part: "Unknowns", items: x.map(function (v, i) { return decItem("x_{" + (i + 1) + "}", v); }) }];
    return res;
  }

  // ---------- pseudoinverse: tall A (least squares, A⁺ = (AᵀA)⁻¹Aᵀ) or wide A (minimum norm, A⁺ = Aᵀ(AAᵀ)⁻¹) ----------
  function pinv(A0, b0, write) {
    var A = A0.map(function (r) { return r.map(B); }), b = b0.map(B), tall = A.length > A[0].length, At = T(A), steps = [], i, j;
    var G = tall ? mul(At, A) : mul(A, At), Gs = tall ? "A^TA" : "AA^T", d = G[0][0] * G[1][1] - G[0][1] * G[1][0];
    if (d === 0n) return { singular: true };
    var adj = [[G[1][1], -G[0][1]], [-G[1][0], G[0][0]]], Gi = adj.map(function (r) { return r.map(function (v) { return quo(v, d); }); });
    var N = tall ? mul(adj, At) : mul(At, adj), P = N.map(function (r) { return r.map(function (v) { return quo(v, d); }); });
    var w = tall ? mulv(At, b) : mulv(adj, b), xn = tall ? mulv(adj, w) : mulv(At, w), x = xn.map(function (v) { return quo(v, d); });
    var res = { A: A0, b: b0, tall: tall, G: G, det: d, Gi: Gi, P: P, x: x };
    if (!write) return res;
    var m = A.length, nn = A[0].length;
    steps.push({ h: tall ? "Plan: least squares with \\(A^+=(A^TA)^{-1}A^T\\)" : "Plan: minimum-norm solution with \\(A^+=A^T(AA^T)^{-1}\\)",
      why: tall ? "\\(A\\) is " + m + "×" + nn + ": more equations than unknowns (overdetermined), so there is usually no exact solution. Its columns are independent, so \\(A^TA\\) (2×2) is invertible and \\(A^+=(A^TA)^{-1}A^T\\). Then \\(x=A^+b\\) is the least-squares solution: it makes \\(\\|Ax-b\\|\\) as small as possible. It is the same as solving the normal equations \\(A^TAx=A^Tb\\)." :
        "\\(A\\) is " + m + "×" + nn + ": fewer equations than unknowns (underdetermined), so there are infinitely many solutions. Its rows are independent, so \\(AA^T\\) (2×2) is invertible and \\(A^+=A^T(AA^T)^{-1}\\). Then \\(x=A^+b\\) solves \\(Ax=b\\) exactly and has the smallest length \\(\\|x\\|\\) of all the solutions. (Your notes give the tall formula; for a wide matrix the inverse goes on the other side, so that the 2×2 matrix is the one that is invertible.)",
      math: ["A=" + bmI(A) + ",\\qquad b=" + colI(b), "A^T=" + bmI(At)] });
    var cols = tall ? T(A) : A, gl = [];
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) gl.push("(" + Gs + ")_{" + (i + 1) + (j + 1) + "}&=" + cols[i].map(function (a, k) { return (k ? "+" : "") + par(a) + par(cols[j][k]); }).join("") + "=" + G[i][j]);
    steps.push({ h: "\\(" + Gs + "\\) (2×2)", why: tall ? "Entry \\((i,j)\\) is column \\(i\\) of \\(A\\) dotted with column \\(j\\) of \\(A\\). It is symmetric, so the two off-diagonal entries are equal." : "Entry \\((i,j)\\) is row \\(i\\) of \\(A\\) dotted with row \\(j\\) of \\(A\\). It is symmetric, so the two off-diagonal entries are equal.", math: [al(gl), Gs + "=" + bmI(G)] });
    steps.push({ h: "\\((" + Gs + ")^{-1}\\) by the 2×2 adjoint", why: "For \\(\\begin{bmatrix}p&q\\\\r&s\\end{bmatrix}\\): determinant \\(ps-qr\\); adjoint: swap \\(p\\) and \\(s\\), change the signs of \\(q\\) and \\(r\\). Divide by the determinant and truncate.",
      math: ["|" + Gs + "|=" + d2txt(G) + "=" + d, "\\text{adj}(" + Gs + ")=" + bmI(adj), "(" + Gs + ")^{-1}=\\frac{1}{" + d + "}" + bmI(adj) + "=" + bmS(Gi.map(function (r) { return r.map(f4); }))] });
    steps.push({ h: "\\(A^+\\)", why: (tall ? "\\(A^+=(A^TA)^{-1}A^T=\\frac{1}{" + d + "}\\big[\\text{adj}(A^TA)\\,A^T\\big]\\)." : "\\(A^+=A^T(AA^T)^{-1}=\\frac{1}{" + d + "}\\big[A^T\\,\\text{adj}(AA^T)\\big]\\).") + " Multiply the whole numbers first, then divide each entry by " + d + " once and truncate. (Multiplying the truncated inverse instead can move the last digit.) \\(A^+\\) has the shape of \\(A^T\\): " + nn + "×" + m + ".",
      math: [(tall ? "\\text{adj}(A^TA)\\,A^T=" : "A^T\\,\\text{adj}(AA^T)=") + bmI(N), "A^+=\\frac{1}{" + d + "}" + bmI(N) + "=" + bmS(P.map(function (r) { return r.map(f4); }))] });
    if (tall) steps.push({ h: "\\(x=A^+b\\)", why: "\\(x=(A^TA)^{-1}A^Tb\\). First \\(A^Tb\\) (whole numbers), then multiply by the adjoint and divide by " + d + " once.",
      math: ["A^Tb=" + colI(w), al(adj.map(function (r, i) { return "x_{" + (i + 1) + "}&=\\big[" + par(r[0]) + par(w[0]) + "+" + par(r[1]) + par(w[1]) + "\\big]\\div" + par(d) + "=" + xn[i] + "\\div" + par(d) + "=" + f4(x[i]); }))] });
    else steps.push({ h: "\\(x=A^+b\\)", why: "\\(x=A^T(AA^T)^{-1}b\\). First \\(w=\\text{adj}(AA^T)\\,b\\) (whole numbers), then \\(x_i=(\\text{row } i\\text{ of }A^T)\\cdot w\\div" + d + "\\).",
      math: ["w=\\text{adj}(AA^T)\\,b=" + colI(w), al(At.map(function (r, i) { return "x_{" + (i + 1) + "}&=\\big[" + par(r[0]) + par(w[0]) + "+" + par(r[1]) + par(w[1]) + "\\big]\\div" + par(d) + "=" + xn[i] + "\\div" + par(d) + "=" + f4(x[i]); }))] });
    var Ax = A0.map(function (r) { return r.reduce(function (s, a, k) { return s + a * Number(x[k]) / 1e4; }, 0); });
    steps.push({ h: tall ? "Check: the residual is perpendicular to the columns" : "Check: \\(Ax=b\\)",
      why: tall ? "Least squares does not make \\(Ax=b\\) exactly. The check is \\(A^T(b-Ax)\\approx0\\): the error left over is perpendicular to every column of \\(A\\)." : "The minimum-norm solution solves the system exactly, so \\(Ax\\) should reproduce \\(b\\) up to truncation.",
      math: ["Ax\\approx\\begin{bmatrix}" + Ax.map(function (v) { return v.toFixed(4); }).join("\\\\") + "\\end{bmatrix},\\quad b=" + colI(b)] });
    res.steps = steps;
    var gi = [], pi = []; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) gi.push(intItem("(" + Gs + ")_{" + (i + 1) + (j + 1) + "}", G[i][j]));
    P.forEach(function (r, i) { r.forEach(function (v, j) { pi.push(decItem("(A^+)_{" + (i + 1) + (j + 1) + "}", v)); }); });
    res.answers = [{ part: Gs.replace("^T", "ᵀ") + " (row by row) and its determinant", items: gi.concat([intItem("|" + Gs + "|", d)]) },
      { part: "Entries of A⁺ (row by row, 4 d.p.)", items: pi }, { part: "Unknowns x = A⁺b", items: x.map(function (v, i) { return decItem("x_{" + (i + 1) + "}", v); }) }];
    return res;
  }

  // ---------- iterative methods: Jacobi, Gauss–Seidel, SOR ----------
  // x_i^(k+1) = [b_i − Σ_{j≠i} a_ij x_j] ÷ a_ii, one expression from written numbers, truncated.
  // Jacobi uses only x^(k); Gauss–Seidel uses the new values as soon as they exist; SOR blends: (1−ω)x_i^(k) + ω·(Gauss–Seidel value).
  function iter(kind, A0, b0, x00, K, om0, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(U); }), b = b0.map(U), x = x00.map(U), om = kind === "sor" ? U(om0) : S, its = [], steps = [], i, j, k;
    for (i = 0; i < n; i++) if (A[i][i] === 0n) return { singular: true };
    var lines = [];
    for (k = 1; k <= K; k++) {
      var nx = x.slice(), ln = [];
      for (i = 0; i < n; i++) {
        var acc = b[i] * S, sym = [], terms = [];
        for (j = 0; j < n; j++) {
          if (j === i) continue;
          var useNew = kind !== "jacobi" && j < i, xv = useNew ? nx[j] : x[j];
          acc -= A[i][j] * xv;
          sym.push("a_{" + (i + 1) + (j + 1) + "}x_{" + (j + 1) + "}^{(" + (useNew ? k : k - 1) + ")}");
          terms.push(par(g(A[i][j])) + par(f4(xv)));
        }
        if (kind === "sor") {
          nx[i] = ((S - om) * x[i] * A[i][i] + om * acc) / (S * A[i][i]);
          ln.push(chunked("x_{" + (i + 1) + "}^{(" + k + ")}&=(1-\\omega)\\,x_{" + (i + 1) + "}^{(" + (k - 1) + ")}+\\omega\\big[\\,b_{" + (i + 1) + "}-\\big(", sym, "\\big)\\big]\\div a_{" + (i + 1) + (i + 1) + "}") +
            "\\\\&=" + par(g(S - om)) + par(f4(x[i])) + "+" + g(om) + "\\big[\\," + g(b[i]) + "-\\big(" + terms.join("\\\\&\\qquad+") + "\\big)\\big]\\div " + g(A[i][i]) + "\\\\&=" + f4(nx[i]));
        } else {
          nx[i] = acc / A[i][i];
          ln.push(formula("x_{" + (i + 1) + "}^{(" + k + ")}", "b_{" + (i + 1) + "}", sym, g(b[i]), terms, "a_{" + (i + 1) + (i + 1) + "}", g(A[i][i]), f4(nx[i])));
        }
      }
      var ch = 0n; for (i = 0; i < n; i++) { var dd = abs(nx[i] - x[i]); if (dd > ch) ch = dd; }
      its.push({ x: nx, change: ch }); lines.push(ln); x = nx;
    }
    var res = { kind: kind, n: n, A: A0, b: b0, x0: x00, K: K, omega: om0, its: its };
    if (!write) return res;
    var NAME = { jacobi: "Jacobi", gs: "Gauss–Seidel", sor: "SOR" }[kind];
    var dom = A.map(function (r, i) { var off = r.reduce(function (s, a, j) { return j === i ? s : s + abs(a); }, 0n); return { ok: abs(r[i]) > off, t: "|" + g(r[i]) + "|" + (abs(r[i]) > off ? "\\gt" : "\\le") + r.map(function (a, j) { return j === i ? null : "|" + g(a) + "|"; }).filter(Boolean).join("+") + "=" + g(off) }; });
    steps.push({ h: "Check diagonal dominance",
      why: "In every row, the diagonal entry must outweigh the rest: \\(|a_{ii}|\\gt\\sum_{j\\ne i}|a_{ij}|\\). Then " + NAME + " is guaranteed to converge. " + (dom.every(function (z) { return z.ok; }) ? "Every row passes." : "A row fails, so convergence is not guaranteed; if you can, swap equations to put the largest entries on the diagonal (the question here keeps the given order)."),
      math: [al(dom.map(function (z, i) { return "\\text{row }" + (i + 1) + ":&\\ " + z.t + (z.ok ? "\\ \\checkmark" : ""); }))] });
    var gen = A.map(function (r, i) {
      var sym = []; for (j = 0; j < n; j++) if (j !== i) sym.push("a_{" + (i + 1) + (j + 1) + "}x_{" + (j + 1) + "}^{(" + (kind !== "jacobi" && j < i ? "k+1" : "k") + ")}");
      return kind === "sor" ? chunked("x_{" + (i + 1) + "}^{(k+1)}&=(1-\\omega)\\,x_{" + (i + 1) + "}^{(k)}+\\omega\\big[\\,b_{" + (i + 1) + "}-\\big(", sym, "\\big)\\big]\\div a_{" + (i + 1) + (i + 1) + "}") :
        chunked("x_{" + (i + 1) + "}^{(k+1)}&=\\big[\\,b_{" + (i + 1) + "}-\\big(", sym, "\\big)\\big]\\div a_{" + (i + 1) + (i + 1) + "}");
    });
    steps.push({ h: "Make each diagonal unknown the subject",
      why: (kind === "jacobi" ? "Jacobi: every value on the right is from the PREVIOUS iteration \\((k)\\). Within one iteration the order does not matter." :
        kind === "gs" ? "Gauss–Seidel: the same formulas, but as soon as you have a new value you use it. So \\(x_1^{(k+1)}\\) is used straight away in the formula for \\(x_2^{(k+1)}\\), and so on: below the diagonal \\((k+1)\\), above it \\((k)\\)." :
        "SOR: first the Gauss–Seidel value (new values below the diagonal, old ones above), then blend it with the old value: weight \\(\\omega=" + g(om) + "\\) on the new, \\(1-\\omega=" + g(S - om) + "\\) on the old. With \\(\\omega=1\\) it is exactly Gauss–Seidel; \\(\\omega\\gt1\\) over-relaxes (steps further) to converge faster.") +
        " Type each new value as ONE calculator expression of numbers you have written, then truncate to 4 d.p.",
      math: [al(gen), "x^{(0)}=" + EXAM.colv(x00.map(U))] });
    for (k = 0; k < K; k++) steps.push({ h: "Iteration " + (k + 1) + " \\((k=" + k + ")\\)",
      why: (k === 0 ? "Start from \\(x^{(0)}\\). " : "") + (kind === "jacobi" ? "Use only the values of iteration " + k + "." : "Use each new value as soon as it is written.") +
        (k ? " Stopping check: the largest change is \\(\\max_i|x_i^{(" + (k + 1) + ")}-x_i^{(" + k + ")}|=" + f4(its[k].change) + "\\). Stop when it is below the tolerance \\(\\epsilon\\) the question gives, or after the number of iterations it asks for." : ""),
      math: lines[k].map(function (l) { return al([l]); }) });
    steps.push({ h: "Summary", why: "Each column is one iteration. The values should settle down as \\(k\\) grows.",
      math: ["\\begin{array}{c|" + "r".repeat(K + 1) + "}k&0&" + its.map(function (_, q) { return q + 1; }).join("&") + "\\\\\\hline " + x00.map(function (v, i) { return "x_{" + (i + 1) + "}&" + g(U(v)) + "&" + its.map(function (t) { return f4(t.x[i]); }).join("&"); }).join("\\\\") + "\\end{array}"] });
    res.steps = steps;
    res.answers = its.map(function (t, q) { return { part: "Iteration " + (q + 1) + ": x⁽" + "¹²³⁴⁵⁶"[q] + "⁾", items: t.x.map(function (v, i) { return decItem("x_{" + (i + 1) + "}^{(" + (q + 1) + ")}", v); }) }; });
    return res;
  }

  // ---------- eigenvalues and eigenvectors ----------
  function rrefF(M) {                                   // exact reduced row echelon form of a fraction matrix
    var R = M.map(function (r) { return r.slice(); }), m = R.length, n = R[0].length, piv = [], row = 0;
    for (var c = 0; c < n && row < m; c++) {
      var p = row; while (p < m && isZ(R[p][c])) p++;
      if (p === m) continue;
      var t = R[row]; R[row] = R[p]; R[p] = t;
      var pv = R[row][c]; R[row] = R[row].map(function (v) { return fdiv(v, pv); });
      for (var i = 0; i < m; i++) if (i !== row && !isZ(R[i][c])) { var f = R[i][c]; R[i] = R[i].map(function (v, j) { return fsub(v, fmul(f, R[row][j])); }); }
      piv.push(c); row++;
    }
    return { R: R, piv: piv };
  }
  // Characteristic polynomial by peeling off a row or column that is zero away from the diagonal (expansion along it),
  // until a 2×2 block is left: p(λ) = Π(d_k − λ) · [λ² − tλ + δ].
  function charFactor(A) {
    var idx = A.map(function (_, i) { return i; }), lin = [], text = [];
    while (idx.length > 2) {
      var found = -1, how = "";
      for (var q = 0; q < idx.length && found < 0; q++) {
        var k = idx[q], colZ = idx.every(function (i) { return i === k || A[i][k] === 0n; }), rowZ = idx.every(function (j) { return j === k || A[k][j] === 0n; });
        if (colZ) { found = q; how = "column"; } else if (rowZ) { found = q; how = "row"; }
      }
      if (found < 0) return null;
      var kk = idx[found]; lin.push(A[kk][kk]); text.push({ k: kk, how: how, size: idx.length }); idx.splice(found, 1);
    }
    var a = A[idx[0]][idx[0]], b = A[idx[0]][idx[1]], c = A[idx[1]][idx[0]], d = A[idx[1]][idx[1]];
    return { lin: lin, text: text, block: idx, t: a + d, det: a * d - b * c, a: a, b: b, c: c, d: d };
  }
  function isqrtI(v) { if (v < 0n) return null; var r = B(Math.floor(Math.sqrt(Number(v)))); while (r * r > v) r--; while ((r + 1n) * (r + 1n) <= v) r++; return r * r === v ? r : null; }
  function lamTxt(l) { return l < 0n ? "+" + (-l) : "-" + l; }        // "λ − l" written as λ+3 or λ−3
  function eigen(kind, A0, layout, kpow, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(B); }), steps = [], i, j;
    var cf = charFactor(A); if (!cf) return { bad: true };
    var disc = cf.t * cf.t - 4n * cf.det, sq = isqrtI(disc);
    if (sq === null || sq === 0n || (cf.t + sq) % 2n) return { bad: true };
    var lams = cf.lin.concat([(cf.t - sq) / 2n, (cf.t + sq) / 2n]).sort(function (p, q) { return p < q ? -1 : p > q ? 1 : 0; });
    for (i = 1; i < lams.length; i++) if (lams[i] === lams[i - 1]) return { bad: true };
    var vecs = [], vsteps = [], failed = false;
    lams.forEach(function (lam, li) {
      if (failed) return;
      var M = A.map(function (r, p) { return r.map(function (v, q) { return F(p === q ? v - lam : v); }); });
      var rr = rrefF(M), free = []; for (j = 0; j < n; j++) if (rr.piv.indexOf(j) < 0) free.push(j);
      if (free.length !== 1) { failed = true; return; }
      var f = free[0], v = []; for (j = 0; j < n; j++) v.push(F(0n)); v[f] = F(1n);
      rr.piv.forEach(function (pc, r) { v[pc] = fneg(rr.R[r][f]); });
      var scaled = null, fix = layout ? +layout[li] - 1 : -1;
      if (fix >= 0) { if (isZ(v[fix])) { failed = true; return; } var sc = fdiv(F(10n), v[fix]); scaled = v.map(function (z) { return fmul(z, sc); }); }
      vecs.push({ lam: lam, M: M, R: rr.R, piv: rr.piv, free: f, v: v, w: scaled || v, fix: fix });
    });
    if (failed) return { bad: true };
    var res = { kind: kind, n: n, A: A0, lams: lams, vecs: vecs, layout: layout };
    if (kind === "eig2") {                               // diagonalisation and a power of A
      var X = vecs.map(function (e) { var L = e.v.reduce(function (s, z) { return s * z.d / gcdI(s, z.d); }, 1n); return e.v.map(function (z) { return z.n * (L / z.d); }); });
      X = T(X); var dX = detI(X), adjX = [[X[1][1], -X[0][1]], [-X[1][0], X[0][0]]];
      var Dk = lams.map(function (l) { return pw(l, kpow); }), XD = X.map(function (r) { return r.map(function (v, q) { return v * Dk[q]; }); }), num = mul(XD, adjX);
      var Ak = num.map(function (r) { return r.map(function (v) { return v / dX; }); });
      res.X = X; res.dX = dX; res.adjX = adjX; res.Dk = Dk; res.XD = XD; res.Ak = Ak; res.k = kpow;
    }
    if (!write) return res;
    // --- the characteristic polynomial ---
    var lam = "\\lambda", AL = A.map(function (r, p) { return r.map(function (v, q) { return p === q ? (v === 0n ? "-" + lam : v + "-" + lam) : String(v); }); });
    var cl = ["p(\\lambda)=\\det(A-\\lambda I)=" + vm(AL)];
    var why = "Subtract \\(\\lambda\\) from every diagonal entry and take the determinant. ";
    if (cf.text.length) {
      why += cf.text.map(function (t) { return "Expand along " + t.how + " " + (t.k + 1) + ": every other entry in it is 0, so only \\(" + "a_{" + (t.k + 1) + (t.k + 1) + "}-\\lambda=" + A[t.k][t.k] + "-\\lambda\\) survives, times the determinant left when you delete its row and column."; }).join(" ") + " That leaves a 2×2 block. ";
    }
    why += "For a 2×2 block \\(\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\): \\((a-\\lambda)(d-\\lambda)-bc=\\lambda^2-(a+d)\\lambda+(ad-bc)\\), that is \\(\\lambda^2-(\\text{trace})\\lambda+\\det\\).";
    var quad = "\\big[\\lambda^2" + (cf.t === 0n ? "" : (cf.t > 0n ? "-" : "+") + abs(cf.t) + "\\lambda") + (cf.det === 0n ? "" : (cf.det > 0n ? "+" : "-") + abs(cf.det)) + "\\big]";
    cl.push("\\text{block}=\\begin{bmatrix}" + cf.a + "&" + cf.b + "\\\\" + cf.c + "&" + cf.d + "\\end{bmatrix}:\\ (" + cf.a + "-\\lambda)(" + cf.d + "-\\lambda)-" + par(cf.b) + par(cf.c) + "=" + quad.replace(/\\big[\[\]]/g, ""));
    cl.push("p(\\lambda)=" + cf.lin.map(function (l) { return "(" + l + "-\\lambda)"; }).join("") + quad);
    steps.push({ h: "The characteristic polynomial \\(p(\\lambda)=\\det(A-\\lambda I)\\)", why: why, math: cl });
    var qr = "\\lambda=\\dfrac{" + cf.t + "\\pm\\sqrt{" + par(cf.t) + "^2-4" + par(cf.det) + "}}{2}=\\dfrac{" + cf.t + "\\pm\\sqrt{" + disc + "}}{2}=\\dfrac{" + cf.t + "\\pm" + sq + "}{2}";
    steps.push({ h: "The eigenvalues: roots of \\(p(\\lambda)=0\\)",
      why: (cf.lin.length ? "Each linear factor gives one root directly: \\(" + cf.lin.map(function (l) { return "\\lambda=" + l; }).join(",\\ ") + "\\). " : "") + "The quadratic factor gives two by the formula. Sort them in ascending order, as the questions ask. Check: they add up to the trace (" + A.reduce(function (s, r, q) { return s + r[q]; }, 0n) + ") and multiply to \\(|A|\\) (" + detI(A) + ").",
      math: [qr, lams.map(function (l, q) { return "\\lambda_{" + (q + 1) + "}=" + l; }).join(",\\quad ")] });
    vecs.forEach(function (e, q) {
      var xs = ["x", "y", "z", "w"], nm = n <= 3 ? xs : ["x_1", "x_2", "x_3", "x_4"];
      var eqs = e.piv.map(function (pc, r) {
        var rhs = e.R[r].map(function (cv, c) { return c === pc || isZ(cv) ? null : { c: c, v: fneg(cv) }; }).filter(Boolean);
        return nm[pc] + "&=" + (rhs.length ? rhs.map(function (t, k) { var neg = t.v.n < 0n; return (neg ? "-" : k ? "+" : "") + (abs(t.v.n) === 1n && t.v.d === 1n ? "" : fr(F(abs(t.v.n), t.v.d))) + nm[t.c]; }).join("") : "0");
      });
      var vtxt = "v=" + "\\begin{bmatrix}" + e.v.map(fr).join("\\\\") + "\\end{bmatrix}";
      var mth = ["A-(" + e.lam + ")I=" + bmS(e.M.map(function (r) { return r.map(fr); })), "\\xrightarrow{\\text{row reduce}}" + bmS(e.R.map(function (r) { return r.map(fr); })), al(eqs), nm[e.free] + "=1:\\quad " + vtxt];
      var w2 = "Solve \\((A-\\lambda I)v=0\\) by Gaussian elimination. One row becomes all zeros (that is why \\(\\lambda\\) is an eigenvalue), so one unknown is free. The column with no leading 1 belongs to the free unknown, here \\(" + nm[e.free] + "\\). Choose \\(" + nm[e.free] + "=1\\), as your notes do, and read the others off the reduced rows.";
      if (e.fix >= 0) {
        w2 += " The question fixes component " + (e.fix + 1) + " of this eigenvector at 10, so multiply the whole vector by \\(10\\div" + par(fr(e.v[e.fix])) + "\\). Any nonzero multiple of an eigenvector is an eigenvector, so this is allowed.";
        mth.push("V_{" + (q + 1) + "}=" + par(fr(fdiv(F(10n), e.v[e.fix]))) + "v=\\begin{bmatrix}" + e.w.map(frd).join("\\\\") + "\\end{bmatrix}");
      }
      vsteps.push({ h: "Eigenvector for \\(\\lambda_{" + (q + 1) + "}=" + e.lam + "\\)", why: w2, math: mth });
    });
    steps = steps.concat(vsteps);
    if (kind === "eig2") {
      steps.push({ h: "Diagonalise and find \\(A^{" + res.k + "}\\)",
        why: "Put the eigenvectors in the columns of \\(X\\) (scaled to whole numbers, to avoid fractions: any multiple is still an eigenvector) and the eigenvalues, in the same order, on the diagonal of \\(D\\). Then \\(A=XDX^{-1}\\), so \\(A^{k}=XD^{k}X^{-1}\\), and \\(D^{k}\\) only needs the powers of the eigenvalues. With \\(X^{-1}=\\frac{1}{|X|}\\text{adj}X\\): \\(A^{k}=\\big[(XD^{k})\\,\\text{adj}X\\big]\\div|X|\\).",
        math: ["X=" + bmI(res.X) + ",\\quad D^{" + res.k + "}=" + bmI([[res.Dk[0], 0n], [0n, res.Dk[1]]]), "|X|=" + res.dX + ",\\quad\\text{adj}X=" + bmI(res.adjX), "XD^{" + res.k + "}=" + bmI(res.XD), "A^{" + res.k + "}=\\frac{1}{" + res.dX + "}" + bmI(mul(res.XD, res.adjX)) + "=" + bmI(res.Ak)] });
    }
    res.steps = steps;
    var lamItems = lams.map(function (l, q) { return intItem("\\lambda_{" + (q + 1) + "}", l); });
    if (kind === "eig4") {
      var letters = ["p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z_1", "z_2"], li2 = 0, vi = [];
      vecs.forEach(function (e, q) { e.w.forEach(function (z, c) { if (c === e.fix) return; vi.push(decItem(letters[li2++] + "\\ (V_{" + (q + 1) + "})", fchop(z))); }); });
      res.answers = [{ part: "Eigenvalues in ascending order", items: lamItems }, { part: "The unknown components p, q, …, z₂ of V₁ to V₄ (row by row)", items: vi }];
    } else {
      res.answers = [{ part: "Eigenvalues in ascending order", items: lamItems }].concat(vecs.map(function (e, q) {
        return { part: "Eigenvector for λ" + "₁₂₃"[q] + " = " + e.lam + " (free unknown = 1)", items: e.v.map(function (z, c) { return decItem("v_{" + (q + 1) + "," + (c + 1) + "}", fchop(z)); }) };
      }));
      if (kind === "eig2") { var ak = []; res.Ak.forEach(function (r, p) { r.forEach(function (v, q) { ak.push(intItem("(A^{" + res.k + "})_{" + (p + 1) + (q + 1) + "}", v)); }); }); res.answers.push({ part: "A^" + res.k + " = X Dᵏ X⁻¹ (row by row)", items: ak }); }
    }
    return res;
  }
  function gcdI(a, b) { a = abs(a); b = abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1n; }
  function pw(b, e) { var r = 1n; for (var i = 0; i < e; i++) r *= b; return r; }

  // ---------- Gauss–Jordan: whole-number row operations down to a diagonal matrix ----------
  // solve = true:  [A | b] → [D | z], then xᵢ = zᵢ ÷ dᵢ (the lecturer's slides).  solve = false: [A | I] → [D | K], A⁻¹ = row i of K ÷ dᵢ, x = A⁻¹b.
  // To clear a_ik with the pivot a_kk: R_i → pR_i − qR_k with the smallest whole numbers, p > 0 (g = gcd, p = |a_kk|/g, q = ±a_ik/g).
  // This rule gives exactly the lecturer's operations. Other multiples are just as right, so d_i and z_i are marked as a pair (item[4]).
  function opTex(o) { return "R_{" + (o.i + 1) + "}\\to " + (o.p === 1n ? "" : o.p) + "R_{" + (o.i + 1) + "}" + (o.q < 0n ? "+" : "-") + (abs(o.q) === 1n ? "" : abs(o.q)) + "R_{" + (o.k + 1) + "}"; }
  function augI(M, n, box) {
    return "\\left[\\begin{array}{" + "r".repeat(n) + "|" + "r".repeat(M[0].length - n) + "}" + M.map(function (r, i) { return r.map(function (v, j) { return box && box[0] === i && box[1] === j ? "\\boxed{" + v + "}" : String(v); }).join("&"); }).join("\\\\") + "\\end{array}\\right]";
  }
  function gj(A0, b0, solve, write) {
    var n = A0.length, A = A0.map(function (r) { return r.map(B); }), b = b0.map(B), steps = [], stages = [], swaps = 0, big = 0n, i, k;
    var M = A.map(function (r, i) { return r.concat(solve ? [b[i]] : r.map(function (_, j) { return i === j ? 1n : 0n; })); }), start = M;
    function clear(k, rows, dir) {
      var before = M, ops = [];
      rows.forEach(function (i) {
        var a = M[i][k], pv = M[k][k]; if (a === 0n) return;
        var h = gcdI(a, pv), o = { i: i, k: k, a: a, pv: pv, p: abs(pv) / h, q: (pv < 0n ? -a : a) / h };
        var row = M[i].map(function (v, j) { return o.p * v - o.q * M[k][j]; });
        o.tex = opTex(o);
        o.lines = al(["&" + o.tex + ":"].concat(row.map(function (v, j) {
          var x = M[i][j], y = M[k][j]; if (x === 0n && y === 0n) return null;
          return "&C_{" + (j + 1) + "}:\\ " + (o.p === 1n ? "{" + x + "}" : o.p + par(x)) + (o.q < 0n ? "+" : "-") + (abs(o.q) === 1n ? "" : abs(o.q)) + par(y) + "=" + v;
        }).filter(Boolean)));
        M = M.map(function (r, z) { return z === i ? row : r; }); o.after = M; ops.push(o);
        row.forEach(function (v) { if (abs(v) > big) big = abs(v); });
      });
      stages.push({ k: k, dir: dir, before: before, ops: ops, after: M });
    }
    for (k = 0; k < n; k++) {
      var sw = null;
      if (M[k][k] === 0n) {                              // a zero pivot: interchange with the first row below that has a nonzero entry
        var p = k; while (p < n && M[p][k] === 0n) p++;
        if (p === n) return { singular: true };
        M = M.map(function (r, z) { return z === k ? M[p] : z === p ? M[k] : r; }); swaps++; sw = p;
      }
      if (k < n - 1) { var dn = []; for (i = k + 1; i < n; i++) dn.push(i); clear(k, dn, "below"); stages[stages.length - 1].swap = sw; }
    }
    for (k = n - 1; k > 0; k--) { var up = []; for (i = k - 1; i >= 0; i--) up.push(i); clear(k, up, "above"); }
    var d = M.map(function (r, i) { return r[i]; }), Z = M.map(function (r) { return r.slice(n); });
    var num = Z.map(function (r) { return solve ? r[0] : r.reduce(function (s, v, j) { return s + v * b[j]; }, 0n); }), x = num.map(function (v, i) { return quo(v, d[i]); });
    var inv = solve ? null : Z.map(function (r, i) { return r.map(function (v) { return quo(v, d[i]); }); });
    var res = { n: n, A: A0, b: b0, solve: solve, start: start, stages: stages, swaps: swaps, big: big, M: M, d: d, Z: Z, num: num, x: x, inv: inv };
    if (!write) return res;
    var Rhs = solve ? "b" : "I";
    steps.push({ h: "Write the augmented matrix \\([A\\,|\\," + Rhs + "]\\)",
      why: solve ? "Gauss–Jordan reduces \\([A\\,|\\,b]\\) to \\([D\\,|\\,z]\\), where \\(D\\) is diagonal: zeros below AND above the diagonal. Then every row is one equation in one unknown, so there is no back substitution. The entries are whole numbers, and with whole-number multiples they stay whole: nothing is truncated until the last division." :
        "Put the identity matrix next to \\(A\\) and do every row operation on the whole row of six (or eight) numbers. When the left half is the identity, the right half is \\(A^{-1}\\). Keep whole numbers until the end: first make the left half diagonal, then divide each row by its diagonal entry.",
      math: ["[A\\,|\\," + Rhs + "]=" + augI(start, n)] });
    stages.forEach(function (s, si) {
      var K = s.k + 1, pv = s.after[s.k][s.k], first = si === 0, firstUp = s.dir === "above" && (si === 0 || stages[si - 1].dir === "below");
      steps.push({ h: "Column " + K + ": zeros " + s.dir + " the pivot \\(" + pv + "\\)",
        why: (s.swap !== null && s.swap !== undefined ? "The pivot position holds 0, so first interchange \\(R_{" + K + "}\\leftrightarrow R_{" + (s.swap + 1) + "}\\). " : "") +
          (firstUp ? "The matrix is now upper triangular. Gaussian elimination would stop here and substitute back; Gauss–Jordan goes on, from the LAST column to the first, and clears the entries above each pivot. " : "") +
          (first ? "To clear an entry \\(a\\) with the pivot \\(p\\), combine the two rows so that the column gives 0: take the smallest whole multiples of the rows (divide \\(a\\) and \\(p\\) by their common factor), and keep the multiple of the row you are changing positive. " : "") +
          (s.ops.length ? "The pivot row itself does not change." : "Every entry " + s.dir + " this pivot is already 0: nothing to do."),
        math: (s.ops.length ? [augI(s.before, n, [s.k, s.k])] : []).concat(s.ops.map(function (o) { return o.lines; }), ["\\text{Now: }" + augI(s.after, n)]) });
    });
    if (solve) {
      steps.push({ h: "Direct substitution: \\(x_i=z_i\\div d_i\\)",
        why: "The left half is diagonal, so row \\(i\\) says \\(d_ix_i=z_i\\). One division each, truncated to 4 d.p. (Dividing every row by its \\(d_i\\) turns \\([D\\,|\\,z]\\) into \\([I\\,|\\,x]\\), the reduced row-echelon form.)",
        math: [al(x.map(function (v, i) { return "x_{" + (i + 1) + "}&=\\dfrac{z_{" + (i + 1) + "}}{d_{" + (i + 1) + "}}=\\dfrac{" + num[i] + "}{" + d[i] + "}=" + f4(v); }))] });
    } else {
      steps.push({ h: "Divide each row by its diagonal entry: \\([I\\,|\\,A^{-1}]\\)",
        why: "Row \\(i\\) divided by \\(d_i\\) makes the left half the identity. The right half is then \\(A^{-1}\\). One division for each entry, truncated to 4 d.p.",
        math: [al(d.map(function (v, i) { return "&R_{" + (i + 1) + "}\\div" + par(v) + ":\\ " + Z[i].map(function (z) { return "\\tfrac{" + z + "}{" + v + "}"; }).join(",\\ "); })), "A^{-1}=" + bmS(inv.map(function (r) { return r.map(f4); }))] });
      steps.push({ h: "Solve: \\(x=A^{-1}b\\)",
        why: "Row \\(i\\) of \\(A^{-1}\\) times \\(b\\). Use the whole numbers of the right half and divide by \\(d_i\\) once, at the end: it is the same number without the rounding.",
        math: [al(x.map(function (v, i) { return "x_{" + (i + 1) + "}&=\\big[" + Z[i].map(function (z, j) { return (j ? "+" : "") + par(z) + par(b[j]); }).join("") + "\\big]\\div" + par(d[i]) + "\\\\&=" + num[i] + "\\div" + par(d[i]) + "=" + f4(v); }))] });
    }
    steps.push({ h: "Check: substitute into the original equations", why: "\\(Ax\\) should reproduce \\(b\\), up to the truncation in the last decimal places." + (n === 3 ? " Your calculator's 3-unknown equation solver (EQN mode) is a second check." : ""), math: [checkAx(A0, x, b0.map(U))] });
    res.steps = steps;
    var xi = x.map(function (v, i) { return decItem("x_{" + (i + 1) + "}", v); });
    if (solve) {
      var pairI = function (a, c, i, v, role) { var t = intItem(a + "_{" + (i + 1) + "}", v); t.push({ role: role, mate: c + "_{" + (i + 1) + "}", d: d[i], z: num[i] }); return t; };
      res.answers = [{ part: "Diagonal of D", items: d.map(function (v, i) { return pairI("d", "z", i, v, "d"); }) }, { part: "Last column z", items: num.map(function (v, i) { return pairI("z", "d", i, v, "z"); }) }, { part: "Unknowns xᵢ = zᵢ ÷ dᵢ", items: xi }];
    } else {
      var ii = []; inv.forEach(function (r, i) { r.forEach(function (v, j) { ii.push(decItem("(A^{-1})_{" + (i + 1) + (j + 1) + "}", v)); }); });
      res.answers = [{ part: "Entries of A⁻¹ (row by row, 4 d.p.)", items: ii }, { part: "Unknowns x = A⁻¹b", items: xi }];
    }
    return res;
  }

  // ---------- singular value decomposition A = UΣVᵀ of an m×2 whole-number matrix (m = 2 or 3) ----------
  // AᵀA → λ₁ > λ₂ → σᵢ = √λᵢ → vᵢ (unit eigenvectors, first component positive) → uᵢ = Avᵢ/σᵢ → for m = 3, u₃ = u₁×u₂.
  // With wᵢ the whole-number eigenvector, Awᵢ is whole and |Awᵢ|² = λᵢ|wᵢ|², so uᵢ = Awᵢ ÷ |Awᵢ|: one division, no drift.
  function isqrtF(v) { var r = B(Math.floor(Math.sqrt(Number(v)))); while (r * r > v) r--; while ((r + 1n) * (r + 1n) <= v) r++; return r; }
  function overRoot(a, q) { var r = isqrtF(a * a * S * S / q); return a < 0n ? -r : r; }        // a ÷ √q truncated to 4 d.p., in units
  function dot(p, q) { return p.reduce(function (s, v, i) { return s + v * q[i]; }, 0n); }
  function svd(A0, write) {
    var A = A0.map(function (r) { return r.map(B); }), m = A.length, At = T(A), G = mul(At, A), t = G[0][0] + G[1][1], d = G[0][0] * G[1][1] - G[0][1] * G[1][0], steps = [];
    var disc = t * t - 4n * d, sq = isqrtI(disc);
    if (sq === null || sq === 0n || d <= 0n) return { bad: true };        // the drill keeps λ₁ > λ₂ > 0, both whole
    var lam = [(t + sq) / 2n, (t - sq) / 2n], sig = lam.map(function (l) { return isqrtF(l * S * S); });
    var w = lam.map(function (l, q) {
      var v = G[0][1] === 0n ? (G[0][0] === l ? [1n, 0n] : [0n, 1n]) : [G[0][1], l - G[0][0]], h = gcdI(v[0], v[1]);
      if (v[0] < 0n || (v[0] === 0n && v[1] < 0n)) h = -h; return [v[0] / h, v[1] / h];
    });
    var ww = w.map(function (v) { return dot(v, v); }), p = w.map(function (v) { return mulv(A, v); }), pp = p.map(function (v) { return dot(v, v); });
    if (m === 3) {
      var c = [p[0][1] * p[1][2] - p[0][2] * p[1][1], p[0][2] * p[1][0] - p[0][0] * p[1][2], p[0][0] * p[1][1] - p[0][1] * p[1][0]], hc = gcdI(gcdI(c[0], c[1]), c[2]);
      p.push(c.map(function (v) { return v / hc; })); pp.push(dot(p[2], p[2]));
    }
    var v = w.map(function (z, q) { return z.map(function (a) { return overRoot(a, ww[q]); }); }), u = p.map(function (z, q) { return z.map(function (a) { return overRoot(a, pp[q]); }); });
    var res = { m: m, A: A0, G: G, tr: t, det: d, lam: lam, sig: sig, w: w, ww: ww, p: p, pp: pp, v: v, u: u };
    if (!write) return res;
    var Vm = [[v[0][0], v[1][0]], [v[0][1], v[1][1]]], Um = u[0].map(function (_, i) { return u.map(function (z) { return z[i]; }); }), Sm = A.map(function (_, i) { return [0, 1].map(function (j) { return i === j ? f4(sig[i]) : "0"; }); });
    res.Vm = Vm; res.Um = Um; res.Sm = Sm;
    steps.push({ h: "Plan: \\(A=U\\Sigma V^T\\) from \\(A^TA\\)",
      why: "Since \\(A^TA=V\\Sigma^TU^TU\\Sigma V^T=V(\\Sigma^T\\Sigma)V^T\\), the columns of \\(V\\) are the eigenvectors of \\(A^TA\\) and its eigenvalues are \\(\\sigma_i^2\\). Then \\(AV=U\\Sigma\\) gives the columns of \\(U\\): \\(u_i=Av_i/\\sigma_i\\). So the order is \\(A^TA\\), eigenvalues, \\(\\sigma\\), \\(V\\), \\(U\\).",
      math: ["A=" + bmI(A)] });
    var cn = T(A);
    steps.push({ h: "Multiply: \\(A^TA\\)", why: "Entry \\((i,j)\\) is column \\(i\\) of \\(A\\) dotted with column \\(j\\). The result is 2×2, symmetric, in whole numbers, and its diagonal cannot be negative.",
      math: [al([[0, 0], [0, 1], [1, 1]].map(function (e) { return "{}(A^TA)_{" + (e[0] + 1) + (e[1] + 1) + "}&=" + cn[e[0]].map(function (a, k) { return (k ? "+" : "") + par(a) + par(cn[e[1]][k]); }).join("") + "=" + G[e[0]][e[1]]; })), "A^TA=" + bmI(G)] });
    steps.push({ h: "Eigenvalues of \\(A^TA\\), largest first",
      why: "\\(\\lambda^2-(\\text{trace})\\lambda+\\det=0\\). For the SVD the order is DEscending, \\(\\lambda_1\\gt\\lambda_2\\) (the eigenvalue questions ask for ascending order). None can be negative.",
      math: ["\\lambda^2-" + t + "\\lambda+" + d + "=0", al(["\\lambda&=\\frac{" + t + "\\pm\\sqrt{" + t + "^2-4(" + d + ")}}{2}", "&=\\frac{" + t + "\\pm" + sq + "}{2}"]), "\\lambda_1=" + lam[0] + ",\\qquad\\lambda_2=" + lam[1]] });
    steps.push({ h: "Singular values \\(\\sigma_i=\\sqrt{\\lambda_i}\\)", why: "Square roots, truncated to 4 d.p. They go on the diagonal of \\(\\Sigma\\), which has the same shape as \\(A\\) (" + m + "×2)" + (m === 3 ? ", so its last row is 0." : "."),
      math: [al(lam.map(function (l, q) { return "\\sigma_{" + (q + 1) + "}&=\\sqrt{" + l + "}=" + f4(sig[q]); })), "\\Sigma=" + bmS(Sm)] });
    steps.push({ h: "The columns of \\(V\\): unit eigenvectors of \\(A^TA\\)",
      why: "For each \\(\\lambda\\), row 1 of \\((A^TA-\\lambda I)w=0\\) gives the direction \\(w\\) in whole numbers. Take its first component positive, then divide by its length. (Check: \\(v_1\\cdot v_2=0\\).)",
      math: w.map(function (z, q) {
        return al(["&\\lambda_{" + (q + 1) + "}=" + lam[q] + ":", "&" + par(G[0][0] - lam[q]) + "x+" + par(G[0][1]) + "y=0", "&w_{" + (q + 1) + "}=" + colI(z), "&\\|w_{" + (q + 1) + "}\\|=\\sqrt{" + z.map(function (a) { return par(a) + "^2"; }).join("+") + "}=\\sqrt{" + ww[q] + "}",
          "&v_{" + (q + 1) + "}=\\frac{1}{\\sqrt{" + ww[q] + "}}" + colI(z) + "=" + colI(v[q].map(f4))]); }) });
    steps.push({ h: "The columns of \\(U\\): \\(u_i=\\dfrac{Av_i}{\\sigma_i}\\)",
      why: "Do it with the whole-number direction: \\(Aw_i\\) is a whole-number vector pointing along \\(u_i\\), so \\(u_i=Aw_i\\div\\|Aw_i\\|\\). It is the same vector as \\(Av_i/\\sigma_i\\), because \\(\\|Aw_i\\|=\\sigma_i\\|w_i\\|\\), with no truncation on the way. Keep the sign that comes out: it is tied to the sign of \\(v_i\\).",
      math: [0, 1].map(function (q) {
        return al(["Aw_{" + (q + 1) + "}&=" + bmI(A) + colI(w[q]) + "=" + colI(p[q]), "\\|Aw_{" + (q + 1) + "}\\|&=\\sqrt{" + p[q].map(function (a) { return par(a) + "^2"; }).join("+") + "}=\\sqrt{" + pp[q] + "}",
          "u_{" + (q + 1) + "}&=\\frac{1}{\\sqrt{" + pp[q] + "}}" + colI(p[q]) + "=" + colI(u[q].map(f4))]); }) });
    if (m === 3) steps.push({ h: "The third column \\(u_3=u_1\\times u_2\\)",
      why: "\\(U\\) is 3×3 but \\(A\\) has only two singular values, so the last column is any unit vector perpendicular to \\(u_1\\) and \\(u_2\\). The cross product gives one. Use the whole-number directions, cancel common factors, then divide by the length. (It is multiplied by the zero row of \\(\\Sigma\\), so it never affects \\(A\\).)",
      math: [al(["Aw_1\\times Aw_2&=" + colI(p[0]) + "\\times" + colI(p[1]) + "\\ \\parallel\\ " + colI(p[2]), "u_3&=\\frac{1}{\\sqrt{" + pp[2] + "}}" + colI(p[2]) + "=" + colI(u[2].map(f4))])] });
    var sN = sig.map(function (z) { return Number(z) / 1e4; }), chk = A.map(function (_, i) { return [0, 1].map(function (j) { return [0, 1].reduce(function (s, q) { return s + Number(u[q][i]) / 1e4 * sN[q] * Number(v[q][j]) / 1e4; }, 0).toFixed(3); }); });
    steps.push({ h: "Write \\(A=U\\Sigma V^T\\) and check", why: "\\(V^T\\) has \\(v_1\\) and \\(v_2\\) in its ROWS. Multiply back: \\(\\sigma_1u_1v_1^T+\\sigma_2u_2v_2^T\\) should give \\(A\\), up to the truncation.",
      math: ["U=" + bmS(Um.map(function (r) { return r.map(f4); })), "\\Sigma=" + bmS(Sm), "V^T=" + bmS(v.map(function (z) { return z.map(f4); })), "U\\Sigma V^T\\approx" + bmS(chk)] });
    res.steps = steps;
    function comp(L, vs) { var out = []; vs.forEach(function (z, q) { z.forEach(function (a, i) { out.push(decItem("(" + L + "_{" + (q + 1) + "})_{" + (i + 1) + "}", a)); }); }); return out; }
    res.answers = [{ part: "AᵀA (whole numbers)", items: [intItem("(A^TA)_{11}", G[0][0]), intItem("(A^TA)_{12}", G[0][1]), intItem("(A^TA)_{22}", G[1][1])] },
      { part: "Eigenvalues of AᵀA, largest first", items: lam.map(function (l, q) { return intItem("\\lambda_{" + (q + 1) + "}", l); }) },
      { part: "Singular values σ = √λ", items: sig.map(function (z, q) { return decItem("\\sigma_{" + (q + 1) + "}", z); }) },
      { part: "Columns of V: v₁, v₂", items: comp("v", v) }, { part: m === 3 ? "Columns of U: u₁, u₂, u₃" : "Columns of U: u₁, u₂", items: comp("u", u) }];
    return res;
  }

  // ---------- question text and given data, in TeX ----------
  function sysTex(A, b, names) {
    return "\\begin{aligned}" + A.map(function (row, i) {
      var s = ""; row.forEach(function (a, j) { if (a === 0) return; var v = Math.abs(a); s += (a < 0 ? "-" : s ? "+" : "") + (v === 1 ? "" : v) + names[j]; });
      return s + "&=" + b[i];
    }).join("\\\\") + "\\end{aligned}";
  }
  function nm(n) { return n <= 3 ? ["x", "y", "z"] : ["x_1", "x_2", "x_3", "x_4"]; }
  function given(P) {
    var Ab = P.A && "A=" + bmI(P.A.map(function (r) { return r.map(B); }));
    if (P.kind === "det" || P.kind === "svd") return "\\[" + Ab + "\\]";
    if (P.kind === "gj") return P.pivot === false ? "\\[" + Ab + ",\\qquad b=" + colI(P.b.map(B)) + "\\]" : "\\[" + sysTex(P.A, P.b, P.A.map(function (_, i) { return "x_" + (i + 1); })) + "\\]";
    if (P.kind === "eig2" || P.kind === "eig3" || P.kind === "eig4") {
      var s = "\\[" + Ab + "\\]";
      if (P.kind === "eig4") { var L = ["p,q,r", "s,t,u", "v,w,x", "y,z_1,z_2"], vv = P.layout.split("").map(function (c, q) { var lt = L[q].split(","), k = 0; return "V_{" + (q + 1) + "}=\\begin{bmatrix}" + [0, 1, 2, 3].map(function (r) { return r === +c - 1 ? "10" : lt[k++]; }).join("\\\\") + "\\end{bmatrix}"; }); s += "\\[" + vv.slice(0, 2).join(",\\ ") + ",\\ \\]\\[" + vv.slice(2).join(",\\ ") + "\\]"; }
      return s;
    }
    if (P.kind === "jacobi" || P.kind === "gs" || P.kind === "sor") return "\\[" + sysTex(P.A, P.b, P.A.length === 3 ? ["x_1", "x_2", "x_3"] : nm(4)) + "\\]\\[x^{(0)}=(" + P.x0.join(",\\ ") + ")" + (P.kind === "sor" ? ",\\qquad\\omega=" + P.omega : "") + "\\]";
    if (P.kind === "pinv") return "\\[" + Ab + ",\\qquad b=" + colI(P.b.map(B)) + "\\]";
    return "\\[" + sysTex(P.A, P.b, nm(P.A.length)) + "\\]";
  }
  function question(P) {
    var K = P.K;
    switch (P.kind) {
      case "gj": return P.pivot === false ? "Find \\(A^{-1}\\) by Gauss–Jordan elimination on \\([A\\,|\\,I]\\), and hence solve \\(Ax=b\\). Work in whole numbers and divide once at the end. Give the entries of \\(A^{-1}\\) and the unknowns, truncated to 4 d.p." :
        "Solve the system by Gauss–Jordan elimination: reduce \\([A\\,|\\,b]\\) to \\([D\\,|\\,z]\\) with \\(D\\) diagonal, using whole-number row operations. Give the diagonal of \\(D\\), the column \\(z\\) and the unknowns (4 d.p., truncated). A row of \\([D\\,|\\,z]\\) may be any multiple of ours: \\(d_i\\) and \\(z_i\\) are marked together.";
      case "svd": return "Find the singular value decomposition \\(A=U\\Sigma V^T\\). Give \\(A^TA\\), its eigenvalues \\(\\lambda_1\\gt\\lambda_2\\), the singular values, and the columns of \\(V\\) and \\(U\\) (4 d.p., truncated). Take the first component of each \\(v_i\\) positive, then \\(u_i=Av_i/\\sigma_i\\)" + (P.A.length === 3 ? ", and \\(u_3=u_1\\times u_2\\)." : ".");
      case "det": return "Find the determinant of \\(A\\) by cofactor expansion along row 1. Give the minors \\(M_{1j}\\), the cofactors \\(C_{1j}\\) and \\(|A|\\).";
      case "inverse": return "Find \\(A^{-1}\\) by the adjoint method and hence solve the system. Give \\(|A|\\), the cofactors, the entries of \\(A^{-1}\\) and the unknowns, truncated to 4 d.p.";
      case "cramer": return "Solve the system by Cramer's rule. Give \\(|A|\\), each \\(|A_i|\\) and the unknowns, truncated to 4 d.p.";
      case "pinv": return P.A.length > P.A[0].length ? "The system \\(Ax=b\\) is overdetermined. Find the pseudoinverse \\(A^+=(A^TA)^{-1}A^T\\) and the least-squares solution \\(x=A^+b\\). Truncate to 4 d.p." : "The system \\(Ax=b\\) is underdetermined. Find the pseudoinverse \\(A^+=A^T(AA^T)^{-1}\\) and the minimum-norm solution \\(x=A^+b\\). Truncate to 4 d.p.";
      case "jacobi": return "Perform " + K + " iterations of the Gauss–Jacobi method from the given \\(x^{(0)}\\). Truncate every written number to 4 d.p.";
      case "gs": return "Perform " + K + " iterations of the Gauss–Seidel method from the given \\(x^{(0)}\\). Truncate every written number to 4 d.p.";
      case "sor": return "Perform " + K + " iterations of successive over-relaxation (SOR) with the given \\(\\omega\\), from the given \\(x^{(0)}\\). Truncate every written number to 4 d.p.";
      case "eig2": return "Find the eigenvalues of \\(A\\) (ascending) and an eigenvector for each, taking the free unknown as 1. Then diagonalise \\(A\\) and find \\(A^{" + P.k + "}\\).";
      case "eig3": return "Find the eigenvalues of \\(A\\) in ascending order and an eigenvector for each, taking the free unknown as 1. Give the components to 4 d.p.";
      case "eig4": return "Let \\(\\lambda_1\\le\\lambda_2\\le\\lambda_3\\le\\lambda_4\\) be the eigenvalues of \\(A\\) and \\(V_1,\\dots,V_4\\) the corresponding eigenvectors, scaled so that the component shown as 10 is 10. Find the eigenvalues and the values of \\(p,q,r,s,t,u,v,w,x,y,z_1,z_2\\) (4 d.p.).";
    }
    return "";
  }

  // ---------- seeded practice generators ----------
  function nz(R, lo, hi) { var v; do v = ri(R, lo, hi); while (v === 0); return v; }
  function generate(kind, n, seed, piv) {
    var R = rng(seed * 6007 + n * 99991 + ({ det: 3, inverse: 5, cramer: 7, pinv: 11, jacobi: 13, gs: 17, sor: 19, eig2: 23, eig3: 29, eig4: 31, gj: 37, svd: 41 }[kind] || 0) + (piv === false ? 101 : 0)), P, i, j, r;
    n = SIZES[kind].indexOf(n) >= 0 ? n : DEFN[kind];
    for (var tries = 0; tries < 5000; tries++) {
      var A = [], b = [];
      if (kind === "det" || kind === "inverse" || kind === "cramer") {
        for (i = 0; i < n; i++) { A.push([]); for (j = 0; j < n; j++) A[i].push(ri(R, n === 4 ? -6 : -9, n === 4 ? 6 : 9)); b.push(ri(R, -30, 30)); }
        if (n === 4) for (i = 0; i < 3; i++) A[ri(R, 0, 3)][ri(R, 0, 3)] = 0;     // a few zeros, as in real questions
        var dd = detI(A.map(function (rw) { return rw.map(B); }));
        if (dd === 0n) continue;
        if (kind === "inverse" && (abs(dd) > 120n || abs(dd) < 2n)) continue;
        if (kind === "cramer" && abs(dd) < 2n) continue;
        P = { kind: kind, n: n, A: A, b: b };
      } else if (kind === "gj") {
        var lim = n === 4 ? 4 : piv === false ? 5 : 6;
        for (i = 0; i < n; i++) { A.push([]); for (j = 0; j < n; j++) A[i].push(ri(R, -lim, lim)); b.push(ri(R, -20, 20)); }
        r = gj(A, b, piv !== false, false); if (r.singular || r.swaps || r.big > (n === 4 ? 2000n : 400n)) continue;      // whole numbers a student can carry by hand
        if (r.stages.some(function (s) { return !s.ops.length; }) || r.d.some(function (v) { return abs(v) === 1n; })) continue;
        P = { kind: kind, n: n, A: A, b: b, pivot: piv !== false };
      } else if (kind === "svd") {
        for (i = 0; i < n; i++) A.push([ri(R, -7, 9), ri(R, -7, 9)]);
        r = svd(A, false); if (r.bad || r.G[0][1] === 0n || r.lam[1] < 4n || r.lam[0] > 49n * r.lam[1]) continue;      // λ₂ not tiny, so working with truncated v and σ stays inside the margin
        P = { kind: kind, n: n, A: A };
      } else if (kind === "pinv") {
        var tall = piv !== false, m = n;
        for (i = 0; i < (tall ? m : 2); i++) { A.push([]); for (j = 0; j < (tall ? 2 : m); j++) A[i].push(ri(R, -5, 9)); }
        for (i = 0; i < (tall ? m : 2); i++) b.push(ri(R, -20, 20));
        r = pinv(A, b, false); if (r.singular || r.det < 5n) continue;
        P = { kind: kind, n: m, A: A, b: b, pivot: tall };
      } else if (kind === "jacobi" || kind === "gs" || kind === "sor") {
        // 4×4 is the past papers' template: the off-diagonal entries and b are the same in every paper, only the diagonal changes.
        var big = n === 4;
        if (big) { A = [[0, 7, 8, 2], [-2, 0, 4, 4], [6, -4, 0, 9], [3, 2, -1, 0]]; A[0][0] = ri(R, 22, 60); A[1][1] = ri(R, 20, 60); A[2][2] = ri(R, 22, 50); A[3][3] = ri(R, 14, 60); }
        else for (i = 0; i < n; i++) { A.push([]); for (j = 0; j < n; j++) A[i].push(i === j ? ri(R, 10, 25) : ri(R, -4, 4)); }
        var okd = A.every(function (rw, i) { return Math.abs(rw[i]) > rw.reduce(function (s, a, j) { return j === i ? s : s + Math.abs(a); }, 0); });
        if (!okd) continue;
        if (big) b = [5000, -3000, 4000, 2000]; else for (i = 0; i < n; i++) b.push(nz(R, -30, 30));
        // as in the papers: Gauss–Seidel from 0, Jacobi from (1, 2, 3, 4); SOR from (1, 1, 1) as in your notes
        var x0 = A.map(function (_, q) { return kind === "gs" ? 0 : kind === "jacobi" ? (big ? q + 1 : 0) : 1; });
        P = { kind: kind, n: n, A: A, b: b, x0: x0, K: 3, omega: kind === "sor" ? [1.1, 1.2, 1.25, 1.3][ri(R, 0, 3)] : null };
      } else {                                           // eigen: a decoupled structure with whole-number eigenvalues
        for (i = 0; i < n; i++) { A.push([]); for (j = 0; j < n; j++) A[i].push(0); }
        var bl = [ri(R, -9, 9), ri(R, -9, 9), ri(R, -9, 9), ri(R, -9, 9)];
        if (kind === "eig2") { A = [[bl[0], nz(R, -9, 9)], [nz(R, -9, 9), bl[3]]]; }
        else if (kind === "eig3") {
          var colForm = R() < 0.5, sc = colForm ? 0 : 2, o = colForm ? [1, 2] : [0, 1];
          A[sc][sc] = ri(R, -9, 9);
          A[o[0]][o[0]] = bl[0]; A[o[0]][o[1]] = nz(R, -9, 9); A[o[1]][o[0]] = nz(R, -9, 9); A[o[1]][o[1]] = bl[3];
          if (colForm) { A[0][1] = ri(R, -9, 9); A[0][2] = ri(R, -9, 9); } else { A[0][2] = ri(R, -9, 9); A[1][2] = ri(R, -9, 9); }
        } else {
          A[0][0] = ri(R, -20, 20); A[3][3] = ri(R, -20, 20);
          A[1][1] = ri(R, -20, 20); A[1][2] = nz(R, -20, 20); A[2][1] = nz(R, -20, 20); A[2][2] = ri(R, -20, 20);
          A[0][1] = ri(R, -20, 20); A[0][2] = ri(R, -20, 20); A[0][3] = ri(R, -20, 20); A[1][3] = ri(R, -20, 20); A[2][3] = ri(R, -20, 20);
        }
        var lay = null;
        if (kind === "eig4") {
          r = eigen(kind, A, "1111", 0, false); if (r.bad) continue;
          lay = r.vecs.map(function (e) { var nzc = e.v.map(function (z, c) { return isZ(z) ? -1 : c; }).filter(function (c) { return c >= 0; }); var pref = nzc.indexOf(0) >= 0 && R() < 0.6 ? 0 : nzc[ri(R, 0, nzc.length - 1)]; return String(pref + 1); }).join("");
        }
        var kp = kind === "eig2" ? ri(R, 3, 5) : 0;
        r = eigen(kind, A, lay, kp, false); if (r.bad) continue;
        if (r.lams.some(function (l) { return abs(l) > 30n; })) continue;
        if (kind === "eig2" && r.Ak.some(function (rw) { return rw.some(function (v) { return abs(v) > 99999n; }); })) continue;
        if (r.vecs.some(function (e) { return e.w.some(function (z) { return abs(fchop(z)) > 9999n * S; }); })) continue;
        P = { kind: kind, n: n, A: A, layout: lay, k: kp };
      }
      return P;
    }
    throw new Error("could not generate " + kind);
  }
  function solve(P) {
    var r;
    if (P.kind === "gj") r = gj(P.A, P.b, P.pivot !== false, true);
    else if (P.kind === "svd") r = svd(P.A, true);
    else if (P.kind === "det") r = det(P.A, true);
    else if (P.kind === "inverse") r = inverse(P.A, P.b, true);
    else if (P.kind === "cramer") r = cramer(P.A, P.b, true);
    else if (P.kind === "pinv") r = pinv(P.A, P.b, true);
    else if (P.kind === "jacobi" || P.kind === "gs" || P.kind === "sor") r = iter(P.kind, P.A, P.b, P.x0, P.K || 3, P.omega, true);
    else if (KINDS[P.kind]) r = eigen(P.kind, P.A, P.layout || null, P.k || 0, true);
    else throw new Error("Unknown kind " + P.kind);
    return r;
  }
  return { KINDS: KINDS, SIZES: SIZES, DEFN: DEFN, generate: generate, solve: solve, given: given, question: question,
    gj: gj, svd: svd, det: det, inverse: inverse, cramer: cramer, pinv: pinv, iter: iter, eigen: eigen, detI: detI, charFactor: charFactor };
})();
if (typeof module !== "undefined") module.exports = FINAL;
