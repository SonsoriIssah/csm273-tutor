// End-of-semester prep (added 2026-12-21): guide, drill lessons and checklist for the methods taught after the midsem.
// Source: the lecture notes in the course folder (4. Determinants and Inverse, 5. Decomposition Method 2, 6. Iterative
// Methods, 8. Eigenvalues and Eigenvectors) and the past papers. Numbers come from final.js (and midsem.js for review stages).
// Rules (the student's choice): the same as the midsem: 4 d.p., truncate every written number, margin 0.002 or 0.1%.
// The exam format has not been announced, so the guide prepares for both objective questions and written computations.
var ENDSEM = {
guide:[
["1. What the end-of-semester exam covers",String.raw`<p>The course outline gives the end-of-semester exam 70% of the course mark (the midsem and assignments give the other 30%), and it is written online. It covers the <b>whole course</b>: the midsem topics come back, together with everything taught after them.</p>
<table class="formulas">
<tr><td><b>Before the midsem</b></td><td>Matrices and their special types, vectors and angles, linear systems, Gaussian elimination (naive and with partial pivoting), LU by elimination (A = LU and PA = LU), Crout, Cholesky, Gram–Schmidt QR. Drills for all of these are on the <a href="#/midsem">midsem pages</a>.</td></tr>
<tr><td><b>After the midsem</b></td><td><b>Determinants and inverses</b>: cofactor expansion, properties, Cramer's rule, the adjoint inverse, the pseudoinverse. <b>Iterative methods</b>: Jacobi, Gauss–Seidel, SOR. <b>Eigenvalues and eigenvectors</b>: the characteristic polynomial, eigenvectors, diagonalisation and powers of a matrix, and the past papers' 4×4 question.</td></tr></table>
<p><b>The format has not been announced.</b> So prepare for both kinds of question:</p><ul>
<li><b>Objective questions</b> (multiple choice). The past papers have 127 different ones, every one answered and most with a full lesson. Sweep them topic by topic from the <a href="#/">dashboard</a>.</li>
<li><b>Written computations</b>, like the midsem's theory questions and the past papers' 11–13-mark questions. The drills on these pages generate new numbers every time and check every value you write.</li></ul>
<p>The <a href="#/fmock">end-of-semester mock</a> can be set to either shape: a short paper like the midsem (8 objectives and 2 computations) or a long one like the past papers (19 objectives and 6 computations).</p>`, true],
["2. The rules for every number you write",String.raw`<p>You chose the same rules as the midsem, and every drill here follows them:</p><ol>
<li><b>4 decimal places, truncated</b> (cut off, never rounded): \(\tfrac{2}{3}\) is written 0.6666 and \(-\tfrac{2}{3}\) is written \(-0.6666\).</li>
<li><b>Each new number is one calculator expression</b> of numbers you have already written, truncated once at the end.</li>
<li><b>Whole numbers stay exact.</b> Determinants, minors, cofactors and adjoints of whole-number matrices are whole numbers: write them in full.</li>
<li><b>Divide once, at the end.</b> When an answer is a quotient of whole numbers (Cramer's \(|A_i|/|A|\), an entry of \(\text{adj}A/|A|\)), work out the whole numbers first and divide once. Multiplying truncated decimals together moves the last digit.</li>
<li><b>Margin of error.</b> A decimal value is marked correct when it is exact or within 0.002 of the answer (or 0.1% of it, for answers above 2), because truncating at a different moment moves the last digits. <b>Whole-number answers</b> (determinants, minors, cofactors, eigenvalues, the entries of \(A^k\)) are marked exactly: no truncation is involved, so a difference means an arithmetic slip.</li></ol>
<p><b>When a question says "rounded to 4 decimal places"</b> (the past papers' Jacobi and Gauss–Seidel questions do), round instead. The last digit then differs by at most 1 from the truncated value, which is inside the margin. The site's stored past-paper answers are rounded; the drills truncate.</p>`],
["3. A plan for the rest of the semester",String.raw`<p>Determinants come first, because the inverse, Cramer's rule and eigenvalues are all built on them. The <a href="#/fchecklist">end-of-semester checklist</a> follows this order, one method at a time, and unlocks the next stage when you pass a test on new numbers.</p><ol>
<li><b>Determinants</b>: 3×3, then 4×4 by cofactor expansion. Then the properties: the objective questions test them more than the arithmetic.</li>
<li><b>Cramer's rule and the adjoint inverse</b> (3×3).</li>
<li><b>The pseudoinverse</b> (tall: least squares; wide: minimum norm).</li>
<li><b>Iterative methods</b>: Jacobi, then Gauss–Seidel (4×4, the past-paper template), then SOR.</li>
<li><b>Eigenvalues and eigenvectors</b>: 2×2 with diagonalisation and powers, 3×3, then the past papers' 4×4 question.</li>
<li><b>Whole-course review</b>: LU with pivoting, Crout, Cholesky and QR again, so they stay fresh.</li>
<li><b>Mock papers</b> under time, at least one a week in the last weeks.</li></ol>
<p><b>Each day:</b> read a lesson, follow its worked example with the step-through button, do one timed drill, and sweep the objective questions of the same topic.</p>`],
["4. What the past papers ask, and how often",String.raw`<p>The computations in the past papers come back with new numbers but the same shape:</p>
<table class="formulas">
<tr><td><b>Jacobi or Gauss–Seidel</b></td><td>Always 4×4 with the same off-diagonal entries and \(b=(5000,-3000,4000,2000)\): only the diagonal changes. Gauss–Seidel starts from \(x^{(0)}=0\), Jacobi from \(x^{(0)}=(1,2,3,4)\). Three iterations. Drills: <a href="#/drill/jacobi">Jacobi</a>, <a href="#/drill/gs">Gauss–Seidel</a>.</td></tr>
<tr><td><b>4×4 eigenvalues</b></td><td>A matrix whose column 1 is zero below \(a_{11}\) and whose row 4 is zero before \(a_{44}\). Eigenvalues in ascending order, then each eigenvector with one component fixed at 10. Drill: <a href="#/drill/eig4">the 4×4 eigen question</a>.</td></tr>
<tr><td><b>Factorisations</b></td><td>Doolittle LU and PLU, Crout, Cholesky, Gram–Schmidt QR (on the <a href="#/midsem">midsem pages</a>).</td></tr>
<tr><td><b>Determinants and inverses</b></td><td>In the objective questions (properties, small determinants, singular matrices) and in your notes' exercises: 3×3 and 4×4 determinants, cofactors, inverses, Cramer's rule.</td></tr></table>`],
["5. Checking your answers on a calculator",String.raw`<ul>
<li><b>Determinant and inverse:</b> if your calculator has a matrix mode, use it to check \(|A|\) and \(A^{-1}\) after you have worked them out by hand. The exam asks for the working.</li>
<li><b>Eigenvalues:</b> they add up to the trace (the sum of the diagonal) and multiply to \(|A|\). Check both before you look for eigenvectors.</li>
<li><b>Eigenvectors:</b> multiply \(A\) by your vector: you must get \(\lambda\) times the same vector.</li>
<li><b>Iterations:</b> store each new value in a memory as soon as you write it (Gauss–Seidel uses it straight away).</li>
<li><b>A solution \(x\):</b> substitute it into one of the original equations.</li></ul>`]
],
drills:{
det:{name:"Determinants by cofactor expansion",short:"Determinant (cofactors)",n:3,
 intro:"Expand along row 1: each entry times its cofactor, added up. A cofactor is a smaller determinant (the minor) with a chessboard sign. For a 4×4, every minor is a 3×3 that you expand the same way.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a square matrix \(A\), 3×3 or 4×4 (your notes' exercises have both).</p>
<p><b>Asked:</b> the minors and cofactors along a row (row 1 here), and \(|A|\). Objective questions also test the <b>properties</b> in section 2: a determinant you can find without any arithmetic. See the past papers' <a href="#/topic/det">determinant questions</a>.</p>`, true],
["2. The formulas, and where each one comes from",String.raw`<p><b>(a) 2×2.</b> \(\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc\).</p>
<p><b>(b) Minor and cofactor.</b> The minor \(M_{ij}\) is the determinant left when you delete row \(i\) and column \(j\). The cofactor is \(C_{ij}=(-1)^{i+j}M_{ij}\): the sign follows a chessboard that starts with + in the top-left corner:
\[\begin{bmatrix}+&-&+&-\\-&+&-&+\\+&-&+&-\\-&+&-&+\end{bmatrix}\]</p>
<p><b>(c) Laplace (cofactor) expansion.</b> Along any row \(i\): \(|A|=\sum_j a_{ij}C_{ij}\). Along any column \(j\): \(|A|=\sum_i a_{ij}C_{ij}\). Every row and every column gives the same number, so pick the one with the most zeros: a zero entry kills its whole term. For a 3×3 along row 1:
\[|A|=a_{11}\begin{vmatrix}a_{22}&a_{23}\\a_{32}&a_{33}\end{vmatrix}-a_{12}\begin{vmatrix}a_{21}&a_{23}\\a_{31}&a_{33}\end{vmatrix}+a_{13}\begin{vmatrix}a_{21}&a_{22}\\a_{31}&a_{32}\end{vmatrix}\]</p>
<p><b>(d) The diagonal rule (Sarrus), 3×3 only.</b> Copy columns 1 and 2 to the right; add the three products going down-right and subtract the three going up-right. It does NOT work for 4×4.</p>
<p><b>(e) The properties</b> (from your notes). For \(n\times n\) matrices:</p><ol>
<li>\(|A^T|=|A|\).</li>
<li>Swapping two rows (or columns) changes the sign.</li>
<li>Multiplying one row by \(k\) multiplies \(|A|\) by \(k\). So \(|kA|=k^n|A|\): every one of the \(n\) rows is multiplied.</li>
<li>Adding a multiple of one row to another leaves \(|A|\) unchanged. (This is why elimination works: \(|A|\) = product of the pivots, times \(-1\) for each row swap.)</li>
<li>A row of zeros, or two equal or proportional rows, gives \(|A|=0\).</li>
<li>A triangular (or diagonal) matrix: \(|A|\) is the product of the diagonal entries.</li>
<li>\(|AB|=|A|\,|B|\), and \(|A^{-1}|=1/|A|\).</li>
<li>\(A\cdot\text{adj}A=|A|\,I\).</li>
<li>\(A\) is invertible exactly when \(|A|\ne0\). A homogeneous system \(Ax=0\) has a nontrivial solution exactly when \(|A|=0\) (your notes' example: \(\begin{vmatrix}1&-2&3\\a&3&2\\6&1&a\end{vmatrix}=0\) gives \(a=-8\) or \(a=5\)).</li></ol>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write the chessboard of signs for the row you expand along.</li>
<li>For each entry of that row: cross out its row and column, write the minor and evaluate it (a 2×2 for a 3×3; a 3×3 for a 4×4, expanded along its own first row).</li>
<li>Attach the signs to get the cofactors.</li>
<li>\(|A|=\) sum of (entry × cofactor). A zero entry: write 0 for its term and skip its minor.</li>
<li>Check a 3×3 with the diagonal rule, or expand along a different row.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Forgetting the sign: \(C_{12}=-M_{12}\).</li>
<li>Using the diagonal rule on a 4×4.</li>
<li>\(|kA|=k|A|\): wrong. It is \(k^n|A|\).</li>
<li>\(|A+B|=|A|+|B|\): wrong in general (only \(|AB|=|A||B|\) holds).</li>
<li>Sign slips inside a minor: write \((a)(d)-(b)(c)\) with brackets around negative numbers.</li></ul>`]
 ],
 practice:"Find the determinant by cofactor expansion along row 1."},
cramer:{name:"Cramer's rule",short:"Cramer's rule",n:3,
 intro:"Each unknown is a quotient of two determinants: xᵢ = |Aᵢ| ÷ |A|, where Aᵢ is A with column i replaced by b. Work out the whole-number determinants first, then divide once.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a square system \(Ax=b\) (2×2 or 3×3 in your notes).</p>
<p><b>Asked:</b> \(|A|\), each \(|A_i|\) and the unknowns. Your notes' examples: \(2x+3y=2,\ -5x+7y=3\) gives \(x=\tfrac{5}{29},\ y=\tfrac{16}{29}\); and a 3×3 with \(|A|=-11\).</p>`, true],
["2. The formula, and where it comes from",String.raw`<p>\[x_i=\frac{|A_i|}{|A|},\qquad A_i=A\text{ with column }i\text{ replaced by }b.\]</p>
<p><b>Why it works.</b> Replace column 1 of the identity matrix by \(x\): call it \(X_1\). Then \(AX_1\) is \(A\) with column 1 replaced by \(Ax=b\), which is \(A_1\). Take determinants: \(|A|\,|X_1|=|A_1|\). Expanding \(|X_1|\) along row 1 gives just \(x_1\). So \(x_1=|A_1|/|A|\); the same for every \(i\).</p>
<p><b>When it applies:</b> only when \(|A|\ne0\). If \(|A|=0\) the system has no solution or infinitely many, and Cramer's rule cannot tell you which.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write \(A\) and \(b\). Find \(|A|\). If it is 0, stop.</li>
<li>For each unknown: write \(A_i\) (column \(i\) replaced by \(b\)) and find \(|A_i|\), a whole number.</li>
<li>\(x_i=|A_i|\div|A|\), one division, truncated to 4 d.p.</li>
<li>Substitute into one equation to check.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Replacing a row instead of a column.</li>
<li>Putting \(b\) in the wrong column (column \(i\) for \(x_i\)).</li>
<li>Dividing the wrong way: it is \(|A_i|\) over \(|A|\).</li>
<li>Forgetting a minus sign carried by \(|A|\).</li></ul>`]
 ],
 practice:"Solve the system by Cramer's rule."},
inverse:{name:"The inverse by the adjoint method",short:"Inverse (adjoint)",n:3,
 intro:"A⁻¹ = adj(A) ÷ |A|, where adj(A) is the TRANSPOSE of the matrix of cofactors. Then x = A⁻¹b. Nine 2×2 determinants, one transpose, nine divisions.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a 3×3 matrix \(A\), and often a right-hand side \(b\) (your notes call this the "determinant–inverse approach" to solving \(Ax=b\)).</p>
<p><b>Asked:</b> \(|A|\), the cofactors, \(\text{adj}A\), \(A^{-1}\), and then \(x=A^{-1}b\). Your notes' example: \(A=\begin{bmatrix}1&2&3\\4&5&6\\8&8&9\end{bmatrix}\), \(|A|=-3\), \(\text{adj}A=\begin{bmatrix}-3&6&-3\\12&-15&6\\-8&8&-3\end{bmatrix}\), and \(b=(6,15,24)\) gives \(x=(0,3,0)\).</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a)</b> \(A^{-1}=\dfrac{1}{|A|}\,\text{adj}A\), with \(\text{adj}A=C^T\) (the cofactor matrix, transposed).</p>
<p><b>(b) Why.</b> Row \(i\) of \(A\) times column \(i\) of \(C^T\) is \(\sum_j a_{ij}C_{ij}\): the expansion of \(|A|\) along row \(i\). Row \(i\) of \(A\) times column \(k\ne i\) of \(C^T\) is the expansion of a matrix with two equal rows, which is 0. So \(A\cdot\text{adj}A=|A|I\); divide by \(|A|\).</p>
<p><b>(c) 2×2 shortcut.</b> \(\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}\): swap the diagonal, change the signs of the other two.</p>
<p><b>(d) Solving.</b> \(Ax=b\Rightarrow x=A^{-1}b\). Do it as \(x_i=\big[(\text{row } i\text{ of adj}A)\cdot b\big]\div|A|\): whole numbers first, one division at the end.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>\(|A|\) (expand along row 1). If it is 0, there is no inverse: stop.</li>
<li>The nine cofactors, row by row: minor (2×2) with the chessboard sign.</li>
<li>Write \(C\), then \(\text{adj}A=C^T\) (rows become columns).</li>
<li>Check one entry of \(A\cdot\text{adj}A\): the diagonal must give \(|A|\), the rest 0.</li>
<li>\(A^{-1}\): divide each entry of \(\text{adj}A\) by \(|A|\), truncated.</li>
<li>\(x\): each row of \(\text{adj}A\) times \(b\), divided by \(|A|\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Forgetting to transpose: \(\text{adj}A\) is \(C^T\), not \(C\).</li>
<li>Wrong chessboard sign on a cofactor (the middle entry \(C_{22}\) is +).</li>
<li>Multiplying the truncated \(A^{-1}\) by \(b\) and getting a last digit that is off. Use the adjoint's whole numbers and divide once.</li>
<li>Writing \(A^{-1}\) when \(|A|=0\).</li></ul>`]
 ],
 practice:"Find A⁻¹ by the adjoint method and hence solve the system."},
pinv:{name:"The pseudoinverse and least squares",short:"Pseudoinverse",n:3,
 intro:"For a non-square A: tall (more equations than unknowns) A⁺ = (AᵀA)⁻¹Aᵀ gives the least-squares solution; wide (fewer equations) A⁺ = Aᵀ(AAᵀ)⁻¹ gives the shortest exact solution. Either way the matrix you invert is a 2×2.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a non-square \(A\) (3×2 or 4×2 tall; 2×3 or 2×4 wide) and \(b\).</p>
<p><b>Asked:</b> \(A^TA\) (or \(AA^T\)), its inverse, \(A^+\), and \(x=A^+b\). Your notes' example: \(A=\begin{bmatrix}1&2\\3&4\\5&6\end{bmatrix}\), \(b=(7,8,9)\) gives \(x=(-6,\ 6.5)\).</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) Tall \(A\) (overdetermined).</b> Usually no \(x\) makes \(Ax=b\) exactly. The best \(x\) makes the error \(b-Ax\) as short as possible; then the error is perpendicular to every column of \(A\): \(A^T(b-Ax)=0\), the <b>normal equations</b> \(A^TAx=A^Tb\). If the columns are independent, \(A^TA\) is invertible:
\[x=(A^TA)^{-1}A^Tb,\qquad A^+=(A^TA)^{-1}A^T.\]</p>
<p><b>(b) Wide \(A\) (underdetermined).</b> Infinitely many solutions. The shortest one lies in the row space: \(x=A^Tw\). Substitute: \(AA^Tw=b\), so \(w=(AA^T)^{-1}b\) and
\[x=A^T(AA^T)^{-1}b,\qquad A^+=A^T(AA^T)^{-1}.\]
(Your notes state the tall formula. For a wide matrix \(A^TA\) is singular, so the inverse moves to the other side.)</p>
<p><b>(c) A square invertible \(A\)</b>: both formulas give \(A^+=A^{-1}\) (your notes' example \(\begin{bmatrix}1&2\\3&4\end{bmatrix}^+=\begin{bmatrix}-2&1\\1.5&-0.5\end{bmatrix}\)).</p>
<p><b>(d) Shapes.</b> \(A\) is \(m\times n\); \(A^+\) is \(n\times m\), the shape of \(A^T\).</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Decide: tall or wide. Write \(A^T\).</li>
<li>The 2×2 product: \(A^TA\) (columns dotted with columns) or \(AA^T\) (rows dotted with rows). It is symmetric.</li>
<li>Its determinant and adjoint (swap the diagonal, negate the rest), then the inverse.</li>
<li>\(A^+\): multiply the adjoint and \(A^T\) as whole numbers, then divide every entry by the determinant once.</li>
<li>\(x=A^+b\), again with whole numbers first and one division.</li>
<li>Check: tall, \(A^T(b-Ax)\approx0\); wide, \(Ax=b\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Using \((A^TA)^{-1}A^T\) on a wide matrix: \(A^TA\) is then 3×3 or 4×4 and singular.</li>
<li>Writing \(A^TA\) when you mean \(AA^T\): check the size, it must be 2×2.</li>
<li>Expecting \(Ax=b\) exactly in the tall case: least squares only minimises the error.</li></ul>`]
 ],
 practice:"Find the pseudoinverse and x = A⁺b."},
jacobi:{name:"Gauss–Jacobi iteration",short:"Jacobi",n:4,
 intro:"Make each diagonal unknown the subject of its equation, start from a guess x⁽⁰⁾, and compute every new value from the OLD values only. Repeat. The past papers ask for 3 iterations on a 4×4 system.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> \(Ax=b\) (4×4 in the past papers), a starting vector \(x^{(0)}\) and the number of iterations (or a tolerance \(\epsilon\)).</p>
<p><b>Asked:</b> every component of \(x^{(1)},x^{(2)},x^{(3)}\). Past papers: <a href="#/w/H-Q11">H-Q11</a>, <a href="#/w/J-Q8">J-Q8</a>, <a href="#/w/K-Q19">K-Q19</a>. They always use the same off-diagonal entries, \(b=(5000,-3000,4000,2000)\) and \(x^{(0)}=(1,2,3,4)\); only the diagonal changes. The drill's 4×4 uses exactly this template.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a)</b> Equation \(i\) is \(a_{ii}x_i+\sum_{j\ne i}a_{ij}x_j=b_i\). Solve it for \(x_i\):
\[x_i^{(k+1)}=\frac{b_i-\sum_{j\ne i}a_{ij}x_j^{(k)}}{a_{ii}}.\]
Every value on the right is from iteration \(k\).</p>
<p><b>(b) Matrix form</b> (your notes): split \(A=L+D+U\) (strictly lower, diagonal, strictly upper). Then \(Dx=b-(L+U)x\) gives \(x^{(k+1)}=D^{-1}\big[b-(L+U)x^{(k)}\big]\). It is the same formula, row by row.</p>
<p><b>(c) When it converges.</b> If \(A\) is strictly <b>diagonally dominant</b> (in every row, \(|a_{ii}|\gt\sum_{j\ne i}|a_{ij}|\)), Jacobi converges from any start. If a system is not, try reordering the equations so the large entries sit on the diagonal (your notes do this).</p>
<p><b>(d) When to stop.</b> After the number of iterations asked, or when \(\max_i|x_i^{(k+1)}-x_i^{(k)}|\lt\epsilon\).</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Check diagonal dominance, row by row.</li>
<li>Write the iteration formula for each unknown (diagonal unknown as the subject).</li>
<li>Iteration 1: substitute \(x^{(0)}\) into every formula. Truncate each value.</li>
<li>Iteration 2: substitute the values of iteration 1 into every formula. Continue.</li>
<li>Write a table: one column per iteration.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Using a new value inside the same iteration: that is Gauss–Seidel, not Jacobi.</li>
<li>Sign errors: the formula SUBTRACTS \(a_{ij}x_j\); a negative \(a_{ij}\) times a negative \(x_j\) is still a positive product to subtract.</li>
<li>Dividing by the wrong diagonal entry.</li>
<li>Rounding when the question says truncate (or the other way round: the past papers say "rounded").</li></ul>`]
 ],
 practice:"Perform the iterations of the Jacobi method."},
gs:{name:"Gauss–Seidel iteration",short:"Gauss–Seidel",n:4,
 intro:"The same formulas as Jacobi, but each new value is used the moment it is written: x₁ new goes straight into the formula for x₂, and so on. It usually converges about twice as fast.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> \(Ax=b\), \(x^{(0)}\) and the number of iterations. <b>Asked:</b> \(x^{(1)},x^{(2)},x^{(3)}\).</p>
<p>Past papers: <a href="#/w/A-Q11">A-Q11</a>, <a href="#/w/E-GS">E-GS</a>, <a href="#/w/G-GS">G-GS</a>, all 4×4 with \(b=(5000,-3000,4000,2000)\), starting from \(x^{(0)}=0\), "rounded to 4 decimal places". Your notes' example: \(20x+y-2z=17,\ 3x+20y-z=-18,\ 2x-3y+20z=25\) from \((1,1,1)\) reaches \((1,-1,1)\) in 3 iterations.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p>\[x_i^{(k+1)}=\frac{b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j\gt i}a_{ij}x_j^{(k)}}{a_{ii}}.\]
Below the diagonal (\(j\lt i\)) the values are already new; above it they are still old.</p>
<p><b>Matrix form</b> (your notes): \((D+L)x^{(k+1)}=b-Ux^{(k)}\). Solving this lower-triangular system from the top is exactly the formula above.</p>
<p><b>Convergence:</b> diagonal dominance is enough, as for Jacobi. Gauss–Seidel uses better values sooner, so it usually needs fewer iterations.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Check diagonal dominance.</li>
<li>Write the formulas, marking which values are new (\(k+1\)) and which are old (\(k\)).</li>
<li>Iteration 1: \(x_1\) from \(x^{(0)}\); \(x_2\) from the new \(x_1\) and the old \(x_3,x_4\); \(x_3\) from the new \(x_1,x_2\); \(x_4\) from all three new values.</li>
<li>Repeat. Write a table.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Using old values for everything (that is Jacobi).</li>
<li>Using the new value of an unknown that comes LATER in the order: only \(x_j\) with \(j\lt i\) are new.</li>
<li>Not storing the new values: Gauss–Seidel needs each one immediately.</li></ul>`]
 ],
 practice:"Perform the iterations of the Gauss–Seidel method."},
sor:{name:"Successive over-relaxation (SOR)",short:"SOR",n:3,
 intro:"First compute the Gauss–Seidel value, then step past it: xᵢ new = (1 − ω)·xᵢ old + ω·(Gauss–Seidel value). With ω = 1 it is Gauss–Seidel; 1 < ω < 2 over-relaxes to converge faster.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> \(Ax=b\), \(x^{(0)}\), the relaxation factor \(\omega\) and the number of iterations. <b>Asked:</b> the iterates.</p>
<p>Your notes' example: the Gauss–Seidel system above with \(\omega=1.25\) and \(x^{(0)}=(1,1,1)\) gives \(x^{(1)}=(0.8750,\ -1.4766,\ 0.9263)\) (rounded; truncated, the last digits are \(-1.4765\) and \(0.9262\)).</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) Component form.</b>
\[x_i^{(k+1)}=(1-\omega)\,x_i^{(k)}+\omega\,\frac{b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j\gt i}a_{ij}x_j^{(k)}}{a_{ii}}.\]
The fraction is the Gauss–Seidel value. SOR moves from the old value towards it, and with \(\omega\gt1\) past it.</p>
<p><b>(b) Matrix form</b> (your notes): \((D+\omega L)x^{(k+1)}=\big[(1-\omega)D-\omega U\big]x^{(k)}+\omega b\). Solving it row by row from the top gives (a).</p>
<p><b>(c) The factor \(\omega\)</b> must lie in \((0,2)\) for convergence. \(\omega=1\): Gauss–Seidel. \(\omega\lt1\): under-relaxation (slower but steadier). \(1\lt\omega\lt2\): over-relaxation (faster, when \(\omega\) is chosen well).</p>
<p><b>(d) In one expression.</b> Type each new value as one expression, \((1-\omega)x_i^{(k)}+\omega[\dots]\div a_{ii}\), and truncate once. If you write the Gauss–Seidel value down first (truncated) and then blend, the last digit can differ by 1: that is inside the margin.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write the Gauss–Seidel formula for each unknown, then the SOR blend with the given \(\omega\) (so \(1-\omega\) is a fixed number, e.g. \(-0.25\) for \(\omega=1.25\)).</li>
<li>For \(x_1,x_2,\dots\) in order: Gauss–Seidel value (new values below the diagonal), blend, truncate, store.</li>
<li>Repeat for each iteration; table at the end.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Blending with the NEW value instead of the old one: \((1-\omega)\) multiplies \(x_i^{(k)}\).</li>
<li>Using old values below the diagonal: SOR is built on Gauss–Seidel.</li>
<li>Forgetting that \(1-\omega\) is negative when \(\omega\gt1\).</li></ul>`]
 ],
 practice:"Perform the iterations of SOR."},
eig2:{name:"Eigenvalues, eigenvectors and powers (2×2)",short:"Eigen 2×2 and Aⁿ",n:2,
 intro:"Solve det(A − λI) = 0 for λ, then (A − λI)v = 0 for each eigenvector. Put the eigenvectors in X and the eigenvalues in D: A = XDX⁻¹, so Aᵏ = XDᵏX⁻¹ and only the eigenvalues need powering.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a 2×2 matrix (or 3×3, next drill). <b>Asked:</b> the characteristic polynomial, the eigenvalues, an eigenvector for each, and sometimes \(D\), \(X\) and a power \(A^k\).</p>
<p>Your notes' examples: \(\begin{bmatrix}2&1\\1&2\end{bmatrix}\) has \(\lambda=1,3\) with \(v=(-1,1),(1,1)\); \(\begin{bmatrix}4&1\\0&2\end{bmatrix}\) has \(\lambda=2,4\), and \(A^5=XD^5X^{-1}\). Objective questions: <a href="#/topic/eigen">eigen topic</a>.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) Definition.</b> \(Av=\lambda v\) with \(v\ne0\). Rewrite: \((A-\lambda I)v=0\). A nonzero solution exists only when \(A-\lambda I\) is singular: \(\det(A-\lambda I)=0\).</p>
<p><b>(b) 2×2.</b> \(\det\begin{bmatrix}a-\lambda&b\\c&d-\lambda\end{bmatrix}=\lambda^2-(a+d)\lambda+(ad-bc)=\lambda^2-(\text{tr}A)\lambda+|A|\). Solve with the quadratic formula.</p>
<p><b>(c) Checks.</b> \(\lambda_1+\lambda_2=\text{tr}A\) and \(\lambda_1\lambda_2=|A|\) (for any size: sum = trace, product = determinant). So \(A\) is singular exactly when 0 is an eigenvalue. A triangular matrix has its diagonal entries as eigenvalues.</p>
<p><b>(d) Special cases</b> (your notes). A negative discriminant gives complex eigenvalues: \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\) has \(\lambda=\pm i\). A repeated eigenvalue may have only one independent eigenvector, and then \(A\) cannot be diagonalised. A symmetric matrix always has real eigenvalues and perpendicular eigenvectors.</p>
<p><b>(e) Eigenvectors.</b> \(A-\lambda I\) has a zero row after elimination; one unknown is free. Set it to 1 (or any convenient number: every nonzero multiple of an eigenvector is an eigenvector).</p>
<p><b>(f) Diagonalisation.</b> \(X=[v_1\ v_2]\), \(D=\text{diag}(\lambda_1,\lambda_2)\) in the same order. \(AX=XD\), so \(A=XDX^{-1}\) and \(D=X^{-1}AX\). Then \(A^k=XD^kX^{-1}\): the \(X^{-1}X\) pairs in the middle cancel, and \(D^k=\text{diag}(\lambda_1^k,\lambda_2^k)\).</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>\(p(\lambda)=\lambda^2-(\text{tr}A)\lambda+|A|\). Solve; sort ascending. Check sum and product.</li>
<li>For each \(\lambda\): write \(A-\lambda I\), take one row, set the free unknown to 1, solve for the other.</li>
<li>\(X\) (eigenvectors as columns; scale them to whole numbers), \(D\), \(D^k\).</li>
<li>\(X^{-1}=\frac{1}{|X|}\text{adj}X\). \(A^k=(XD^k)\,\text{adj}X\div|X|\).</li>
<li>Check: \(A^2\) by direct multiplication should match \(k=2\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>\(\det(A)-\lambda\) instead of \(\det(A-\lambda I)\): subtract \(\lambda\) on the diagonal only.</li>
<li>Putting the eigenvalues in \(D\) in a different order from the eigenvectors in \(X\).</li>
<li>Computing \(A^k\) as \(XD^kX\) (forgetting the inverse) or as \(X^{-1}D^kX\) (wrong side).</li>
<li>Calling \(v=0\) an eigenvector.</li></ul>`]
 ],
 practice:"Find the eigenvalues and eigenvectors, then a power of A."},
eig3:{name:"Eigenvalues and eigenvectors (3×3)",short:"Eigen 3×3",n:3,
 intro:"Expand det(A − λI) along the row or column with zeros: one linear factor comes out and a 2×2 block is left, giving a quadratic. Then one free unknown per eigenvector.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a 3×3 matrix. <b>Asked:</b> \(p(\lambda)\), the eigenvalues in ascending order, an eigenvector for each.</p>
<p>Your notes' example: \(\begin{bmatrix}4&8&3\\0&-1&0\\0&-2&2\end{bmatrix}\): \(\lambda=-1,2,4\) with \(v=(-3,\tfrac32,1),\ (-\tfrac32,0,1),\ (1,0,0)\). The drill's matrices have a zero pattern like this (a column or row that is zero away from the diagonal), so the cubic factorises by hand.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a)</b> Expand \(\det(A-\lambda I)\) along a column that is zero below (or above) the diagonal: only the diagonal term survives, \((a_{kk}-\lambda)\times\) the 2×2 determinant left. Then
\[p(\lambda)=(a_{kk}-\lambda)\big[\lambda^2-(\text{tr }B)\lambda+|B|\big],\]
where \(B\) is the remaining 2×2 block.</p>
<p><b>(b) General 3×3</b>: \(p(\lambda)=-\lambda^3+(\text{tr}A)\lambda^2-(M_{11}+M_{22}+M_{33})\lambda+|A|\). Without a zero pattern you would look for a whole-number root among the divisors of \(|A|\), then divide.</p>
<p><b>(c) Eigenvectors.</b> Row reduce \(A-\lambda I\) (a zero row appears), set the free unknown to 1 and read off the others.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write \(A-\lambda I\). Find the column or row with two zeros. Expand along it.</li>
<li>Roots: the linear factor's, and the quadratic's by the formula. Sort; check sum = trace and product = \(|A|\).</li>
<li>For each \(\lambda\): \(A-\lambda I\), reduce, free unknown = 1, solve.</li>
<li>Check one: \(Av=\lambda v\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Expanding along a row without zeros and getting lost in the cubic.</li>
<li>For \(\lambda\) equal to a diagonal entry in a zero column, the eigenvector is often a unit vector like \((1,0,0)\): do not miss it.</li>
<li>Giving an eigenvector with all components 0.</li></ul>`]
 ],
 practice:"Find the eigenvalues (ascending) and an eigenvector for each, taking the free unknown as 1."},
eig4:{name:"The past papers' 4×4 eigenvalue question",short:"Eigen 4×4 (past papers)",n:4,
 intro:"Column 1 is zero below a₁₁ and row 4 is zero before a₄₄, so det(A − λI) = (a₁₁ − λ)(a₄₄ − λ)·[2×2 block]. Eigenvalues in ascending order, then each eigenvector with the component shown as 10 fixed at 10.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a 4×4 matrix like <a href="#/w/A-Q22">A-Q22</a>: \(\begin{bmatrix}-1&-13&-2&14\\0&2&-4&-10\\0&15&18&18\\0&0&0&3\end{bmatrix}\), and four vector patterns such as \(V_1=(10,p,q,r)\), \(V_2=(s,t,10,u)\), \(V_3=(v,w,10,x)\), \(V_4=(y,z_1,10,z_2)\).</p>
<p><b>Asked:</b> \(\lambda_1\le\lambda_2\le\lambda_3\le\lambda_4\), and the unknown components \(p,\dots,z_2\) (4 d.p.). The paper says to "choose an appropriate arbitrary constant": that means scale each eigenvector so the component shown as 10 is 10. The past papers have seven different versions of this question (some repeated in several papers), and the site solves and checks all seven.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) The characteristic polynomial.</b> Expand \(\det(A-\lambda I)\) along column 1 (only \(a_{11}-\lambda\) is nonzero), then the 3×3 left along its last row (only \(a_{44}-\lambda\)):
\[p(\lambda)=(a_{11}-\lambda)(a_{44}-\lambda)\big[\lambda^2-(a_{22}+a_{33})\lambda+(a_{22}a_{33}-a_{23}a_{32})\big].\]
Two eigenvalues you can read off; two from the quadratic.</p>
<p><b>(b) The eigenvectors, quickly.</b> Write \((A-\lambda I)v=0\) as four equations and use the zeros:</p><ul>
<li>\(\lambda=a_{11}\): \(v=(1,0,0,0)\), so \((10,0,0,0)\) when the first component is 10.</li>
<li>\(\lambda\) from the block: row 4 says \((a_{44}-\lambda)x_4=0\), so \(x_4=0\). Row 3 (or 2) gives the ratio \(x_2:x_3\). Row 1 gives \(x_1=-(a_{12}x_2+a_{13}x_3)/(a_{11}-\lambda)\).</li>
<li>\(\lambda=a_{44}\): \(x_4\) is free. Rows 2 and 3 are a 2×2 system for \(x_2,x_3\); row 1 gives \(x_1\).</li></ul>
<p><b>(c) Scaling.</b> Solve with the free unknown = 1, then multiply the whole vector by \(10\div\)(the component that must be 10). Work with fractions until the end, then truncate each component once.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>\(p(\lambda)\) as in (a). The four eigenvalues; sort ascending; check the sum = trace.</li>
<li>For each eigenvalue, in that order: the eigenvector with a free unknown = 1, as fractions.</li>
<li>Scale so the marked component is 10. Write the other components to 4 d.p. (truncated).</li>
<li>Check one: \(AV=\lambda V\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Matching the vector patterns to the eigenvalues out of order: \(V_1\) goes with the SMALLEST \(\lambda\).</li>
<li>Scaling by the wrong component: the pattern shows which position is 10.</li>
<li>Truncating halfway and multiplying by 10 afterwards: the error is multiplied too. Keep fractions.</li></ul>`]
 ],
 practice:"Find the eigenvalues in ascending order and the unknown eigenvector components."}
},
checklist:{
 intro:"The same idea as the midsem checklist, for everything after the midsem and a review of the methods before it. Each stage is a test on numbers you have never seen; passing it opens the next.",
 parts:{e1:"Determinants and inverses",e2:"Iterative methods",e3:"Eigenvalues and eigenvectors",e4:"Whole-course review: the midsem methods"},
 stages:[
{id:"e-det3",q:"e1",kind:"det",n:3,title:"Determinant of a 3×3 by cofactors",
 focus:String.raw`Three 2×2 minors, the chessboard signs (+ − +), then \(|A|=a_{11}C_{11}+a_{12}C_{12}+a_{13}C_{13}\). Check with the diagonal rule.`,
 learn:[["#/drill/det","Lesson: determinants"]]},
{id:"e-det4",q:"e1",kind:"det",n:4,title:"Determinant of a 4×4 by cofactors",
 focus:String.raw`Four 3×3 minors, each expanded along its own first row. The signs along row 1 are + − + −. Zeros in row 1 save you a whole minor.`,
 learn:[["#/drill/det","Lesson: determinants"]]},
{id:"e-cr3",q:"e1",kind:"cramer",n:3,title:"Cramer's rule, 3×3",
 focus:String.raw`Four determinants: \(|A|\), then \(|A_1|,|A_2|,|A_3|\) with column \(i\) replaced by \(b\). One division each.`,
 learn:[["#/drill/cramer","Lesson: Cramer's rule"]]},
{id:"e-inv3",q:"e1",kind:"inverse",n:3,title:"Inverse by the adjoint, 3×3, then x = A⁻¹b",
 focus:String.raw`Nine cofactors, then TRANSPOSE to get \(\text{adj}A\). \(A^{-1}=\text{adj}A\div|A|\). For \(x\), use the adjoint's whole numbers and divide once.`,
 learn:[["#/drill/inverse","Lesson: the adjoint inverse"]]},
{id:"e-pt",q:"e1",kind:"pinv",n:3,piv:true,title:"Pseudoinverse of a tall matrix: least squares",
 focus:String.raw`\(A^TA\) (2×2), its inverse, \(A^+=(A^TA)^{-1}A^T\), \(x=A^+b\). Multiply whole numbers first, divide once.`,
 learn:[["#/drill/pinv","Lesson: the pseudoinverse"]]},
{id:"e-pw",q:"e1",kind:"pinv",n:3,piv:false,title:"Pseudoinverse of a wide matrix: minimum norm",
 focus:String.raw`Now \(AA^T\) is the 2×2 you invert: \(A^+=A^T(AA^T)^{-1}\). The answer solves \(Ax=b\) exactly.`,
 learn:[["#/drill/pinv","Lesson: the pseudoinverse"]]},
{id:"e-j3",q:"e2",kind:"jacobi",n:3,title:"Jacobi, 3×3 (warm-up)",
 focus:String.raw`Every new value uses only the previous iteration's values. Three iterations.`,
 learn:[["#/drill/jacobi","Lesson: Jacobi"]]},
{id:"e-j4",q:"e2",kind:"jacobi",n:4,title:"Jacobi, 4×4: the past-paper template",
 focus:String.raw`\(b=(5000,-3000,4000,2000)\), \(x^{(0)}=(1,2,3,4)\), the papers' off-diagonal entries. Twelve values.`,
 learn:[["#/drill/jacobi","Lesson: Jacobi"],["#/w/H-Q11","Past paper H-Q11"]]},
{id:"e-gs4",q:"e2",kind:"gs",n:4,title:"Gauss–Seidel, 4×4: the past-paper template",
 focus:String.raw`From \(x^{(0)}=0\). Use each new value at once: \(x_2\) uses the new \(x_1\), \(x_4\) uses the new \(x_1,x_2,x_3\).`,
 learn:[["#/drill/gs","Lesson: Gauss–Seidel"],["#/w/A-Q11","Past paper A-Q11"]]},
{id:"e-sor3",q:"e2",kind:"sor",n:3,title:"SOR, 3×3",
 focus:String.raw`The Gauss–Seidel value, then \((1-\omega)x_{\text{old}}+\omega\cdot\text{(GS value)}\), in one expression.`,
 learn:[["#/drill/sor","Lesson: SOR"]]},
{id:"e-eig2",q:"e3",kind:"eig2",n:2,title:"Eigen 2×2, diagonalisation and Aᵏ",
 focus:String.raw`\(\lambda^2-(\text{tr}A)\lambda+|A|=0\), eigenvectors with the free unknown 1, then \(A^k=XD^kX^{-1}\) in whole numbers.`,
 learn:[["#/drill/eig2","Lesson: eigen 2×2"]]},
{id:"e-eig3",q:"e3",kind:"eig3",n:3,title:"Eigen 3×3",
 focus:String.raw`Expand \(\det(A-\lambda I)\) along the column or row with zeros: a linear factor and a quadratic.`,
 learn:[["#/drill/eig3","Lesson: eigen 3×3"]]},
{id:"e-eig4",q:"e3",kind:"eig4",n:4,title:"The past papers' 4×4 eigen question",
 focus:String.raw`\((a_{11}-\lambda)(a_{44}-\lambda)\times\)(2×2 block). Ascending eigenvalues; each eigenvector scaled so the marked component is 10.`,
 learn:[["#/drill/eig4","Lesson: eigen 4×4"],["#/w/A-Q22","Past paper A-Q22"]]},
{id:"e-lu4",q:"e4",kind:"lu",n:4,piv:true,title:"Review: LU with partial pivoting (PA = LU), 4×4",
 focus:String.raw`m values, the l values after the interchanges, then \(Lz=Pb\) and \(Ux=z\).`,
 learn:[["#/drill/lu","Lesson: LU decomposition"]]},
{id:"e-cr4",q:"e4",kind:"crout",n:4,title:"Review: Crout, 4×4",
 focus:String.raw`Column \(k\) of \(L\), then row \(k\) of \(U\) (ones on the diagonal of \(U\)).`,
 learn:[["#/drill/crout","Lesson: Crout"]]},
{id:"e-ch4",q:"e4",kind:"cholesky",n:4,title:"Review: Cholesky, 4×4",
 focus:String.raw`\(A=H^TH\): square roots on the diagonal, truncated too.`,
 learn:[["#/drill/cholesky","Lesson: Cholesky"]]},
{id:"e-qr3",q:"e4",kind:"qr",n:3,title:"Review: Gram–Schmidt QR, 3×3",
 focus:String.raw`Orthonormal columns \(e_1,e_2,e_3\), the \(r\) values, \(z=Q^Tb\), \(Rx=z\).`,
 learn:[["#/drill/qr","Lesson: Gram–Schmidt QR"]]}
 ]}
};
