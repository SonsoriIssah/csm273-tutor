// MCQ lessons, topic "qr" (Batch 2). Format: see mcq-lessons-lu.js.
LESSON(2,{concept:"How QR decomposition is used to solve Ax = b.",
 asked:String.raw`Once \(A=QR\) is known, which equation do you actually solve? Check carefully whether the correct one is listed.`,
 prereq:["Orthogonal matrices: \\(Q^TQ=I\\).","Back substitution for an upper-triangular R."],
 idea:String.raw`<p>\(Ax=b\Rightarrow QRx=b\). Multiply both sides on the left by \(Q^T\). Since \(Q^TQ=I\):
\[Rx=Q^Tb\]
\(R\) is upper triangular, so this is solved by back substitution. No listed option is \(Rx=Q^Tb\), so the answer is <b>None</b>.</p>`,
 steps:["Substitute A = QR into Ax = b: QRx = b.","Remove Q by multiplying by Qᵀ (because QᵀQ = I): Rx = Qᵀb.","Rx = Qᵀb is not among options (a)–(d), so choose None."],
 match:"None",
 answerNote:"The official Moodle review (page 170) confirms: the correct answer is None.",
 wrong:{"\\(Qx=b\\)":"This drops R completely. The unknown x is multiplied by R first, then by Q.","\\(Rx=b\\)":"This forgets to multiply b by Qᵀ. Correct: Rx = Qᵀb.","\\(Ax=Qb\\)":"Meaningless rearrangement: Q should be removed from the left side, not multiplied onto b.","\\(Ax=Rb\\)":"Also a meaningless rearrangement; R multiplies x, not b."},
 tip:"The near-miss “Rx = b” is the trap. Always check whether Qᵀ is present on the right-hand side.",
 practice:{q:"If A = QR with Q orthogonal, then A⁻¹ equals:",o:["R⁻¹Qᵀ","QᵀR⁻¹","Q⁻¹R","RᵀQ","None"],a:"a",hint:"(XY)⁻¹ = Y⁻¹X⁻¹, and Q⁻¹ = Qᵀ.",sol:"\\(A^{-1}=(QR)^{-1}=R^{-1}Q^{-1}=R^{-1}Q^T\\)."}});

LESSON(3,{concept:"The shapes of the two QR factors.",
 asked:"Which statement correctly describes Q and R? (Every listed option may be false.)",
 prereq:["Orthogonal and triangular matrices."],
 idea:String.raw`<p>In \(A=QR\): \(Q\) is <b>orthogonal</b> (orthonormal columns, \(Q^TQ=I\), invertible, \(\det Q=\pm1\)) and \(R\) is <b>upper triangular</b> (positive diagonal when built by Gram–Schmidt). Test each option against this: every one of them gets a property wrong, so the answer is <b>None</b>.</p>`,
 steps:["Q is orthogonal, so it is never singular (det Q = ±1).","R is upper triangular; it is not orthogonal and is not the identity in general.","No option states the true structure, so choose None."],
 match:"None",
 wrong:{"Q is singular":"An orthogonal matrix is invertible (Q⁻¹ = Qᵀ), so it is never singular.","R is orthogonal":"R is upper triangular. Q is the orthogonal factor.","Q is triangular":"Q is orthogonal, R is triangular: the roles are swapped.","R is identity":"R = I only when A itself is orthogonal; in general R carries the lengths and projections."},
 tip:"In “structure” questions, test each option against the two facts Q orthogonal, R upper triangular. If every option breaks one of them, choose None.",
 practice:{q:"In A = QR obtained by Gram–Schmidt, the diagonal entries of R are:",o:["Lengths ‖u_j‖, so positive","Always 1","Always 0","Eigenvalues of A","None"],a:"a",hint:"How is r_jj defined in the Gram–Schmidt formulas?",sol:"\\(r_{jj}=\\|u_j\\|>0\\) for independent columns."}});

LESSON(14,{concept:"The connection between the Gram–Schmidt process and QR.",
 asked:"How does QR decomposition relate to Gram–Schmidt?",
 prereq:["Gram–Schmidt formulas (QR topic lesson)."],
 idea:String.raw`<p>Apply Gram–Schmidt to the columns \(a_1,a_2,a_3\) of \(A\). The orthonormal vectors \(e_j\) are the columns of \(Q\). The coefficients \(r_{ij}=e_i\cdot a_j\) and \(r_{jj}=\|u_j\|\) are the entries of \(R\), because rearranging the process gives \(a_j=r_{1j}e_1+\dots+r_{jj}e_j\), which is \(A=QR\). So QR arises <b>directly</b> from Gram–Schmidt.</p>`,
 steps:["Gram–Schmidt on the columns of A produces orthonormal e₁, e₂, e₃: these form Q.","The numbers computed along the way form R.","So QR comes directly from applying Gram–Schmidt to the columns."],
 match:"arises directly",
 wrong:{"indirectly":"It is a direct consequence: the computed numbers ARE Q and R, with no extra step.","eigenvalues":"True of the separate “QR algorithm”, but that is not the relation between Gram–Schmidt and QR.","inverse operation":"Gram–Schmidt builds Q and R; it is not undone by QR.","None":"The “directly” option is correct."},
 tip:"Read “directly” vs “indirectly” carefully: Moodle distractors often differ by one word.",
 practice:{q:"In A = QR from Gram–Schmidt, r₁₂ equals:",o:["e₁·a₂","‖a₂‖","e₂·a₁","a₁·a₂","None"],a:"a",hint:"r_ij = e_i · a_j.",sol:"\\(r_{12}=e_1\\cdot a_2\\): the component of \\(a_2\\) along \\(e_1\\)."}});

LESSON(52,{concept:"The nature of the Q factor.",
 asked:"What kind of matrix is Q in A = QR?",
 prereq:["Orthonormal vectors."],
 idea:String.raw`<p>The columns of \(Q\) are the orthonormal vectors from Gram–Schmidt, so \(Q^TQ=I\). Textbooks call this an <b>orthogonal</b> matrix; “orthonormal matrix” is a common informal name for the same thing.</p>`,
 steps:["Q's columns are orthonormal (unit length, mutually perpendicular).","Such a matrix is orthogonal/“orthonormal”.","Choose the orthonormal matrix option."],
 match:"orthonormal matrix",
 wrong:{"lower triangular":"No triangular shape: Q is generally full. The triangular factor is R (upper).","diagonal":"Q is diagonal only in trivial cases.","singular":"Orthogonal matrices are invertible: det Q = ±1.","None":"The orthonormal option is correct."},
 tip:"If you see “orthonormal” or “orthogonal” next to Q, it is almost always the right description.",
 practice:{q:"For an orthogonal Q, which is always true?",o:["QᵀQ = I","Q² = I","det Q = 0","Q is symmetric","None"],a:"a",hint:"Use the defining property.",sol:"Orthonormal columns mean \\(Q^TQ=I\\). (Q² = I and symmetry hold only for special Q.)"}});

LESSON(107,{concept:"The form of the singular value decomposition.",
 asked:"Which formula defines the SVD of an m × n matrix?",
 terms:String.raw`<b>Singular values</b>: the non-negative numbers on the diagonal of \(\Sigma\) (square roots of the eigenvalues of \(A^TA\)).`,
 prereq:["Orthogonal matrices.","Diagonal matrices."],
 idea:String.raw`<p>\(A=U\Sigma V^T\): \(U\) (\(m\times m\)) and \(V\) (\(n\times n\)) are orthogonal, and \(\Sigma\) (\(m\times n\)) is diagonal with the singular values \(\sigma_1\ge\sigma_2\ge\dots\ge0\). It exists for <b>every</b> matrix, even rectangular or singular ones.</p>`,
 steps:["SVD = orthogonal × diagonal × orthogonal-transpose.","That is A = UΣVᵀ.","The other options are Cholesky, QR and LU."],
 match:"U\\Sigma V^T",
 wrong:{"\(A=LL^T\)":"That is Cholesky (symmetric positive definite matrices only).","Q\\) is orthogonal":"That is QR decomposition.","\\(L\\) is lower triangular and":"That is LU decomposition.","None":"UΣVᵀ is correct."},
 tip:"Match each decomposition to its letters: LU, LLᵀ (Cholesky), QR, UΣVᵀ (SVD), PLU (pivoting).",
 practice:{q:"In the SVD A = UΣVᵀ, the entries on the diagonal of Σ are:",o:["Non-negative singular values","The eigenvalues of A, possibly negative","All equal to 1","The pivots of A","None"],a:"a",hint:"They are square roots of eigenvalues of AᵀA.",sol:"Singular values are \\(\\sigma_i=\\sqrt{\\lambda_i(A^TA)}\\ge0\\)."}});

LESSON(120,{concept:"What Gram–Schmidt needs as input.",
 asked:"What must be true of the vectors fed into Gram–Schmidt?",
 prereq:["Linear independence.","Gram–Schmidt formulas."],
 idea:String.raw`<p>At each step Gram–Schmidt divides by \(\|u_j\|\), where \(u_j\) is what remains of \(a_j\) after removing its components along earlier vectors. If \(a_j\) is a combination of the earlier vectors (dependent), then \(u_j=0\) and you would divide by zero. So the input must be <b>linearly independent</b>.</p>`,
 steps:["Each step normalises u_j by dividing by its length.","Dependent input gives u_j = 0, so the division fails.","So the input must be linearly independent."],
 match:"linearly independent vectors as input",
 wrong:{"dependent":"Dependent input produces a zero vector, which cannot be normalised.","diagonal matrices":"Gram–Schmidt operates on vectors, not on a set of matrices.","zero vectors":"A zero vector has no direction and cannot be normalised.","None":"Linear independence is the correct requirement."},
 tip:"Same idea in the computation: the columns of the QR matrix are independent (det A ≠ 0), so every r_jj is positive.",
 practice:{q:"Applying Gram–Schmidt to a₁ = [1,2]ᵀ and a₂ = [2,4]ᵀ:",o:["Fails at step 2 because u₂ = 0","Gives e₂ = [0,1]ᵀ","Gives e₂ = a₂/‖a₂‖","Works normally","None"],a:"a",hint:"Is a₂ a multiple of a₁?",sol:"\\(a_2=2a_1\\), so after removing its \\(e_1\\) part nothing is left: \\(u_2=0\\)."}});

LESSON(123,{concept:"The pseudo-inverse of an invertible matrix.",
 asked:String.raw`If \(A\) is square and non-singular, what does \(A^+=(A^TA)^{-1}A^T\) simplify to?`,
 prereq:["Inverse of a product: (XY)⁻¹ = Y⁻¹X⁻¹."],
 idea:String.raw`<p>For invertible \(A\): \((A^TA)^{-1}A^T=A^{-1}(A^T)^{-1}A^T=A^{-1}\). The pseudo-inverse generalises the inverse, so when the true inverse exists they coincide.</p>`,
 steps:["(AᵀA)⁻¹ = A⁻¹(Aᵀ)⁻¹ because both factors are invertible.","Multiply by Aᵀ: (Aᵀ)⁻¹Aᵀ = I.","So A⁺ = A⁻¹."],
 match:"\\(A^{-1}\\)",
 wrong:{"\\(A^2\\)":"Squaring has nothing to do with inversion.","\\(A^T\\)":"Aᵀ = A⁻¹ only for orthogonal A.","\\(A^TA\\)":"That is the matrix whose inverse appears inside the formula, not the result.","None":"A⁻¹ is correct."},
 tip:"Remember the hierarchy: the pseudo-inverse reduces to the ordinary inverse whenever the latter exists.",
 practice:{q:"For an orthogonal matrix Q, the pseudo-inverse Q⁺ equals:",o:["Qᵀ","Q","I","0","None"],a:"a",hint:"Q is invertible; what is its inverse?",sol:"\\(Q^+=Q^{-1}=Q^T\\)."}});

LESSON(146,{concept:"The output of the Gram–Schmidt process.",
 asked:"What does Gram–Schmidt produce? (Check whether the true result is listed.)",
 prereq:["Orthonormal sets, span."],
 idea:"<p>Gram–Schmidt produces an <b>orthonormal set with the same span</b> as the input vectors. None of the options says this, so the answer is <b>None</b>.</p>",
 steps:["The output is orthonormal, independent, and spans the same space.","Options (a)–(d) contradict this.","Choose None."],
 match:"None",
 wrong:{"change in span":"The span is preserved; each e_j is a combination of a₁…a_j and vice versa.","dependent vectors":"Orthonormal vectors are always independent.","zero vectors":"Every output vector has length 1.","determinant":"The process outputs vectors, not a number."},
 tip:"Compare with the other wording of this question (“converts vectors into…”), where “orthonormal vectors” IS listed and is the answer.",
 practice:{q:"Gram–Schmidt applied to independent a₁, a₂, a₃ gives e₁, e₂, e₃. Then span{e₁, e₂} equals:",o:["span{a₁, a₂}","span{a₃}","span{a₁}","Only the zero vector","None"],a:"a",hint:"e₁ and e₂ are built only from a₁ and a₂.",sol:"At every stage, span{e₁…e_k} = span{a₁…a_k}."}});

LESSON(195,{concept:"The purpose of Gram–Schmidt.",
 asked:"Into what does Gram–Schmidt convert a set of vectors?",
 prereq:["Orthonormal vectors."],
 idea:String.raw`<p>Subtract projections so that the vectors become perpendicular, then divide each by its length. The result is an <b>orthonormal</b> set.</p>`,
 steps:["Projection removal makes the vectors orthogonal.","Normalising makes each one unit length.","Orthogonal + unit length = orthonormal."],
 match:"orthonormal vectors",
 wrong:{"zero vectors":"Every output vector has length 1, not 0.","diagonal vectors":"The outputs are generally full vectors (as in the QR computation question).","dependent":"Orthonormal vectors are always independent.","None":"Orthonormal vectors is correct."},
 tip:"This exact question appears on pages 195, 210 and 230, with the options in a different order each time. Read the words, not the letter.",
 practice:{q:"After Gram–Schmidt, e₁ · e₂ equals:",o:["0","1","‖a₁‖","−1","None"],a:"a",hint:"Orthonormal vectors are perpendicular.",sol:"Perpendicular vectors have dot product 0."}});

LESSON(244,{concept:"When QR is preferred to LU.",
 asked:"For which kind of matrix is QR particularly advantageous over LU?",
 terms:String.raw`<b>Ill-conditioned</b>: small changes (or rounding errors) in the data cause large changes in the solution. Measured by the condition number \(\kappa(A)\).`,
 prereq:["Orthogonal matrices preserve lengths."],
 idea:String.raw`<p>Multiplying by an orthogonal \(Q\) does not stretch vectors, so it does not magnify rounding errors. LU can create large multipliers that do. For <b>ill-conditioned</b> systems (and least-squares problems) QR is therefore more stable, at about twice the cost of LU.</p>`,
 steps:["QR's advantage is numerical stability.","Stability matters most when the matrix is ill-conditioned.","Choose ill-conditioned."],
 match:"ill-conditioned",
 wrong:{"diagonal":"A diagonal system is trivial: just divide. No decomposition is needed.","symmetric positive definite":"For SPD matrices, Cholesky is the method of choice (cheapest and stable).","triangular":"Triangular systems are solved directly by substitution.","None":"Ill-conditioned is correct."},
 tip:"Pair each method with its best use: Cholesky → SPD; LU → many right-hand sides; QR → ill-conditioned or least squares; iterative → large sparse.",
 practice:{q:"Which method is best suited to an overdetermined least-squares problem?",o:["QR decomposition","Cholesky without modification","Jacobi","Cramer's rule","None"],a:"a",hint:"Which factorisation works for rectangular matrices with independent columns?",sol:"QR works for rectangular A: \\(Rx=Q^Tb\\) gives the least-squares solution."}});

LESSON(293,{concept:"The pseudo-inverse formula for a matrix with independent columns.",
 asked:String.raw`Which expression is \(A^+\) when the columns of \(A\) are linearly independent (typically \(m>n\))?`,
 prereq:["Transpose and inverse.","Least squares: normal equations \\(A^TAx=A^Tb\\)."],
 idea:String.raw`<p>The least-squares solution satisfies the normal equations \(A^TAx=A^Tb\). Independent columns make \(A^TA\) (\(n\times n\)) invertible, so \(x=(A^TA)^{-1}A^Tb\). Hence \(A^+=(A^TA)^{-1}A^T\). (For independent <i>rows</i> it would be \(A^T(AA^T)^{-1}\).)</p>`,
 steps:["Start from the normal equations AᵀAx = Aᵀb.","AᵀA is invertible because the columns are independent.","x = (AᵀA)⁻¹Aᵀb, so A⁺ = (AᵀA)⁻¹Aᵀ."],
 match:"\\((A^TA)^{-1}A^T\\)",
 answerNote:"On this page options (c) and (e) are printed identically (a setting error). Both state the correct formula, and either should be accepted.",
 wrong:{"\\((AA^T)^{-1}A^T\\)":"AAᵀ is m×m and singular when m > n. Also the sizes don't fit: (m×m)(n×m) is undefined unless m = n.","\\(A^T(AA^T)^{-1}\\)":"This is the right-inverse formula for independent ROWS (wide matrices), not columns.","None":"The formula is listed (twice)."},
 tip:"Check sizes: for A of size m×n, A⁺ must be n×m. Only (AᵀA)⁻¹Aᵀ is (n×n)(n×m) = n×m.",
 practice:{q:"A is 5×2 with independent columns. The size of A⁺ is:",o:["2×5","5×2","5×5","2×2","None"],a:"a",hint:"A⁺ = (AᵀA)⁻¹Aᵀ: multiply the sizes.",sol:"\\((2\\times2)(2\\times5)=2\\times5\\)."}});
