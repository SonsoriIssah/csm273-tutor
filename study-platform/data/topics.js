// Topic lessons, formula sheet and glossary. Topics are listed in the order the course was taught
// (the student's notes folders); `drills` are the exam drills that belong to each topic, also in that order.
var TOPICS = [
{id:"vectors",order:1,name:"Vectors, angles, orthonormality and linear independence",short:"Vectors",prereq:[],drills:["angle"],
 summary:"Magnitude and direction, unit vectors, the dot product, the angle between vectors, orthonormal sets, and linear (in)dependence. QR (topic 7) needs all of these.",
 body:String.raw`<p>A <b>vector</b> is a quantity with both <b>magnitude</b> (size, length) and <b>direction</b>. A scalar has magnitude only. In \(\mathbb R^n\) we write a vector as a column \(v=[v_1,\dots,v_n]^T\) (the small \(T\), “transpose”, only means that the row is stood up as a column). The vector \(\overrightarrow{AB}\) starts at its <b>initial point</b> \(A\) (the tail) and ends at its <b>terminal point</b> \(B\) (the head).</p>
<h3>Length, unit vectors, scaling</h3><p>The magnitude (norm) is \(\|v\|=\sqrt{v_1^2+\dots+v_n^2}\). A <b>unit vector</b> has length exactly 1; to make one, divide by the length: \(\hat v=v/\|v\|\). Multiplying by a scalar \(k\) multiplies the length by \(|k|\). If \(k>0\) the direction stays the same; if \(k<0\) it reverses. The <b>negative</b> \(-v\) has the same magnitude and the opposite direction. Two vectors are <b>equal</b> when they have the same magnitude AND direction.</p>
<h3>Dot product and orthogonality</h3><p>\(u\cdot v=u_1v_1+\dots+u_nv_n=\|u\|\|v\|\cos\theta\). If \(u\cdot v=0\) the vectors are <b>orthogonal</b> (perpendicular). A set is <b>orthonormal</b> when every pair is orthogonal AND every vector has length 1. Example: \(e_1=[1,0]^T,\ e_2=[0,1]^T\).</p>
<h3>Angle and projection</h3><p>Rearranging \(u\cdot v=\|u\|\|v\|\cos\theta\) gives the <b>angle</b> \(\theta=\cos^{-1}\dfrac{u\cdot v}{\|u\|\|v\|}\), in radians here, between 0 and \(\pi\). The <b>projection</b> of \(u\) on \(v\) is the part of \(u\) that points along \(v\): \(\dfrac{u\cdot v}{v\cdot v}\,v\). Gram–Schmidt (topic 7) subtracts exactly these projections.</p>
<h3>Linear combinations and independence</h3><p>A <b>linear combination</b> is \(c_1v_1+\dots+c_kv_k\). A set is <b>linearly dependent</b> if at least one vector can be written as a linear combination of the others, equivalently if \(c_1v_1+\dots+c_kv_k=0\) has a solution with not all \(c_i=0\). Otherwise it is <b>independent</b>. Orthonormal sets are always independent. Any set containing the zero vector is dependent.</p>
<p><b>Parallelogram law:</b> place \(u\) and \(v\) tail to tail; the diagonal of the parallelogram they span, from the common tail, is \(u+v\).</p>`,
 formulas:[["Norm",String.raw`\(\|v\|=\sqrt{v_1^2+\dots+v_n^2}\)`],["Unit vector",String.raw`\(\hat v=\dfrac{v}{\|v\|}\)`],["Dot product",String.raw`\(u\cdot v=\sum u_iv_i=\|u\|\|v\|\cos\theta\)`,"u ⊥ v ⇔ u·v = 0"],
  ["Orthonormal set",String.raw`\(e_i\cdot e_j=0\ (i\ne j),\quad \|e_i\|=1\)`],["Dependence test",String.raw`\(c_1v_1+\dots+c_kv_k=0\) with some \(c_i\neq0\)`]],
 mistakes:["Confusing orthogonal (perpendicular) with orthonormal (perpendicular AND unit length).","Forgetting the square root when computing a length.","Thinking a vector is a point: a point is a location; a vector is a displacement (magnitude + direction)."]},

{id:"basics",order:2,name:"Matrix basics and operations",short:"Matrix basics",prereq:["vectors"],drills:[],
 summary:"What a matrix is, how to add and multiply matrices, the transpose, the identity, and the trace.",
 body:String.raw`<p>A <b>matrix</b> is a rectangular table of numbers. An \(m\times n\) matrix has \(m\) rows and \(n\) columns. The entry in row \(i\), column \(j\) is written \(a_{ij}\): <b>row first, then column</b>. A matrix is <b>square</b> when \(m=n\).</p>
<h3>Adding and scaling</h3><p>Two matrices can be added only if they have the <b>same size</b>; add entry by entry. Multiplying by a scalar \(k\) multiplies <b>every</b> entry by \(k\).</p>
<h3>Multiplying matrices</h3><p>\(AB\) is defined only when the <b>number of columns of \(A\) equals the number of rows of \(B\)</b>. If \(A\) is \(m\times n\) and \(B\) is \(n\times p\), then \(AB\) is \(m\times p\), and
\[(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}\]
In words: (row \(i\) of \(A\)) · (column \(j\) of \(B\)), the dot product from topic 1. Worked example:
\[\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}5\\6\end{bmatrix}=\begin{bmatrix}1\cdot5+2\cdot6\\3\cdot5+4\cdot6\end{bmatrix}=\begin{bmatrix}17\\39\end{bmatrix}\]</p>
<p>Matrix multiplication is <b>not commutative</b>: in general \(AB\neq BA\), so the order matters. It is associative, \((AB)C=A(BC)\), and distributive, \(A(B+C)=AB+AC\), whenever the sizes are compatible. Note that \(A\) stays on the LEFT in \(AB+AC\).</p>
<h3>Transpose, identity, trace</h3><ul><li><b>Transpose</b> \(A^T\): interchange rows and columns, so \((A^T)_{ij}=a_{ji}\). Also \((AB)^T=B^TA^T\).</li>
<li><b>Identity</b> \(I\): square, with 1s on the main diagonal and 0s elsewhere. \(AI=IA=A\), so \(I\) behaves like the number 1 in multiplication.</li>
<li><b>Trace</b>: the sum of the main-diagonal entries of a square matrix, \(\operatorname{tr}A=a_{11}+a_{22}+\dots+a_{nn}\). It also equals the sum of the eigenvalues (topic 9).</li>
<li><b>Idempotent</b>: \(A^2=A\).</li></ul>`,
 formulas:[["Product entry",String.raw`\((AB)_{ij}=\sum_k a_{ik}b_{kj}\)`,"Defined only if (columns of A) = (rows of B). The result is (rows of A) × (columns of B)."],
  ["Transpose",String.raw`\((A^T)_{ij}=a_{ji},\quad (AB)^T=B^TA^T\)`],["Identity",String.raw`\(AI=IA=A\)`],["Trace",String.raw`\(\operatorname{tr}A=\sum_i a_{ii}\)`],
  ["Distributive",String.raw`\(A(B+C)=AB+AC,\quad (B+C)A=BA+CA\)`,"Keep each matrix on the same side; you cannot swap the order."]],
 mistakes:["Thinking \\(AB=BA\\). This is false in general.","Checking the wrong dimensions: the INNER sizes must match (\\(m\\times\\boxed{n}\\) times \\(\\boxed{n}\\times p\\)).","Adding matrices of different sizes."]},

{id:"special",order:3,name:"Special matrices",short:"Special matrices",prereq:["vectors","basics"],drills:[],
 summary:"Diagonal, triangular, symmetric, skew-symmetric and orthogonal matrices: the shapes the decomposition methods produce.",
 body:String.raw`<ul><li><b>Diagonal</b>: all off-diagonal entries are zero (the diagonal entries can be anything, including zero).</li>
<li><b>Upper triangular</b> (\(U\), \(R\)): all entries <i>below</i> the diagonal are zero. <b>Lower triangular</b> (\(L\)): all entries <i>above</i> it are zero. <b>Unit</b> triangular: 1s on the diagonal.</li>
<li><b>Symmetric</b>: \(A^T=A\), i.e. \(a_{ij}=a_{ji}\) (mirror image across the diagonal). Cholesky needs this.</li>
<li><b>Skew-symmetric</b>: \(A^T=-A\). So \(a_{ij}=-a_{ji}\), and the diagonal must be 0.</li>
<li><b>Orthogonal</b> \(Q\): \(Q^TQ=QQ^T=I\), so \(Q^{-1}=Q^T\). Its columns (and rows) form an <b>orthonormal basis</b>. Multiplying by \(Q\) preserves lengths, which is why QR is numerically stable.</li>
<li><b>Permutation matrix</b> \(P\): the identity with its rows reordered. \(PA\) reorders the rows of \(A\), and \(P^{-1}=P^T\).</li>
<li><b>Positive definite</b> (symmetric): \(x^TAx>0\) for every \(x\neq0\). Equivalently all eigenvalues are \(>0\). A symmetric matrix with positive diagonal that is diagonally dominant is positive definite.</li></ul>`,
 formulas:[["Symmetric",String.raw`\(A^T=A\)`],["Skew-symmetric",String.raw`\(A^T=-A\)`],["Orthogonal",String.raw`\(Q^TQ=I\Rightarrow Q^{-1}=Q^T\)`],["Permutation",String.raw`\(P^{-1}=P^T\)`]],
 mistakes:["Saying a diagonal matrix needs equal diagonal entries. That is a SCALAR matrix.","Calling a matrix orthogonal when its columns are only perpendicular but not unit length."]},

{id:"systems",order:4,name:"Linear systems: Gaussian and Gauss–Jordan elimination",short:"Linear systems",prereq:["basics"],drills:["gauss","gj"],
 summary:"Writing a system as Ax = b, the augmented matrix, row operations, pivots, Gaussian and Gauss–Jordan elimination, and when solutions exist.",
 body:String.raw`<p>A system of linear equations can be written \(Ax=b\): \(A\) is the <b>coefficient matrix</b>, \(x\) the unknowns, and \(b\) the constants. The <b>augmented matrix</b> \([A\,|\,b]\) appends \(b\) as an extra column.</p>
<h3>Elementary row operations</h3><p>These do not change the solution set: (1) swap two rows; (2) multiply a row by a <b>non-zero</b> scalar; (3) add a multiple of one row to another. (Multiplying a row by 0 is NOT allowed.) Two matrices are <b>row-equivalent</b> if one can be turned into the other by these operations.</p>
<h3>Gaussian elimination</h3><p>Use row operations to reach <b>row-echelon form</b> (upper triangular), then <b>back-substitute</b> from the last equation upwards. The leading entry used to eliminate below it is the <b>pivot</b>, and it must be <b>non-zero</b>. Elimination fails (or becomes inaccurate) if a pivot is zero (or tiny). The cure is <b>pivoting</b>: swap rows to bring a larger entry into the pivot position.</p>
<h3>Gauss–Jordan elimination</h3><p><b>Gauss–Jordan</b> goes on after the matrix is upper triangular: it also clears the entries <b>above</b> each pivot, starting from the last column. The result is a <b>diagonal</b> system \([D\,|\,z]\), so \(x_i=z_i/d_i\) and no back substitution is needed. Dividing each row by its pivot turns \(D\) into the identity: the <b>reduced row-echelon form</b>. The same operations on \([A\,|\,I]\) give \([I\,|\,A^{-1}]\), and then \(x=A^{-1}b\).</p>
<h3>How many solutions?</h3><p class="small muted">\(\det A\) is the determinant, taught in topic 6. Until then, read “\(\det A\neq0\)” as “elimination finds a non-zero pivot at every stage, so \(A\) has an inverse”.</p><ul><li>Square \(A\) with \(\det A\neq0\) (invertible): exactly one (unique) solution.</li><li>Otherwise there is either no solution (<b>inconsistent</b>) or infinitely many (<b>consistent and dependent</b>).</li>
<li>Homogeneous \(Ax=0\) always has the <b>trivial solution</b> \(x=0\). It has non-trivial solutions exactly when \(\det A=0\).</li><li>More equations than unknowns: <b>overdetermined</b>. Fewer: underdetermined.</li></ul>
<p>Gaussian elimination redoes all the work for every new \(b\). LU decomposition stores the elimination once and reuses it.</p>`,
 formulas:[["Augmented matrix",String.raw`\([A\mid b]\)`],["Gauss–Jordan",String.raw`\([A\mid b]\to[D\mid z],\ x_i=z_i/d_i\)`,"D diagonal"],["Inverse by Gauss–Jordan",String.raw`\([A\mid I]\to[I\mid A^{-1}],\ x=A^{-1}b\)`],["Unique solution",String.raw`\(\det A\neq0\)`],["Homogeneous",String.raw`\(Ax=0\): non-trivial solution \(\iff\det A=0\)`],["Multiplier",String.raw`\(m_{ik}=a_{ik}/a_{kk},\ R_i\leftarrow R_i-m_{ik}R_k\) (the sign used on this site). Your lecturer's LU sample: \(m_{ik}=-a_{ik}/a_{kk},\ R_i\to R_i+m_{ik}R_k\), see <a href="#/theory">theory questions</a>`]],
 mistakes:["Multiplying a row by zero (not a valid row operation).","Forgetting to apply a row operation to the b column as well.","Saying a pivot must be 1: that is only required in reduced row-echelon form."]},

{id:"lu",order:5,name:"Decomposition 1: LU by elimination, Doolittle, Crout and PLU",short:"LU decomposition",prereq:["special","systems"],drills:["lu","crout"],
 summary:"Factorise A into triangular pieces once (Doolittle, Crout, or PLU with partial pivoting), then solve Ly = b (forward) and Ux = y (backward).",
 body:String.raw`<p><b>Why factorise?</b> If \(A=LU\) with \(L\) lower- and \(U\) upper-triangular, then \(Ax=b\) becomes \(L(Ux)=b\). Put \(y=Ux\) and solve two easy triangular systems:</p>
<ol><li><b>Forward substitution</b> \(Ly=b\): the first equation has one unknown \(y_1\); go down.</li><li><b>Back substitution</b> \(Ux=y\): the last equation has one unknown \(x_n\); go up.</li></ol>
<p>The factorisation is the expensive part (about \(n^3/3\) operations). Each new right-hand side costs only about \(n^2\), so LU is the most efficient choice when you must solve many systems with the same \(A\). The entries of \(L\) are exactly the <b>multipliers</b> of Gaussian elimination, and \(U\) is the echelon form, with the <b>pivots</b> on its diagonal. (Your lecturer's sign makes the multiplier \(m_{ik}=-a_{ik}/a_{kk}\), so he writes \(l_{ik}=-m_{ik}\). The entry of \(L\) is \(a_{ik}/a_{kk}\) either way.)</p>
<h3>The three variants in this topic</h3><table class="formulas"><tr><td><b>Doolittle</b></td><td>\(A=LU\), ones on the diagonal of \(L\)</td></tr><tr><td><b>Crout</b></td><td>\(A=LU\), ones on the diagonal of \(U\)</td></tr>
<tr><td><b>PLU</b></td><td>\(A=PLU\), Gaussian elimination with <b>partial pivoting</b> (largest pivot each column), \(P\) a permutation matrix</td></tr></table>
<p>Each variant has a full worked lesson in the list below, with every substitution shown. Cholesky, the version for symmetric matrices, comes in <a href="#/topic/qr">topic 7</a>.</p>`,
 formulas:[["Doolittle",String.raw`\(u_{kj}=a_{kj}-\sum_{s\lt k}l_{ks}u_{sj},\quad l_{ik}=\dfrac{a_{ik}-\sum_{s\lt k}l_{is}u_{sk}}{u_{kk}}\)`,"l_ii = 1"],
  ["Crout",String.raw`\(l_{ik}=a_{ik}-\sum_{s\lt k}l_{is}u_{sk},\quad u_{kj}=\dfrac{a_{kj}-\sum_{s\lt k}l_{ks}u_{sj}}{l_{kk}}\)`,"u_ii = 1"],
  ["Forward substitution",String.raw`\(y_i=\dfrac{b_i-\sum_{j\lt i}l_{ij}y_j}{l_{ii}}\)`],["Back substitution",String.raw`\(x_i=\dfrac{y_i-\sum_{j>i}u_{ij}x_j}{u_{ii}}\)`],
  ["PLU solve",String.raw`\(PLy=b\iff Ly=P^Tb,\quad Ux=y\)`]],
 mistakes:["Mixing up Doolittle (unit L) and Crout (unit U).","Using back substitution for Ly = b. Lower-triangular systems use FORWARD substitution.","In PLU, forgetting to swap the already-computed multipliers when two rows are swapped."]},

{id:"det",order:6,name:"Determinants, inverses and the pseudoinverse",short:"Determinants and inverse",prereq:["basics","systems"],drills:["det","cramer","inverse","pinv"],
 summary:"The single number that tells you whether a square matrix is invertible: cofactor expansion and the row rules, then Cramer's rule, the adjoint inverse, and the pseudoinverse for matrices that are not square.",
 body:String.raw`<p>The <b>determinant</b> is a single scalar computed from the entries of a <b>square</b> matrix (it is not defined for rectangular ones). Geometrically, \(|\det A|\) is the factor by which \(A\) scales areas (2D) or volumes (3D). \(\det A=0\) means the transformation squashes space into a lower dimension, so \(A\) is <b>singular</b> (not invertible).</p>
<h3>Small cases</h3>\[\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc,\qquad \begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}\]
<h3>Cofactor (Laplace) expansion</h3><p>Along row \(i\): \(\det A=\sum_j a_{ij}C_{ij}\) with cofactor \(C_{ij}=(-1)^{i+j}M_{ij}\). The <b>minor</b> \(M_{ij}\) is the determinant of the submatrix left after deleting row \(i\) and column \(j\). The factor \((-1)^{i+j}\) is just the <b>sign pattern</b> \(\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}\). Expand along the row or column with the most zeros.</p>
<h3>Rules you must know</h3><ul><li>Triangular (or diagonal) matrix: \(\det=\) <b>product of the diagonal entries</b>. So \(\det I=1\).</li>
<li>Swap two rows: the determinant <b>changes sign</b>.</li><li>Multiply one row by \(k\): the determinant is multiplied by \(k\).</li><li>Add a multiple of one row to another: <b>no change</b>.</li>
<li>A zero row, or two identical (or proportional) rows or columns: \(\det=0\).</li><li>\(\det(AB)=\det A\det B,\ \det A^T=\det A,\ \det(kA)=k^n\det A\).</li></ul>
<h3>Cramer's rule</h3><p>If \(\det A\neq0\), then \(x_i=\dfrac{\det A_i}{\det A}\), where \(A_i\) is \(A\) with its column \(i\) replaced by \(b\).</p>
<h3>The inverse from the adjoint</h3><p>Write all the cofactors in a matrix and <b>transpose</b> it: that is the adjoint, \(\text{adj}A\). Then \(A^{-1}=\dfrac{\text{adj}A}{\det A}\). The 2×2 formula above is this rule.</p>
<h3>The pseudoinverse</h3><p>Only square matrices with \(\det A\neq0\) have an inverse. For a <b>tall</b> \(A\) with independent columns, \(A^+=(A^TA)^{-1}A^T\), and \(x=A^+b\) is the least-squares solution. For a <b>wide</b> \(A\) with independent rows, \(A^+=A^T(AA^T)^{-1}\), and \(x=A^+b\) is the solution of minimum length. If \(A\) is square and invertible, \(A^+=A^{-1}\).</p>`,
 formulas:[["2×2",String.raw`\(ad-bc\)`],["Cofactor",String.raw`\(C_{ij}=(-1)^{i+j}M_{ij},\ \det A=\sum_j a_{ij}C_{ij}\)`],["Triangular",String.raw`\(\det A=a_{11}a_{22}\cdots a_{nn}\)`],
  ["Row swap / scale / add",String.raw`\(\times(-1)\ /\ \times k\ /\ \text{unchanged}\)`],["Product",String.raw`\(\det(AB)=\det A\,\det B\)`],["Cramer's rule",String.raw`\(x_i=\det A_i/\det A\)`,"A_i: column i of A replaced by b"],["Adjoint inverse",String.raw`\(A^{-1}=\text{adj}A/\det A,\quad \text{adj}A=(\text{cofactor matrix})^T\)`],
  ["Pseudoinverse (tall)",String.raw`\(A^+=(A^TA)^{-1}A^T\)`,"independent columns; equals A⁻¹ if A is square and invertible"],["Pseudoinverse (wide)",String.raw`\(A^+=A^T(AA^T)^{-1}\)`,"independent rows; minimum norm"],
  ["Invertible",String.raw`\(A^{-1}\text{ exists}\iff\det A\neq0\)`]],
 mistakes:["Forgetting to transpose the cofactor matrix to get the adjoint.","Forgetting the sign factor \\((-1)^{i+j}\\) in a cofactor.","Thinking a row swap leaves the determinant unchanged (it flips the sign).","Thinking \\(\\det(kA)=k\\det A\\); it is \\(k^n\\det A\\) for an \\(n\\times n\\) matrix."]},

{id:"qr",order:7,name:"Decomposition 2: Cholesky, Gram–Schmidt QR and SVD",short:"Cholesky, QR and SVD",prereq:["vectors","special","lu"],drills:["cholesky","qr","svd"],
 summary:"Cholesky A = HᵀH for symmetric positive definite A; QR by Gram–Schmidt, with orthonormal columns in Q and upper-triangular R; the SVD A = UΣVᵀ, which exists for every matrix.",
 body:String.raw`<h3>Cholesky: the symmetric version of LU</h3><p>When \(A\) is <b>symmetric positive definite</b>, one triangular matrix is enough: \(A=H^TH\) (also written \(LL^T\) or \(R^TR\)), with about half the work of LU. The diagonal entries are square roots. Then solve \(H^Ty=b\) forwards and \(Hx=y\) backwards.</p>
<h3>QR decomposition</h3><p><b>QR decomposition</b> writes \(A=QR\): \(Q\) is <b>orthogonal</b> (orthonormal columns, \(Q^TQ=I\)) and \(R\) is <b>upper triangular</b>. To solve \(Ax=b\): \(QRx=b\Rightarrow Rx=Q^Tb\), then back-substitute.</p>
<h3>Gram–Schmidt (how Q and R are built)</h3><p>Gram–Schmidt turns a set of linearly independent vectors (the columns of \(A\)) into an <b>orthonormal</b> set spanning the same space. Take each column, subtract its projections onto the unit vectors already built, then normalise:
\[u_j=a_j-\sum_{i\lt j}(e_i\cdot a_j)\,e_i,\qquad e_j=\frac{u_j}{\|u_j\|}\]
The dot products \(r_{ij}=e_i\cdot a_j\) and the lengths \(r_{jj}=\|u_j\|\) are exactly the entries of \(R\). That is the relation between Gram–Schmidt and QR. The process needs the columns to be <b>linearly independent</b>; otherwise some \(u_j=0\) and you cannot divide by its length.</p>
<h3>Why QR?</h3><p>Orthogonal matrices do not magnify rounding errors, so QR is more stable than LU for <b>ill-conditioned</b> systems and is the standard tool for <b>least squares</b> (overdetermined systems). (The <a href="#/topic/det">pseudoinverse</a> of topic 6 solves the same least-squares problem.)</p>
<h3>SVD (singular value decomposition)</h3><p>Every matrix, square or not, has one. The <b>SVD</b> is \(A=U\Sigma V^T\) (\(U\) is \(m\times m\) orthogonal, \(\Sigma\) is \(m\times n\) diagonal with singular values \(\ge0\), \(V\) is \(n\times n\) orthogonal). The singular values are the square roots of the eigenvalues of \(A^TA\), largest first. The columns of \(V\) are the unit eigenvectors of \(A^TA\), and the columns of \(U\) are \(u_i=Av_i/\sigma_i\). The number of nonzero singular values is the <b>rank</b> of \(A\). Your notes leave the SVD as a reading exercise, so its form and uses come first; the drill shows the computation for 2×2 and 3×2 matrices.</p>`,
 formulas:[["Cholesky",String.raw`\(h_{kk}=\sqrt{a_{kk}-\sum_{s\lt k}h_{ks}^2},\quad h_{ik}=\dfrac{a_{ik}-\sum_{s\lt k}h_{is}h_{ks}}{h_{kk}}\)`,"A = HᵀH, entries h_ij of the lower factor Hᵀ"],
  ["QR solve",String.raw`\(Rx=Q^Tb\)`],["Gram–Schmidt",String.raw`\(r_{ij}=e_i\cdot a_j,\ u_j=a_j-\sum_{i\lt j}r_{ij}e_i,\ r_{jj}=\|u_j\|,\ e_j=u_j/r_{jj}\)`],
  ["SVD",String.raw`\(A=U\Sigma V^T,\ \sigma_i=\sqrt{\lambda_i(A^TA)},\ u_i=Av_i/\sigma_i\)`,"v_i: unit eigenvectors of AᵀA"]],
 mistakes:["In Cholesky, writing h_kk = √a_kk for k > 1 without subtracting the squares already found.","Saying Q is triangular or R is orthogonal (it is the other way round).","Solving Qx = b or Rx = b: the correct system is Rx = Qᵀb.","Dotting with the unnormalised u instead of the unit vector e.","Taking the eigenvalues of A as its singular values: they are the square roots of the eigenvalues of AᵀA."]},

{id:"iter",order:8,name:"Iterative methods: Jacobi, Gauss–Seidel and SOR",short:"Iterative methods",prereq:["systems"],drills:["jacobi","gs","sor"],
 summary:"Start from a guess and improve it repeatedly; diagonal dominance guarantees convergence.",
 body:String.raw`<p>Direct methods (Gaussian elimination, LU) give the answer in a fixed number of steps. <b>Iterative methods</b> start from an initial guess \(x^{(0)}\), which can be chosen arbitrarily (often \(0\)), and produce a sequence of approximations \(x^{(1)},x^{(2)},\dots\) that, if the method converges, approach the true solution. They are preferred for <b>large, sparse</b> systems: each step is cheap, little memory is needed, and the zero entries are never touched.</p>
<h3>Jacobi</h3><p>Solve equation \(i\) for \(x_i\) and use only <b>previous-iteration</b> values:
\[x_i^{(k+1)}=\frac1{a_{ii}}\Big(b_i-\sum_{j\ne i}a_{ij}x_j^{(k)}\Big)\]
This requires \(a_{ii}\neq0\) (a necessary condition).</p>
<h3>Gauss–Seidel</h3><p>Same formula, but use each new value <b>as soon as it is available</b>:
\[x_i^{(k+1)}=\frac1{a_{ii}}\Big(b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j>i}a_{ij}x_j^{(k)}\Big)\]
It usually converges about twice as fast as Jacobi.</p>
<h3>SOR (successive over-relaxation)</h3><p>\(x^{(k+1)}=(1-\omega)x^{(k)}+\omega\,x_{GS}\). With \(1<\omega<2\) this speeds up Gauss–Seidel. The optimal \(\omega\) minimises the <b>spectral radius</b> of the iteration matrix (its largest \(|\)eigenvalue\(|\)), which controls the convergence rate.</p>
<h3>Convergence and stopping</h3><p>If \(A\) is <b>strictly diagonally dominant</b> (\(|a_{ii}|>\sum_{j\ne i}|a_{ij}|\) in every row), Jacobi and Gauss–Seidel converge from any start. In general they converge if and only if the spectral radius of the iteration matrix is \(<1\); they <b>may not converge</b> for every system. Stop when successive iterates agree within a tolerance, e.g. \(\|x^{(k+1)}-x^{(k)}\|<\varepsilon\), or after a maximum number of iterations.</p>`,
 formulas:[["Jacobi",String.raw`\(x_i^{(k+1)}=\big(b_i-\sum_{j\ne i}a_{ij}x_j^{(k)}\big)/a_{ii}\)`],["Gauss–Seidel",String.raw`\(x_i^{(k+1)}=\big(b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j>i}a_{ij}x_j^{(k)}\big)/a_{ii}\)`],
  ["SOR",String.raw`\(x^{(k+1)}=(1-\omega)x^{(k)}+\omega x_{GS}^{(k+1)}\)`],["Diagonal dominance",String.raw`\(|a_{ii}|>\sum_{j\ne i}|a_{ij}|\ \forall i\)`,"sufficient for convergence"],["Stopping",String.raw`\(\|x^{(k+1)}-x^{(k)}\|<\varepsilon\)`]],
 mistakes:["In Jacobi, accidentally using a value from the current iteration (that is Gauss–Seidel).","Starting from 0 when the question says \\(x^{(0)}=[1,2,3,4]^T\\) (all Jacobi questions here do).","Sign slips with negative coefficients: \\(b_i-(-2)x_1=b_i+2x_1\\).","Not rounding each value to 4 d.p. before using it, as the question instructs."]},

{id:"eigen",order:9,name:"Eigenvalues and eigenvectors",short:"Eigenvalues",prereq:["vectors","systems","det"],drills:["eig2","eig3","eig4"],
 summary:"Av = λv: the characteristic equation, the structure trick for the exam's 4×4 matrices, and scaling eigenvectors.",
 body:String.raw`<p>A <b>non-zero</b> vector \(v\) is an <b>eigenvector</b> of the square matrix \(A\) if \(Av=\lambda v\) for some scalar \(\lambda\), the <b>eigenvalue</b>. \(A\) only stretches (or flips) \(v\); it does not turn it, so \(Av\) is <b>parallel</b> to \(v\). The factor \(\lambda\) is the stretch factor.</p>
<h3>Finding eigenvalues</h3><p>\(Av=\lambda v\iff(A-\lambda I)v=0\). This is a <b>homogeneous linear system</b>. Here \(I\) is the identity matrix, needed so that \(A-\lambda I\) is a matrix. A non-zero solution exists only if \(A-\lambda I\) is singular:
\[p(\lambda)=\det(A-\lambda I)=0\quad\text{(the characteristic equation; }p\text{ is the characteristic polynomial)}\]
An \(n\times n\) matrix has exactly \(n\) eigenvalues counted with multiplicity, possibly complex. For a real matrix, complex ones come in <b>conjugate pairs</b> \(a\pm bi\). Useful checks: \(\sum\lambda_i=\operatorname{tr}A\) and \(\prod\lambda_i=\det A\). The eigenvalues of a triangular matrix are its diagonal entries.</p>
<h3>Finding eigenvectors</h3><p>For each \(\lambda\), solve \((A-\lambda I)v=0\). There are infinitely many solutions (any non-zero multiple), so one component is free. The exam fixes it by saying a given component equals 10.</p>
<h3>Related facts</h3><ul><li>If \(A\) is invertible, \(1/\lambda\) is an eigenvalue of \(A^{-1}\) (same eigenvector). \(\lambda^2\) is an eigenvalue of \(A^2\), and \(k\lambda\) of \(kA\).</li><li>Eigenvectors for <b>distinct</b> eigenvalues are linearly independent. They are orthogonal only if \(A\) is symmetric.</li></ul>`,
 formulas:[["Definition",String.raw`\(Av=\lambda v,\ v\neq0\)`],["Characteristic equation",String.raw`\(\det(A-\lambda I)=0\)`],["2×2 block",String.raw`\(\lambda^2-(\operatorname{tr}B)\lambda+\det B=0\)`],
  ["Checks",String.raw`\(\sum\lambda_i=\operatorname{tr}A,\ \prod\lambda_i=\det A\)`],["Inverse",String.raw`\(A^{-1}v=\tfrac1\lambda v\)`]],
 mistakes:["Accepting v = 0 as an eigenvector (it never is).","Sorting negative eigenvalues wrongly: −19 < −4.","Forgetting that v₄ = 0 for every eigenvalue except λ = a₄₄ in the exam's block matrices."]}
];

var GLOSSARY = [
["Augmented matrix","The coefficient matrix with the constant vector \\(b\\) appended as an extra column: \\([A\\mid b]\\).","systems"],
["Back substitution","Solving an upper-triangular system from the last equation upwards: \\(x_n\\) first, then \\(x_{n-1}\\), …","lu"],
["Characteristic equation","\\(\\det(A-\\lambda I)=0\\). Its roots are the eigenvalues.","eigen"],
["Characteristic polynomial","\\(p(\\lambda)=\\det(A-\\lambda I)\\), a polynomial of degree \\(n\\).","eigen"],
["Cholesky decomposition","\\(A=H^TH\\) (\\(=LL^T\\)) for a symmetric positive definite \\(A\\), with \\(H^T\\) lower triangular.","qr"],
["Coefficient matrix","The matrix \\(A\\) of the coefficients of the unknowns in \\(Ax=b\\).","systems"],
["Cofactor","\\(C_{ij}=(-1)^{i+j}M_{ij}\\): the signed minor.","det"],
["Consistent system","A system with at least one solution.","systems"],
["Convergence","An iterative method converges when \\(x^{(k)}\\) approaches the true solution as \\(k\\) grows.","iter"],
["Crout's method","LU factorisation with ones on the diagonal of \\(U\\).","lu"],
["Determinant","A single scalar computed from a square matrix. It is non-zero exactly when the matrix is invertible.","det"],
["Diagonal matrix","A square matrix whose off-diagonal entries are all zero.","special"],
["Diagonally dominant","In every row, \\(|a_{ii}|>\\sum_{j\\neq i}|a_{ij}|\\) (strictly). Guarantees that Jacobi and Gauss–Seidel converge.","iter"],
["Doolittle's method","LU factorisation with ones on the diagonal of \\(L\\).","lu"],
["Dot product","\\(u\\cdot v=\\sum u_iv_i\\). It is zero for perpendicular vectors.","vectors"],
["Eigenvalue","A scalar \\(\\lambda\\) with \\(Av=\\lambda v\\) for some non-zero \\(v\\).","eigen"],
["Eigenvector","A non-zero \\(v\\) with \\(Av=\\lambda v\\). \\(A\\) only scales it.","eigen"],
["Elementary row operations","Swap two rows; multiply a row by a non-zero scalar; add a multiple of one row to another.","systems"],
["Forward substitution","Solving a lower-triangular system from the first equation down.","lu"],
["Gauss–Jordan elimination","Elimination continued until the matrix is diagonal (and, with each row divided by its pivot, the identity: reduced row-echelon form), so no back substitution is needed.","systems"],
["Gauss–Seidel method","An iterative method that uses each newly computed component immediately.","iter"],
["Gaussian elimination","Row operations to reach upper-triangular form, followed by back substitution.","systems"],
["Gram–Schmidt process","Turns independent vectors into an orthonormal set spanning the same space.","qr"],
["Homogeneous system","\\(Ax=0\\). It always has the trivial solution \\(x=0\\).","systems"],
["Identity matrix","\\(I\\): ones on the diagonal, zeros elsewhere. \\(AI=IA=A\\).","basics"],
["Idempotent matrix","A matrix with \\(A^2=A\\).","basics"],
["Ill-conditioned","A system where tiny changes in the data cause large changes in the solution. QR handles it better than LU.","qr"],
["Initial approximation","The starting vector \\(x^{(0)}\\) of an iterative method. It can be chosen arbitrarily for a convergent method.","iter"],
["Jacobi method","An iterative method that computes all new components from the previous iterate only.","iter"],
["Laplace (cofactor) expansion","\\(\\det A=\\sum_j a_{ij}C_{ij}\\) along any row (or column).","det"],
["Linear combination","\\(c_1v_1+\\dots+c_kv_k\\) for scalars \\(c_i\\).","vectors"],
["Linearly dependent","Some vector in the set is a linear combination of the others.","vectors"],
["Lower triangular","All entries above the main diagonal are zero.","special"],
["LU decomposition","\\(A=LU\\) with \\(L\\) lower and \\(U\\) upper triangular.","lu"],
["Magnitude (norm)","The length of a vector, \\(\\|v\\|=\\sqrt{\\sum v_i^2}\\).","vectors"],
["Minor","\\(M_{ij}\\): the determinant left after deleting row \\(i\\) and column \\(j\\).","det"],
["Multiplier","\\(a_{ik}/a_{kk}\\): the number used to eliminate an entry; it is the entry \\(l_{ik}\\) of \\(L\\). Your lecturer calls \\(m_{ik}=-a_{ik}/a_{kk}\\) the multiplier, so \\(l_{ik}=-m_{ik}\\).","lu"],
["Orthogonal matrix","\\(Q^TQ=I\\). Its columns form an orthonormal basis.","special"],
["Orthogonal vectors","Vectors with dot product zero (perpendicular).","vectors"],
["Orthonormal vectors","Mutually orthogonal vectors each of length 1.","vectors"],
["Overdetermined system","More equations than unknowns.","systems"],
["Partial pivoting","Before eliminating column \\(k\\), swap in the row with the largest \\(|a_{ik}|\\).","lu"],
["Permutation matrix","The identity with its rows reordered. Multiplying by it swaps rows.","special"],
["Pivot","The (non-zero) leading entry used to eliminate the entries below it.","systems"],
["PLU decomposition","\\(A=PLU\\): LU with row swaps recorded in a permutation matrix \\(P\\).","lu"],
["Positive definite","Symmetric with \\(x^TAx>0\\) for all \\(x\\neq0\\) (all eigenvalues positive).","special"],
["Pseudo-inverse","\\(A^+=(A^TA)^{-1}A^T\\) for independent columns. Gives least-squares solutions.","det"],
["QR decomposition","\\(A=QR\\) with \\(Q\\) orthogonal and \\(R\\) upper triangular.","qr"],
["Row-equivalent","Obtainable from each other by elementary row operations.","systems"],
["Scalar","A single number (magnitude only).","vectors"],
["Singular matrix","A square matrix with \\(\\det A=0\\). It has no inverse.","det"],
["Singular values","The numbers \\(\\sigma_1\\ge\\sigma_2\\ge\\dots\\ge0\\) on the diagonal of \\(\\Sigma\\) in the SVD: the square roots of the eigenvalues of \\(A^TA\\).","qr"],
["Skew-symmetric","\\(A^T=-A\\). Its diagonal is zero.","special"],
["SOR","Successive over-relaxation: Gauss–Seidel with relaxation factor \\(\\omega\\).","iter"],
["Spectral radius","The largest absolute value of the eigenvalues. An iteration converges iff the spectral radius of its iteration matrix is less than 1.","iter"],
["Square matrix","Same number of rows and columns.","basics"],
["SVD","Singular value decomposition \\(A=U\\Sigma V^T\\).","qr"],
["Symmetric matrix","\\(A^T=A\\).","special"],
["Trace","The sum of the main-diagonal entries. Equals the sum of the eigenvalues.","basics"],
["Transpose","\\(A^T\\): rows and columns interchanged.","basics"],
["Trivial solution","\\(x=0\\) for \\(Ax=0\\).","systems"],
["Unit vector","A vector of length exactly 1.","vectors"],
["Upper triangular","All entries below the main diagonal are zero.","special"],
["Vector","A quantity with both magnitude and direction.","vectors"]
];
