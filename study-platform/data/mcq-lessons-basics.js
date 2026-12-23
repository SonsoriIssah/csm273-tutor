// MCQ lessons, topic "basics" (Batch 4). Format: see mcq-lessons-lu.js.
LESSON(4,{concept:"The distributive law for matrix multiplication.",
 asked:String.raw`What does the distributive property say about \(A(B+C)\)?`,
 terms:String.raw`<b>Compatible dimensions</b>: sizes for which every sum and product in the formula is defined. Here \(A\) is \(m\times n\), and \(B\) and \(C\) are both \(n\times p\).`,
 prereq:["Matrix addition (same sizes) and multiplication (columns of A = rows of B).","Matrix multiplication is not commutative."],
 idea:String.raw`<p>The law is \(A(B+C)=AB+AC\), with \(A\) staying on the <b>left</b> in every term. It holds for rectangular matrices too, whenever the sizes fit. The mirror law is \((A+B)C=AC+BC\).</p>
<p>Example: \(A=\begin{bmatrix}1&2\\0&1\end{bmatrix}\), \(B=I\) and \(C=\begin{bmatrix}0&1\\1&0\end{bmatrix}\).</p>
\[A(B+C)=\begin{bmatrix}1&2\\0&1\end{bmatrix}\begin{bmatrix}1&1\\1&1\end{bmatrix}=\begin{bmatrix}3&3\\1&1\end{bmatrix},\qquad AB+AC=\begin{bmatrix}1&2\\0&1\end{bmatrix}+\begin{bmatrix}2&1\\1&0\end{bmatrix}=\begin{bmatrix}3&3\\1&1\end{bmatrix}.\]
<p>But \((B+C)A=\begin{bmatrix}1&3\\1&3\end{bmatrix}\), which is different. You cannot move \(A\) to the other side.</p>`,
 steps:["Multiply A into each term of the bracket, keeping A on the left: AB + AC.","Check the sizes: A is m×n and B, C are n×p. Nothing requires A to be square.","So A(B + C) = AB + AC whenever the dimensions are compatible."],
 match:String.raw`AB+AC\) when the dimensions are compatible`,
 wrong:{"AB+AC\\) only when A is square":"The law holds for rectangular A as well (m×n times n×p). Squareness is not needed, only compatible sizes.","BA+CA":"The order is reversed. BA + CA equals (B + C)A, a different product that may not even be defined.","(B+C)A\\) when":"This moves A to the right. Matrix multiplication is not commutative, so A(B + C) ≠ (B + C)A in general.","None":"The option AB + AC with compatible dimensions is correct."},
 tip:"Asked 5 times in these papers. Pick the option with A kept on the LEFT and “when the dimensions are compatible”. Reject anything that swaps the order or demands a square A.",
 practice:{q:"A is 2×3, and B and C are both 3×4. Which expression equals A(B + C)?",o:["AB + AC, a 2×4 matrix","BA + CA","(B + C)A","AB + AC, but only if A is square","None"],a:"a",hint:"Check which products are defined: (2×3)(3×4) works, (3×4)(2×3) does not.",sol:"AB and AC are both (2×3)(3×4) = 2×4, so AB + AC is defined and equals A(B + C). BA, CA and (B + C)A are not defined, because 4 ≠ 2."}});

LESSON(9,{concept:"Basic facts of matrix multiplication.",
 asked:"Which listed statement about matrix multiplication is correct? (None of them is.)",
 prereq:["How to multiply two matrices: row × column."],
 idea:String.raw`<p>Four facts are enough to judge every option:</p><ol><li><b>When it is defined</b>: \(AB\) needs (columns of \(A\)) = (rows of \(B\)). So it is not defined for any two matrices.</li><li><b>Not commutative</b>: usually \(AB\ne BA\).</li><li><b>Associative for all compatible sizes</b>: \((AB)C=A(BC)\) whenever the products are defined, square or not.</li><li><b>The result</b> is just another matrix, rarely the identity.</li></ol>
<p>Every listed option breaks one of these facts, so the answer is <b>None</b>.</p>`,
 steps:["“Always the identity”: false; [[1, 2], [0, 0]]·[[0, 0], [1, 0]] = [[2, 0], [0, 0]].","“Always commutative”: false. “Associative only for square”: false; associativity holds for all compatible sizes. “Defined for any two”: false; the inner sizes must agree.","Nothing listed is correct, so choose None."],
 match:"None",
 wrong:{"identity matrix":"The product is usually some other matrix. Only special pairs, A and A⁻¹, give I.","always commutative":"AB and BA are usually different, and one of them may not even be defined.","associative only for square":"(AB)C = A(BC) holds for ALL compatible sizes, e.g. (2×3)(3×3)(3×1).","defined for any two":"AB needs the number of columns of A to equal the number of rows of B."},
 tip:"Memorise: NOT commutative, IS associative, IS distributive, defined only when the inner sizes agree. These four facts settle most matrix-multiplication MCQs.",
 practice:{q:"A is 2×3, B is 3×3 and C is 3×1. Which statement is true?",o:["(AB)C and A(BC) are both defined and equal, a 2×1 matrix","Only (AB)C is defined, because associativity needs square matrices","AB = BA","CA is defined","None"],a:"a",hint:"Write the sizes next to each other and check the inner pairs.",sol:"(AB)C is (2×3)(3×3)(3×1) = 2×1, and associativity says it equals A(BC). BA would be (3×3)(2×3), which is not defined. CA would be (3×1)(2×3), which is not defined either."}});

LESSON(11,{concept:"Matrix multiplication is not commutative.",
 asked:"Which statement about matrix multiplication is true?",
 prereq:["How to multiply two matrices."],
 idea:String.raw`<p>In general \(AB\ne BA\), so the order matters. For example:</p>
\[A=\begin{bmatrix}1&2\\0&0\end{bmatrix},\ B=\begin{bmatrix}0&0\\1&0\end{bmatrix}:\qquad AB=\begin{bmatrix}2&0\\0&0\end{bmatrix},\qquad BA=\begin{bmatrix}0&0\\1&2\end{bmatrix}.\]
<p>The sizes can differ as well: if \(A\) is \(2\times3\) and \(B\) is \(3\times2\), then \(AB\) is \(2\times2\) but \(BA\) is \(3\times3\).</p>
<p><b>Exam link.</b> This is why LU with pivoting is written \(PA=LU\) and not \(AP\): \(P\) on the LEFT swaps rows, while \(P\) on the right would swap columns. The order of \(L\) and \(U\) also matters, since \(LU\ne UL\).</p>`,
 steps:["Test with any small pair, such as the example above: AB ≠ BA.","So the order of the factors generally matters.","The other options (always square, same dimensions, commutative) are false."],
 match:"order of multiplication generally matters",
 wrong:{"always a square matrix":"(m×n)(n×p) is m×p, which is square only when m = p.","does not matter":"Matrix multiplication is not commutative; AB and BA usually differ.","exactly the same dimensions":"That is the rule for ADDITION. Multiplication needs the inner sizes to agree: columns of A = rows of B.","None":"The order-matters option is correct."},
 tip:"When an option says “commutative”, it is false for matrices. Only special pairs commute (e.g. A with I, or A with A⁻¹).",
 practice:{q:"A is 2×3 and B is 3×2. Then:",o:["AB is 2×2 and BA is 3×3, so AB ≠ BA","AB = BA","AB is defined but BA is not","AB and BA are both 2×3","None"],a:"a",hint:"Outer sizes give the size of the product.",sol:"AB = (2×3)(3×2) = 2×2. BA = (3×2)(2×3) = 3×3. They cannot be equal, because their sizes differ."}});

LESSON(15,{concept:"Square matrices.",
 asked:"What makes a matrix square?",
 prereq:["The size of a matrix: rows × columns."],
 idea:String.raw`<p>A matrix is <b>square</b> when it is \(n\times n\): it has as many rows as columns. Its entries can be anything.</p>
<p>Why it matters: only square matrices have a main diagonal running corner to corner, a trace, an inverse and eigenvalues. Systems \(Ax=b\) with a unique solution have a square \(A\), like the \(5\times5\) matrices in the elimination drills.</p>
<p>Example: \(\begin{bmatrix}1&0&2\\4&1&0\\0&5&1\end{bmatrix}\) is \(3\times3\), so it is square, even though it is not symmetric.</p>`,
 steps:["Count the rows and the columns.","If the counts are equal, the matrix is square.","Nothing is required of the entries."],
 match:"same total number of rows and columns",
 wrong:{"symmetric about its main diagonal":"Symmetric matrices are square, but most square matrices are not symmetric, e.g. [[1, 2], [3, 4]].","only zero entries":"That is a zero matrix, which can be any size.","exactly equal to each other":"A square matrix's entries can be anything. Equal entries say nothing about its shape.","None":"(d) is correct, so None is wrong."},
 tip:"Square = n × n. Symmetric, diagonal, identity, triangular and orthogonal matrices are all special kinds of square matrix.",
 practice:{q:"Which of these is a square matrix?",o:["A 3×3 matrix such as [[1, 0, 2], [4, 1, 0], [0, 5, 1]]","A 2×3 matrix","A 1×4 row vector","A 4×1 column vector","None"],a:"a",hint:"Rows = columns?",sol:"Only the 3×3 matrix has equal numbers of rows and columns."}});

LESSON(20,{concept:"The transpose of a matrix.",
 asked:"How is the transpose obtained?",
 terms:String.raw`<b>Transpose</b> \(A^T\): the matrix with entries \((A^T)_{ij}=a_{ji}\).`,
 prereq:["Rows and columns of a matrix."],
 idea:String.raw`<p>Row \(i\) of \(A\) becomes column \(i\) of \(A^T\). An \(m\times n\) matrix becomes \(n\times m\):</p>
\[A=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}\quad\Longrightarrow\quad A^T=\begin{bmatrix}1&4\\2&5\\3&6\end{bmatrix}.\]
<p>Useful rules: \((A^T)^T=A\), \((A+B)^T=A^T+B^T\) and \((AB)^T=B^TA^T\) (the order reverses).</p>
<p>Where it appears: symmetric means \(A^T=A\); orthogonal means \(Q^{-1}=Q^T\); Cholesky writes \(A=LL^T\); and the permutation matrix of \(PA=LU\) is undone by \(P^T\).</p>`,
 steps:["Take each row of A.","Write it as a column of the new matrix, keeping the order.","That interchange of rows and columns is the transpose."],
 match:"Interchanging the rows and columns",
 wrong:{"multiplicative inverse":"That is A⁻¹, defined by AA⁻¹ = I. It is a different matrix (it equals Aᵀ only for orthogonal A).","Changing the sign":"That gives −A, the negative of A.","Multiplying the matrix by itself":"That gives A².","None":"The interchange option is correct."},
 tip:"Transpose: the rows become the columns, and an m×n matrix becomes n×m. The diagonal stays where it is.",
 practice:{q:"The transpose of A = [[1, 2, 3], [4, 5, 6]] is:",o:["[[1, 4], [2, 5], [3, 6]]","[[−1, −2, −3], [−4, −5, −6]]","[[3, 2, 1], [6, 5, 4]]","[[4, 5, 6], [1, 2, 3]]","None"],a:"a",hint:"Row 1 of A becomes column 1 of Aᵀ.",sol:"Column 1 of Aᵀ is (1, 2, 3) and column 2 is (4, 5, 6), so Aᵀ = [[1, 4], [2, 5], [3, 6]], a 3×2 matrix."}});

LESSON(33,{concept:"The identity matrix as the multiplicative identity.",
 asked:"Which number does the identity matrix behave like?",
 terms:String.raw`<b>Identity matrix</b> \(I_n\): the \(n\times n\) matrix with 1s on the main diagonal and 0s everywhere else.`,
 prereq:["Matrix multiplication."],
 idea:String.raw`<p>For numbers, \(1\times a=a\times1=a\). For matrices, \(IA=AI=A\) whenever the sizes fit. So \(I\) plays the role of <b>1</b> in multiplication.</p>
\[\begin{bmatrix}1&0\\0&1\end{bmatrix}\begin{bmatrix}2&5\\1&3\end{bmatrix}=\begin{bmatrix}2&5\\1&3\end{bmatrix}.\]
<p>The zero matrix \(O\) plays the role of 0 in addition: \(A+O=A\). The inverse is defined through \(I\): \(AA^{-1}=I\), just as \(a\cdot a^{-1}=1\).</p>
<p><b>Exam link.</b> In LU without interchanges, \(P=I\), so \(PA=LU\) is simply \(A=LU\).</p>`,
 steps:["Compute IA for any A: you get A back.","The number that leaves others unchanged under multiplication is 1.","So I behaves like the number one in multiplication."],
 match:"number one in the operation of multiplication",
 wrong:{"determinant value":"I is a matrix, not a number such as a determinant.","number zero":"The zero matrix plays that role, in addition: A + O = A.","transpose operation":"Transposing is an operation on a matrix; I is a matrix.","None":"The number-one option is correct."},
 tip:"I ↔ 1 (multiplication); O ↔ 0 (addition). AI = IA = A.",
 practice:{q:"If A is 3×2, then I₃A equals:",o:["A","Aᵀ","I₃","Not defined","None"],a:"a",hint:"Multiplying by the identity of the right size leaves a matrix unchanged.",sol:"I₃A is (3×3)(3×2) = 3×2, and it equals A. (AI₂ also equals A, using the 2×2 identity on the right.)"}});

LESSON(38,{concept:"Idempotent matrices.",
 asked:"What makes a matrix idempotent?",
 terms:String.raw`<b>Idempotent</b> (Latin: “same power”): \(A^2=A\). <b>Involutory</b>: \(A^2=I\), i.e. \(A^{-1}=A\).`,
 prereq:["Squaring a matrix: A² = A·A."],
 idea:String.raw`<p>A matrix is idempotent when multiplying it by itself gives it back: \(A^2=A\). Applying it twice does nothing more than applying it once.</p>
<p>Examples:</p><ul><li>\(I\) and \(O\) are idempotent.</li><li>\(\begin{bmatrix}1&0\\0&0\end{bmatrix}\) is idempotent: it projects onto the \(x\)-axis.</li><li>\(\begin{bmatrix}2&-2\\1&-1\end{bmatrix}\) is idempotent: its square is \(\begin{bmatrix}4-2&-4+2\\2-1&-2+1\end{bmatrix}=\begin{bmatrix}2&-2\\1&-1\end{bmatrix}\).</li></ul>`,
 steps:["Idempotent means A² = A.","In words: the matrix multiplied by itself gives the same matrix.","Compare the other options: Aᵀ = A is symmetric, A⁻¹ = A is involutory, and A = O is only one example."],
 match:"multiplied by itself yields the same matrix",
 wrong:{"equal to the zero matrix":"The zero matrix IS idempotent (O² = O), but so are I and many others. Being zero is one example, not the definition.","inverse of the matrix is equal":"A⁻¹ = A means A² = I. That is “involutory”, not idempotent.","transpose of the matrix is equal":"Aᵀ = A defines a symmetric matrix.","None":"(b) is correct, so None is wrong."},
 tip:"Same-name trio: idempotent A² = A; involutory A² = I; nilpotent Aᵏ = O for some k.",
 practice:{q:"Which matrix is idempotent?",o:["[[1, 1], [0, 0]]","[[0, 1], [1, 0]]","[[2, 0], [0, 2]]","[[1, 2], [2, 1]]","None"],a:"a",hint:"Square each one.",sol:"[[1, 1], [0, 0]]² = [[1, 1], [0, 0]]. (b)² = I (involutory), (c)² = [[4, 0], [0, 4]], and (d)² = [[5, 4], [4, 5]]."}});

LESSON(54,{concept:"Scalar multiplication of a matrix.",
 asked:"Which entries change when a matrix is multiplied by a scalar?",
 prereq:["Matrix entries."],
 idea:String.raw`<p>\(kA\) multiplies <b>every</b> entry by \(k\): \((kA)_{ij}=k\,a_{ij}\).</p>
\[3\begin{bmatrix}1&-2\\0&4\end{bmatrix}=\begin{bmatrix}3&-6\\0&12\end{bmatrix}.\]
<p><b>Do not confuse it with the row operation “scale a row”</b> (\(R_i\leftarrow kR_i\)), which changes ONE row only. Scalar multiplication of the matrix scales every row.</p>`,
 steps:["kA means: multiply each entry by k.","No row, column or diagonal is left out.","So it affects every element."],
 match:"Every single element",
 wrong:{"Only the rows":"Every entry is multiplied, so every row AND every column changes. (Scaling just one row is a different thing: an elementary row operation.)","main diagonal":"Adding to or scaling only the diagonal is a different operation. kA multiplies the off-diagonal entries too.","Only the determinant":"kA changes the entries themselves. Any other quantity, such as the determinant, changes only as a consequence.","None":"(d) is correct, so None is wrong."},
 tip:"kA → every entry. The ERO R_i ← kR_i → one row. Keep the two apart.",
 practice:{q:"−2 × [[1, 0], [3, −4]] equals:",o:["[[−2, 0], [−6, 8]]","[[−2, 0], [3, −4]]","[[−2, 0], [3, 8]]","[[−1, −2], [1, −6]]","None"],a:"a",hint:"Multiply every entry, keeping the signs straight.",sol:"Each entry times −2: 1 → −2, 0 → 0, 3 → −6, −4 → 8. (b) scales only row 1, (c) only the diagonal, and (d) adds −2 instead of multiplying."}});

LESSON(66,{concept:"When the product AB is defined.",
 asked:"What condition on sizes makes AB defined?",
 prereq:["The size of a matrix: rows × columns."],
 idea:String.raw`<p>Entry \((i,j)\) of \(AB\) is row \(i\) of \(A\) times column \(j\) of \(B\). That needs the row of \(A\) and the column of \(B\) to have the same length:</p>
\[(m\times\underbrace{n)\ (n}_{\text{must agree}}\times p)\ =\ m\times p.\]
<p>The inner sizes must agree, and the outer sizes give the size of the result.</p>
<p><b>Exam link.</b> \(A\) (\(5\times5\)) times \(x\) (\(5\times1\)) gives \(b\) (\(5\times1\)). \(L\) and \(U\) are both \(5\times5\), so \(LU\) is \(5\times5\).</p>`,
 steps:["Write the sizes side by side: (m×n)(q×p).","The product exists exactly when n = q.","So the columns of A must equal the rows of B."],
 match:"number of columns in matrix A equals the number of rows in matrix B",
 wrong:{"number of rows in matrix A equals the number of columns":"That is the condition for BA, the other order.","invertible":"Invertibility has nothing to do with whether a product exists; rectangular matrices can be multiplied.","exactly the same dimensions":"Same dimensions is the rule for addition. For multiplication, a 2×3 times a 3×4 is fine.","None":"The columns-of-A-equal-rows-of-B option is correct."},
 tip:"Inner sizes must agree; outer sizes give the answer's size. Check this first in every product question.",
 practice:{q:"A is 3×2 and B is 2×4. Which is correct?",o:["AB is 3×4 and BA is not defined","AB is 2×2 and BA is 4×3","Both AB and BA are defined","AB is not defined","None"],a:"a",hint:"(3×2)(2×4): inner 2 = 2. (2×4)(3×2): inner 4 ≠ 3.",sol:"AB is (3×2)(2×4) = 3×4. BA is (2×4)(3×2), and 4 ≠ 3, so it is not defined."}});

LESSON(131,{concept:"When matrix addition is defined.",
 asked:"When can two matrices be added?",
 prereq:["The size of a matrix."],
 idea:String.raw`<p>Addition is done entry by entry: \((A+B)_{ij}=a_{ij}+b_{ij}\). Every entry of \(A\) needs a partner in \(B\), so the two matrices must have <b>exactly the same size</b>. They may be rectangular.</p>
\[\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}+\begin{bmatrix}0&1&0\\1&0&1\end{bmatrix}=\begin{bmatrix}1&3&3\\5&5&7\end{bmatrix}.\]`,
 steps:["Addition pairs up entries in the same position.","That only works when both matrices have the same number of rows and the same number of columns.","So the matrices must have the same dimensions."],
 match:"same exact dimensions",
 wrong:{"square in shape":"Rectangular matrices of the same size add perfectly well, e.g. two 2×3 matrices.","invertible":"Invertibility is irrelevant to addition. Even singular or zero matrices can be added.","symmetric":"Symmetry is irrelevant to addition; only the sizes matter.","None":"(a) is correct, so None is wrong."},
 tip:"Addition: identical sizes. Multiplication: inner sizes agree. These two rules are often swapped in the wrong options.",
 practice:{q:"A = [[1, 2, 3], [4, 5, 6]] and B = [[0, 1, 0], [1, 0, 1]]. Then A + B is:",o:["[[1, 3, 3], [5, 5, 7]]","Not defined, because A and B are not square","[[0, 2, 0], [4, 0, 6]]","A 2×2 matrix","None"],a:"a",hint:"Both are 2×3, so add entry by entry.",sol:"Add matching entries: [[1 + 0, 2 + 1, 3 + 0], [4 + 1, 5 + 0, 6 + 1]] = [[1, 3, 3], [5, 5, 7]]. (c) multiplies the entries instead of adding them."}});

LESSON(221,{concept:"The trace of a square matrix.",
 asked:"What is the trace of a matrix?",
 terms:String.raw`<b>Main diagonal</b>: the entries \(a_{11},a_{22},\dots,a_{nn}\), from top-left to bottom-right.`,
 prereq:["Square matrices and the main diagonal."],
 idea:String.raw`<p>\(\operatorname{tr}(A)=a_{11}+a_{22}+\cdots+a_{nn}\), the sum of the main-diagonal entries of a square matrix.</p>
\[\operatorname{tr}\begin{bmatrix}4&1&0\\2&-3&5\\7&1&6\end{bmatrix}=4+(-3)+6=7.\]
<p>A useful fact from the eigenvalue topic: the trace equals the sum of the eigenvalues.</p>`,
 steps:["Find the main diagonal (top-left to bottom-right).","Add those entries.","That sum is the trace."],
 match:"sum of the elements that lie on the main diagonal",
 wrong:{"non-diagonal":"The trace uses the diagonal entries only, not the off-diagonal ones.","determinant value":"The determinant is a different number (for 2×2: ad − bc). The trace is a simple sum.","largest":"The trace is a sum, not a maximum.","None":"(c) is correct, so None is wrong."},
 tip:"Trace = add the diagonal. It is defined only for square matrices.",
 practice:{q:"The trace of [[4, 1, 0], [2, −3, 5], [7, 1, 6]] is:",o:["7","4","23","6","None"],a:"a",hint:"Use the top-left to bottom-right diagonal only.",sol:"4 + (−3) + 6 = 7. 4 is the other diagonal (0 − 3 + 7), and 23 is the sum of all the entries."}});
