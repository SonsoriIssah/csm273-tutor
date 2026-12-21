// MCQ lessons, topic "special" (Batch 4). Format: see mcq-lessons-lu.js.
LESSON(23,{concept:"The defining property of an orthogonal matrix.",
 asked:"Which listed property does an orthogonal matrix satisfy? (None of them.)",
 terms:String.raw`<b>Orthogonal matrix</b>: a square matrix \(Q\) with \(Q^TQ=QQ^T=I\), so that \(Q^{-1}=Q^T\).`,
 prereq:["The transpose and the identity matrix.","Orthonormal vectors."],
 idea:String.raw`<p>\(Q\) is orthogonal when \(Q^TQ=I\). Then \(Q\) is invertible with \(Q^{-1}=Q^T\), and its columns are orthonormal.</p>
<p>Example: \(Q=\begin{bmatrix}0.6&-0.8\\0.8&0.6\end{bmatrix}\). Its columns \((0.6,0.8)\) and \((-0.8,0.6)\) have length 1 and dot product 0, so</p>
\[Q^TQ=\begin{bmatrix}0.6&0.8\\-0.8&0.6\end{bmatrix}\begin{bmatrix}0.6&-0.8\\0.8&0.6\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}.\]
<p>Now test the options. \(Q\) is invertible, so it is not singular. \(Q^{-1}\) is \(Q^T\), not \(-Q\). And \(Q\) need not be \(I\): the example above is not. <b>The defining property \(Q^TQ=I\) is not listed, so the answer is None.</b></p>
<p><b>Midsem link.</b> The permutation matrix \(P\) in \(PA=LU\) is orthogonal, so \(P^{-1}=P^T\).</p>`,
 steps:["Write the definition: QᵀQ = I, i.e. Q⁻¹ = Qᵀ.","Q is invertible (Q⁻¹ = Qᵀ), so it is not singular. Q⁻¹ = −Q is false, and Q = I is only one example.","The definition is not among the options, so choose None."],
 match:"None",
 answerNote:String.raw`The defining property \(Q^TQ=I\) (equivalently \(Q^{-1}=Q^T\)) is missing from the options, which is why None is correct.`,
 wrong:{"\\(\\det(Q)=0\\)":"Q is invertible (Q⁻¹ = Qᵀ), so it cannot have determinant 0. (Determinants were not on the midsem, but they are on the end-of-semester exam: see the determinant lessons.)","\\(Q^{-1}=-Q\\)":"The inverse is the TRANSPOSE, Q⁻¹ = Qᵀ, not −Q.","singular":"Q is always invertible, with inverse Qᵀ. Singular means not invertible.","\\(Q=I\\)":"I is one orthogonal matrix, but there are many others, e.g. [[0.6, −0.8], [0.8, 0.6]] or any permutation matrix."},
 tip:"Orthogonal ⇔ QᵀQ = I ⇔ Q⁻¹ = Qᵀ ⇔ the columns are orthonormal. If none of these forms is listed, answer None.",
 practice:{q:"Q = [[0.6, −0.8], [0.8, 0.6]] is orthogonal. Its inverse Q⁻¹ is:",o:["[[0.6, 0.8], [−0.8, 0.6]]","[[−0.6, 0.8], [−0.8, −0.6]]","[[0.6, −0.8], [0.8, 0.6]]","[[1, 0], [0, 1]]","None"],a:"a",hint:"For an orthogonal matrix, the inverse is the transpose.",sol:"Q⁻¹ = Qᵀ = [[0.6, 0.8], [−0.8, 0.6]]. (b) is −Q and (c) is Q itself; multiplying Q by (c) does not give I."}});

LESSON(24,{concept:"Skew-symmetric matrices.",
 asked:String.raw`Which equation defines a skew-symmetric matrix \(A\)?`,
 terms:String.raw`<b>Symmetric</b>: \(A^T=A\). <b>Skew-symmetric</b> (also called antisymmetric): \(A^T=-A\).`,
 prereq:["The transpose."],
 idea:String.raw`<p>\(A\) is skew-symmetric when \(A^T=-A\), i.e. \(a_{ji}=-a_{ij}\) for all \(i,j\). Taking \(i=j\) gives \(a_{ii}=-a_{ii}\), so <b>every diagonal entry is 0</b>.</p>
\[A=\begin{bmatrix}0&2&-1\\-2&0&4\\1&-4&0\end{bmatrix},\qquad A^T=\begin{bmatrix}0&-2&1\\2&0&-4\\-1&4&0\end{bmatrix}=-A.\]
<p>Compare: symmetric matrices mirror across the diagonal with the same sign, while skew-symmetric ones mirror with the opposite sign.</p>`,
 steps:["“Skew” flips the sign of the mirror image.","So the transpose equals the negative: Aᵀ = −A.","Check: every diagonal entry must then be 0."],
 match:String.raw`\(A^T=-A\)`,
 answerNote:String.raw`Watch the minus sign: option (a) \(A^T=A\) differs from the answer only by it, and it is the definition of <b>symmetric</b>.`,
 wrong:{"\\(A^T=A\\)":"That is the definition of SYMMETRIC. Skew-symmetric needs the minus sign: Aᵀ = −A.","\\(A^2=I\\)":"That defines an involutory matrix (A⁻¹ = A).","\\(A^T=A^{-1}\\)":"That defines an ORTHOGONAL matrix.","None":"(d) is correct, so None is wrong."},
 tip:"Symmetric Aᵀ = A; skew-symmetric Aᵀ = −A (zero diagonal); orthogonal Aᵀ = A⁻¹. Read the signs carefully: the options differ by a single symbol.",
 practice:{q:"For which value of k is A = [[0, 3], [k, 0]] skew-symmetric?",o:["−3","3","0","Any value","None"],a:"a",hint:"Skew-symmetric needs a₂₁ = −a₁₂.",sol:"a₂₁ = −a₁₂ = −3, so k = −3. The diagonal is already 0, as it must be. With k = 3 the matrix would be symmetric instead."}});

LESSON(121,{concept:"Diagonal matrices.",
 asked:"What defines a diagonal matrix?",
 terms:String.raw`<b>Off-diagonal entries</b>: all \(a_{ij}\) with \(i\ne j\). <b>Scalar matrix</b>: a diagonal matrix with all diagonal entries equal, i.e. \(kI\).`,
 prereq:["Square matrices and the main diagonal."],
 idea:String.raw`<p>A square matrix is <b>diagonal</b> when every entry off the main diagonal is zero. The diagonal entries themselves can be anything, including 0 and including different values.</p>
\[D=\begin{bmatrix}3&0&0\\0&0&0\\0&0&-2\end{bmatrix}\ \text{is diagonal.}\]
<p>Why they are easy: \(Dx=b\) splits into \(x_i=b_i/d_{ii}\), with no elimination at all. Every diagonal matrix is symmetric (and both upper and lower triangular), but most symmetric matrices are not diagonal.</p>`,
 steps:["Look away from the main diagonal.","Diagonal means every one of those entries is 0.","Nothing is required of the diagonal entries themselves."],
 match:"All off-diagonal entries are zero",
 wrong:{"All diagonal entries are equal":"That describes a scalar matrix kI, a special diagonal matrix. diag(1, 2, 3) is diagonal with unequal entries.","All entries are non-zero":"Every off-diagonal entry of a diagonal matrix IS zero.","square and symmetric":"Every diagonal matrix is square and symmetric, but [[1, 2], [2, 1]] is symmetric and not diagonal. So this is not the definition.","None":"The off-diagonal-zero option is correct."},
 tip:"Diagonal: zeros off the diagonal, anything on it. Asked 3 times in these papers.",
 practice:{q:"Which matrix is diagonal?",o:["[[3, 0, 0], [0, 0, 0], [0, 0, −2]]","[[1, 2], [0, 1]]","[[2, 2], [2, 2]]","[[0, 1], [1, 0]]","None"],a:"a",hint:"Check only the entries OFF the main diagonal.",sol:"(a) has zeros everywhere off the diagonal; the 0 on the diagonal is allowed. (b) is upper triangular, (c) has non-zero off-diagonal entries, and (d) is symmetric but not diagonal."}});

LESSON(275,{concept:"Symmetric matrices.",
 asked:"When is a matrix symmetric?",
 prereq:["The transpose."],
 idea:String.raw`<p>\(A\) is symmetric when \(A^T=A\), i.e. \(a_{ij}=a_{ji}\): the matrix is a mirror image of itself across the main diagonal. It must be square.</p>
\[\begin{bmatrix}1&2&3\\2&5&4\\3&4&6\end{bmatrix}\ \text{is symmetric: the entries at }(1,2)\text{ and }(2,1)\text{ are both }2,\text{ and so on.}\]
<p>Where it appears: Cholesky's method (\(A=LL^T\)) needs a symmetric, positive definite matrix.</p>`,
 steps:["Symmetric means equal to its own mirror image across the diagonal.","Mirroring across the diagonal is exactly what the transpose does.","So Aᵀ = A."],
 match:"transpose of the matrix equals the matrix itself",
 wrong:{"square of the matrix equals":"A² = A defines an IDEMPOTENT matrix.","zero matrix":"The zero matrix is symmetric, but so are many non-zero matrices. It is an example, not the definition.","inverse of the matrix equals":"A⁻¹ = A defines an involutory matrix.","None":"(e) is correct, so None is wrong."},
 tip:"Symmetric ⇔ Aᵀ = A ⇔ a_ij = a_ji. Quick check: compare each entry with its mirror across the diagonal.",
 practice:{q:"For which value of k is [[2, k], [5, 1]] symmetric?",o:["5","−5","2","1","None"],a:"a",hint:"The (1, 2) entry must equal the (2, 1) entry.",sol:"a₁₂ = a₂₁ gives k = 5. With k = −5 it would be neither symmetric nor skew-symmetric, because the diagonal is not zero."}});

LESSON(282,{concept:"Columns of an orthogonal matrix.",
 asked:String.raw`What do the columns of an orthogonal matrix \(Q\) form?`,
 terms:String.raw`<b>Orthonormal basis</b>: \(n\) orthonormal vectors in \(n\)-dimensional space. Every vector can be built from them.`,
 prereq:["Orthonormal vectors.","QᵀQ = I for orthogonal Q."],
 idea:String.raw`<p>Entry \((i,j)\) of \(Q^TQ\) is the dot product \(q_i\cdot q_j\) of columns \(i\) and \(j\). So \(Q^TQ=I\) says exactly:</p>
\[q_i\cdot q_j=\begin{cases}1,&i=j\ (\text{unit length})\\0,&i\ne j\ (\text{perpendicular})\end{cases}\]
<p>The \(n\) columns are therefore orthonormal. Orthonormal vectors are independent, and \(n\) independent vectors in \(n\) dimensions form a basis: an <b>orthonormal basis</b>.</p>
<p>Example: \(Q=\begin{bmatrix}0.6&-0.8\\0.8&0.6\end{bmatrix}\) has columns \((0.6,0.8)\) and \((-0.8,0.6)\). Each has length 1, and their dot product is 0.</p>`,
 steps:["Read QᵀQ = I entry by entry: column dot products.","Diagonal 1s mean unit lengths; off-diagonal 0s mean perpendicular columns.","n orthonormal columns in n dimensions form an orthonormal basis."],
 match:"An orthonormal basis",
 wrong:{"zero vectors":"Every column has length 1, so none is a zero vector.","linearly dependent":"Orthonormal vectors are always independent, and Q is invertible.","parallel":"The columns are perpendicular (dot products 0), the opposite of parallel.","None":"(a) is correct, so None is wrong."},
 tip:"Orthogonal matrix ⇔ orthonormal columns (and rows). QR decomposition builds exactly such a Q from the columns of A.",
 practice:{q:"The first column of a 2×2 orthogonal matrix is (0.6, 0.8). A possible second column is:",o:["(−0.8, 0.6)","(0.8, 0.6)","(−1.6, 1.2)","(0.6, 0.8)","None"],a:"a",hint:"The second column must have length 1 AND dot product 0 with the first.",sol:"(−0.8, 0.6): length 1 and dot product −0.48 + 0.48 = 0. (b) has dot product 0.96, (c) is perpendicular but has length 2, and (d) repeats the first column."}});
