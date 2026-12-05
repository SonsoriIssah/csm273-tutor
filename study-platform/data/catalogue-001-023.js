// Catalogue of source pages 1–23 (Set A: typed quiz screenshots, one attempt, Q1–Q23)
// Fields: p=page in original index.html, q=question number shown, m=marks, k=kind (mcq|calc|part),
// t=topic id, s=question text (HTML+LaTeX), o=options a..e, a=correct option letter (verified in lesson),
// g=group id for multi-page questions, n=notes/flags
CAT([
{p:1,q:"1",m:1,k:"mcq",t:"lu",s:String.raw`In Doolittle’s method, which matrix has ones on its diagonal?`,
 o:[String.raw`\(L\)`,String.raw`\(U\)`,"None",String.raw`Neither \(L\) nor \(U\)`,String.raw`Both \(L\) and \(U\)`],a:"a"},
{p:2,q:"2",m:1,k:"mcq",t:"qr",s:String.raw`How is a system solved using QR decomposition?`,
 o:[String.raw`\(Qx=b\)`,String.raw`\(Rx=b\)`,String.raw`\(Ax=Qb\)`,String.raw`\(Ax=Rb\)`,"None"],a:"e",
 n:"The true procedure is \\(Rx=Q^Tb\\), which is not listed, so the answer is None."},
{p:3,q:"3",m:1,k:"mcq",t:"qr",s:String.raw`What is the structure of QR decomposition?`,
 o:["Q is singular","R is orthogonal","None","Q is triangular","R is identity always"],a:"c"},
{p:4,q:"4",m:1,k:"mcq",t:"basics",s:String.raw`The distributive property of matrix multiplication over addition states:`,
 o:[String.raw`\(A(B+C)=AB+AC\) when the dimensions are compatible`,String.raw`\(A(B+C)=BA+CA\) only when A is square`,"None",String.raw`\(A(B+C)=(B+C)A\) when the dimensions are compatible`,String.raw`\(A(B+C)=AB+AC\) only when A is square`],a:"a"},
{p:5,q:"5",m:1,k:"mcq",t:"lu",s:String.raw`The entries of \(L\) represent:`,
 o:["The multipliers used in the elimination process during Gaussian elimination","None","The diagonal entries of the original matrix A","The eigenvalues of the original matrix A","The determinants of the leading principal minors leading to reduced row echelon form"],a:"a"},
{p:6,q:"6",m:1,k:"mcq",t:"eigen",s:String.raw`If a polynomial has complex roots, they occur in:`,
 o:["Conjugate pairs of the form","None","Single isolated values without any partner","Triplets of three roots that are identical","A completely random order without any pattern"],a:"a",
 n:"Option (a) is cut off in the original: the formula after “of the form” did not render. It is meant to be \\(a\\pm bi\\). Assumes a polynomial with real coefficients."},
{p:7,q:"8",m:1,k:"mcq",t:"eigen",s:String.raw`The equation \((A-\lambda I)v=0\) represents:`,
 o:["A homogeneous system of linear equations in the variable v","None","An inconsistent system that has no solution","An identity system where the matrix equals the identity","A non-linear system of equations in the variable v"],a:"a",
 n:"Option (a) is already selected in the screenshot. Question 7 of this attempt is not in the source."},
{p:8,q:"9",m:1,k:"mcq",t:"det",s:String.raw`If \(\det(A)=0\), then:`,
 o:["None",String.raw`The matrix \(A\) is a diagonal matrix with zero entries`,String.raw`The matrix \(A\) is singular`,String.raw`The system \(Ax=b\) has a unique solution for any \(b\)`,String.raw`The matrix \(A\) has an inverse`],a:"c"},
{p:9,q:"10",m:1,k:"mcq",t:"basics",s:String.raw`Which statement about matrix multiplication is correct?`,
 o:["It always produces the identity matrix","It is always commutative","It is associative only for square matrices","None","It is defined for any two matrices"],a:"d"},
{p:10,q:"11",m:11,k:"calc",t:"iter",g:"A-Q11",s:String.raw`(Note: all computations should be rounded to 4 decimal places)<br>Solve the following system using the Gauss–Seidel method:
\[\begin{aligned}32x_1+7x_2+8x_3+2x_4&=5000\\-2x_1+56x_2+4x_3+4x_4&=-3000\\6x_1-4x_2+28x_3+9x_4&=4000\\3x_1+2x_2-x_3+52x_4&=2000\end{aligned}\]
Starting with the initial guess \(x^{(0)}=[0,0,0,0]^T\).<br>(a) First iteration: \(x_1=\_\_,\ x_2=\_\_,\ x_3=\_\_,\ x_4=\_\_\)`,
 n:"Screenshot ends after part (a). The question is worth 11 marks, so later parts (probably more iterations) are cut off. The lesson solves (a) and continues the iterations for practice."},
{p:11,q:"12",m:1,k:"mcq",t:"basics",s:String.raw`Which of the following is TRUE about matrix multiplication?`,
 o:["The order of multiplication generally matters because it is not commutative","The resulting product is always a square matrix regardless of the inputs","The order of multiplication does not matter because it is always commutative","None","The two matrices must have exactly the same dimensions for multiplication"],a:"a"},
{p:12,q:"13",m:1,k:"mcq",t:"iter",s:String.raw`A matrix is diagonally dominant if:`,
 o:["For each row the absolute value of the diagonal entry is greater than the sum of absolute values of off-diagonal entries","For each row the absolute value of the non-diagonal entry is greater than the sum of absolute values of off-diagonal entries","None","The sum of off-diagonal entries is larger than the diagonal entry","The matrix is symmetric and has all positive eigenvalues"],a:"a"},
{p:13,q:"14",m:12,k:"calc",t:"lu",g:"A-Q14",s:String.raw`The following system of equations
\[\begin{aligned}77x_1+5x_2-7x_3+6x_4&=556\\7x_1+175x_2+8x_3+2x_4&=237\\-4x_1-5x_2+65x_3+9x_4&=910\\1x_1-1x_2-3x_3+100x_4&=682\end{aligned}\]
can also be expressed as \(Ax=b\). Also, the matrix \(A\) can be decomposed as \(A=LU\) using the Crout decomposition method, where
\[L=\begin{bmatrix}l_{11}&0&0&0\\l_{21}&l_{22}&0&0\\l_{31}&l_{32}&l_{33}&0\\l_{41}&l_{42}&l_{43}&l_{44}\end{bmatrix}\quad\text{and}\quad U=\begin{bmatrix}1&u_{12}&u_{13}&u_{14}\\0&1&u_{23}&u_{24}\\0&0&1&u_{34}\\0&0&0&1\end{bmatrix}\]
Find the numerical value for the missing elements in \(L\) and provide the answers in their respective spaces below.`,
 n:"The answer boxes are below the bottom of the screenshot, so the required rounding is not shown. The lesson gives exact fractions and 4-decimal values."},
{p:14,q:"15",m:1,k:"mcq",t:"qr",s:String.raw`The relation between Gram-Schmidt and QR decomposition is:`,
 o:["None","QR decomposition is used to compute eigenvalues","QR decomposition arises directly from applying the Gram-Schmidt process to the columns of a matrix","QR decomposition is the inverse operation of the Gram-Schmidt process","QR decomposition arises indirectly from applying the Gram-Schmidt process to the columns of a matrix"],a:"c"},
{p:15,q:"16",m:1,k:"mcq",t:"basics",s:String.raw`A square matrix is one that:`,
 o:["Is symmetric about its main diagonal axis","Has only zero entries throughout the entire matrix","Has all of its entries exactly equal to each other","Has the same total number of rows and columns","None"],a:"d",n:"Option (d) is already selected in the screenshot."},
{p:16,q:"17",m:1,k:"mcq",t:"vectors",s:String.raw`Two vectors are equal if they have:`,
 o:["The exact same starting point or origin in the coordinate system","The exact same ending point or terminal location in the coordinate system","Identical numerical components when expressed in a given basis only","None","The same magnitude and the same direction"],a:"e"},
{p:17,q:"18",m:1,k:"mcq",t:"vectors",s:String.raw`What defines orthonormal vectors?`,
 o:["They are parallel","They have different magnitudes","None","They have zero magnitude","They are dependent"],a:"c"},
{p:18,q:"19",m:1,k:"mcq",t:"det",s:String.raw`The determinant of an upper triangular matrix is:`,
 o:["The product of all entries in any single row","None","The sum of all entries in the matrix","Always equal to zero regardless of the entries","The product of the entries on its main diagonal"],a:"e"},
{p:19,q:"20",m:1,k:"mcq",t:"lu",s:String.raw`Doolittle’s method produces:`,
 o:["A lower diagonal matrix U with ones on its diagonal and an upper triangular matrix L","A lower triangular matrix L with ones on its diagonal and an upper triangular matrix U","An identity matrix for U and a general lower triangular L","None","An upper triangular matrix L and a lower triangular matrix U"],a:"b",
 n:"In the original the apostrophe shows as garbled text (“Doolittleâ€ s”). It means “Doolittle’s”."},
{p:20,q:"21",m:1,k:"mcq",t:"basics",s:String.raw`The transpose of a matrix is obtained by:`,
 o:["Computing the multiplicative inverse of the matrix","None","Changing the sign of every entry within the matrix","Multiplying the matrix by itself","Interchanging the rows and columns of the original matrix"],a:"e"},
{p:22,q:"22",m:0,k:"calc",t:"eigen",g:"A-Q22",s:String.raw`Given
\[A=\begin{bmatrix}-1&-13&-2&14\\0&2&-4&-10\\0&15&18&18\\0&0&0&3\end{bmatrix}\]
Let \(\lambda_i,\ (i=1,2,3,4)\) be the eigenvalues of \(A\) and \(V_i,\ (i=1,2,3,4)\) be the corresponding eigenvectors.<br>Find the eigenvalues \(\lambda_1,\lambda_2,\lambda_3,\lambda_4\) sorted in ascending order: \(\lambda_1\le\lambda_2\le\lambda_3\le\lambda_4\)`,
 n:"Part 1 of 2. The question number and marks are not visible. Pages 21 and 22 are in reverse order in the source (page 22 comes first)."},
{p:21,q:"22",m:0,k:"part",t:"eigen",g:"A-Q22",s:String.raw`The corresponding eigenvectors for \(\lambda_1,\lambda_2,\lambda_3,\lambda_4\) are \(V_1,V_2,V_3,V_4\) respectively. If
\[V_1=\begin{bmatrix}10\\p\\q\\r\end{bmatrix},\quad V_2=\begin{bmatrix}s\\t\\10\\u\end{bmatrix},\quad V_3=\begin{bmatrix}v\\w\\10\\x\end{bmatrix},\quad V_4=\begin{bmatrix}y\\z_1\\10\\z_2\end{bmatrix}\]
what are the values of \(p,q,r,s,t,u,v,w,x,y,z_1,z_2\)?<br>Note: Choose an appropriate arbitrary constant value that fits the given vector component of the eigenvectors.`,
 n:"Part 2 of 2 (continues page 22)."},
{p:23,q:"23",m:1,k:"mcq",t:"special",s:String.raw`What property does an orthogonal matrix satisfy?`,
 o:[String.raw`\(\det(Q)=0\)`,String.raw`\(Q^{-1}=-Q\)`,"None",String.raw`\(Q\) is singular`,String.raw`\(Q=I\)`],a:"c",
 n:"The defining property \\(Q^TQ=I\\) (that is, \\(Q^{-1}=Q^T\\)) is not listed, so the answer is None."}
]);
