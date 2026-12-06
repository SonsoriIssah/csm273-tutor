// MCQ lessons, topic "eigen" (Batch 3). Format: see mcq-lessons-lu.js.
// Running example used across these lessons: A = [[4, 1], [2, 3]], eigenvalues 2 and 5, eigenvectors [1, −2] and [1, 1].
LESSON(6,{concept:"Complex roots of a polynomial with real coefficients come in conjugate pairs.",
 asked:"If a polynomial with real coefficients (for example the characteristic polynomial of a real matrix) has a complex root, which other root must it also have?",
 terms:String.raw`<b>Complex number</b>: \(a+bi\) with \(i^2=-1\). <b>Conjugate</b> of \(a+bi\): \(a-bi\) (flip the sign of the imaginary part).`,
 prereq:["Complex numbers a + bi and i² = −1.","The quadratic formula and its discriminant b² − 4ac."],
 idea:String.raw`<p>If \(p\) has real coefficients and \(p(z)=0\), take the complex conjugate of the whole equation. Real coefficients are their own conjugates, so \(p(\bar z)=\overline{p(z)}=0\). So whenever \(a+bi\) is a root, \(a-bi\) is a root too.</p>
<p>You see this directly in the quadratic formula: a negative discriminant makes the \(\pm\) produce a pair. Example: \(\lambda^2-2\lambda+5=0\):
\[\lambda=\frac{2\pm\sqrt{4-20}}{2}=\frac{2\pm4i}{2}=1\pm2i\]
Eigen link: the rotation matrix \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\) has \(\lambda^2+1=0\), so \(\lambda=\pm i\). No real direction is left unturned by a 90° rotation.</p>`,
 steps:["The coefficients are real, so conjugating p(z) = 0 gives p(z̄) = 0.","So if a + bi is a root, a − bi is a root as well.","Complex roots therefore occur in conjugate pairs a ± bi."],
 match:"Conjugate pairs",
 answerNote:String.raw`In the original, the formula after “of the form” did not render; it is \(a\pm bi\). The rule needs real coefficients, which always holds for the characteristic polynomial of a real matrix.`,
 wrong:{"Single isolated values":"A lone complex root is impossible with real coefficients: its conjugate must also be a root.","Triplets":"Nothing forces roots into groups of three. Identical (repeated) roots are about multiplicity, not about complex numbers.","random order":"There is a definite pattern: every complex root brings its conjugate with it.","None":"The conjugate-pairs option is correct."},
 tip:"Useful consequence: a real polynomial of ODD degree (e.g. the characteristic polynomial of a 3×3 matrix) always has at least one real root, because complex roots use up an even number of roots.",
 practice:{q:String.raw`The eigenvalues of \(A=\begin{bmatrix}1&-2\\2&1\end{bmatrix}\) are:`,o:[String.raw`\(1\pm2i\)`,String.raw`\(1\pm2\)`,String.raw`\(2\pm i\)`,String.raw`\(1+2i\) only`,"None"],a:"a",hint:"Expand (1 − λ)(1 − λ) − (−2)(2) = 0.",sol:String.raw`\(\det(A-\lambda I)=(1-\lambda)^2+4=0\), so \((1-\lambda)^2=-4\), \(1-\lambda=\pm2i\) and \(\lambda=1\pm2i\). This is a conjugate pair, as the rule predicts.`}});

LESSON(7,{concept:"Recognising (A − λI)v = 0 as a homogeneous linear system.",
 asked:"Viewed as equations for the unknown vector v, what kind of system is (A − λI)v = 0?",
 terms:String.raw`<b>Homogeneous system</b>: \(Mx=0\), every right-hand side is zero. <b>Linear</b>: each unknown appears only to the first power, multiplied by a constant.`,
 prereq:["Writing a system of linear equations as Mx = b.","The identity matrix I (Iv = v)."],
 idea:String.raw`<p>Start from the definition \(Av=\lambda v\). Since \(\lambda v=\lambda Iv\), move everything to one side:
\[Av-\lambda Iv=0\quad\Longrightarrow\quad(A-\lambda I)v=0\]
For a fixed number \(\lambda\), \(M=A-\lambda I\) is just a matrix of numbers, so this is \(Mv=0\): <b>linear</b> in \(v\), with a <b>zero right-hand side</b>, i.e. homogeneous.</p>
<p>Example: \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), \(\lambda=5\):
\[\begin{bmatrix}-1&1\\2&-2\end{bmatrix}\begin{bmatrix}v_1\\v_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\]
that is, \(-v_1+v_2=0\) and \(2v_1-2v_2=0\). A homogeneous system always has \(v=0\). The eigenvectors are its <b>non-zero</b> solutions, which exist exactly when \(\det(A-\lambda I)=0\).</p>`,
 steps:["Once λ is fixed, A − λI is a constant matrix.","Each equation is a constant combination of v₁, …, vₙ, so the system is linear in v.","Every right-hand side is 0, so the system is homogeneous."],
 match:"homogeneous system of linear equations",
 wrong:{"inconsistent":"A homogeneous system can never be inconsistent: v = 0 always satisfies it.","identity system":"A − λI is generally not the identity. I appears only so that λ can be subtracted from the diagonal.","non-linear":"For a fixed λ the unknowns v₁, …, vₙ appear only to the first power, so the system is linear. (λv looks like a product, but λ is a known number at this stage.)","None":"The homogeneous-linear-system option is correct."},
 tip:"Homogeneous ⇒ always consistent ⇒ either only v = 0 (det ≠ 0) or infinitely many solutions (det = 0). Eigenvalues are exactly the values of λ that give the second case.",
 practice:{q:String.raw`For \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\) and \(\lambda=5\), the system \((A-\lambda I)v=0\) is:`,o:["−v₁ + v₂ = 0 and 2v₁ − 2v₂ = 0","4v₁ + v₂ = 5 and 2v₁ + 3v₂ = 5","−v₁ + v₂ = 5 and 2v₁ − 2v₂ = 5","v₁ + v₂ = 0 and 2v₁ + 2v₂ = 0","None"],a:"a",hint:"Subtract 5 from each diagonal entry only. The right-hand side is 0.",sol:String.raw`\(A-5I=\begin{bmatrix}-1&1\\2&-2\end{bmatrix}\), so the equations are \(-v_1+v_2=0\) and \(2v_1-2v_2=0\), with zero right-hand sides (homogeneous). Both say \(v_2=v_1\), so \(v=[1,1]\) is an eigenvector for \(\lambda=5\).`}});

LESSON(26,{concept:"The defining equation of eigenvalues and eigenvectors.",
 asked:"Which equation must an eigenvalue λ of A satisfy, together with its eigenvector v ≠ 0?",
 terms:String.raw`<b>Eigenvector</b> \(v\neq0\): a direction that \(A\) does not turn. <b>Eigenvalue</b> \(\lambda\): the number that direction gets multiplied by.`,
 prereq:["Matrix–vector multiplication.","Multiplying a vector by a scalar."],
 idea:String.raw`<p>The definition:
\[Av=\lambda v,\qquad v\neq0\]
In words, multiplying \(v\) by the whole matrix gives the same result as multiplying \(v\) by one number \(\lambda\).</p>
<p>Example: \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), \(v=\begin{bmatrix}1\\1\end{bmatrix}\):
\[Av=\begin{bmatrix}4+1\\2+3\end{bmatrix}=\begin{bmatrix}5\\5\end{bmatrix}=5v\]
so \(\lambda=5\).</p>
<p>The condition \(v\neq0\) matters. \(v=0\) satisfies \(A0=\lambda0\) for every \(\lambda\), which would make every number an eigenvalue.</p>`,
 steps:["Definition: λ is an eigenvalue of A if Av = λv for some non-zero vector v.","Compare each option with this equation.","Av = λv is the definition itself."],
 match:"\\(Av=\\lambda v\\)",
 wrong:{"\\(A^{-1}v=\\lambda v\\)":"This says λ is an eigenvalue of A⁻¹, not of A. (A⁻¹ has eigenvalues 1/λ; see the question on page 284.)","\\(Av=0\\)":"This describes only the special case λ = 0 (v in the null space of A).","\\(Av=v\\)":"This describes only the special case λ = 1.","None":"Av = λv is listed and is correct."},
 tip:"Know the special cases: Av = v means λ = 1. Av = 0 with v ≠ 0 means λ = 0, so A is singular.",
 practice:{q:String.raw`Is \(v=\begin{bmatrix}1\\-1\end{bmatrix}\) an eigenvector of \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\)? If so, for which eigenvalue?`,o:["Yes, λ = 1","Yes, λ = 3","Yes, λ = −1","No","None"],a:"a",hint:"Compute Av and compare it with v.",sol:String.raw`\(Av=\begin{bmatrix}2-1\\1-2\end{bmatrix}=\begin{bmatrix}1\\-1\end{bmatrix}=1\cdot v\), so \(v\) is an eigenvector with \(\lambda=1\).`}});

LESSON(29,{concept:"The characteristic equation det(A − λI) = 0.",
 asked:"Which equation is called the characteristic equation of A?",
 prereq:["Determinant of a 2×2 matrix: ad − bc.","A homogeneous system has a non-zero solution only when its matrix is singular (det = 0)."],
 idea:String.raw`<p>Eigenvectors are non-zero solutions of \((A-\lambda I)v=0\). A homogeneous system has non-zero solutions only when its matrix is singular, so
\[\det(A-\lambda I)=0\]
This is the <b>characteristic equation</b>. Its left side is a polynomial of degree \(n\) in \(\lambda\), and its roots are the eigenvalues.</p>
<p>Example: \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\):
\[\begin{aligned}&\det\begin{bmatrix}4-\lambda&1\\2&3-\lambda\end{bmatrix}\\&=(4-\lambda)(3-\lambda)-2\\&=\lambda^2-7\lambda+10=0\end{aligned}\]
so \(\lambda=2\) or \(\lambda=5\).</p>`,
 steps:["Eigenvectors are non-zero solutions of (A − λI)v = 0.","Non-zero solutions exist only when A − λI is singular, i.e. det(A − λI) = 0.","That equation in λ is the characteristic equation."],
 match:"\\(\\det(A-\\lambda I)=0\\)",
 wrong:{"\\(\\det(A)=0\\)":"This only tests whether A itself is singular (whether λ = 0 is an eigenvalue). It contains no λ to solve for.","\\(A=\\lambda I\\)":"This would make A a multiple of the identity matrix. It is not an equation for the eigenvalues of a general A.","\\(Av=0\\)":"This is the null-space equation of A (the λ = 0 case), not an equation in λ.","None":"det(A − λI) = 0 is listed and is correct."},
 tip:"2×2 shortcut: λ² − (trace)λ + det = 0. Check your roots: their sum must equal the trace and their product the determinant.",
 practice:{q:String.raw`The characteristic equation of \(A=\begin{bmatrix}1&2\\3&2\end{bmatrix}\) is:`,o:["λ² − 3λ − 4 = 0","λ² + 3λ − 4 = 0","λ² − 3λ + 8 = 0","λ² − 4 = 0","None"],a:"a",hint:"trace = 1 + 2, det = 1·2 − 2·3.",sol:String.raw`trace = 3 and det = 2 − 6 = −4, so \(\lambda^2-3\lambda-4=0\), i.e. \((\lambda-4)(\lambda+1)=0\), giving eigenvalues 4 and −1.`}});

LESSON(39,{concept:"Eigenvalues are the roots of the characteristic equation.",
 asked:"Which description of the eigenvalues of a matrix is correct in general?",
 prereq:["The characteristic equation det(A − λI) = 0.","Roots of a polynomial."],
 idea:String.raw`<p>λ is an eigenvalue \(\iff\det(A-\lambda I)=0\iff\) λ is a <b>root of the characteristic equation</b>.</p>
<p>Be careful with shortcuts. The diagonal entries are the eigenvalues <b>only for triangular (or diagonal) matrices</b>. For \(\begin{bmatrix}1&2\\3&2\end{bmatrix}\) the diagonal is 1, 2, but the eigenvalues are 4 and −1.</p>
<p>Two relations that always hold: sum of eigenvalues = trace, product of eigenvalues = determinant.</p>`,
 steps:["λ is an eigenvalue exactly when det(A − λI) = 0.","So the eigenvalues are the solutions (roots) of that equation.","The other options only work in special cases or describe different quantities."],
 match:"roots of the characteristic equation",
 wrong:{"diagonal elements":"True only for triangular or diagonal matrices. Example: [[1, 2], [3, 2]] has diagonal 1, 2 but eigenvalues 4 and −1.","value of the determinant":"The determinant is one number: the PRODUCT of the eigenvalues, not the eigenvalues themselves.","individual entries":"The entries are the data; eigenvalues usually differ from every entry.","None":"The roots option is correct."},
 tip:"Compare page 256: the same idea, but there the “roots” option is missing, so the answer is None. Always read every option.",
 practice:{q:String.raw`The eigenvalues of \(A=\begin{bmatrix}3&5&-1\\0&-2&4\\0&0&7\end{bmatrix}\) are:`,o:["3, −2, 7","3, 5, −1","8","−42","None"],a:"a",hint:"The matrix is upper triangular, so det(A − λI) is the product of the diagonal entries of A − λI.",sol:String.raw`\(\det(A-\lambda I)=(3-\lambda)(-2-\lambda)(7-\lambda)=0\), so \(\lambda=3,-2,7\): the diagonal entries, because A is triangular. Check: 8 is the trace (sum) and −42 the determinant (product).`}});

LESSON(41,{concept:"How eigenvectors are found once the eigenvalues are known.",
 asked:"Which procedure gives the eigenvectors of A?",
 prereq:["Eigenvalues from det(A − λI) = 0.","Solving a homogeneous system by elimination, with a free variable."],
 idea:String.raw`<p>Finding eigenvectors takes two stages:</p><ol><li>Find each \(\lambda\) from \(\det(A-\lambda I)=0\).</li><li>For each \(\lambda\), solve the homogeneous system \((A-\lambda I)v=0\). Its non-zero solutions are the eigenvectors.</li></ol>
<p>Because \(A-\lambda I\) is singular, at least one variable is free. Give it a convenient value.</p>
<p>Example: \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), \(\lambda=2\):
\[A-2I=\begin{bmatrix}2&1\\2&1\end{bmatrix}\]
Both rows say \(2v_1+v_2=0\), so \(v_2=-2v_1\). Taking \(v_1=1\) gives \(v=\begin{bmatrix}1\\-2\end{bmatrix}\). Check: \(Av=\begin{bmatrix}4-2\\2-6\end{bmatrix}=\begin{bmatrix}2\\-4\end{bmatrix}=2v\) ✓. In the 4×4 exam problems, Moodle fixes one component (e.g. = 10) to choose the scaling.</p>`,
 steps:["First get λ from the characteristic equation.","Substitute that λ into A − λI.","Solve the homogeneous system (A − λI)v = 0. Its non-zero solutions are the eigenvectors."],
 match:"Solving the homogeneous system",
 answerNote:String.raw`In the original, the formula after “homogeneous system” did not render; it is \((A-\lambda I)v=0\).`,
 wrong:{"Solving the equation":"Av = 0 gives the null space of A, i.e. eigenvectors for λ = 0 only. You must subtract λ from the diagonal first.","determinant":"The determinant (of A − λI) gives the eigenvalues, not the eigenvectors.","matrix multiplication":"Multiplication does not produce eigenvectors. It is only used to CHECK one (does Av equal λv?).","None":"Solving the homogeneous system is correct."},
 tip:"Always check an eigenvector by computing Av and comparing with λv. It takes 30 seconds and catches sign errors.",
 practice:{q:String.raw`For \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), an eigenvector for \(\lambda=5\) is:`,o:["[1, 1]","[1, −2]","[1, 5]","[0, 0]","None"],a:"a",hint:"Solve (A − 5I)v = 0.",sol:String.raw`\(A-5I=\begin{bmatrix}-1&1\\2&-2\end{bmatrix}\Rightarrow v_2=v_1\Rightarrow v=[1,1]\). Check: \(Av=[5,5]=5v\). [1, −2] belongs to λ = 2, and [0, 0] is never an eigenvector.`}});

LESSON(47,{concept:"How many eigenvalues an n×n matrix has.",
 asked:"How many eigenvalues does an n×n matrix have?",
 prereq:["The characteristic polynomial det(A − λI) has degree n.","A polynomial of degree n has n roots, counting complex and repeated roots (fundamental theorem of algebra)."],
 idea:String.raw`<p>Expanding \(\det(A-\lambda I)\) gives a polynomial of degree \(n\), with leading term \((-1)^n\lambda^n\). A degree-\(n\) polynomial has exactly \(n\) roots when you <b>count repeated roots</b> and <b>allow complex roots</b>. So an \(n\times n\) matrix has \(n\) eigenvalues.</p>
<p>Examples:</p><ul><li>A 2×2 matrix has 2 eigenvalues.</li><li>The 4×4 exam problems have 4 eigenvalues, from two 2×2 blocks.</li><li>\(\begin{bmatrix}2&0\\0&2\end{bmatrix}\) has \(\lambda=2\) twice (a repeated eigenvalue).</li><li>\(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\) has \(\lambda=\pm i\) (complex).</li></ul>`,
 steps:["det(A − λI) is a polynomial of degree n.","A degree-n polynomial has n roots, counted with multiplicity.","So there are n eigenvalues."],
 match:"\\(n\\)",
 answerNote:"“n” counts a repeated eigenvalue as many times as it repeats, and includes complex eigenvalues. The number of DISTINCT eigenvalues can be smaller.",
 wrong:{"\\(n-1\\)":"The characteristic polynomial has degree n, not n − 1.","Two":"True only when n = 2.","One":"True only for 1×1 matrices.","None":"n is listed and is correct."},
 tip:"In the 4×4 exam problem you must therefore find FOUR eigenvalues. If you only have three, look for a repeated root.",
 practice:{q:"A real 3×3 matrix has eigenvalues 2 and 1 + i. Its third eigenvalue is:",o:["1 − i","2","−1 − i","0","None"],a:"a",hint:"Combine this rule with the conjugate-pair rule (page 6).",sol:"A 3×3 matrix has 3 eigenvalues. The matrix is real, so the complex eigenvalue 1 + i must come with its conjugate 1 − i. Together with 2 that makes three."}});

LESSON(84,{concept:"The name of p(λ) = det(A − λI).",
 asked:"What is the polynomial p(λ) = det(A − λI) called?",
 prereq:["Determinants.","The characteristic equation det(A − λI) = 0."],
 idea:String.raw`<p>\(p(\lambda)=\det(A-\lambda I)\) is the <b>characteristic polynomial</b>, and \(p(\lambda)=0\) is the characteristic equation. For \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), \(p(\lambda)=\lambda^2-7\lambda+10\).</p>
<p>Do not confuse it with two similar-sounding names:</p><ul><li><b>Minimal polynomial</b>: the lowest-degree monic polynomial \(m\) with \(m(A)=0\). It divides \(p\) and can be smaller. For the 2×2 identity matrix, \(p(\lambda)=(\lambda-1)^2\) but \(m(\lambda)=\lambda-1\).</li><li><b>Auxiliary polynomial/equation</b>: a term from linear differential equations.</li></ul>`,
 steps:["det(A − λI) is a polynomial in λ.","It is built from A and its roots are the eigenvalues.","Its name is the characteristic polynomial."],
 match:"characteristic polynomial",
 wrong:{"minimal polynomial":"The minimal polynomial is the lowest-degree polynomial m with m(A) = 0. It divides the characteristic polynomial but can differ from it: for I₂ it is λ − 1, versus (λ − 1)².","auxiliary polynomial":"“Auxiliary equation” belongs to linear differential equations: y″ − 3y′ + 2y = 0 gives r² − 3r + 2 = 0.","identity polynomial":"There is no standard “identity polynomial” of a matrix. I only appears inside det(A − λI).","None":"The characteristic polynomial is correct."},
 tip:"Polynomial = det(A − λI). Equation = det(A − λI) = 0. Its roots = the eigenvalues. Moodle asks about all three.",
 practice:{q:String.raw`The characteristic polynomial of \(A=\begin{bmatrix}2&0\\5&3\end{bmatrix}\) is:`,o:["λ² − 5λ + 6","λ² + 5λ + 6","λ² − 5λ − 6","λ² − 6","None"],a:"a",hint:"Compute (2 − λ)(3 − λ) − 0·5.",sol:String.raw`\((2-\lambda)(3-\lambda)-0=\lambda^2-5\lambda+6\). Its roots are 2 and 3, the diagonal entries, because A is triangular.`}});

LESSON(100,{concept:"The geometric meaning of an eigenvalue.",
 asked:"What does λ tell you about how A acts on its eigenvector v?",
 prereq:["Av = λv.","Multiplying a vector by a scalar."],
 idea:String.raw`<p>\(Av=\lambda v\): A sends \(v\) to a multiple of itself, so \(v\) stays on its own line through the origin. \(\lambda\) is the <b>scale factor</b> along that line:</p><ul><li>\(\lambda>1\): stretched</li><li>\(0<\lambda<1\): shrunk</li><li>\(\lambda<0\): reversed in direction (and scaled by \(|\lambda|\))</li><li>\(\lambda=0\): squashed to the zero vector</li></ul>
<p>Example: \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\). For \(v=[1,1]\), \(Av=[3,3]\): stretched by 3. For \(u=[1,-1]\), \(Au=[1,-1]\): unchanged (\(\lambda=1\)).</p>`,
 steps:["Av = λv means A multiplies v by the number λ.","Multiplying a vector by a number stretches or shrinks it along the same line.","So λ is the factor by which the eigenvector is stretched."],
 match:"factor by which the eigenvector is stretched",
 wrong:{"angle of rotation":"An eigenvector is not rotated at all: it stays on its own line. That is what makes it special.","angle of reflection":"λ is a scale factor, not an angle. (A reflection does have eigenvalues ±1, but those are factors, not angles.)","translation distance":"Matrix multiplication never translates: A·0 = 0 always, so there is no shift.","None":"The stretch-factor option is correct."},
 tip:"Eigenvalue = how much; eigenvector = which direction. A negative λ still acts along the same line, just with a flip.",
 practice:{q:"If Av = −2v, then multiplying v by A:",o:["Reverses v and doubles its length","Rotates v by 90°","Halves v","Leaves v unchanged","None"],a:"a",hint:"Look at the sign and the size of λ separately.",sol:"λ = −2: the minus sign reverses the direction, and |λ| = 2 doubles the length."}});

LESSON(130,{concept:"Av is a scalar multiple of v, so it is parallel to v.",
 asked:"If Av = λv, how is the vector Av related to v?",
 prereq:["Parallel vectors: one is a scalar multiple of the other.","Linear dependence of two vectors."],
 idea:String.raw`<p>\(Av=\lambda v\) is a scalar multiple of \(v\), so it lies on the same line through the origin as \(v\). It is <b>parallel</b> to \(v\): in the same direction if \(\lambda>0\), the opposite direction if \(\lambda<0\). Two parallel vectors are linearly <b>dependent</b>.</p>
<p>Example: \(\begin{bmatrix}3&0\\0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}3\\0\end{bmatrix}=3\begin{bmatrix}1\\0\end{bmatrix}\): same direction, three times as long.</p>`,
 steps:["Av equals λ times v.","A scalar multiple of v lies along v.","So Av is parallel to v."],
 match:"parallel to the original vector",
 wrong:{"perpendicular":"Perpendicular would need (Av)·v = λ‖v‖² = 0, which happens only when λ = 0. In general Av points along v.","linearly independent":"Av = λv is a multiple of v, so v and Av are linearly DEPENDENT.","zero vector regardless":"Av = 0 only when λ = 0. For any other eigenvalue Av is a non-zero multiple of v.","None":"The parallel option is correct."},
 tip:"Keep the picture “same line through the origin” in mind. It is why eigenvectors are called invariant directions.",
 practice:{q:String.raw`For \(A=\begin{bmatrix}1&2\\2&1\end{bmatrix}\) and \(u=\begin{bmatrix}1\\0\end{bmatrix}\), is \(Au\) parallel to \(u\)?`,o:["No, so u is not an eigenvector","Yes, with λ = 1","Yes, with λ = 2","Yes, with λ = 3","None"],a:"a",hint:"Compute Au and ask whether it is a multiple of [1, 0].",sol:String.raw`\(Au=[1,2]\), which is not a multiple of \([1,0]\), so \(u\) is not an eigenvector. (This A has eigenvectors \([1,1]\) for λ = 3 and \([1,-1]\) for λ = −1.)`}});

LESSON(166,{concept:"What det(A − λI) ≠ 0 means.",
 asked:"If det(A − λI) ≠ 0, what are the solutions of (A − λI)v = 0, and what does that say about λ?",
 prereq:["A square matrix is invertible ⇔ its determinant is not 0.","Homogeneous systems Mx = 0."],
 idea:String.raw`<p>If \(\det(A-\lambda I)\neq0\), then \(A-\lambda I\) is invertible. Multiply \((A-\lambda I)v=0\) by its inverse:
\[v=(A-\lambda I)^{-1}\,0=0\]
Only the <b>trivial solution</b> exists, so \(\lambda\) is <b>not</b> an eigenvalue.</p>
<p>Example: \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), \(\lambda=1\):
\[\det\begin{bmatrix}3&1\\2&2\end{bmatrix}=6-2=4\neq0\]
so only \(v=0\) works. Indeed the eigenvalues are 2 and 5, not 1.</p>`,
 steps:["det(A − λI) ≠ 0 means A − λI is invertible.","An invertible homogeneous system has only v = 0.","So the only solution is the trivial one, and λ is not an eigenvalue."],
 match:"only solution for v is the trivial zero vector",
 wrong:{"exists a non-trivial solution":"Non-trivial solutions need det(A − λI) = 0, which is the opposite case.","zero matrix":"Nothing forces A to be zero. Any A gives det(A − λI) ≠ 0 whenever λ is not one of its eigenvalues.","infinitely many non-zero solutions":"Infinitely many solutions also need det(A − λI) = 0.","None":"The trivial-solution option is correct."},
 tip:"det ≠ 0 ⇒ only v = 0 ⇒ λ is not an eigenvalue. det = 0 ⇒ infinitely many solutions ⇒ λ is an eigenvalue. The same rule answers the systems question on page 232.",
 practice:{q:String.raw`For \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), is \(\lambda=1\) an eigenvalue?`,o:["No: det(A − I) = 4 ≠ 0, so only v = 0 works","Yes: det(A − I) = 0","Yes: every number is an eigenvalue","No: det(A − I) = 0","None"],a:"a",hint:"Compute det(A − I).",sol:String.raw`\(\det(A-I)=\det\begin{bmatrix}3&1\\2&2\end{bmatrix}=4\neq0\), so the only solution is v = 0 and λ = 1 is not an eigenvalue. The eigenvalues are 2 and 5.`}});

LESSON(227,{concept:"The procedure for finding eigenvalues.",
 asked:"Which procedure produces the eigenvalues of A?",
 prereq:["Determinants (2×2 formula, cofactor expansion).","Solving polynomial equations."],
 idea:String.raw`<p>To find the eigenvalues:</p><ol><li>Form \(A-\lambda I\) by subtracting \(\lambda\) from each diagonal entry.</li><li>Compute \(\det(A-\lambda I)\) as a polynomial in \(\lambda\).</li><li>Set it equal to zero and solve.</li></ol>
<p>Example: \(A=\begin{bmatrix}5&4\\1&2\end{bmatrix}\):
\[\begin{aligned}&(5-\lambda)(2-\lambda)-4\\&=\lambda^2-7\lambda+6\\&=(\lambda-1)(\lambda-6)=0\end{aligned}\]
so \(\lambda=1\) or \(\lambda=6\). Exam trick for the 4×4 problems: the matrix is block triangular, so the determinant splits into two 2×2 determinants.</p>`,
 steps:["Subtract λ down the diagonal to get A − λI.","Calculate det(A − λI).","Set it to zero and solve for λ."],
 match:"Calculating a determinant",
 answerNote:String.raw`In the original, the formula did not render. The option reads “Calculating a determinant of \(A-\lambda I\) and setting it to zero”.`,
 wrong:{"inverse":"At an eigenvalue, A − λI has no inverse at all. An inverse is also a matrix, so it cannot be “set to zero” to give an equation in λ.","Adding the matrix to itself":"A + A = 2A just doubles the entries. It gives no equation for λ.","Normalizing":"Normalising rescales eigenvectors to length 1 after they are found. It does not find eigenvalues.","None":"The determinant option is correct."},
 tip:"Write the λ's in the diagonal positions first, then expand. Most lost marks come from sign errors in this step. Check: sum of roots = trace, product = det.",
 practice:{q:String.raw`The eigenvalues of \(A=\begin{bmatrix}5&4\\1&2\end{bmatrix}\) are:`,o:["1 and 6","5 and 2","7 and 6","−1 and −6","None"],a:"a",hint:"λ² − (trace)λ + det = 0.",sol:String.raw`trace = 7 and det = 10 − 4 = 6, so \(\lambda^2-7\lambda+6=(\lambda-1)(\lambda-6)=0\), giving λ = 1 and 6. 5 and 2 are just the diagonal entries (A is not triangular); 7 and 6 are the trace and the determinant.`}});

LESSON(249,{concept:"Eigenvectors must be non-zero.",
 asked:"Which condition is part of the definition of an eigenvector?",
 prereq:["Av = λv."],
 idea:String.raw`<p>The zero vector satisfies \(A0=\lambda0\) for <b>every</b> \(\lambda\). Allowing it would make every number an eigenvalue, so the definition demands \(v\neq0\).</p>
<p>What is <b>not</b> required:</p><ul><li><b>Unit length.</b> Any non-zero multiple of an eigenvector is again an eigenvector: \(A(cv)=c\,Av=\lambda(cv)\). Normalising is optional.</li><li><b>Orthogonality.</b> Only symmetric matrices guarantee orthogonal eigenvectors.</li></ul>`,
 steps:["The zero vector would satisfy Av = λv for every λ.","So it must be excluded.","An eigenvector must be a non-zero vector; nothing else is required."],
 match:"A non-zero vector",
 wrong:{"orthogonal to all other vectors":"No non-zero vector is orthogonal to all vectors (it is not orthogonal to itself). Eigenvectors are guaranteed orthogonal only for symmetric matrices.","zero vector with all components":"The zero vector is exactly what is excluded: it would satisfy Av = λv for every λ.","unit vector":"Unit length is a convenient normalisation, not a requirement: 2v, −v and 10v are eigenvectors too.","None":"“A non-zero vector” is correct."},
 tip:"In the 4×4 exam problems Moodle fixes one component (often 10). That is just one choice of scaling: any non-zero multiple is an equally valid eigenvector.",
 practice:{q:"If v = [1, 2] is an eigenvector of A for λ = 3, which of these is also an eigenvector of A for λ = 3?",o:["[−5, −10]","[2, 1]","[0, 0]","[1, 3]","None"],a:"a",hint:"Which option is a non-zero multiple of [1, 2]?",sol:String.raw`\([-5,-10]=-5v\), and \(A(-5v)=-5\cdot3v=3(-5v)\). [0, 0] is excluded by definition, and the others are not multiples of v.`}});

LESSON(256,{concept:"Recognising that the correct definition of eigenvalues is missing.",
 asked:"What are the eigenvalues of a matrix? (Check whether any listed option is right in general.)",
 prereq:["Eigenvalues are the roots of det(A − λI) = 0 (see page 39).","Trace and determinant."],
 idea:String.raw`<p>Eigenvalues are the <b>roots of the characteristic equation</b> \(\det(A-\lambda I)=0\). The options list related quantities, but none equals the eigenvalues in general:</p><ul><li><b>trace</b> = their SUM</li><li><b>determinant</b> = their PRODUCT</li><li><b>diagonal entries</b>: equal to them only for triangular matrices</li><li><b>columns</b>: vectors, not numbers</li></ul>
<p>Test case: \(\begin{bmatrix}1&2\\3&2\end{bmatrix}\) has eigenvalues 4 and −1, trace 3, determinant −4 and diagonal 1, 2.</p>`,
 steps:["Recall the definition: the roots of det(A − λI) = 0.","Test each option on a non-triangular example: [[1, 2], [3, 2]] has eigenvalues 4 and −1.","Trace 3, determinant −4, diagonal 1 and 2, columns are vectors: none gives 4 and −1, so the answer is None."],
 match:"None",
 answerNote:"The source has no official key for this page. The answer None follows from the definition, and it matches the pattern of these quizzes: when the textbook phrase (“roots of the characteristic equation”, listed on page 39) is removed, None becomes correct.",
 wrong:{"The trace":"The trace is the SUM of the eigenvalues: one number, not the eigenvalues.","The determinant":"The determinant is the PRODUCT of the eigenvalues.","The columns":"Columns are vectors; eigenvalues are scalars.","The diagonal entries":"True only for triangular (or diagonal) matrices, not in general."},
 tip:"Before choosing “the diagonal entries”, ask whether the matrix is triangular. The question says “a matrix” in general, so it is not.",
 practice:{q:"A = [[2, 1], [1, 2]] has eigenvalues 1 and 3. Which quantity equals 1 + 3?",o:["The trace","The determinant","The (1, 2) entry","The number of rows","None"],a:"a",hint:"Add the diagonal entries.",sol:"trace = 2 + 2 = 4 = 1 + 3. The determinant is 4 − 1 = 3 = 1 × 3, the product."}});

LESSON(284,{concept:"The eigenvalues of the inverse matrix.",
 asked:"If Av = λv and A is invertible, which matrix has 1/λ as an eigenvalue?",
 prereq:["The inverse matrix: A⁻¹A = I.","Av = λv."],
 idea:String.raw`<p>Start from \(Av=\lambda v\) and multiply both sides by \(A^{-1}\):
\[v=\lambda A^{-1}v\]
A is invertible, so \(\lambda\neq0\) (otherwise \(Av=0\) with \(v\neq0\)). Divide by \(\lambda\):
\[A^{-1}v=\tfrac{1}{\lambda}v\]
The eigenvector stays the same and the eigenvalue becomes \(1/\lambda\).</p>
<p>Related rules:</p><ul><li>\(A^2\to\lambda^2\)</li><li>\(2A\to2\lambda\)</li><li>\(A+kI\to\lambda+k\)</li><li>\(A^T\to\lambda\) (the same eigenvalues)</li></ul>
<p>Example: \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\) has eigenvalues 2 and 5, so \(A^{-1}=\frac{1}{10}\begin{bmatrix}3&-1\\-2&4\end{bmatrix}\) has eigenvalues \(\frac12,\frac15\). Check: trace \(=0.7=0.5+0.2\) ✓, det \(=0.1=0.5\times0.2\) ✓.</p>`,
 steps:["Multiply Av = λv by A⁻¹: v = λA⁻¹v.","λ ≠ 0 because A is invertible, so divide by λ: A⁻¹v = (1/λ)v.","So 1/λ is an eigenvalue of A⁻¹."],
 match:"\\(A^{-1}\\)",
 wrong:{"\\(A^2\\)":"A² has eigenvalue λ², because A²v = A(λv) = λ²v.","\\(2A\\)":"2A has eigenvalue 2λ.","\\(A^T\\)":"Aᵀ has the SAME eigenvalues as A (it has the same characteristic polynomial).","None":"A⁻¹ is listed and is correct."},
 tip:"Write the one-line derivation in the exam: multiply Av = λv by A⁻¹ and divide by λ. It also reminds you why an invertible matrix cannot have λ = 0.",
 practice:{q:"A has eigenvalues 2, −4 and 5. The eigenvalues of A⁻¹ are:",o:["1/2, −1/4, 1/5","−2, 4, −5","4, 16, 25","2, −4, 5","None"],a:"a",hint:"Take reciprocals, not negatives.",sol:"Each eigenvalue λ of A gives 1/λ for A⁻¹: 1/2, −1/4 and 1/5. (4, 16, 25 would be the eigenvalues of A².)"}});

LESSON(286,{concept:"Why the identity matrix I appears in A − λI.",
 asked:"What is the matrix I in A − λI?",
 prereq:["The identity matrix: Iv = v for every v.","Matrix subtraction needs matrices of the same size."],
 idea:String.raw`<p>\(\lambda\) is a number and \(A\) is a matrix, so “\(A-\lambda\)” is not defined. Writing \(\lambda v=\lambda Iv\) lets us factor out \(v\): \(Av-\lambda Iv=(A-\lambda I)v\). \(\lambda I\) is the diagonal matrix with \(\lambda\) on the diagonal, so \(A-\lambda I\) simply subtracts \(\lambda\) from each <b>diagonal</b> entry:
\[\begin{bmatrix}a&b\\c&d\end{bmatrix}-\lambda\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}a-\lambda&b\\c&d-\lambda\end{bmatrix}\]</p>`,
 steps:["A scalar cannot be subtracted from a matrix directly.","λv = λIv turns the scalar into the matrix λI.","I is the identity matrix: ones on the diagonal, zeros elsewhere."],
 match:"identity matrix",
 wrong:{"zero matrix":"With I = 0, A − λI would equal A and λ would vanish from the problem.","arbitrary diagonal entries":"The diagonal entries must all be 1, otherwise different rows would have λ subtracted with different weights.","upper triangular matrix with ones":"I has zeros ABOVE the diagonal too. A unit upper triangular matrix is Crout's U, not I.","None":"The identity matrix is correct."},
 tip:"To form A − λI, copy A and subtract λ from the diagonal entries only. Leave the off-diagonal entries untouched.",
 practice:{q:String.raw`For \(A=\begin{bmatrix}3&-1&0\\2&5&4\\0&1&6\end{bmatrix}\), the (2,2) and (2,3) entries of \(A-\lambda I\) are:`,o:["5 − λ and 4","5 − λ and 4 − λ","5 and 4 − λ","5λ and 4","None"],a:"a",hint:"Only diagonal entries change.",sol:"(2,2) is on the diagonal, so it becomes 5 − λ. (2,3) is off the diagonal, so it stays 4."}});

LESSON(287,{concept:"Eigenvectors for distinct eigenvalues are linearly independent.",
 asked:"What is always true of eigenvectors that belong to different eigenvalues?",
 prereq:["Linear independence.","Orthogonality (dot product zero)."],
 idea:String.raw`<p><b>Theorem:</b> for any square matrix, eigenvectors belonging to distinct eigenvalues are linearly independent.</p>
<p>Proof for two vectors. Suppose \(c_1v_1+c_2v_2=0\).</p><ol><li>Apply \(A\): \(c_1\lambda_1v_1+c_2\lambda_2v_2=0\).</li><li>Subtract \(\lambda_2\) times the original equation: \(c_1(\lambda_1-\lambda_2)v_1=0\).</li><li>Since \(\lambda_1\neq\lambda_2\) and \(v_1\neq0\), \(c_1=0\). Then \(c_2=0\) too.</li></ol>
<p>They are <b>orthogonal only if A is symmetric</b>. Two examples:</p><ul><li>\(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\) has \(v_1=[1,-2]\) and \(v_2=[1,1]\): independent, but \(v_1\cdot v_2=-1\neq0\).</li><li>The symmetric \(\begin{bmatrix}2&1\\1&2\end{bmatrix}\) has \([1,1]\) and \([1,-1]\), with dot product 0.</li></ul>`,
 steps:["Different eigenvalues means each vector is scaled by a different factor.","The argument above shows no non-trivial combination of them can be zero.","So they are linearly independent (orthogonal only for symmetric matrices)."],
 match:"Linearly independent",
 wrong:{"exactly equal":"An equal vector would have to satisfy Av = λ₁v and Av = λ₂v at once, forcing λ₁ = λ₂.","Always orthogonal":"Orthogonality is guaranteed only for SYMMETRIC matrices. Example: [[4, 1], [2, 3]] has eigenvectors [1, −2] and [1, 1], with dot product −1.","zero vector":"Eigenvectors are never zero, by definition.","None":"Linear independence is correct."},
 tip:"Remember “independent always, orthogonal only if symmetric”. Consequence: an n×n matrix with n distinct eigenvalues has n independent eigenvectors, so it is diagonalisable.",
 practice:{q:"A = [[2, 1], [1, 2]] has eigenvectors [1, 1] (λ = 3) and [1, −1] (λ = 1). These eigenvectors are:",o:["Independent and orthogonal (A is symmetric)","Independent but not orthogonal","Linearly dependent","Equal","None"],a:"a",hint:"Compute the dot product, and check whether one is a multiple of the other.",sol:"[1, 1]·[1, −1] = 1 − 1 = 0, so they are orthogonal. They are independent, as they must be for distinct eigenvalues. Orthogonality is a bonus here because A is symmetric."}});
