// MCQ lessons, topic "det" (Batch 5, added 2026-12-21 for the end-of-semester exam). Format: see mcq-lessons-lu.js.
LESSON(8,{concept:"What a zero determinant tells you about a matrix.",
 asked:String.raw`If \(\det(A)=0\), what can you say about \(A\)?`,
 terms:String.raw`<b>Singular</b> matrix: a square matrix with no inverse. <b>Invertible</b> (non-singular): \(A^{-1}\) exists.`,
 prereq:["What a determinant is.","The inverse of a matrix."],
 idea:String.raw`<p>The inverse is \(A^{-1}=\dfrac{1}{\det A}\,\text{adj}A\): it needs a division by \(\det A\). When \(\det A=0\) that division is impossible, so \(A\) has <b>no inverse</b>: it is <b>singular</b>. The same fact, said in other ways:</p><ul><li>the rows (and the columns) are linearly dependent;</li><li>\(Ax=0\) has solutions other than \(x=0\);</li><li>\(Ax=b\) has no solution or infinitely many, never exactly one.</li></ul><p>Example: \(\begin{vmatrix}1&2\\2&4\end{vmatrix}=4-4=0\). Row 2 is twice row 1, and the matrix is singular.</p>`,
 steps:["The inverse formula divides by det A.","With det A = 0 the inverse cannot exist.","A square matrix without an inverse is called singular."],
 match:"singular",
 wrong:{"diagonal matrix with zero entries":"A zero determinant does not force any shape: [[1, 2], [2, 4]] has determinant 0 and is not diagonal.","unique solution":"A unique solution for every b needs det A ≠ 0. With det A = 0 there is no solution or infinitely many.","has an inverse":"The opposite is true: A⁻¹ = adj A ÷ det A needs det A ≠ 0.","None":"“Singular” is listed and correct, so None is wrong."},
 tip:"Learn the chain: det A = 0 ⇔ singular ⇔ no inverse ⇔ dependent rows ⇔ Ax = 0 has nonzero solutions. Objective questions pick any link of it.",
 practice:{q:"For which k is the matrix [[2, k], [3, 6]] singular?",o:["k = 4","k = 3","k = 9","k = 0","None"],a:"a",hint:"Set the determinant 2·6 − 3k equal to 0.",sol:"det = 12 − 3k = 0 gives k = 4. Then row 2, (3, 6), is 1.5 times row 1, (2, 4)."}});

LESSON(18,{concept:"The determinant of an upper triangular matrix.",
 asked:"What is the determinant of an upper triangular matrix?",
 terms:String.raw`<b>Upper triangular</b>: every entry below the main diagonal is 0.`,
 prereq:["Cofactor expansion along a column.","The main diagonal."],
 idea:String.raw`<p>Expand along column 1. Below \(a_{11}\) every entry is 0, so only \(a_{11}\) times its cofactor survives, and that cofactor is again an upper triangular determinant. Repeat, and one diagonal entry comes out at each step:
\[\begin{vmatrix}a_{11}&a_{12}&a_{13}\\0&a_{22}&a_{23}\\0&0&a_{33}\end{vmatrix}=a_{11}a_{22}a_{33}.\]
The entries above the diagonal play no part. Example: \(\begin{vmatrix}2&7&-1\\0&3&5\\0&0&4\end{vmatrix}=2\cdot3\cdot4=24\).</p>`,
 steps:["Expand along the first column: only a₁₁ survives.","The block that is left is again upper triangular: repeat.","So the determinant is the product of the diagonal entries."],
 match:"product of the entries on its main diagonal",
 wrong:{"single row":"The product of one row has no special meaning; it is the diagonal entries that multiply together.","sum of all entries":"A determinant multiplies the diagonal entries; it never simply adds up the entries.","Always equal to zero":"Only when a diagonal entry is 0. The example above gives 24.","None":"The diagonal-product option is listed and correct."},
 tip:"Triangular (upper or lower) or diagonal: determinant = product of the diagonal. This is also why elimination gives det A = product of the pivots (times −1 for each row swap).",
 practice:{q:"What is the determinant of [[3, 8, −2], [0, −1, 6], [0, 0, 5]]?",o:["−15","15","10","0","None"],a:"a",hint:"Multiply the diagonal entries.",sol:"3 × (−1) × 5 = −15. The entries 8, −2 and 6 above the diagonal play no part."}});

LESSON(30,{concept:"What a minor is.",
 asked:"What are the minors of a 2×2 matrix?",
 terms:String.raw`<b>Minor</b> \(M_{ij}\): the determinant of the submatrix left after deleting row \(i\) and column \(j\). <b>Cofactor</b>: \(C_{ij}=(-1)^{i+j}M_{ij}\).`,
 prereq:["Determinants of small matrices."],
 idea:String.raw`<p>Every entry \(a_{ij}\) has a minor: cross out its row and its column and take the determinant of what is left. For \(\begin{bmatrix}a&b\\c&d\end{bmatrix}\) what is left is a single number (a 1×1 matrix, whose determinant is that number):
\[M_{11}=d,\quad M_{12}=c,\quad M_{21}=b,\quad M_{22}=a.\]
With the chessboard signs the cofactors are \(C_{11}=d,\ C_{12}=-c,\ C_{21}=-b,\ C_{22}=a\). Expanding along row 1 gives \(aC_{11}+bC_{12}=ad-bc\), the familiar formula.</p>`,
 steps:["Pick an entry and delete its row and its column.","Take the determinant of the submatrix that is left.","That number is the minor of the entry."],
 match:"determinant of the submatrix",
 wrong:{"Entire columns":"A minor deletes one row AND one column, and it is a number (a determinant), not a set of removed columns.","inverse transpose":"No inverse or transpose is involved: a minor is a determinant.","None":"The submatrix-determinant option is listed and correct."},
 tip:"Minor = determinant after deleting a row and a column. Cofactor = minor with the chessboard sign (−1)ⁱ⁺ʲ.",
 practice:{q:"For A = [[4, 7], [2, 6]], what is the minor M₁₂?",o:["2","7","−2","6","None"],a:"a",hint:"Delete row 1 and column 2.",sol:"Deleting row 1 and column 2 leaves [2], so M₁₂ = 2. The cofactor is C₁₂ = −2."}});

LESSON(31,{concept:"What the determinant measures geometrically.",
 asked:"What does the determinant of a matrix measure?",
 prereq:["A matrix as a linear transformation x ↦ Ax.","Area and volume."],
 idea:String.raw`<p>A square matrix \(A\) is a linear transformation: it sends each vector \(x\) to \(Ax\). It turns the unit square (2D) or the unit cube (3D) into a parallelogram or a parallelepiped, and \(|\det A|\) is its area or volume. So the determinant is the <b>factor by which the transformation represented by the matrix scales areas or volumes</b>. Its sign tells you whether the orientation is kept (+) or flipped (−).</p><p>Example: \(\begin{bmatrix}2&0\\0&3\end{bmatrix}\) stretches by 2 in one direction and by 3 in the other, so areas grow by \(\det=6\).</p>`,
 steps:["A square matrix represents a linear transformation.","That transformation changes every area (or volume) by the same factor.","That factor, with a sign for orientation, is the determinant."],
 match:"represented by the matrix",
 wrong:{"represented by the vector":"A vector is not a transformation; the determinant belongs to the square matrix.","Only the rank":"The determinant only tells you whether the rank is full (det ≠ 0) or not; it does not give the rank.","Only the eigenvalues":"The determinant is the product of the eigenvalues, one number, not the eigenvalues themselves.","None":"The scaling-factor option (for the matrix) is listed and correct."},
 tip:"Read the last word: the scaling factor of the transformation represented by the MATRIX, not the vector. |det A| scales area; det A = 0 squashes the space flat (page 137).",
 practice:{q:"A matrix A has det A = −3. A region of area 5 is transformed by A. What is the area of its image?",o:["15","−15","5/3","8","None"],a:"a",hint:"Areas scale by |det A|.",sol:"Areas scale by |−3| = 3, so the image has area 15. The minus sign only means the orientation is flipped."}});

LESSON(32,{concept:"Transposing does not change a determinant.",
 asked:String.raw`How are \(\det(A^T)\) and \(\det(A)\) related?`,
 terms:String.raw`<b>Transpose</b> \(A^T\): rows become columns, \((A^T)_{ij}=a_{ji}\).`,
 prereq:["Cofactor expansion along a row and along a column."],
 idea:String.raw`<p>\(\det(A^T)=\det(A)\). Expanding \(A^T\) along its first row is the same calculation as expanding \(A\) along its first column, and every row or column gives the same determinant. Check on a 2×2:
\[\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc,\qquad\begin{vmatrix}a&c\\b&d\end{vmatrix}=ad-cb.\]
A useful consequence: every rule about rows (swapping, multiplying, adding a multiple) holds for columns too.</p>`,
 steps:["Transposing turns rows into columns.","A determinant can be expanded along a row or a column with the same result.","So det(Aᵀ) = det(A)."],
 match:String.raw`\(\det(A^T)=\det(A)\)`,
 answerNote:String.raw`Watch the minus sign: \(\det(A^T)=-\det(A)\) differs from the answer by one symbol. (Determinants exist only for square matrices, so "any matrix" here means any square matrix.)`,
 wrong:{"\\(\\det(A^T)=-\\det(A)\\)":"There is no sign change: the 2×2 check gives ad − bc both ways. A sign change comes from swapping two rows, not from transposing.","\\(\\det(A^T)=0\\)":"Only when det A itself is 0.","\\(\\det(A^T)=1\\)":"Only when det A itself is 1.","None":"det(Aᵀ) = det(A) is listed and correct."},
 tip:"Transpose: no change. Row swap: sign changes. One row × k: det × k. Whole n×n matrix × k: det × kⁿ.",
 practice:{q:"If det A = 7 for a 3×3 matrix A, what is det(Aᵀ)?",o:["7","−7","1/7","49","None"],a:"a",hint:"Transposing changes nothing.",sol:"det(Aᵀ) = det A = 7."}});

LESSON(64,{concept:"The determinant of a triangular matrix.",
 asked:"What is the determinant of a triangular matrix (upper or lower)?",
 terms:"<b>Triangular</b>: all entries on one side of the main diagonal are 0. Upper triangular: zeros below it; lower triangular: zeros above it.",
 prereq:["Cofactor expansion.","The main diagonal."],
 idea:String.raw`<p>For a lower triangular matrix expand along row 1 (only \(a_{11}\) is nonzero); for an upper triangular one expand along column 1. Either way one diagonal entry comes out and a smaller triangular matrix is left. So the determinant is the <b>product of the diagonal entries</b>:
\[\begin{vmatrix}2&0&0\\5&-1&0\\4&3&6\end{vmatrix}=2\cdot(-1)\cdot6=-12.\]</p><p>Do not confuse it with the <b>trace</b>, the SUM of the diagonal entries (here \(2-1+6=7\)).</p>`,
 steps:["Expand along the row or column that has only one nonzero entry.","One diagonal entry comes out; a smaller triangular matrix is left.","Repeat: the determinant is the product of the diagonal entries."],
 match:"product of the elements on the main diagonal",
 wrong:{"sum of all the elements on the main diagonal":"That sum is the TRACE, a different number. (The trace is the sum of the eigenvalues; the determinant is their product.)","single row":"The product of one row has no special meaning; it is the diagonal entries that multiply together.","Always equal to zero":"Only when a diagonal entry is 0. The example above gives −12.","None":"The diagonal-product option is listed and correct."},
 tip:"Product, not sum: for a triangular matrix, product of the diagonal = determinant and sum of the diagonal = trace. Pages 18, 111 and 277 ask the same thing; on page 111 the right fact is missing, so the answer there is None.",
 practice:{q:"What is the determinant of [[2, 0, 0], [5, −1, 0], [4, 3, 6]]?",o:["−12","7","12","0","None"],a:"a",hint:"It is lower triangular: multiply the diagonal.",sol:"2 × (−1) × 6 = −12. (7 is the trace, the sum of the diagonal.)"}});

LESSON(75,{concept:"What kind of object a determinant is.",
 asked:"What is the determinant of a matrix?",
 terms:"<b>Scalar</b>: a single number (as opposed to a vector or a matrix).",
 prereq:["Square matrices."],
 idea:String.raw`<p>The determinant turns a <b>square</b> matrix into <b>one number</b>, computed from its entries. For a 2×2: \(\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc\). For larger matrices, cofactor expansion reduces it to 2×2 determinants. It is not a matrix (the adjoint and the inverse are matrices) and not a vector.</p>`,
 steps:["A determinant is defined for a square matrix.","It is computed from all of the matrix's entries.","The result is a single number: a scalar."],
 match:"single scalar value",
 wrong:{"Another matrix":"Matrices built from A include Aᵀ, adj A and A⁻¹; the determinant is a number.","vector quantity":"It has no direction: it is one number. (Its sign is about orientation, not direction.)","depends only on the variables":"It depends on all the entries of the matrix, whatever they are.","None":"The single-scalar option is listed and correct."},
 tip:"Determinant → one number; it exists only for square matrices.",
 practice:{q:"What is det [[3, 5], [1, 4]]?",o:["7","17","12","[[4, −5], [−1, 3]]","None"],a:"a",hint:"ad − bc.",sol:"3·4 − 5·1 = 12 − 5 = 7: one number. ([[4, −5], [−1, 3]] is the adjoint, a matrix.)"}});

LESSON(76,{concept:"The determinant of the identity matrix.",
 asked:String.raw`What is the determinant of the \(3\times3\) identity matrix?`,
 terms:String.raw`<b>Identity</b> \(I_n\): 1s on the main diagonal, 0s elsewhere. \(AI=IA=A\).`,
 prereq:["Determinant of a diagonal (triangular) matrix: the product of the diagonal."],
 idea:String.raw`<p>\(I_3\) is diagonal, so its determinant is the product of its diagonal: \(1\cdot1\cdot1=1\). The same holds for every size: \(\det I_n=1\). Geometrically, the identity changes nothing, so it scales areas and volumes by 1.</p>`,
 steps:["The identity is a diagonal matrix.","Its determinant is the product of the diagonal entries.","1 × 1 × 1 = 1."],
 match:"1",
 answerNote:"Careful: −1 differs from the answer only by its sign.",
 wrong:{"3":"3 is the TRACE of I₃ (1 + 1 + 1), not its determinant.","0":"A zero determinant would make I singular, but I is invertible (I⁻¹ = I).","-1":"There is no sign change: the product of the diagonal is (+1)(+1)(+1) = +1.","None":"1 is listed and correct."},
 tip:"det I = 1 for every size. Combined with det(kA) = kⁿ det A: det(kIₙ) = kⁿ.",
 practice:{q:"What is det(5I) for the 3×3 identity I?",o:["125","5","15","1","None"],a:"a",hint:"5I is diagonal with 5s on the diagonal.",sol:"5 × 5 × 5 = 125. (In general det(kA) = kⁿ det A, here 5³ × 1.)"}});

LESSON(80,{concept:"Multiplying one row by a scalar.",
 asked:String.raw`If one row of \(A\) is multiplied by \(k\), what happens to \(\det(A)\)?`,
 prereq:["Cofactor expansion along a row."],
 idea:String.raw`<p>Expand the determinant along the row that was multiplied. Every term is (entry of that row) × (its cofactor), and the cofactors do not involve that row. So every term gains exactly one factor \(k\), and
\[\det(\text{new})=k\,\det(A).\]</p><p>Compare: multiplying the WHOLE \(n\times n\) matrix by \(k\) multiplies every row, so \(\det(kA)=k^n\det A\).</p>`,
 steps:["Expand along the multiplied row.","Each term contains that row's entry once, so it gains one factor k.","So the determinant is multiplied by k."],
 match:String.raw`\(k\) times the original`,
 wrong:{"\\(k^2\\) times":"The factor k appears once in each term of the expansion along that row, not twice.","\\(k^n\\) times":"kⁿ is for multiplying the WHOLE matrix by k (all n rows). One row gives one factor k.","divided by":"Multiplying a row multiplies the determinant; it does not divide it.","None":"k times the original determinant is listed and correct."},
 tip:"One row × k → det × k. Whole matrix × k → det × kⁿ. Row swap → det × (−1). Add a multiple of one row to another → no change.",
 practice:{q:"det A = 6 for a 3×3 matrix A. B is A with row 2 multiplied by −2. What is det B?",o:["−12","12","−48","3","None"],a:"a",hint:"Only one row is multiplied.",sol:"det B = −2 × 6 = −12. (Multiplying all of A by −2 would give (−2)³ × 6 = −48.)"}});

LESSON(82,{concept:"A matrix with a row of zeros.",
 asked:"If a row of a matrix is entirely zero, what is its determinant?",
 prereq:["Cofactor expansion along a row."],
 idea:String.raw`<p>Expand along the zero row: every term is \(0\times C_{ij}=0\), so the determinant is exactly 0, whatever the other rows are. It also makes sense geometrically: the rows are dependent (the zero row is 0 times any other row), and the transformation squashes the space flat.</p>`,
 steps:["Expand along the zero row.","Every term has a factor 0.","So the determinant is 0."],
 match:"exactly zero",
 wrong:{"negative":"Expanding along the zero row gives exactly 0, which is not negative.","equal to one":"Expanding along the zero row gives 0, not 1.","remains unchanged":"Unchanged from what? A zero row forces the determinant to be 0 whatever the other rows are.","None":"“Exactly zero” is listed and correct."},
 tip:"A zero row or zero column, two equal rows or columns, or two proportional rows or columns: the determinant is 0 at a glance.",
 practice:{q:"What is det [[3, 1, 4], [0, 0, 0], [2, 7, 1]]?",o:["0","22","−22","3","None"],a:"a",hint:"Look at row 2.",sol:"Row 2 is all zeros, so the determinant is 0 with no arithmetic."}});

LESSON(98,{concept:"A matrix with two identical columns.",
 asked:"If a square matrix has two identical columns, what is its determinant?",
 prereq:["Swapping two columns changes the sign of a determinant.","Adding a multiple of one column to another leaves it unchanged."],
 idea:String.raw`<p>Two ways to see it is 0:</p><ul><li>Swap the two equal columns: the matrix stays the same, but the determinant changes sign. So \(\det A=-\det A\), which forces \(\det A=0\).</li><li>Subtract one of the equal columns from the other: the determinant is unchanged and a zero column appears, so it is 0.</li></ul><p>The same holds for two identical rows, and for two proportional rows or columns.</p>`,
 steps:["Swapping the two equal columns leaves the matrix unchanged.","But a swap changes the sign of the determinant: det A = −det A.","So det A = 0."],
 match:"0",
 wrong:{"1":"Nothing makes it 1. The swap argument forces det A = −det A, so it is 0.","sum of diagonal entries":"That is the TRACE, not the determinant.","product of diagonal entries":"That is the determinant only of a TRIANGULAR matrix. Here the identical columns force 0.","None":"0 is listed and correct."},
 tip:"Equal or proportional rows or columns → determinant 0 at a glance. Look for them before you start any arithmetic.",
 practice:{q:"What is det [[2, 5, 2], [1, −3, 1], [4, 0, 4]]?",o:["0","−6","24","8","None"],a:"a",hint:"Compare columns 1 and 3.",sol:"Columns 1 and 3 are both (2, 1, 4), so the determinant is 0 without any arithmetic."}});

LESSON(111,{concept:"The determinant of a triangular matrix, when the right fact is missing.",
 asked:"What is the determinant of a triangular matrix equal to?",
 prereq:["The determinant of a triangular matrix (pages 18 and 64)."],
 idea:String.raw`<p>The determinant of a triangular matrix is the <b>product of its diagonal entries</b> (expand along the row or column with a single nonzero entry, and repeat). Read the options: none of them says this. So the answer is <b>None</b>.</p>`,
 steps:["Recall the fact: product of the diagonal entries.","Check every option against it: none states it.","So choose None."],
 match:"None",
 wrong:{"largest entry":"The size of the largest entry has nothing to do with the determinant.","always zero":"Only when a diagonal entry is 0; e.g. a triangular matrix with diagonal 2, 3, 4 has determinant 24.","sum of all its entries":"Determinants multiply diagonal entries; they never simply add the entries.","product of entries in any row":"It is the product of the DIAGONAL entries, not of a row."},
 tip:"When you know the right fact and it is not among the options, choose None with confidence. Compare pages 18, 64, 204 and 277, where the product of the diagonal IS listed.",
 practice:{q:"Which of these is the determinant of a lower triangular matrix?",o:["Its trace","The product of its diagonal entries","Always 1","Its largest diagonal entry","None"],a:"b",hint:"Lower or upper makes no difference.",sol:"Expanding along row 1 (only a₁₁ is nonzero) and repeating gives the product of the diagonal entries."}});

LESSON(124,{concept:"Facts about determinants: testing each statement.",
 asked:"Which statement correctly describes a determinant?",
 prereq:["What a determinant is.","The trace of a matrix."],
 idea:String.raw`<p>Test each statement:</p><ul><li><b>Exists for all matrices?</b> No: only for square matrices.</li><li><b>A vector?</b> No: it is one number (a scalar).</li><li><b>Equal to the trace?</b> No: the trace is the SUM of the diagonal (the sum of the eigenvalues), the determinant is the product of the eigenvalues. \(\begin{bmatrix}2&0\\0&3\end{bmatrix}\): trace 5, determinant 6.</li><li><b>Always zero?</b> No: \(\det I=1\).</li></ul><p>Every listed statement is false, so the answer is <b>None</b>.</p>`,
 steps:["Check each statement with a small example.","Each one fails.","So choose None."],
 match:"None",
 wrong:{"exists for all matrices":"Only square matrices have a determinant.","vector quantity":"A determinant is a single number (a scalar), with no direction.","equal to the trace":"The trace is the SUM of the diagonal (sum of the eigenvalues); the determinant is the PRODUCT of the eigenvalues. [[2, 0], [0, 3]]: trace 5, determinant 6.","always zero":"Only singular matrices have determinant 0; det I = 1."},
 tip:"A quick counterexample kills a false statement: keep I and diag(2, 3) in mind.",
 practice:{q:"For A = [[2, 0], [0, 3]], which is true?",o:["det A = 6 and trace A = 5","det A = trace A","det A = 5","det A = 0","None"],a:"a",hint:"Product versus sum of the diagonal.",sol:"det A = 2·3 = 6 and trace A = 2 + 3 = 5: different numbers."}});

LESSON(137,{concept:"What a zero determinant means geometrically.",
 asked:"What does a determinant equal to zero imply about the space?",
 prereq:["The determinant as an area or volume scaling factor (page 31)."],
 idea:String.raw`<p>\(|\det A|\) is the factor by which \(A\) scales areas (2D) or volumes (3D). If \(\det A=0\), every area or volume becomes 0: the transformation <b>squashes the space into a lower dimension</b>, the plane onto a line (or a point), 3D space onto a plane or a line. That is why \(A\) has no inverse: you cannot undo a squash, since many vectors land on the same image.</p><p>Example: \(\begin{bmatrix}1&2\\2&4\end{bmatrix}\) has determinant 0 and maps the whole plane onto the line through \((1,2)\).</p>`,
 steps:["|det A| scales areas and volumes.","det A = 0 makes every area or volume 0.","So the space collapses into a lower dimension."],
 match:"collapses into a lower dimension",
 wrong:{"expands in volume":"Expansion means |det A| > 1, not 0.","doubles":"That would be |det A| = 2.","pure rotation":"A rotation keeps areas: its determinant is 1.","None":"The collapse option is listed and correct."},
 tip:"det = 0 ⇔ squashed flat ⇔ singular ⇔ no inverse. |det| > 1 expands, |det| < 1 shrinks, det < 0 flips the orientation.",
 practice:{q:"The matrix [[1, 2], [2, 4]] maps the whole plane onto…",o:["a line through the origin","the whole plane","a circle","a single point other than the origin","None"],a:"a",hint:"Its columns are parallel.",sol:"det = 4 − 4 = 0. Both columns are multiples of (1, 2), so every image Ax = (x₁ + 2x₂)·(1, 2) lies on the line through the origin in the direction (1, 2)."}});

LESSON(139,{concept:"The inverse of a 2×2 matrix.",
 asked:String.raw`What is the inverse of \(\begin{bmatrix}a&b\\c&d\end{bmatrix}\)?`,
 prereq:["The determinant ad − bc.","A·A⁻¹ = I."],
 idea:String.raw`<p>Swap \(a\) and \(d\), change the signs of \(b\) and \(c\), and divide by the determinant \(ad-bc\):
\[\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}.\]
Check: \(\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}=\begin{bmatrix}ad-bc&0\\0&ad-bc\end{bmatrix}\), so dividing by \(ad-bc\) gives \(I\). The matrix \(\begin{bmatrix}d&-b\\-c&a\end{bmatrix}\) is the adjoint of the 2×2 matrix.</p>`,
 steps:["Denominator: the determinant ad − bc (a minus sign).","Swap the diagonal entries a and d.","Negate the off-diagonal entries b and c."],
 match:String.raw`\(\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}\)`,
 answerNote:"The four formulas differ only in signs, so check two things: the fraction has ad − bc (minus), and the matrix is [[d, −b], [−c, a]] (a and d swapped and kept positive, b and c negated). Only one option has both.",
 wrong:{"\\frac":"This differs from the correct formula in a sign: the fraction must be 1/(ad − bc), and the matrix must be [[d, −b], [−c, a]] (swap a and d, negate b and c). Multiply it by the original matrix: it does not give I.","None":"The correct formula is listed."},
 tip:"“Swap, negate, divide”: swap a and d, negate b and c, divide by ad − bc. Check with A·A⁻¹ = I on a quick example.",
 practice:{q:"What is the inverse of [[4, 7], [2, 6]]?",o:["(1/10)·[[6, −7], [−2, 4]]","(1/10)·[[−6, 7], [2, −4]]","(1/38)·[[6, −7], [−2, 4]]","(1/10)·[[4, −7], [−2, 6]]","None"],a:"a",hint:"ad − bc = 24 − 14.",sol:"det = 4·6 − 7·2 = 10. Swap 4 and 6, negate 7 and 2: (1/10)·[[6, −7], [−2, 4]]."}});

LESSON(149,{concept:"The determinant of a 2×2 matrix as an area.",
 asked:"For a 2×2 matrix, what does the absolute value of the determinant represent?",
 prereq:["Vectors in the plane.","Area of a parallelogram."],
 idea:String.raw`<p>The columns \(u=(a,c)\) and \(v=(b,d)\) of \(\begin{bmatrix}a&b\\c&d\end{bmatrix}\) span a parallelogram, and its area is \(|ad-bc|=|\det A|\). (The matrix sends the unit square to this parallelogram, so this is the scaling-factor idea of page 31.) The rows span a parallelogram with the same area, since \(\det A^T=\det A\).</p><p>Example: \(u=(3,1)\), \(v=(1,2)\): area \(=|3\cdot2-1\cdot1|=5\).</p>`,
 steps:["Write the column vectors of the matrix.","They span a parallelogram.","Its area is |det A|."],
 match:"area of the parallelogram",
 wrong:{"sum of the entries":"The determinant multiplies entries (ad − bc); it does not add them all.","perimeter":"A perimeter is a length; |det A| is an area.","length of the diagonal":"A length again; |det A| measures area.","None":"The parallelogram-area option is listed and correct."},
 tip:"2×2: |det| = area of the parallelogram of the columns. 3×3: |det| = volume of the parallelepiped.",
 practice:{q:"What is the area of the parallelogram with sides u = (3, 1) and v = (1, 2)?",o:["5","7","6","−5","None"],a:"a",hint:"Put u and v as the columns and take |det|.",sol:"|det [[3, 1], [1, 2]]| = |3·2 − 1·1| = 5. An area is never negative, so −5 is out."}});

LESSON(168,{concept:"Multiplying every element of one row by a constant.",
 asked:String.raw`If each element of one row of a determinant is multiplied by \(k\), what does the determinant become?`,
 prereq:["Cofactor expansion along a row (page 80 asks the same thing)."],
 idea:String.raw`<p>Expand along that row: each term is (entry) × (cofactor), the cofactors do not involve that row, and each entry now carries one factor \(k\). So the determinant becomes \(k\) times the original. Example: \(\begin{vmatrix}1&2\\3&4\end{vmatrix}=-2\) and \(\begin{vmatrix}5&10\\3&4\end{vmatrix}=20-30=-10=5\times(-2)\).</p>`,
 steps:["Expand along the multiplied row.","Each term gains one factor k.","So the determinant is multiplied by k."],
 match:String.raw`\(k\) times the original determinant`,
 wrong:{"\\(k^n\\) times":"kⁿ is for multiplying the whole n×n matrix by k. One row gives one factor k.","\\(1/k\\) times":"Multiplying a row multiplies the determinant by k; it does not divide it.","Unchanged":"Only adding a multiple of one row to ANOTHER row leaves the determinant unchanged.","None":"k times the original determinant is listed and correct."},
 tip:"Same rule as page 80. The trap options are kⁿ (whole matrix) and 1/k (upside down).",
 practice:{q:"A 2×2 matrix has determinant 4. Row 1 is multiplied by 3 and row 2 by 5. What is the new determinant?",o:["60","12","20","4","None"],a:"a",hint:"Each multiplied row multiplies the determinant by its factor.",sol:"4 × 3 × 5 = 60."}});

LESSON(208,{concept:"Swapping two rows changes the sign.",
 asked:"What does swapping two rows of a matrix do to its determinant?",
 prereq:["The 2×2 determinant ad − bc."],
 idea:String.raw`<p>A row swap <b>multiplies the determinant by −1</b> (it changes the sign). 2×2 check: \(\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc\), and with the rows swapped \(\begin{vmatrix}c&d\\a&b\end{vmatrix}=cb-da=-(ad-bc)\). That fact is not among the options, so the answer is <b>None</b>.</p>`,
 steps:["Try a 2×2: swapping the rows turns ad − bc into bc − ad.","So a swap changes the sign of the determinant.","No option says this, so choose None."],
 match:"None",
 wrong:{"unchanged":"Swapping changes the sign (ad − bc becomes bc − ad). Only adding a multiple of one row to another leaves it unchanged.","squares":"A swap changes the sign; it never squares the determinant.","doubles":"A swap changes the sign; it never doubles the determinant.","makes the determinant zero":"Only when the two rows were equal, and then the determinant was already 0."},
 tip:"Row swap → × (−1). Count the swaps in partial pivoting: det A = (−1)^(number of swaps) × product of the pivots.",
 practice:{q:"det A = 5. B is A with rows 1 and 3 swapped and then rows 2 and 3 swapped. What is det B?",o:["5","−5","0","25","None"],a:"a",hint:"Each swap changes the sign.",sol:"Two swaps: 5 → −5 → 5."}});

LESSON(214,{concept:"Which matrices have a determinant.",
 asked:"For which matrices is the determinant defined?",
 prereq:["The size m×n of a matrix."],
 idea:String.raw`<p>The determinant is defined only for <b>square</b> matrices (\(n\times n\)): the expansion repeatedly deletes one row AND one column, which only works out when there are as many rows as columns. A 2×3 matrix, a single row or a single column (unless 1×1) has no determinant. (For non-square matrices the course uses the pseudoinverse instead of the inverse.)</p>`,
 steps:["Cofactor expansion deletes one row and one column at a time.","That needs equal numbers of rows and columns.","So the determinant exists only for square matrices."],
 match:"square",
 wrong:{"single column":"A column (n×1, n > 1) is not square, so it has no determinant.","single row":"A row (1×n, n > 1) is not square, so it has no determinant.","rectangular":"Different numbers of rows and columns is exactly the case with NO determinant.","None":"“Square” is listed and correct."},
 tip:"Determinant, inverse, eigenvalues, trace: all need a square matrix.",
 practice:{q:"Which of these matrices has a determinant?",o:["A 3×3 matrix","A 2×3 matrix","A 3×1 column","A 1×4 row","None"],a:"a",hint:"Square only.",sol:"Only the 3×3 matrix is square."}});

LESSON(236,{concept:"The sign factor in a cofactor.",
 asked:String.raw`In Laplace expansion, what does \((-1)^{i+j}\) represent?`,
 prereq:["Minors and cofactors (page 30)."],
 idea:String.raw`<p>The cofactor is \(C_{ij}=(-1)^{i+j}M_{ij}\). The minor \(M_{ij}\) gives the size; \((-1)^{i+j}\) is only \(+1\) or \(-1\): the <b>sign factor</b>. It follows a chessboard pattern starting with + at the top left:
\[\begin{bmatrix}+&-&+\\-&+&-\\+&-&+\end{bmatrix}\]
Example: \(C_{12}=(-1)^{3}M_{12}=-M_{12}\).</p>`,
 steps:["(−1)ⁱ⁺ʲ is +1 when i + j is even and −1 when it is odd.","It multiplies the minor to make the cofactor.","So it is the sign factor of the cofactor (the chessboard pattern)."],
 match:"sign pattern",
 wrong:{"magnitude of the cofactor":"The size comes from the minor M_ij; (−1)ⁱ⁺ʲ is only ±1.","determinant of the submatrix":"That is the minor M_ij itself.","scalar multiple used in the expansion":"The number that multiplies each cofactor in the expansion is the entry a_ij; (−1)ⁱ⁺ʲ only fixes the sign.","None":"The sign-factor option is listed and correct (in one past attempt None was chosen here, and it was marked wrong)."},
 tip:"Chessboard of signs, + in the top-left corner. On the diagonal (i = j) the sign is always +.",
 practice:{q:"What is the sign of the cofactor C₂₃ = (−1)²⁺³M₂₃ relative to M₂₃?",o:["−","+","It depends on a₂₃","0","None"],a:"a",hint:"Is 2 + 3 even or odd?",sol:"2 + 3 = 5 is odd, so (−1)⁵ = −1 and C₂₃ = −M₂₃."}});
