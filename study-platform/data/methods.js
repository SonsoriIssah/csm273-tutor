// Method lessons for the worked (computational) questions. The numbers in each worked solution are
// generated from the question's own data by solvers.js; this file holds the explanation around them.
var METHODS = {
doolittle:{name:"LU decomposition: Doolittle's method",
 concept:String.raw`Factorising \(A=LU\) with a <b>unit</b> lower-triangular \(L\) (ones on its diagonal), then solving \(Ax=b\) in two triangular stages.`,
 asked:String.raw`The question gives a \(4\times4\) system \(Ax=b\) and asks, in parts: the six unknown entries of \(L\) (\(l_{21},l_{31},l_{32},l_{41},l_{42},l_{43}\)); the ten entries of \(U\); the vector \(y\) from \(Ly=b\); and finally \(x\).`,
 find:String.raw`\(L\), \(U\), then \(y\) (forward substitution), then \(x\) (back substitution), all to 4 decimal places.`,
 prereq:[["basics","Matrix multiplication: entry (i,j) of LU = (row i of L)·(column j of U)."],["systems","Gaussian elimination and multipliers: Doolittle is elimination written as a factorisation."],["special","Lower/upper triangular matrices."]],
 method:String.raw`<p>Write \(A=LU\) with
\[L=\begin{bmatrix}1&0&0&0\\l_{21}&1&0&0\\l_{31}&l_{32}&1&0\\l_{41}&l_{42}&l_{43}&1\end{bmatrix},\qquad U=\begin{bmatrix}u_{11}&u_{12}&u_{13}&u_{14}\\0&u_{22}&u_{23}&u_{24}\\0&0&u_{33}&u_{34}\\0&0&0&u_{44}\end{bmatrix}\]
Multiplying \(L\) by \(U\) and setting each entry equal to the matching \(a_{ij}\) gives 16 equations for the 16 unknowns. Solved in the right order, each equation has only <b>one</b> new unknown:</p>
\[u_{kj}=a_{kj}-\sum_{s=1}^{k-1}l_{ks}u_{sj}\quad(j\ge k),\qquad l_{ik}=\frac{a_{ik}-\sum_{s=1}^{k-1}l_{is}u_{sk}}{u_{kk}}\quad(i>k)\]
<p><b>Symbols:</b> \(a_{ij}\) is the entry of \(A\) in row \(i\), column \(j\); \(l_{ij}\) and \(u_{ij}\) are the unknown entries of \(L\) and \(U\); \(k\) is the current stage (row of \(U\) / column of \(L\)); the sum collects the products already known.</p>
<p><b>Order:</b> row 1 of \(U\) → column 1 of \(L\) → row 2 of \(U\) → column 2 of \(L\) → …</p>
<p><b>Why it works:</b> the \(l_{ik}\) are exactly the multipliers Gaussian elimination would use, and \(U\) is the triangular matrix it would end with. Then \(Ax=b\iff L(Ux)=b\). Set \(y=Ux\): solve \(Ly=b\) top-down, then \(Ux=y\) bottom-up. Doolittle works whenever no zero pivot \(u_{kk}\) appears. These exam matrices are strongly diagonally dominant, so that never happens.</p>`,
 technique:["Row 1 of U is just row 1 of A, and column 1 of L is column 1 of A divided by a₁₁. That is 7 answers almost for free: write them first.","Store full values in calculator memory (e.g. l₂₁ = 4/52) and round only what you type. Rounding early can change the 4th decimal place.",
  "The question's printed L sometimes has a stray “2” where a 0 belongs (pages 141 and 301). Doolittle's L always has 1s on the diagonal and 0s above it.",
  "Check: u₁₁…u₁₄ = row 1 of A, and every diagonal entry of U should be close to the corresponding a_ii (these matrices are diagonally dominant).","Finish with a quick check of one equation, e.g. row 1 of A·x ≈ b₁.",
  "Moodle quirk seen on page 175: the answer key seems to store L column by column, so swapped l₃₂/l₄₁ boxes were accepted. Always type each value in the box with its own label."],
 practice:"Use Doolittle's method to factorise A = LU (with l_ii = 1), then solve Ax = b. Give all values to 4 decimal places.",
 hint:String.raw`Row 1 of \(U\) = row 1 of \(A\). Then \(l_{i1}=a_{i1}/u_{11}\). Next \(u_{2j}=a_{2j}-l_{21}u_{1j}\), and so on.`},

crout:{name:"LU decomposition: Crout's method",
 concept:String.raw`Factorising \(A=LU\) with a <b>unit upper</b>-triangular \(U\) (ones on its diagonal).`,
 asked:String.raw`Given a \(4\times4\) system, find the entries \(l_{ij}\) of \(L\) (including its diagonal), the entries \(u_{ij}\) above the diagonal of \(U\), then \(y\) from \(Ly=b\) and \(x\) from \(Ux=y\).`,
 find:String.raw`\(L\) (10 entries), \(U\) (6 entries), \(y\), \(x\).`,
 prereq:[["lu","Doolittle's method: Crout is its mirror image."],["basics","Matrix multiplication entry by entry."]],
 method:String.raw`<p>\[L=\begin{bmatrix}l_{11}&0&0&0\\l_{21}&l_{22}&0&0\\l_{31}&l_{32}&l_{33}&0\\l_{41}&l_{42}&l_{43}&l_{44}\end{bmatrix},\quad U=\begin{bmatrix}1&u_{12}&u_{13}&u_{14}\\0&1&u_{23}&u_{24}\\0&0&1&u_{34}\\0&0&0&1\end{bmatrix}\]
Matching \(LU=A\) column of \(L\) / row of \(U\) alternately:
\[l_{ik}=a_{ik}-\sum_{s\lt k}l_{is}u_{sk}\ (i\ge k),\qquad u_{kj}=\frac{a_{kj}-\sum_{s\lt k}l_{ks}u_{sj}}{l_{kk}}\ (j>k)\]</p>
<p><b>Why it works:</b> it is the same factorisation as Doolittle, except that the pivots now sit on the diagonal of \(L\) instead of \(U\). In forward substitution you must therefore <b>divide by \(l_{ii}\)</b>; back substitution needs no division because \(u_{ii}=1\).</p>`,
 technique:["Column 1 of L = column 1 of A. Row 1 of U = row 1 of A divided by a₁₁.","x₄ = y₄ always, because u₄₄ = 1: a free check.","Do not mix up Crout and Doolittle: the method name tells you which factor has the 1s."],
 practice:"Use Crout's method (u_ii = 1) to factorise A = LU, then solve Ax = b to 4 decimal places.",
 hint:String.raw`\(l_{i1}=a_{i1}\); \(u_{1j}=a_{1j}/l_{11}\); then \(l_{i2}=a_{i2}-l_{i1}u_{12}\), and so on.`},

cholesky:{name:"Cholesky decomposition (A = HᵀH)",
 concept:String.raw`Factorising a <b>symmetric positive definite</b> matrix as \(A=H^TH\), where \(H^T\) is lower triangular with positive diagonal.`,
 asked:String.raw`The question gives \(A\), \(b\) and the first column of \(H^T\). It asks for the six missing entries \(h_{22},h_{32},h_{33},h_{42},h_{43},h_{44}\), then \(y\) from \(H^Ty=b\) (forward substitution), then \(x\) from \(Hx=y\) (back substitution).`,
 find:String.raw`Six entries of \(H^T\), the vector \(y\), the vector \(x\).`,
 prereq:[["special","Symmetric and positive definite matrices."],["lu","Forward and back substitution."],["basics","Transpose: \\(H\\) is \\(H^T\\) flipped."]],
 method:String.raw`<p>Because \(A=H^TH\) and \(H^T\) is lower triangular, entry \((i,j)\) of \(A\) is the dot product of <b>rows \(i\) and \(j\) of \(H^T\)</b>. Reading these equations column by column:</p>
\[h_{kk}=\sqrt{a_{kk}-\sum_{s=1}^{k-1}h_{ks}^2},\qquad h_{ik}=\frac{a_{ik}-\sum_{s=1}^{k-1}h_{is}h_{ks}}{h_{kk}}\ (i>k)\]
<p><b>Symbols:</b> \(h_{ij}\) is the entry of \(H^T\) in row \(i\), column \(j\) (so \(H\) has \(h_{ji}\) there).</p>
<p><b>Why it applies:</b> symmetry means one triangular factor is enough (\(U=L^T\)). That halves the work and storage of ordinary LU. Positive definiteness guarantees that every quantity under the square root is positive. (Check the matrix: it is symmetric, \(a_{ij}=a_{ji}\), with large positive diagonal entries.)</p>
<p>Then \(Ax=b\iff H^T(Hx)=b\). Set \(y=Hx\): solve \(H^Ty=b\) from the top (dividing by \(h_{ii}\)), then \(Hx=y\) from the bottom.</p>`,
 technique:["Use the given first column to check your setup: h₁₁ = √a₁₁ and h_i1 = a_i1/h₁₁.","If the number under a square root is negative, you made an arithmetic slip: a positive definite matrix never gives one.",
  "In Hx = y, row i of H is column i of Hᵀ. Read the matrix carefully (it is the most common error).","Keep full precision in memory; type 4 d.p."],
 practice:"Factorise the symmetric matrix as A = HᵀH (Cholesky), then solve Hᵀy = b and Hx = y, to 4 decimal places.",
 hint:String.raw`\(h_{22}=\sqrt{a_{22}-h_{21}^2}\), \(h_{32}=(a_{32}-h_{31}h_{21})/h_{22}\), …`},

plu:{name:"PLU decomposition (partial pivoting)",
 concept:String.raw`Gaussian elimination with <b>partial pivoting</b>, recorded as \(A=PLU\) with a permutation matrix \(P\).`,
 asked:String.raw`For a \(3\times3\) system, the question asks for the diagonal entries \(\alpha_1,\alpha_5,\alpha_9\) of \(P\); \(l_{21},l_{31},l_{32}\); \(u_{11},\dots,u_{33}\); then \(y\) from \(PLy=b\) and finally \(x\).`,
 find:String.raw`\(P\) (its diagonal), \(L\), \(U\), \(y\), \(x\).`,
 prereq:[["systems","Gaussian elimination, pivots and row swaps."],["special","Permutation matrices: \\(P^{-1}=P^T\\)."],["lu","Forward and back substitution."]],
 method:String.raw`<p><b>Algorithm.</b> For each column \(k\): (1) look at the entries on and below the diagonal and <b>swap the row with the largest absolute value</b> into row \(k\); (2) for each row \(i\) below, compute the multiplier \(l_{ik}=a_{ik}/a_{kk}\) and do \(R_i\leftarrow R_i-l_{ik}R_k\). When rows are swapped, the multipliers already stored in those rows of \(L\) are swapped too.</p>
<p><b>Result:</b> \(\tilde PA=LU\), where \(\tilde P\) is the identity with the same row swaps applied. The question writes \(A=PLU\), so \(P=\tilde P^{-1}=\tilde P^T\).</p>
<p><b>Why pivot?</b> Dividing by a tiny pivot creates huge multipliers that amplify rounding errors, and a zero pivot makes elimination fail. Choosing the largest pivot keeps every \(|l_{ik}|\le1\).</p>
<p><b>Solving:</b> \(PLUx=b\). Let \(y=Ux\). Then \(PLy=b\iff Ly=P^Tb=\tilde Pb\) (reorder \(b\) with the same swaps), solved by forward substitution. Finally solve \(Ux=y\) by back substitution.</p>`,
 technique:["α₁, α₅, α₉ are 1 for a row that ends where it started and 0 for a row that moved. A 3-cycle of swaps gives all three = 0.","Write down the swap list as you go (e.g. R1↔R3, then R2↔R3). It gives P and the reordered b.",
  "Every |l_ij| ≤ 1 with partial pivoting. A multiplier above 1 means you chose the wrong pivot.","Check the final x in the ORIGINAL equations, not the swapped ones."],
 practice:"Decompose A = PLU using partial pivoting, then solve PLy = b and Ux = y, to 4 decimal places.",
 hint:"In column 1, which entry has the largest absolute value? Swap that row to the top first. Repeat for column 2 using only rows 2–3."},

qr:{name:"QR decomposition by Gram–Schmidt",
 concept:String.raw`Building an orthonormal basis \(e_1,e_2,e_3\) from the columns of \(A\) (Gram–Schmidt), which gives \(A=QR\), then solving \(Rx=Q^Tb\).`,
 asked:String.raw`For a \(3\times3\) system, find all nine entries of \(Q\) (\(q_{ij}\) = component \(i\) of \(e_j\)), the six entries of \(R\), \(y=Q^Tb\), and \(x\).`,
 find:String.raw`\(Q\), \(R\), \(y\), \(x\).`,
 prereq:[["vectors","Dot product, length, unit vectors, orthonormal sets."],["special","Orthogonal matrices: \\(Q^TQ=I\\)."],["lu","Back substitution."]],
 method:String.raw`<p>Let \(a_1,a_2,a_3\) be the columns of \(A\).</p>
\[\begin{aligned}r_{11}&=\|a_1\|, & e_1&=a_1/r_{11}\\ r_{12}&=e_1\cdot a_2,\ u_2=a_2-r_{12}e_1, & r_{22}&=\|u_2\|,\ e_2=u_2/r_{22}\\ r_{13}&=e_1\cdot a_3,\ r_{23}=e_2\cdot a_3,\ u_3=a_3-r_{13}e_1-r_{23}e_2, & r_{33}&=\|u_3\|,\ e_3=u_3/r_{33}\end{aligned}\]
<p><b>Why:</b> subtracting the projection \((e_i\cdot a_j)e_i\) removes the part of \(a_j\) that points along \(e_i\), so what is left is perpendicular to all earlier \(e\)'s. Rearranged, \(a_j=r_{1j}e_1+\dots+r_{jj}e_j\), which is exactly \(A=QR\) column by column. Since \(Q^TQ=I\), \(QRx=b\Rightarrow Rx=Q^Tb=y\), with \(y_i=e_i\cdot b\).</p>`,
 technique:["Check each e has length 1 and that e₁·e₂ ≈ 0. It takes seconds and catches most slips.","Use the unit vectors e (not u) in the dot products for r_ij.",
  "Moodle quirk seen on page 162: the key accepted x₁ = 8.5900, which is really x₃, so the key may list x in back-substitution order (x₃, x₂, x₁). Type the true x₁, x₂, x₃ in their labelled boxes; if one is marked wrong, try the reversed order.",
  "Rounding Q to 4 d.p. before computing R changes the 3rd–4th decimal place slightly. Moodle's tolerance accepted this on page 162."],
 practice:"Use the Gram–Schmidt process to find A = QR, then solve Rx = Qᵀb, to 4 decimal places.",
 hint:String.raw`Start with \(r_{11}=\|a_1\|=\sqrt{a_{11}^2+a_{21}^2+a_{31}^2}\) and \(e_1=a_1/r_{11}\).`},

gs:{name:"Gauss–Seidel iteration",
 concept:"An iterative method that updates each unknown in turn, always using the newest values available.",
 asked:String.raw`Perform three iterations of Gauss–Seidel from the given \(x^{(0)}\) (here \(0\)), rounding every computation to 4 decimal places: (a) \(x^{(1)}\), (b) \(x^{(2)}\), (c) \(x^{(3)}\).`,
 find:String.raw`\(x_1,x_2,x_3,x_4\) after each of the first three iterations.`,
 prereq:[["iter","Iterative methods and diagonal dominance."],["systems","Rearranging a linear equation for one unknown."]],
 method:String.raw`<p>Rearrange equation \(i\) for \(x_i\):
\[x_i^{(k+1)}=\frac{1}{a_{ii}}\Big(b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j>i}a_{ij}x_j^{(k)}\Big)\]
<b>Symbols:</b> \(k\) is the iteration number; \(x^{(k)}\) is the old approximation; superscript \((k+1)\) marks values already updated in this sweep.</p>
<p><b>Why it works:</b> when the diagonal dominates each row, solving each equation for "its own" unknown is a contraction: errors shrink every sweep. Using the newest values makes the errors shrink faster than Jacobi.</p>`,
 technique:["Write the four rearranged formulas once, neatly, before substituting anything.","x₁⁽¹⁾ from x⁽⁰⁾ = 0 is simply b₁/a₁₁: a free first mark.",
  "Round each value to 4 d.p. immediately and use the rounded value next. That is what the key does (official answers, pages 153–154).","Watch double negatives: −(−2)(156.25) = +312.5.",
  "The values should settle down; if they grow wildly, you have a sign error."],
 practice:"Using the Gauss–Seidel method with x⁽⁰⁾ = 0 and rounding to 4 decimal places, perform three iterations.",
 hint:"x₁⁽¹⁾ = b₁/a₁₁. Then use this new x₁ immediately when computing x₂⁽¹⁾."},

jacobi:{name:"Gauss–Jacobi iteration",
 concept:"An iterative method where every new component is computed only from the previous iterate.",
 asked:String.raw`Perform three iterations of Jacobi from \(x^{(0)}=[1,2,3,4]^T\), rounding to 4 decimal places: (a) \(x^{(1)}\), (b) \(x^{(2)}\), (c) \(x^{(3)}\).`,
 find:String.raw`\(x_1,x_2,x_3,x_4\) after each of the first three iterations.`,
 prereq:[["iter","Iterative methods and diagonal dominance."],["systems","Rearranging a linear equation for one unknown."]],
 method:String.raw`<p>\[x_i^{(k+1)}=\frac{1}{a_{ii}}\Big(b_i-\sum_{j\ne i}a_{ij}x_j^{(k)}\Big)\]
Every right-hand side uses ONLY the old vector \(x^{(k)}\). The four updates are independent, so they could be computed in any order, or in parallel.</p>
<p><b>Why it works:</b> for a strictly diagonally dominant matrix the iteration matrix \(-D^{-1}(L+U)\) has spectral radius \(<1\), so the error shrinks each step from any starting vector.</p>`,
 technique:["The start is x⁽⁰⁾ = [1, 2, 3, 4]ᵀ, NOT zero. Read the question.","Keep the old vector written beside you and do not overwrite it until all four new values are done.",
  "Round each new value to 4 d.p. Since Jacobi only uses old values, rounding never feeds into the same sweep.","Jacobi oscillates more than Gauss–Seidel: values may go up and down. That is normal."],
 practice:"Using the Gauss–Jacobi method with x⁽⁰⁾ = [1, 2, 3, 4]ᵀ and rounding to 4 decimal places, perform three iterations.",
 hint:"x₁⁽¹⁾ = (b₁ − a₁₂·2 − a₁₃·3 − a₁₄·4)/a₁₁. Use the old values in every formula."},

eigen:{name:"Eigenvalues and eigenvectors of a 4×4 block-triangular matrix",
 concept:String.raw`Solving \(\det(A-\lambda I)=0\) using the special structure of \(A\), then solving \((A-\lambda I)V=0\) for each \(\lambda\) and scaling so that a named component equals 10.`,
 asked:String.raw`List the four eigenvalues in ascending order. Then, for each one, the eigenvector \(V_i\) with one component fixed at 10; the other components are the letters \(p,q,r,s,t,u,v,w,x,y,z_1,z_2\).`,
 find:String.raw`\(\lambda_1\le\lambda_2\le\lambda_3\le\lambda_4\) and 12 eigenvector components.`,
 prereq:[["det","Cofactor expansion along a row or column with zeros."],["eigen","Definition of eigenvalue/eigenvector; why \\(\\det(A-\\lambda I)=0\\)."],["systems","Solving a homogeneous system; Cramer's rule for 2×2."]],
 method:String.raw`<p>The exam matrices always look like
\[A=\begin{bmatrix}a_{11}&*&*&*\\0&b_{11}&b_{12}&*\\0&b_{21}&b_{22}&*\\0&0&0&a_{44}\end{bmatrix}\]
Expanding along column 1 and then the last row:
\[\det(A-\lambda I)=(a_{11}-\lambda)(a_{44}-\lambda)\big[\lambda^2-(b_{11}+b_{22})\lambda+(b_{11}b_{22}-b_{12}b_{21})\big]\]
So two eigenvalues are read off the diagonal, and the other two come from a quadratic.</p>
<p><b>Eigenvectors</b>: solve \((A-\lambda I)V=0\) from the <b>bottom row up</b>:</p><ul>
<li>\(\lambda=a_{11}\): \(v_4=0\), then \(v_2=v_3=0\), so \(V\propto[1,0,0,0]^T\).</li>
<li>\(\lambda\) from the block: \(v_4=0\). Rows 2–3 are dependent, so one gives \(v_3\) in terms of \(v_2\). Row 1 then gives \(v_1\).</li>
<li>\(\lambda=a_{44}\): \(v_4=t\) is free. Rows 2–3 are a \(2\times2\) system for \(v_2,v_3\) (use Cramer's rule). Row 1 gives \(v_1\).</li></ul>
<p>Each eigenvector is \(t\times\)(fixed direction). The question chooses \(t\) by making the named component equal 10.</p>`,
 technique:["Sort eigenvalues carefully, negatives first (−22 < −13 < −3 < 3).","Check: λ₁ + λ₂ + λ₃ + λ₄ must equal the trace a₁₁ + b₁₁ + b₂₂ + a₄₄.",
  "For every λ except a₄₄ the last component is 0, so if the layout puts a letter there, its answer is 0.","Verify one eigenvector: compute row 1 of AV and compare with λ·v₁.",
  "Match the letters to the layout in the question: the 10 can be in a different position for each V."],
 practice:"Find the eigenvalues (ascending) and eigenvectors of this matrix, scaling each eigenvector as in the original question.",
 hint:String.raw`Two eigenvalues are on the diagonal (\(a_{11}\) and \(a_{44}\)). The other two solve \(\lambda^2-(b_{11}+b_{22})\lambda+(b_{11}b_{22}-b_{12}b_{21})=0\).`}
};
