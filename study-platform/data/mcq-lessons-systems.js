// MCQ lessons, topic "systems" (Batch 3). Format: see mcq-lessons-lu.js.
LESSON(34,{concept:"Elementary row operations preserve the solution set.",
 asked:"Which of the listed things do elementary row operations NOT do?",
 terms:String.raw`<b>Elementary row operations</b>: (1) swap two rows, (2) multiply a row by a non-zero constant, (3) add a multiple of one row to another. <b>Equivalent systems</b>: systems with exactly the same solutions.`,
 prereq:["The augmented matrix [A | b].","Solving a 2×2 system by elimination."],
 idea:String.raw`<p>Every row operation can be undone:</p><ul><li>swap the rows back</li><li>multiply by \(1/k\)</li><li>subtract the multiple again</li></ul><p>So any solution of the old system also solves the new one, and vice versa. <b>The solution set never changes.</b> That is why Gaussian elimination works: it changes how the system <i>looks</i> (towards echelon form) without changing its answer.</p>
<p>Example:
\[\begin{aligned}x+y&=3\\2x-y&=0\end{aligned}\;\xrightarrow{R_2-2R_1}\;\begin{aligned}x+y&=3\\-3y&=-6\end{aligned}\]
Both systems have the solution \(x=1,\;y=2\).</p>`,
 steps:["Read the NOT: find the one thing row operations never do.","They do simplify the system and they do produce equivalent systems; changing the matrix's appearance is their purpose.","What they never change is the solution set."],
 match:"Change the solution set",
 wrong:{"Help in simplifying":"They DO simplify the system: that is their whole purpose in elimination.","Produce systems that are equivalent":"They DO produce equivalent systems (systems with the same solutions).","Change the basic form":"They DO change how the matrix looks: elimination turns A into echelon form. The property they preserve is the solution set, which is what the question is after.","None":"“Change the solution set” is the one thing they do not do."},
 tip:"Watch for the NOT in the stem. The same fact is also asked positively: “row operations produce equivalent systems” is true.",
 practice:{q:"Applying R₂ → R₂ − 3R₁ to x + 2y = 5, 3x + 4y = 11 gives:",o:["x + 2y = 5, −2y = −4 (still x = 1, y = 2)","x + 2y = 5, −2y = 26","x + 2y = 5, 2y = −4","A system with a different solution","None"],a:"a",hint:"Subtract 3 × (x + 2y = 5) from the second equation, including the right-hand side.",sol:"(3x − 3x) + (4y − 6y) = 11 − 15, so −2y = −4 and y = 2. Then x = 5 − 4 = 1. The original system has the same solution, because row operations preserve it."}});

LESSON(65,{concept:"The three elementary row operations.",
 asked:"Which listed operation is NOT one of the elementary row operations?",
 prereq:["The three elementary row operations.","Equivalent systems."],
 idea:String.raw`<p>There are exactly three elementary row operations, and each one is reversible and linear:</p><ol><li><b>Swap</b>: \(R_i\leftrightarrow R_j\)</li><li><b>Scale</b>: \(R_i\to kR_i\), with \(k\neq0\)</li><li><b>Replace</b>: \(R_i\to R_i+cR_j\)</li></ol>
<p>Squaring the entries is not linear and destroys the solutions. Example: \(x+y=3,\;x-y=-1\) has the solution \((1,2)\). Squaring every entry of row 2 gives \(x+y=1\), which contradicts row 1, so the new system has no solution at all.</p>`,
 steps:["List the three allowed operations: swap, scale by a non-zero constant, add a multiple of another row.","Swapping, scaling and adding a multiple all appear in the options, so they are elementary.","Squaring every element is not on the list: it is the answer."],
 match:"Squaring every element",
 wrong:{"Swapping":"Swapping two rows is elementary operation type 1.","non-zero scalar":"Multiplying a row by a non-zero constant is type 2.","Adding a multiple":"Adding a multiple of one row to another is type 3, the workhorse of elimination.","None":"Squaring is not an elementary operation, so a listed option fits."},
 tip:"Memorise SWAP, SCALE (by non-zero), REPLACE (add a multiple). Anything else (squaring, adding a constant to every entry, multiplying by 0) is not allowed.",
 practice:{q:"Which of these is an elementary row operation?",o:["R₃ → R₃ + 4R₁","R₂ → 0·R₂","R₁ → R₁ + 5 (add 5 to every entry)","R₂ → R₂² (square every entry)","None"],a:"a",hint:"Scaling is allowed only by a NON-zero constant.",sol:"R₃ + 4R₁ adds a multiple of another row (type 3). Multiplying by 0 wipes out an equation, and adding a constant or squaring changes the solutions."}});

LESSON(78,{concept:"Why LU decomposition beats repeated Gaussian elimination.",
 asked:"Compared with LU decomposition, what is the main disadvantage of Gaussian elimination?",
 prereq:["Gaussian elimination on [A | b].","LU decomposition: forward substitution Ly = b, then back substitution Ux = y."],
 idea:String.raw`<p>Gaussian elimination works on \([A\,|\,b]\). The expensive part, eliminating \(A\) (about \(\tfrac{n^3}{3}\) operations), is mixed with \(b\). A new right-hand side means starting again from scratch.</p>
<p>LU does the expensive part once: \(A=LU\). Each new \(b\) then needs only the two substitutions \(Ly=b\) and \(Ux=y\), about \(n^2\) operations each.</p>
<p>For \(n=1000\): elimination costs about \(3.3\times10^8\) operations, while each extra solve with LU costs about \(2\times10^6\).</p>`,
 steps:["Elimination changes A and b together.","A new b therefore means redoing all of the elimination.","LU keeps L and U and reuses them, so Gaussian elimination's disadvantage is that it must be repeated for each new right-hand side."],
 match:"repeated entirely for each new right-hand side",
 wrong:{"more storage":"Both need about the same storage; LU can even overwrite A with L and U.","less accurate":"LU is Gaussian elimination written in matrix form: same arithmetic, same rounding behaviour.","only works for symmetric":"Gaussian elimination works for any non-singular matrix (with pivoting). Cholesky is the method that needs symmetry.","None":"The repeated-elimination option is correct."},
 tip:"Key phrase: “several right-hand sides with the same A” ⇒ LU. The same reason appears as the ADVANTAGE of LU in other questions.",
 practice:{q:"You must solve Ax = b for 50 different vectors b, all with the same 100×100 matrix A. The most efficient approach is:",o:["Factor A = LU once, then do forward and back substitution 50 times","Run Gaussian elimination 50 times","Compute det A 50 times","Use Cramer's rule for each b","None"],a:"a",hint:"Which part of the work depends only on A?",sol:"The factorisation depends only on A, so do it once (≈ n³/3). Each b then costs only two triangular solves (≈ n² each)."}});

LESSON(79,{concept:"Gauss–Jordan versus Gaussian elimination.",
 asked:"How does the Gauss–Jordan method differ from Gaussian elimination?",
 terms:String.raw`<b>Row echelon form (REF)</b>: zeros below each pivot; the pivots step to the right going down. <b>Reduced row echelon form (RREF)</b>: REF, plus every pivot equals 1 and is the only non-zero entry in its column.`,
 prereq:["Gaussian elimination and back substitution."],
 idea:String.raw`<p>The two methods stop at different forms:</p><ul><li><b>Gaussian elimination</b> clears below the pivots to reach REF, then uses back substitution.</li><li><b>Gauss–Jordan</b> also clears <b>above</b> the pivots and scales them to 1, reaching RREF \([I\,|\,x]\). The solution is read off directly.</li></ul>
<p>Example: \(x+y=3,\;2x-y=0\):
\[\text{REF: }\left[\begin{array}{cc|c}1&1&3\\0&-3&-6\end{array}\right]\qquad\text{RREF: }\left[\begin{array}{cc|c}1&0&1\\0&1&2\end{array}\right]\]
Gauss–Jordan does <b>more</b> arithmetic (about \(n^3/2\) against \(n^3/3\)). It is mainly used to compute inverses: \([A\,|\,I]\to[I\,|\,A^{-1}]\).</p>`,
 steps:["Gaussian elimination stops at row echelon form and back-substitutes.","Gauss–Jordan continues: pivots become 1, and the entries above the pivots become 0.","So Gauss–Jordan reduces the matrix to reduced row echelon form."],
 match:"reduced row echelon form",
 wrong:{"more memory but fewer operations":"It is the other way round: Gauss–Jordan needs about the same memory and MORE operations (about n³/2 against n³/3).","Only works for square":"Gauss–Jordan reduces any m×n matrix to RREF.","Cannot handle singular":"It handles them fine: a zero row in the RREF reveals a singular matrix (no solution or infinitely many).","None":"The RREF option is correct."},
 tip:"Gaussian elimination → REF + back substitution. Gauss–Jordan → RREF (pivots 1, zeros above and below), with no back substitution.",
 practice:{q:"Which matrix is in reduced row echelon form?",o:["[[1, 0, 4], [0, 1, −2]]","[[1, 3, 4], [0, 1, −2]]","[[2, 0, 4], [0, 1, −2]]","[[0, 1, −2], [1, 0, 4]]","None"],a:"a",hint:"Check three things: pivots equal to 1, zeros above the pivots, pivots stepping to the right.",sol:"(a) meets all three conditions. (b) has a 3 above the second pivot, (c) has a pivot of 2, and (d) has its pivots out of order."}});

LESSON(83,{concept:"When Gaussian elimination breaks down.",
 asked:"Under what condition may Gaussian elimination fail?",
 prereq:["Multipliers m = aᵢₖ / aₖₖ in elimination.","Rounding to a fixed number of digits."],
 idea:String.raw`<p>Each multiplier \(m_{ik}=a_{ik}/a_{kk}\) <b>divides by the pivot</b>:</p><ul><li><b>Zero pivot</b>: division by zero, so elimination cannot proceed.</li><li><b>Tiny pivot</b>: huge multipliers that magnify rounding errors.</li></ul>
<p>Example with 3-significant-digit arithmetic: \(0.0001x+y=1,\;x+y=2\) (exact solution \(x\approx1.0001,\;y\approx0.9999\)).</p><ul><li><b>Without pivoting</b>: \(m=10000\), so \(-9999y=-9998\), which rounds to \(y=1.00\). Then \(0.0001x=0\) gives \(x=0\). Wrong.</li><li><b>With a row swap first</b>: \(m=0.0001\), so \(0.9999y=0.9998\), giving \(y=1.00\) and \(x=1.00\). Correct.</li></ul>`,
 steps:["Elimination divides by each pivot.","A zero pivot makes this impossible, and a tiny pivot makes it numerically unstable.","So it may fail when a pivot is zero or very close to zero."],
 match:"pivot element is zero",
 wrong:{"symmetric":"Symmetry is harmless; Cholesky even exploits it.","extremely large in magnitude":"Size alone is not a problem: scaling a whole equation changes nothing. What matters is a pivot that is small RELATIVE to the entries below it.","diagonal with all non-zero":"A diagonal matrix with a non-zero diagonal is the easiest case of all: xᵢ = bᵢ / aᵢᵢ.","None":"The zero-pivot option is correct."},
 tip:"The cure is partial pivoting: before eliminating column k, swap up the row with the largest |entry| in that column. That is exactly the P in the PLU exam question.",
 practice:{q:"Gaussian elimination on x₂ + x₃ = 3, x₁ + 2x₂ + x₃ = 4, 2x₁ + x₂ + 3x₃ = 7, taken in this order, cannot start because:",o:["The first pivot a₁₁ is 0, so a row swap is needed","The matrix is symmetric","The system has no solution","The entries are too large","None"],a:"a",hint:"Look at the coefficient of x₁ in the first equation.",sol:"a₁₁ = 0, so the multipliers a₂₁/a₁₁ cannot be formed. Swap R₁ with R₃ (the largest |entry| in column 1 is 2) and continue. det A = −4 ≠ 0, so the system does have a unique solution."}});

LESSON(88,{concept:"Classifying a system by its number of solutions.",
 asked:"What is a system with infinitely many solutions called?",
 terms:String.raw`<b>Consistent</b>: at least one solution. <b>Inconsistent</b>: no solution. <b>Independent</b>: exactly one solution. <b>Dependent</b>: infinitely many solutions (some equations add no new information).`,
 prereq:["Solving small systems by elimination."],
 idea:String.raw`<p>A linear system has <b>0, 1 or infinitely many</b> solutions:</p><ul><li>\(x+y=2,\;x-y=0\): unique solution \((1,1)\). Consistent and <b>independent</b>.</li><li>\(x+y=2,\;2x+2y=4\): the second equation is twice the first, so there are infinitely many solutions \((t,\,2-t)\). Consistent and <b>dependent</b>.</li><li>\(x+y=2,\;x+y=3\): contradictory, so <b>inconsistent</b>.</li></ul>`,
 steps:["Infinitely many solutions means there is at least one, so the system is consistent.","The solutions are not unique because some equation repeats information, so it is dependent.","Answer: consistent and dependent."],
 match:"Consistent and dependent",
 wrong:{"Inconsistent":"Inconsistent means NO solution, but here there are infinitely many.","Consistent and independent":"Independent means exactly one solution.","Homogeneous only if":"Being homogeneous (b = 0) is a separate property; it does not describe the number of solutions.","None":"“Consistent and dependent” is correct."},
 tip:"A linear system never has exactly 2 solutions: if it has two, it has infinitely many (every point on the line through them).",
 practice:{q:"The system x − 2y = 1, 3x − 6y = 3 is:",o:["Consistent and dependent","Consistent and independent","Inconsistent","Has exactly two solutions","None"],a:"a",hint:"Compare the second equation with 3 × the first.",sol:"3 × (x − 2y = 1) is exactly the second equation, so only one condition remains: infinitely many solutions (x = 1 + 2t, y = t). The system is consistent and dependent."}});

LESSON(108,{concept:"Overdetermined, underdetermined and square systems.",
 asked:"What is a system with more equations than unknowns called?",
 prereq:["Counting equations (m) and unknowns (n)."],
 idea:String.raw`<p>Compare the number of equations \(m\) with the number of unknowns \(n\):</p><ul><li>\(m>n\): <b>overdetermined</b>. There are too many conditions, so there is usually no exact solution, and we solve by least squares (QR / pseudo-inverse).</li><li>\(m\lt n\): <b>underdetermined</b>. If it is consistent, it has infinitely many solutions.</li><li>\(m=n\): <b>square</b>.</li></ul>
<p>Example: fitting a straight line \(y=c_0+c_1t\) through 3 data points gives 3 equations in 2 unknowns, an overdetermined system.</p>`,
 steps:["Count: more equations than unknowns.","Too many conditions means the system is over-determined.","Answer: overdetermined system."],
 match:"Overdetermined system",
 wrong:{"Homogeneous system":"Homogeneous means all right-hand sides are 0. It says nothing about how many equations there are.","Square system":"Square means as many equations as unknowns.","Underdetermined system":"Underdetermined means FEWER equations than unknowns.","None":"Overdetermined is correct."},
 tip:"OVER-determined = too many conditions (equations). This links to the QR and pseudo-inverse questions: least squares is how overdetermined systems are solved.",
 practice:{q:"The system x + y = 2, x − y = 0, 2x + y = 4 is:",o:["Overdetermined (3 equations, 2 unknowns)","Underdetermined","Square","Homogeneous","None"],a:"a",hint:"Count the equations and the unknowns.",sol:"3 equations > 2 unknowns, so it is overdetermined. The first two give x = y = 1, but then 2x + y = 3 ≠ 4, so there is no exact solution, which is typical for overdetermined systems."}});

LESSON(109,{concept:"The trivial solution of a homogeneous system.",
 asked:"What is the trivial solution of a homogeneous system Ax = 0?",
 prereq:["Homogeneous systems Ax = 0."],
 idea:String.raw`<p>\(A\cdot0=0\) for every matrix, so \(x=0\) always solves \(Ax=0\). This obvious solution is called the <b>trivial solution</b>. Any other solution is <b>non-trivial</b>; for a square \(A\), non-trivial solutions exist exactly when \(\det A=0\).</p>
<p>Example: \(x+2y=0,\;3x+4y=0\) has \(\det=4-6=-2\neq0\), so only the trivial solution \((0,0)\).</p>`,
 steps:["Substituting x = 0 into Ax = 0 always works.","“Trivial” means this obvious solution.","So it is the solution where all variables are zero."],
 match:"all variables are equal to zero",
 wrong:{"largest numerical values":"“Trivial” means obvious, not large: the obvious solution is all zeros.","Any non-zero solution":"A non-zero solution is called a NON-trivial solution.","unique solution when the system is consistent":"The zero solution is unique only when det A ≠ 0, and “trivial” refers to it being zero, not to uniqueness.","None":"The all-zero option is correct."},
 tip:"Homogeneous systems are ALWAYS consistent because of the trivial solution. The real question is whether non-trivial solutions exist, which happens when det A = 0.",
 practice:{q:"The system x + 2y = 0, 2x + 4y = 0 has:",o:["Infinitely many solutions, including non-trivial ones such as (2, −1)","Only the trivial solution","No solution","Exactly one non-zero solution","None"],a:"a",hint:"Compute the determinant.",sol:"det = 1·4 − 2·2 = 0, so non-trivial solutions exist. Check (2, −1): 2 − 2 = 0 and 4 − 4 = 0. Every multiple t(2, −1) works too."}});

LESSON(112,{concept:"How the augmented matrix is formed.",
 asked:"How is the augmented matrix of Ax = b formed?",
 prereq:["Coefficient matrix A and constant vector b."],
 idea:String.raw`<p>Write the constants \(b\) as an extra last column next to \(A\): \([A\,|\,b]\). Example:
\[\begin{aligned}2x+y&=5\\x-3y&=-1\end{aligned}\quad\longrightarrow\quad\left[\begin{array}{cc|c}2&1&5\\1&-3&-1\end{array}\right]\]
Row operations then act on whole rows of \([A\,|\,b]\), so both sides of each equation change together.</p>`,
 steps:["Take the coefficient matrix A.","Put the constant vector b next to it as one more column.","The result [A | b] is the augmented matrix."],
 match:"Appending the constant vector",
 wrong:{"transpose":"Transposing swaps the rows and columns of A; b is not involved at all.","inverse":"No inverse is needed (and it may not even exist).","multiplication of the coefficient matrix":"Nothing is multiplied: A and b are just placed side by side.","None":"The appending option is correct."},
 tip:"With n unknowns the augmented matrix has n + 1 columns. The bar before the last column reminds you that it holds the constants.",
 practice:{q:"The augmented matrix of 3x − z = 4, x + 2y + z = 0, y − 5z = 7 is:",o:["[[3, 0, −1 | 4], [1, 2, 1 | 0], [0, 1, −5 | 7]]","[[3, −1 | 4], [1, 2, 1 | 0], [1, −5 | 7]]","[[3, 1, 0], [0, 2, 1], [−1, 1, −5]]","[[4, 0, 7]]","None"],a:"a",hint:"A missing variable has coefficient 0, and every row needs one entry per variable.",sol:"Write the columns in the order x, y, z, then the constants. Equation 1 has no y (0) and equation 3 has no x (0): [[3, 0, −1 | 4], [1, 2, 1 | 0], [0, 1, −5 | 7]]."}});

LESSON(134,{concept:"The augmented matrix, when the correct description is missing.",
 asked:"How is an augmented matrix constructed? (Check whether the correct construction is listed.)",
 prereq:["The augmented matrix [A | b] (see the question on page 112)."],
 idea:String.raw`<p>The augmented matrix is \([A\,|\,b]\): the constant vector \(b\) appended as an extra column. None of the options says this. They describe transposing, inverting, multiplying, or even <i>removing</i> \(b\). So the answer is <b>None</b>.</p>`,
 steps:["Recall the construction: append b as an extra column to A.","Check every option: transpose, inverse, removing b, multiplying matrices.","None of them describes appending b, so choose None."],
 match:"None",
 answerNote:"The source has no official key for these pages. The answer follows from the definition and is consistent with page 112, where the correct option IS listed.",
 wrong:{"transpose":"Transposing swaps the rows and columns of A; it does not bring in b.","inverse":"No inverse is involved in forming [A | b].","removing the constant vector":"This is the opposite: the augmented matrix ADDS the constant vector b to A.","multiplying two matrices":"Nothing is multiplied; A and b are placed side by side."},
 tip:"If the answer you expect (“appending b as an extra column”) is missing, choose None. Do not be tempted by “removing the constant vector”, which is its opposite.",
 practice:{q:"For 4x − y = 9 and x + 6y = −2, how many columns does the augmented matrix have?",o:["3","2","4","6","None"],a:"a",hint:"One column per unknown, plus one for the constants.",sol:"[[4, −1 | 9], [1, 6 | −2]]: 2 columns for x and y, plus 1 for the constants, so 3 columns."}});

LESSON(164,{concept:"Row-equivalent matrices.",
 asked:"When are two matrices called row-equivalent?",
 prereq:["Elementary row operations."],
 idea:String.raw`<p>\(A\) and \(B\) are <b>row-equivalent</b> if \(B\) can be obtained from \(A\) by a finite sequence of elementary row operations. Row operations are reversible, so then \(A\) can also be obtained from \(B\). Row-equivalent augmented matrices represent equivalent systems, with the same solutions.</p>
<p>Example:
\[\begin{bmatrix}1&2\\3&4\end{bmatrix}\xrightarrow{R_2-3R_1}\begin{bmatrix}1&2\\0&-2\end{bmatrix}\]
\[\xrightarrow{-\frac12R_2,\;R_1-2R_2}\begin{bmatrix}1&0\\0&1\end{bmatrix}\]
All three matrices are row-equivalent, even though their entries differ.</p>`,
 steps:["Row-equivalence is defined through elementary row operations.","Two matrices qualify if one can be turned into the other by such operations.","That is the definition given in the correct option."],
 match:"One matrix can be obtained from the other",
 wrong:{"No matrix can be obtained":"That describes matrices that are NOT row-equivalent.","exactly identical":"Identical matrices are row-equivalent (using no operations), but row-equivalent matrices are usually different, e.g. A and its echelon form.","symmetric":"Symmetry is irrelevant: [[1, 2], [3, 4]] is not symmetric, yet it is row-equivalent to I.","None":"The row-operations option is correct."},
 tip:"Every invertible n×n matrix is row-equivalent to I. Gauss–Jordan uses this to find A⁻¹.",
 practice:{q:"Are A = [[1, 2], [2, 5]] and B = [[1, 2], [0, 1]] row-equivalent?",o:["Yes: R₂ → R₂ − 2R₁ turns A into B","No: they have different entries","No: A is symmetric and B is not","Only if det A = 0","None"],a:"a",hint:"Try to create the 0 in position (2,1) of A.",sol:"R₂ − 2R₁ = [2 − 2, 5 − 4] = [0, 1], so one row operation turns A into B: they are row-equivalent."}});

LESSON(203,{concept:"What pivoting is, when its description is missing.",
 asked:"What does pivoting involve in Gaussian elimination? (Check whether the correct description is listed.)",
 terms:String.raw`<b>Partial pivoting</b>: in column \(k\), swap up the row whose entry has the largest absolute value. <b>Complete pivoting</b>: swap rows <i>and</i> columns to bring the largest remaining entry to the pivot position.`,
 prereq:["Pivots and multipliers in elimination (see page 83).","Row swaps."],
 idea:String.raw`<p>Pivoting means <b>interchanging rows</b> (and, in complete pivoting, also columns) so that the pivot is non-zero and as large as possible. This avoids division by zero and limits rounding errors. None of the options describes interchanging rows, so the answer is <b>None</b>.</p>
<p>Example: \(\begin{bmatrix}1&4\\-5&1\end{bmatrix}\). Column 1 has \(|-5|>|1|\), so partial pivoting swaps \(R_1\leftrightarrow R_2\) before eliminating.</p>`,
 steps:["Pivoting = swapping rows (partial) or rows and columns (complete) to get a good pivot.","Check the options: removing zeros, scaling rows, making det zero, swapping columns ONLY.","None describes row interchange, so the answer is None."],
 match:"None",
 answerNote:"There is no official key for this page. The standard description (interchanging rows to bring a large non-zero entry into the pivot position) is not listed. This follows the quiz pattern in which None becomes correct when the standard phrase is removed.",
 wrong:{"Removing zero entries":"Pivoting MOVES a row so that a zero is not used as the pivot. It does not remove zeros; creating zeros below the pivot is the job of elimination.","Scaling rows":"Scaling multiplies a row by a constant; it does not choose the pivot. (Scaled partial pivoting uses scale factors only to compare candidates, and then still swaps rows.)","Making determinant zero":"A row swap only changes the sign of the determinant. A zero determinant would mean a singular matrix, the opposite of the aim.","Swapping columns only":"Partial pivoting swaps ROWS, and complete pivoting swaps rows AND columns. No standard method swaps columns only."},
 tip:"Partial pivoting in the PLU question: in column k, look at rows k to n, pick the largest |entry|, swap it up and record the swap in P.",
 practice:{q:"With partial pivoting, which row becomes the first pivot row of A = [[1, 4, 2], [−5, 1, 0], [3, 2, 7]]?",o:["Row 2 (|−5| is the largest in column 1)","Row 1","Row 3","No swap: pivoting only applies to zero pivots","None"],a:"a",hint:"Compare |1|, |−5| and |3|.",sol:"|−5| = 5 is the largest absolute value in column 1, so R₁ ↔ R₂. Partial pivoting is used even when the current pivot is non-zero, to keep multipliers at most 1 in size."}});

LESSON(211,{concept:"A unique solution means an invertible coefficient matrix.",
 asked:"If a (square) system Ax = b has a unique solution, what must be true of A?",
 prereq:["Determinant and inverse of a square matrix."],
 idea:String.raw`<p>For a square system:
\[\begin{aligned}\text{unique solution}&\iff\det A\neq0\\&\iff A\text{ is invertible}\end{aligned}\]
(invertible is also called non-singular), and then \(x=A^{-1}b\). If \(A\) is singular there is either no solution or infinitely many, never exactly one.</p>
<p>Example: \(\begin{bmatrix}2&1\\1&1\end{bmatrix}\) has \(\det=1\neq0\), so every \(b\) gives exactly one solution.</p>`,
 steps:["A unique solution means elimination finds a non-zero pivot in every column.","That happens exactly when det A ≠ 0.","det A ≠ 0 means A is invertible."],
 match:"Invertible",
 wrong:{"Symmetric":"Symmetry is not required: [[1, 2], [0, 1]] is not symmetric but is invertible.","Singular":"Singular (det A = 0) gives either no solution or infinitely many, never exactly one.","Diagonal":"Diagonal matrices are only one easy case; most invertible matrices are not diagonal.","None":"Invertible is correct."},
 tip:"Chain to memorise (square A): unique solution ⇔ det A ≠ 0 ⇔ A invertible ⇔ Ax = 0 has only the trivial solution ⇔ 0 is not an eigenvalue.",
 practice:{q:"For which k does kx + 2y = 1, 2x + y = 3 have a unique solution?",o:["All k except k = 4","Only k = 4","All k","No k","None"],a:"a",hint:"The determinant must be non-zero.",sol:"det = k·1 − 2·2 = k − 4, which is non-zero unless k = 4. So there is a unique solution for every k ≠ 4."}});

LESSON(232,{concept:"Homogeneous systems with a singular matrix.",
 asked:"If det(A) = 0, what can be said about the solutions of the homogeneous system Ax = 0?",
 prereq:["The trivial solution (see page 109).","Determinant zero ⇔ singular matrix."],
 idea:String.raw`<p>\(Ax=0\) always has the trivial solution \(x=0\). How many solutions there are depends on \(\det A\):</p><ul><li>\(\det A=0\): \(A\) is singular. Elimination produces a zero row, which leaves a free variable, so there are <b>infinitely many solutions, including non-trivial ones</b>.</li><li>\(\det A\neq0\): only the trivial solution.</li></ul>
<p>Example: \(A=\begin{bmatrix}1&2&3\\4&5&6\\7&8&9\end{bmatrix}\) has \(\det A=0\), and \(x=(1,-2,1)\) solves \(Ax=0\): \(1-4+3=0\), \(4-10+6=0\), \(7-16+9=0\).</p>`,
 steps:["det A = 0 means A is singular.","A homogeneous system with a singular matrix has a free variable.","So it has non-trivial solutions (infinitely many)."],
 match:"non-trivial solution other than the zero vector",
 answerNote:"This reading takes the hidden symbol to be “=” (see the flag above). If it were “≠”, the answer would be the option “Has only the trivial solution”.",
 wrong:{"Is inconsistent":"A homogeneous system is never inconsistent: x = 0 always works.","only the trivial solution":"That is the det A ≠ 0 case. It would be the answer only if the hidden symbol were ≠.","no solution at all":"Impossible for Ax = 0, because x = 0 is always a solution.","None":"The non-trivial-solution option is correct."},
 tip:"The same rule finds eigenvectors: (A − λI)v = 0 has non-zero solutions exactly when det(A − λI) = 0.",
 practice:{q:"det A = 0 for A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]. Which is a non-trivial solution of Ax = 0?",o:["(1, −2, 1)","(1, 1, 1)","(0, 0, 0)","(1, 2, 3)","None"],a:"a",hint:"Substitute each candidate into the three rows.",sol:"(1, −2, 1) gives 1 − 4 + 3 = 0, 4 − 10 + 6 = 0 and 7 − 16 + 9 = 0. (0, 0, 0) is the trivial solution, and the other two give non-zero results (6 and 14 in row 1)."}});

LESSON(272,{concept:"The one requirement on a pivot.",
 asked:"In Gaussian elimination, what must be true of a leading entry (pivot)?",
 prereq:["Row echelon form and pivots.","Multipliers divide by the pivot."],
 idea:String.raw`<p>The pivot is the entry we divide by when forming multipliers \(a_{ik}/a_{kk}\), so it must be <b>non-zero</b>. Nothing else is required:</p><ul><li>it may be negative</li><li>it may be a fraction</li><li>it need not be 1</li></ul>
<p>Pivots equal to 1 are a requirement of the <b>reduced</b> row echelon form (Gauss–Jordan), not of ordinary elimination. In the PLU exam question, pivots such as 6.5 or −2.25 are perfectly normal.</p>`,
 steps:["Elimination divides by the pivot.","Division by zero is impossible, so the pivot must be non-zero.","Its sign, size or being an integer does not matter."],
 match:"Non-zero",
 wrong:{"Always negative":"The sign does not matter; the only requirement is that it is not 0.","Always an integer":"Pivots are often fractions after a few elimination steps, and that is fine.","Always 1":"Pivots equal to 1 are required only in REDUCED row echelon form (Gauss–Jordan). Ordinary Gaussian elimination keeps whatever non-zero value appears.","None":"Non-zero is correct."},
 tip:"Pivot ≠ 0 is required; pivot = 1 is only a Gauss–Jordan/RREF convention. (Doolittle's 1s are in L, not in the pivots of U.)",
 practice:{q:"After one elimination step, A becomes [[2, 1, 3], [0, 0, 5], [0, 4, 1]]. What should you do before eliminating column 2?",o:["Swap rows 2 and 3, because the pivot position holds 0","Divide row 2 by 0","Stop: the system has no solution","Make the pivot 1 by adding 1 to it","None"],a:"a",hint:"The (2,2) entry is the next pivot.",sol:"The pivot position (2,2) holds 0, but the entry below it is 4. Swapping R₂ ↔ R₃ gives the non-zero pivot 4, and elimination can continue."}});
