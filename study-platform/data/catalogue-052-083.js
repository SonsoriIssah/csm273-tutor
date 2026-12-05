// Catalogue of source pages 52–83 (Set C: quiz attempt, Q1–Q25; Q2 and Q3 are not in the source)
CAT([
{p:52,q:"1",m:1,k:"mcq",t:"qr",s:String.raw`In QR decomposition, \(A=QR\) where \(Q\) is:`,
 o:["None","An orthonormal matrix","A lower triangular matrix with arbitrary entries","A diagonal matrix with positive entries","A singular matrix with zero determinant"],a:"b",
 n:"Option (b) is already selected in the screenshot. “Orthonormal matrix” is the usual informal name for an orthogonal matrix (its columns are orthonormal)."},
{p:53,q:"5",m:13,k:"calc",t:"eigen",g:"C-Q5",s:String.raw`Given
\[A=\begin{bmatrix}-7&20&-13&14\\0&13&12&5\\0&4&11&12\\0&0&0&-17\end{bmatrix}\]
Let \(\lambda_i,\ (i=1,2,3,4)\) be the eigenvalues of \(A\) and \(V_i,\ (i=1,2,3,4)\) be the corresponding eigenvectors. Find the eigenvalues \(\lambda_1,\lambda_2,\lambda_3,\lambda_4\) sorted in ascending order: \(\lambda_1\le\lambda_2\le\lambda_3\le\lambda_4\).`,n:"Part 1 of 3."},
{p:57,q:"5",m:0,k:"part",t:"eigen",g:"C-Q5",s:String.raw`The corresponding eigenvectors for \(\lambda_1,\lambda_2,\lambda_3,\lambda_4\) are \(V_1,V_2,V_3,V_4\) respectively. If
\[V_1=\begin{bmatrix}10\\p\\q\\r\end{bmatrix},\ V_2=\begin{bmatrix}10\\s\\t\\u\end{bmatrix},\ V_3=\begin{bmatrix}10\\v\\w\\x\end{bmatrix},\ V_4=\begin{bmatrix}y\\10\\z_1\\z_2\end{bmatrix}\]
what are the values of \(p,q,r,s,t,u,v,w,x,y,z_1,z_2\)?<br>Note: Choose an appropriate arbitrary constant value that fits the given vector component of the eigenvectors.`,n:"Part 2 of 3."},
{p:55,q:"5",m:0,k:"part",t:"eigen",g:"C-Q5",s:String.raw`Answer boxes for \(V_2\) (\(s,t,u\)), \(V_3\) (\(v,w,x\)) and \(V_4\) (\(y,z_1,z_2\)).`,n:"Part 3 of 3 (answer boxes only)."},
{p:54,q:"4",m:1,k:"mcq",t:"basics",s:String.raw`Scalar multiplication of a matrix affects:`,
 o:["Only the rows of the matrix and not the columns","Only the entries that lie on the main diagonal of the matrix","Only the determinant of the matrix and not its entries","Every single element or entry within the entire matrix","None"],a:"d"},
{p:56,q:"6",m:1,k:"mcq",t:"lu",s:String.raw`The LU decomposition is obtained from:`,
 o:["The calculation of eigenvalues and eigenvectors of the matrix","The process of inverting the matrix to find its inverse form","None","The computation of determinants of all principal submatrices leading to echelon form","The process of Gaussian elimination to reduce the matrix to echelon form"],a:"e"},
{p:58,q:"8",m:1,k:"mcq",t:"vectors",s:String.raw`The magnitude of a vector represents:`,
 o:["The coordinates of the vector’s location in the coordinate plane","None","The individual components along the coordinate axes of the system","The total length or size of the vector from its tail to its head","The specific orientation or angle it makes with the horizontal axis"],a:"d"},
{p:59,q:"9",m:1,k:"mcq",t:"eigen",s:String.raw`The equation \((A-\lambda I)v=0\) represents:`,
 o:["An identity system where the matrix equals the identity","An inconsistent system that has no solution","A homogeneous system of linear equations in the variable v","A non-linear system of equations in the variable v","None"],a:"c",n:"Same question as page 7, with the options in a different order."},
{p:60,q:"7",m:1,k:"mcq",t:"qr",s:String.raw`What is the structure of QR decomposition?`,
 o:["Q is triangular","R is identity always","Q is singular","R is orthogonal","None"],a:"e",n:"Same question as pages 3 and 35."},
{p:63,q:"10",m:12,k:"calc",t:"lu",g:"C-Q10",s:String.raw`The following system of equations:
\[A=\begin{bmatrix}78&4&-2&-7\\4&33&1&8\\-2&1&99&-5\\-7&8&-5&11\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\\x_4\end{bmatrix}=\begin{bmatrix}4942\\2146\\1177\\2543\end{bmatrix}\]
can also be expressed as \(Ax=b\). Also, the matrix \(A\) can be decomposed as \(A=H^TH\) where
\[H^T=\begin{bmatrix}8.8318&0&0&0\\0.4529&h_{22}&0&0\\-0.2265&h_{32}&h_{33}&0\\-0.7926&h_{42}&h_{43}&h_{44}\end{bmatrix}\]`,
 n:"Part 1 of 4 (Cholesky decomposition)."},
{p:61,q:"10",m:0,k:"part",t:"lu",g:"C-Q10",s:String.raw`Answer boxes: \(h_{22},h_{32},h_{33},h_{42},h_{43},h_{44}\).`,n:"Part 2 of 4."},
{p:62,q:"10",m:0,k:"part",t:"lu",g:"C-Q10",s:String.raw`Given that \(y=[y_1\ y_2\ y_3\ y_4]^T\), solve for \(y\) in \(H^Ty=b\) by forward substitution and provide the answers in their respective spaces below: \(y_1,y_2,y_3,y_4\).`,n:"Part 3 of 4."},
{p:67,q:"10",m:0,k:"part",t:"lu",g:"C-Q10",s:String.raw`Again, solve for \(x\) in \(Hx=y\) by backward substitution and provide the answers in their respective spaces below: \(x_1,x_2,x_3,x_4\).`,n:"Part 4 of 4."},
{p:64,q:"11",m:1,k:"mcq",t:"det",s:String.raw`The determinant of a triangular matrix is:`,
 o:["The product of the elements on the main diagonal","The sum of all the elements on the main diagonal","Always equal to zero regardless of the entries","None","The product of all the elements in any single row"],a:"a"},
{p:65,q:"12",m:1,k:"mcq",t:"systems",s:String.raw`Which of the following is NOT an elementary row operation?`,
 o:["Swapping the positions of two entire rows in the matrix","Squaring every element in a row to obtain a new row","None","Multiplying all entries in a single row by a non-zero scalar","Adding a multiple of one row to another row in the matrix"],a:"b"},
{p:66,q:"13",m:1,k:"mcq",t:"basics",s:String.raw`The product \(AB\) is defined only when:`,
 o:["The number of rows in matrix A equals the number of columns in matrix B","None","The number of columns in matrix A equals the number of rows in matrix B","Matrix A is an invertible or non-singular matrix","Matrix A and matrix B have exactly the same dimensions"],a:"c"},
{p:70,q:"14",m:13,k:"calc",t:"lu",g:"C-Q14",s:String.raw`The following system of equations
\[\begin{aligned}2x_1-3x_2+14x_3&=263\\8x_1+4x_2+10x_3&=371\\18x_1+5x_2+11x_3&=414\end{aligned}\]
can also be expressed as \(Ax=b\). Also, the matrix \(A\) can be decomposed as \(A=PLU\), where the permutation matrix
\[P=\begin{bmatrix}\alpha_1&\alpha_2&\alpha_3\\\alpha_4&\alpha_5&\alpha_6\\\alpha_7&\alpha_8&\alpha_9\end{bmatrix},\quad L=\begin{bmatrix}1&0&0\\l_{21}&1&0\\l_{31}&l_{32}&1\end{bmatrix}\]`,
 n:"Part 1 of 5 (PLU decomposition with partial pivoting)."},
{p:68,q:"14",m:0,k:"part",t:"lu",g:"C-Q14",s:String.raw`\[U=\begin{bmatrix}u_{11}&u_{12}&u_{13}\\0&u_{22}&u_{23}\\0&0&u_{33}\end{bmatrix}\]
What is the value of \(\alpha_1\)? What is the value of \(\alpha_5\)? What is the value of \(\alpha_9\)?`,n:"Part 2 of 5."},
{p:69,q:"14",m:0,k:"part",t:"lu",g:"C-Q14",s:String.raw`What is the value of \(l_{21}\), \(l_{31}\), \(l_{32}\), \(u_{11}\), \(u_{12}\), \(u_{13}\)?`,n:"Part 3 of 5."},
{p:73,q:"14",m:0,k:"part",t:"lu",g:"C-Q14",s:String.raw`What is the value of \(u_{22}\), \(u_{23}\), \(u_{33}\)?<br>Given that \(PLy=b\), where \(y=\begin{bmatrix}y_1\\y_2\\y_3\end{bmatrix}\), find the value of \(y_1,y_2\), and \(y_3\).`,n:"Part 4 of 5."},
{p:71,q:"14",m:0,k:"part",t:"lu",g:"C-Q14",s:String.raw`What is the value of \(x_1,x_2\), and \(x_3\)?`,n:"Part 5 of 5."},
{p:72,q:"15",m:1,k:"mcq",t:"iter",s:String.raw`The sequence \(x^{(0)},x^{(1)},x^{(2)},\dots\) represents:`,
 o:["The eigenvalues of the iteration matrix","The determinants of successive submatrices","The individual entries of the coefficient matrix","None","The successive approximations generated by the iterative method"],a:"e"},
{p:74,q:"17",m:1,k:"mcq",t:"basics",s:String.raw`Which statement about matrix multiplication is correct?`,
 o:["None","It always produces the identity matrix","It is always commutative","It is defined for any two matrices","It is associative only for square matrices"],a:"a",n:"Same question as page 9, with the options in a different order."},
{p:75,q:"18",m:1,k:"mcq",t:"det",s:String.raw`The determinant of a matrix is:`,
 o:["A function that depends only on the variables and not on constants","None","A single scalar value computed from the entries of a square matrix","Another matrix derived from the original matrix","A vector quantity that has both magnitude and direction"],a:"c"},
{p:76,q:"16",m:1,k:"mcq",t:"det",s:String.raw`The determinant of a \(3\times3\) identity matrix is:`,
 o:["3","0","None","-1","1"],a:"e"},
{p:77,q:"20",m:1,k:"mcq",t:"lu",s:String.raw`Doolittle’s method produces:`,
 o:["A lower triangular matrix L with ones on its diagonal and an upper triangular matrix U","An upper triangular matrix L and a lower triangular matrix U","A lower diagonal matrix U with ones on its diagonal and an upper triangular matrix L","None","An identity matrix for U and a general lower triangular L"],a:"a",n:"Same question as page 19, with the options in a different order."},
{p:78,q:"21",m:1,k:"mcq",t:"systems",s:String.raw`A major disadvantage of Gaussian elimination compared to LU decomposition is:`,
 o:["It requires more storage space","None","It is less accurate","It must be repeated entirely for each new right-hand side vector","It only works for symmetric matrices"],a:"d"},
{p:79,q:"19",m:1,k:"mcq",t:"systems",s:String.raw`The Gauss-Jordan method differs from Gaussian elimination because it:`,
 o:["None","Requires more memory but fewer operations","Only works for square matrices","Cannot handle singular matrices","Reduces the matrix to reduced row echelon form"],a:"e"},
{p:80,q:"23",m:1,k:"mcq",t:"det",s:String.raw`If a row is multiplied by a scalar \(k\), the determinant becomes:`,
 o:[String.raw`\(k\) times the original determinant \(\det(A)\)`,String.raw`\(k^2\) times the original determinant \(\det(A)\)`,String.raw`The original determinant \(\det(A)\) divided by \(k\)`,"None",String.raw`\(k^n\) times the original determinant \(\det(A)\) for any \(n\)`],a:"a"},
{p:81,q:"24",m:1,k:"mcq",t:"vectors",s:String.raw`In the geometric representation of a vector \(\overrightarrow{AB}\), point \(A\) represents:`,
 o:["The ending location or the head where the vector terminates","The overall length or size of the vector quantity itself","The orientation or angle at which the vector is pointing","None","The starting location or the tail from which the vector originates"],a:"e"},
{p:82,q:"22",m:1,k:"mcq",t:"det",s:String.raw`If a row of a matrix is entirely zero, then:`,
 o:["The determinant of the matrix becomes negative","The determinant of the matrix is equal to one","The determinant of the matrix is exactly zero","None","The determinant of the matrix remains unchanged"],a:"c"},
{p:83,q:"25",m:1,k:"mcq",t:"systems",s:String.raw`Gaussian elimination may fail when:`,
 o:["None","A pivot element is zero or becomes very close to zero","The matrix is symmetric about its main diagonal","The entries of the matrix are extremely large in magnitude","The matrix is diagonal with all non-zero entries"],a:"b"}
]);
