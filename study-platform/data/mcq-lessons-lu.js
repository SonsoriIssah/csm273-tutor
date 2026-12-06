// MCQ lessons, topic "lu" (Batch 1). Key = smallest page number of the question's group (see core.js).
// match = a short text that identifies the correct option on every page of the group (options are shuffled between attempts).
// wrong = {text identifying a wrong option: why it is wrong}.
LESSON(1,{concept:"The defining convention of Doolittle's LU factorisation.",
 asked:String.raw`In \(A=LU\) by Doolittle's method, which factor is forced to have 1s on its main diagonal?`,
 terms:String.raw`<b>Main diagonal</b>: the entries \(a_{11},a_{22},\dots\). <b>Unit triangular</b>: triangular with 1s on that diagonal.`,
 prereq:["Lower and upper triangular matrices.","What LU decomposition is: A = LU."],
 idea:String.raw`<p>\(A=LU\) has more unknowns (\(n^2+n\)) than equations (\(n^2\)), so \(n\) entries must be fixed in advance. The convention decides which:</p><ul><li><b>Doolittle</b>: \(l_{ii}=1\) (unit <b>L</b>).</li><li><b>Crout</b>: \(u_{ii}=1\) (unit <b>U</b>).</li><li><b>Cholesky</b>: neither; \(U=L^T\).</li></ul><p>Memory aid: <b>D</b>oolittle ↔ “<b>D</b>own” (lower) triangle gets the ones; <b>C</b>rout ↔ “<b>C</b>eiling” (upper).</p>`,
 steps:["Recall that both L and U cannot be free: one diagonal must be fixed.","Doolittle fixes the diagonal of L to 1, so L is unit lower triangular.","So the matrix with ones on its diagonal is L."],
 match:String.raw`\(L\)`,
 wrong:{"\\(U\\)":"That is Crout's convention (unit upper triangular U).","Neither":"One diagonal must be fixed, otherwise the factorisation is not unique.","Both":"Fixing both diagonals leaves too few unknowns; in general no such factorisation exists.","None":"(a) L is correct, so “None” is wrong."},
 tip:"Learn the three conventions as a trio: Doolittle → l_ii = 1, Crout → u_ii = 1, Cholesky → U = Lᵀ. At least one MCQ in every attempt tests this.",
 practice:{q:"In Crout's method, which matrix has ones on its diagonal?",o:["\\(L\\)","\\(U\\)","Both","Neither","None"],a:"b",hint:"Crout is the mirror image of Doolittle.",sol:"Crout fixes \\(u_{ii}=1\\), so U is unit upper triangular, and the pivots sit on the diagonal of L."}});

LESSON(5,{concept:"What the numbers in L mean in an LU decomposition.",
 asked:"What are the entries below the diagonal of L in terms of Gaussian elimination?",
 terms:String.raw`<b>Multiplier</b>: the number \(m_{ik}=a_{ik}/a_{kk}\) such that \(R_i\leftarrow R_i-m_{ik}R_k\) creates a zero. <b>Your lecturer's sign is the opposite:</b> he calls \(m_{ik}=-a_{ik}/a_{kk}\) the multiplier (the row operation adds it) and writes \(l_{ik}=-m_{ik}\). Either way the entry of \(L\) is \(a_{ik}/a_{kk}\), so this question's answer does not change.`,
 prereq:["Gaussian elimination with row operations.","The idea A = LU."],
 idea:String.raw`<p>Gaussian elimination turns \(A\) into an upper triangular \(U\) by subtracting multiples of pivot rows. If you store each multiplier \(m_{ik}\) in position \((i,k)\) of a unit lower triangular matrix, that matrix is exactly \(L\), and \(A=LU\). Example: \(\begin{bmatrix}2&1\\6&5\end{bmatrix}\): \(R_2\leftarrow R_2-3R_1\) gives \(U=\begin{bmatrix}2&1\\0&2\end{bmatrix}\) and \(L=\begin{bmatrix}1&0\\3&1\end{bmatrix}\). Check: \(LU=\begin{bmatrix}2&1\\6&5\end{bmatrix}\). ✓</p>`,
 steps:["Elimination subtracts m × (pivot row) from each lower row.","Those m's are recorded below the diagonal of L.","So L's entries are the elimination multipliers."],
 match:"multipliers",
 wrong:{"diagonal entries of the original":"The diagonal of A ends up (changed) in U, not in L, and L's diagonal is all 1s in Doolittle form.","eigenvalues":"Eigenvalues are unrelated to LU; they are not visible in L or U (except for triangular A).","determinants":"Leading principal minors relate to whether LU exists, but L stores multipliers, and reduced row-echelon form is Gauss–Jordan, not LU.","None":"The multipliers option is correct."},
 tip:"If you remember “L stores the multipliers, U is the echelon form”, you can answer about five different LU MCQs.",
 practice:{q:"For A = [[4, 2], [8, 7]], what is l₂₁ in Doolittle's A = LU?",o:["0.5","2","8","3","None"],a:"b",hint:"Which multiple of row 1 removes the 8?",sol:"\\(l_{21}=8/4=2\\). Then \\(R_2-2R_1=[0,3]\\), so \\(U=\\begin{bmatrix}4&2\\\\0&3\\end{bmatrix}\\)."}});

LESSON(19,{concept:"The shape of the two factors in Doolittle's method.",
 asked:"Which description of Doolittle's output (L and U) is correct?",
 prereq:["Lower vs upper triangular.","Doolittle's convention (unit L)."],
 idea:String.raw`<p>Doolittle gives \(A=LU\) where \(L\) is <b>lower triangular with 1s on its diagonal</b> and \(U\) is a general <b>upper triangular</b> matrix. The letter tells you the shape: <b>L</b>ower, <b>U</b>pper.</p>`,
 steps:["L stands for lower triangular, U for upper triangular.","Doolittle puts the ones on L's diagonal.","Choose: lower triangular L with unit diagonal and upper triangular U."],
 match:"A lower triangular matrix L with ones on its diagonal and an upper triangular matrix U",
 wrong:{"lower diagonal matrix U":"Swaps the roles of L and U (and “lower diagonal” is not a standard term).","identity matrix for U":"U is not the identity; it holds the pivots and the upper part.","upper triangular matrix L":"L is LOWER triangular and U UPPER, never the other way round.","None":"One option correctly describes Doolittle."},
 tip:"Read the options slowly: examiners swap L/U and lower/upper in the distractors.",
 practice:{q:"Crout's method produces:",o:["Lower triangular L and unit upper triangular U","Unit lower triangular L and upper triangular U","Two diagonal matrices","An orthogonal Q and upper triangular R","None"],a:"a",hint:"Crout puts the ones on the other factor.",sol:"Crout: L is a general lower triangular matrix, U is upper triangular with \\(u_{ii}=1\\)."}});

LESSON(27,{concept:"Forward substitution, the first triangular solve in LU.",
 asked:"Which system does forward substitution solve?",
 terms:String.raw`<b>Forward</b> substitution solves a <b>lower</b> triangular system from the top equation down. <b>Back</b> substitution solves an <b>upper</b> triangular system from the bottom up.`,
 prereq:["A = LU turns Ax = b into L(Ux) = b.","Triangular systems."],
 idea:String.raw`<p>With \(A=LU\) and \(y=Ux\): first solve \(Ly=b\). \(L\) is lower triangular, so the first equation contains only \(y_1\), the second \(y_1,y_2\), and so on. Solve top-down: that is <b>forward</b> substitution. Then \(Ux=y\) is solved bottom-up by back substitution.</p>\[\begin{bmatrix}1&0\\3&1\end{bmatrix}\begin{bmatrix}y_1\\y_2\end{bmatrix}=\begin{bmatrix}5\\17\end{bmatrix}\Rightarrow y_1=5,\ y_2=17-3(5)=2\]`,
 steps:["Lower triangular means the first row has one unknown.","Solving starts at the top and moves down: forward.","That is the system Ly = b for the intermediate vector y."],
 match:"lower triangular system",
 answerNote:String.raw`On page 27 some formulas did not render. Option (e) there reads “The lower triangular system [blank] for the intermediate vector y”, and the blank is \(Ly=b\).`,
 wrong:{"upper triangular system":"Ux = y is solved by BACK substitution (bottom-up).","original system":"Forward substitution only works on a triangular system, not directly on A.","permutation matrix":"Px = b is just a reordering, not a substitution process.","None":"The Ly = b option is correct."},
 tip:"Lower ↔ forward ↔ Ly = b ↔ intermediate y. Upper ↔ back ↔ Ux = y ↔ final x. Learn the two chains.",
 practice:{q:"Solve Ly = b by forward substitution for L = [[1, 0], [2, 1]], b = [4, 11]ᵀ. What is y₂?",o:["3","11","4","7","None"],a:"a",hint:"Find y₁ from the first row, then substitute it into the second.",sol:"\\(y_1=4\\); \\(2(4)+y_2=11\\Rightarrow y_2=3\\)."}});

LESSON(42,{concept:"Back substitution, the second triangular solve in LU.",
 asked:"Which system does back substitution solve?",
 prereq:["Forward vs back substitution.","A = LU, y = Ux."],
 idea:String.raw`<p>After \(Ly=b\) gives \(y\), solve \(Ux=y\). \(U\) is upper triangular, so the LAST equation contains only \(x_n\); solve it and work <b>backwards</b> (upwards).</p>\[\begin{bmatrix}2&1\\0&4\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}5\\8\end{bmatrix}\Rightarrow x_2=2,\ x_1=\frac{5-2}{2}=1.5\]`,
 steps:["Upper triangular: the last row has one unknown.","Solve from the bottom up: back substitution.","That is Ux = y, giving the unknown vector x."],
 match:"upper triangular system",
 wrong:{"lower triangular system":"Ly = b is solved by FORWARD substitution.","permutation matrix":"A permutation system is just a reordering.","original system":"Back substitution needs a triangular system; A itself is not triangular.","None":"The Ux = y option is correct."},
 tip:"Back substitution always produces the FINAL answer x; forward substitution produces the helper vector y.",
 practice:{q:"In U x = y with U = [[3, 1], [0, 2]] and y = [7, 4]ᵀ, what is x₁?",o:["2","7/3","5/3","1","None"],a:"c",hint:"Find x₂ from the bottom row first.",sol:"\\(x_2=4/2=2\\); \\(3x_1+2=7\\Rightarrow x_1=5/3\\)."}});

LESSON(45,{concept:"When Cholesky decomposition can be used.",
 asked:"For which matrices does the factorisation A = LLᵀ (A = HᵀH) exist?",
 terms:String.raw`<b>Symmetric</b>: \(A^T=A\). <b>Positive definite</b>: \(x^TAx>0\) for all \(x\neq0\), equivalently all eigenvalues positive.`,
 prereq:["Symmetric and positive definite matrices (Special matrices topic).","Cholesky formulas use square roots."],
 idea:String.raw`<p>\(LL^T\) is always symmetric, so \(A\) must be symmetric. The diagonal formula \(l_{kk}=\sqrt{a_{kk}-\sum l_{ks}^2}\) needs a <b>positive</b> number under the root at every step, which holds exactly when \(A\) is positive definite. Hence: <b>symmetric positive definite</b>.</p>`,
 steps:["LLᵀ is symmetric, so A must be symmetric.","The square roots must be of positive numbers, which requires positive definiteness.","Answer: symmetric positive definite matrices."],
 match:"Symmetric positive definite",
 wrong:{"Only diagonal":"Far too restrictive: the exam's Cholesky matrices have many non-zero off-diagonal entries.","Singular":"A singular matrix has a zero eigenvalue, so it is not positive definite, and the square root step fails.","Any square":"A non-symmetric matrix can never equal LLᵀ.","None":"Symmetric positive definite is correct."},
 tip:"In the computation questions, notice that the Cholesky matrix is always symmetric (a₁₂ = a₂₁ = 4, etc.). That is your clue that the method applies.",
 practice:{q:"Which matrix can be Cholesky-factorised?",o:["[[4, 2], [2, 3]]","[[4, 2], [1, 3]]","[[1, 2], [2, 1]]","[[0, 1], [1, 0]]","None"],a:"a",hint:"Check symmetry, then check positive definiteness (the 2×2 leading minors must be > 0).",sol:"(a) is symmetric with minors \\(4>0\\) and \\(12-4=8>0\\). (b) is not symmetric. (c) has \\(\\det=-3<0\\). (d) has \\(a_{11}=0\\)."}});

LESSON(56,{concept:"Where LU decomposition comes from.",
 asked:"Which process produces L and U?",
 prereq:["Gaussian elimination.","Multipliers (see the 'entries of L' question)."],
 idea:"<p>LU is Gaussian elimination written down as a factorisation: U is the echelon (upper triangular) form that elimination reaches, and L records the multipliers used to get there.</p>",
 steps:["Elimination reduces A to an upper triangular (echelon) matrix: that is U.","The multipliers form L.","So LU is obtained from Gaussian elimination."],
 match:"Gaussian elimination",
 wrong:{"eigenvalues":"Eigenvalues come from det(A − λI) = 0, a different problem.","inverting":"LU avoids computing the inverse; solving with LU is cheaper than inverting.","determinants of all principal":"Determinants decide whether LU exists without pivoting, but they do not produce L and U.","None":"Gaussian elimination is correct."},
 tip:"Whenever an option says “Gaussian elimination” in an LU question, check it first: it is very often the intended answer.",
 practice:{q:"After Gaussian elimination of A without row swaps, the resulting upper triangular matrix is:",o:["L","U","P","Q","None"],a:"b",hint:"Which factor is upper triangular?",sol:"The echelon form reached by elimination is U."}});

LESSON(119,{concept:"The order of the solving steps once A = LU is known.",
 asked:"When solving Ax = b with LU, what is the first step?",
 prereq:["Forward and back substitution."],
 idea:String.raw`<p>Full procedure: (0) factorise \(A=LU\); (1) solve \(Ly=b\) by forward substitution; (2) solve \(Ux=y\) by back substitution. Step (0) is not listed, so the intended answer is step (1).</p>`,
 steps:["Ax = b becomes L(Ux) = b.","The unknown vector closest to b is y = Ux, from Ly = b.","So the first solving step is Ly = b by forward substitution."],
 match:"Solve the lower triangular system",
 answerNote:"Strictly, factorising A = LU comes first. Since that is not an option, the first solving step, Ly = b, is the intended answer.",
 wrong:{"determinant":"LU never requires the determinant (though det A = product of the uᵢᵢ comes for free).","Invert":"The point of LU is to AVOID inverting A.","Solve the upper triangular":"This mixes things up: U is paired with y (Ux = y), and back substitution is the SECOND step.","None":"The Ly = b option is the intended answer."},
 tip:"Watch for subtle typos in distractors, like “Ux = b” instead of “Ux = y”. They make an option wrong.",
 practice:{q:"After solving Ly = b, the next step in LU is:",o:["Solve Ux = y by back substitution","Compute A⁻¹","Solve Ly = x","Compute det A","None"],a:"a",hint:"Which unknown is still missing?",sol:"With y known, solve \\(Ux=y\\) from the bottom up to get x."}});

LESSON(133,{concept:"How row swaps are recorded in LU (partial pivoting).",
 asked:"What does the LU factorisation look like when rows are swapped during elimination?",
 terms:String.raw`<b>Partial pivoting</b>: before eliminating each column, swap in the row with the largest absolute value. <b>Permutation matrix</b> \(P\): the identity with its rows reordered.`,
 prereq:["Permutation matrices.","Gaussian elimination with row swaps."],
 idea:String.raw`<p>Elimination with swaps factorises the <b>row-swapped</b> matrix, so \(PA=LU\). Because \(P^{-1}=P^T\), this is the same as \(A=P^TLU\). The computation questions write it as \(A=PLU\), with their \(P\) being the transpose of this one.</p>`,
 steps:["Swapping rows of A = multiplying A on the left by a permutation matrix P.","Elimination then works on PA without further problems.","So PA = LU."],
 match:"\\(PA=LU\\)",
 wrong:{"\\(A=LU\\)":"This ignores the row swaps; it may not even exist when a zero pivot appears.","\\(LA=U\\)":"Not the standard form, and the swaps are missing.","\\(A=UL\\)":"Wrong order: the lower factor comes first.","None":"PA = LU is correct."},
 tip:"PA = LU and A = PLU are the same idea with P on different sides. In the PLU computation question, use A = PLU and remember PLy = b ⇒ Ly = Pᵀb.",
 practice:{q:"If P swaps rows 1 and 2, what is P⁻¹?",o:["P itself","−P","I","2P","None"],a:"a",hint:"Swap twice and you are back where you started.",sol:"A single swap undone by the same swap: \\(P^{-1}=P=P^T\\)."}});

LESSON(163,{concept:"Where the pivots end up in LU.",
 asked:"In A = LU, which matrix contains the pivots?",
 prereq:["Pivots in Gaussian elimination.","U is the echelon form."],
 idea:String.raw`<p>The pivots are the leading entries used during elimination. They remain on the diagonal of the final echelon form, which is \(U\). Useful consequence: \(\det A=u_{11}u_{22}\cdots u_{nn}\) (the product of the pivots, in Doolittle).</p>`,
 steps:["Pivots are the diagonal entries of the echelon form.","The echelon form is U.","So the pivots are on the diagonal of U."],
 match:"diagonal of the upper triangular",
 wrong:{"lower triangular matrix L":"L stores the multipliers (with 1s on its diagonal in Doolittle).","Both the L":"The pivots are not shared; they all appear on U's diagonal.","permutation":"P only records row swaps.","None":"The diagonal of U is correct."},
 tip:"In Crout's method the pivots move to the diagonal of L, but the standard answer (Doolittle / Gaussian elimination) is U.",
 practice:{q:"If U = [[2, 5], [0, −3]] in A = LU (Doolittle), what is det A?",o:["−6","6","−1","5","None"],a:"a",hint:"det A = det L · det U, and det L = 1.",sol:"\\(\\det A=1\\times(2)(-3)=-6\\)."}});

LESSON(216,{concept:"The efficiency advantage of LU over repeating Gaussian elimination.",
 asked:"Which method is best when the same A must be solved with many different b vectors?",
 prereq:["LU decomposition.","Cost of elimination."],
 idea:String.raw`<p>Factorising \(A=LU\) costs about \(\tfrac{2}{3}n^3\) operations, <b>once</b>. Each new \(b\) then needs only two triangular solves, about \(2n^2\) operations. Gaussian elimination would repeat the \(n^3\) work for every \(b\).</p>`,
 steps:["The expensive part depends only on A.","LU does that part once and reuses it.","Hence LU decomposition."],
 match:"LU decomposition",
 wrong:{"Gaussian elimination":"It must be repeated from scratch for each new b.","Gauss-Seidel":"An iterative method: it starts over for each b and may need many iterations.","Jacobi":"Also iterative, with the same drawback.","None":"LU decomposition is correct."},
 tip:"This is the same fact as the question “a major disadvantage of Gaussian elimination compared to LU”: it must be repeated for each new right-hand side.",
 practice:{q:"A major disadvantage of Gaussian elimination compared to LU decomposition is:",o:["It must be repeated for each new right-hand side","It only works for symmetric matrices","It is always less accurate","It cannot handle 3×3 systems","None"],a:"a",hint:"Think about what LU stores and reuses.",sol:"Elimination modifies b along with A, so every new b means redoing everything; LU keeps L and U."}});

LESSON(269,{concept:"Matching back substitution to the correct system.",
 asked:"Which system is solved by back substitution in LU? (Check whether it is listed at all.)",
 prereq:["Forward vs back substitution."],
 idea:String.raw`<p>Back substitution solves the <b>upper</b> triangular system \(Ux=y\). Look through the options: \(Ax=b\) is the original system and \(Ly=b\) is solved by <b>forward</b> substitution. \(Ux=y\) is not there, so the answer is <b>None</b>.</p>`,
 steps:["Back substitution ↔ upper triangular ↔ Ux = y.","Ux = y is not among the options.","Every listed option is wrong, so choose None."],
 match:"None",
 wrong:{"transpose":"No transpose is involved in plain LU.","pivoting":"Pivoting reorders rows; it is not what back substitution solves.","\\(Ax=b\\)":"A is not triangular, so substitution cannot be applied to it directly.","\\(Ly=b\\)":"Ly = b is the FORWARD substitution step."},
 tip:"“None” is a real answer in these Moodle papers, often when the correct statement simply is not listed. Check every option against the rule before you pick None.",
 practice:{q:"Forward substitution in LU solves:",o:["Ux = y","Ly = b","Ax = b","Px = b","None"],a:"b",hint:"Forward ↔ lower.",sol:"Forward substitution solves the lower triangular \\(Ly=b\\)."}});

LESSON(274,{concept:"The fixed diagonal in Doolittle's L.",
 asked:"What are the diagonal entries of L in Doolittle's method?",
 prereq:["Doolittle's convention (see the question 'which matrix has ones on its diagonal')."],
 idea:String.raw`<p>Doolittle sets \(l_{11}=l_{22}=\dots=l_{nn}=1\). This is a fixed choice, not something you compute. The pivots then sit on the diagonal of \(U\).</p>`,
 steps:["Doolittle: L is UNIT lower triangular.","Unit means every diagonal entry is 1.","Answer: all ones."],
 match:"All ones",
 wrong:{"Equal to the corresponding diagonal":"The diagonal of U holds the pivots; L's diagonal is fixed at 1.","All zeros":"Then L would be singular and A = LU would be impossible for an invertible A.","Arbitrary":"They are fixed (to 1) to make the factorisation unique.","None":"“All ones” is correct."},
 tip:"In the computation questions the printed L shows these 1s; do not try to compute them.",
 practice:{q:"In Crout's method, the diagonal of U is:",o:["All ones","All zeros","The pivots","Arbitrary","None"],a:"a",hint:"Crout mirrors Doolittle.",sol:"Crout fixes \\(u_{ii}=1\\); the pivots go on the diagonal of L instead."}});

LESSON(285,{concept:"The algebraic form of Cholesky decomposition.",
 asked:"How is A written in the Cholesky decomposition?",
 prereq:["Transpose.","Cholesky applies to symmetric positive definite A."],
 idea:String.raw`<p>Cholesky: \(A=LL^T\) with \(L\) lower triangular. Writing \(R=L^T\) (upper triangular), the same thing is \(A=R^TR\). This course writes \(A=H^TH\), which has the same shape as \(R^TR\).</p>`,
 steps:["The two factors of Cholesky are transposes of each other.","A lower factor times its transpose: LLᵀ = RᵀR with R = Lᵀ.","Option A = RᵀR matches."],
 match:"\\(A=R^TR\\)",
 wrong:{"\\(A=UU^T\\)":"With U upper triangular this would be an upper-times-lower product, the reverse order of Cholesky. Not the standard form.","\\(A=LU\\)":"General LU, where U is not the transpose of L.","\\(A=QR\\)":"QR decomposition (orthogonal times triangular), a different method.","None":"A = RᵀR is correct."},
 tip:"Spot Cholesky by the pattern “something-transpose times the same something”: LLᵀ, RᵀR, HᵀH.",
 practice:{q:"In the course notation A = HᵀH, the matrix Hᵀ is:",o:["Lower triangular","Upper triangular","Orthogonal","Diagonal","None"],a:"a",hint:"Look at where the zeros are in the given Hᵀ in the computation question.",sol:"\\(H\\) is upper triangular, so \\(H^T\\) is lower triangular, and forward substitution solves \\(H^Ty=b\\)."}});
