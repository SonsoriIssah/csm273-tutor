// Catalogue of source pages 24–51 (Set B: cropped phone screenshots, question numbers not visible)
CAT([
{p:24,q:"",m:1,k:"mcq",t:"special",s:String.raw`A skew-symmetric matrix \(A\) satisfies:`,
 o:[String.raw`\(A^T=A\)`,String.raw`\(A^2=I\)`,"None",String.raw`\(A^T=-A\)`,String.raw`\(A^T=A^{-1}\)`],a:"d"},
{p:25,q:"",m:1,k:"mcq",t:"iter",s:String.raw`The iteration stops when:`,
 o:["The determinant of the coefficient matrix becomes zero","The difference between successive approximations is less than a specified tolerance","The matrix becomes diagonal after some number of steps","None","The rank of the matrix changes during the iteration less than a specified tolerance"],a:"b"},
{p:26,q:"",m:1,k:"mcq",t:"eigen",s:String.raw`An eigenvalue \(\lambda\) of a matrix \(A\) satisfies:`,
 o:[String.raw`\(A^{-1}v=\lambda v\)`,String.raw`\(Av=0\)`,String.raw`\(Av=v\)`,"None",String.raw`\(Av=\lambda v\)`],a:"e"},
{p:27,q:"",m:1,k:"mcq",t:"lu",s:String.raw`Forward substitution is used to solve:`,
 o:["None",String.raw`The upper triangular system \(Ux=y\) for the unknown vector x`,"The original system [blank] directly without any decomposition","The system involving the permutation matrix","The lower triangular system [blank] for the intermediate vector y"],a:"e",
 n:"Some formulas did not render in the original (shown as [blank]). From the matching question on page 42, option (c) is meant to say \\(Ax=b\\) and option (e) \\(Ly=b\\)."},
{p:28,q:"",m:1,k:"mcq",t:"iter",s:String.raw`The Gauss-Jacobi method is based on:`,
 o:["The eigenvalues of the coefficient matrix","Fixed-point iteration derived by solving each equation for its non-diagonal variable","None","Fixed-point iteration derived by solving each equation for its diagonal variable","The determinants of the principal submatrices"],a:"d"},
{p:29,q:"",m:1,k:"mcq",t:"eigen",s:String.raw`The characteristic equation is:`,
 o:[String.raw`\(\det(A)=0\)`,"None",String.raw`\(A=\lambda I\)`,String.raw`\(Av=0\)`,String.raw`\(\det(A-\lambda I)=0\)`],a:"e"},
{p:30,q:"",m:1,k:"mcq",t:"det",s:String.raw`The minors of a \(2\times2\) matrix correspond to:`,
 o:["None","The determinant of the submatrix left after deleting a row and column","Entire columns of the matrix being removed","The inverse transpose of the submatrix left after deleting a row and column"],a:"b",
 n:"Only four options (a–d) are shown on this page."},
{p:31,q:"",m:1,k:"mcq",t:"det",s:String.raw`The determinant measures:`,
 o:["Only the rank of the matrix","The scaling factor of the linear transformation represented by the vector","None","The scaling factor of the linear transformation represented by the matrix","Only the eigenvalues of the matrix"],a:"d"},
{p:32,q:"",m:1,k:"mcq",t:"det",s:String.raw`For any matrix \(A\), we have:`,
 o:[String.raw`\(\det(A^T)=-\det(A)\)`,String.raw`\(\det(A^T)=\det(A)\)`,"None",String.raw`\(\det(A^T)=0\)`,String.raw`\(\det(A^T)=1\)`],a:"b",
 n:"Determinants only exist for square matrices, so “any matrix” here means any square matrix."},
{p:33,q:"",m:1,k:"mcq",t:"basics",s:String.raw`The identity matrix plays a role similar to:`,
 o:["The determinant value of a matrix","None","The number one in the operation of multiplication","The number zero in the operation of addition","The transpose operation applied to a matrix"],a:"c"},
{p:34,q:"",m:1,k:"mcq",t:"systems",s:String.raw`Elementary row operations do NOT:`,
 o:["Help in simplifying the system to an equivalent form","Change the solution set of the system of equations","Produce systems that are equivalent to the original system","None","Change the basic form of the matrix representation"],a:"b"},
{p:35,q:"",m:1,k:"mcq",t:"qr",s:String.raw`What is the structure of QR decomposition?`,
 o:["Q is triangular","R is identity always","Q is singular","R is orthogonal","None"],a:"e",n:"Same question as page 3, with the options in a different order."},
{p:36,q:"",m:0,k:"calc",t:"eigen",g:"B-eig1",s:String.raw`Given
\[A=\begin{bmatrix}-4&9&-19&-18\\0&12&-10&-8\\0&5&-15&-3\\0&0&0&-19\end{bmatrix}\]
Let \(\lambda_i,\ (i=1,2,3,4)\) be the eigenvalues of \(A\) and \(V_i,\ (i=1,2,3,4)\) be the corresponding eigenvectors.<br>Find the eigenvalues \(\lambda_1,\lambda_2,\lambda_3,\lambda_4\) sorted in ascending order: \(\lambda_1\le\lambda_2\le\lambda_3\le\lambda_4\).<br>
The corresponding eigenvectors for \(\lambda_1,\lambda_2,\lambda_3,\lambda_4\) are \(V_1,V_2,V_3,V_4\) respectively. If
\[V_1=\begin{bmatrix}10\\p\\q\\r\end{bmatrix},\ V_2=\begin{bmatrix}10\\s\\t\\u\end{bmatrix},\ V_3=\begin{bmatrix}10\\v\\w\\x\end{bmatrix},\ V_4=\begin{bmatrix}y\\10\\z_1\\z_2\end{bmatrix}\]
what are the values of \(p,q,r,s,t,u,v,w,x,y,z_1,z_2\)?<br>Note: Choose an appropriate arbitrary constant value that fits the given vector component of the eigenvectors.`,
 n:"Part 1 of 3. The question number and marks are not visible."},
{p:37,q:"",m:0,k:"part",t:"eigen",g:"B-eig1",s:String.raw`Answer boxes: For \(V_1\) (eigenvalue \(\lambda_1=\)): \(p,q,r\). For \(V_2\) (eigenvalue \(\lambda_2=\)): \(s,t,u\). For \(V_3\) (eigenvalue \(\lambda_3=\)): \(v,w,x\). For \(V_4\) (eigenvalue \(\lambda_4=\)): \(y,z_1,\dots\)`,n:"Part 2 of 3 (answer boxes only)."},
{p:38,q:"",m:1,k:"mcq",t:"basics",s:String.raw`A matrix is idempotent if:`,
 o:["None","The matrix multiplied by itself yields the same matrix","The matrix is equal to the zero matrix","The inverse of the matrix is equal to the matrix itself","The transpose of the matrix is equal to the matrix itself"],a:"b"},
{p:39,q:"",m:1,k:"mcq",t:"eigen",s:String.raw`Eigenvalues of a matrix are:`,
 o:["The roots of the characteristic equation","The diagonal elements of the matrix only","The value of the determinant of the matrix","None","The individual entries of the matrix itself"],a:"a"},
{p:40,q:"",m:0,k:"part",t:"eigen",g:"B-eig1",s:String.raw`Answer boxes: For \(V_4\) (eigenvalue \(\lambda_4=\)): \(y,z_1,z_2\).`,n:"Part 3 of 3 (answer boxes only)."},
{p:41,q:"",m:1,k:"mcq",t:"eigen",s:String.raw`Eigenvectors are obtained by:`,
 o:[String.raw`Solving the equation \(Av=0\) for v`,"Solving the homogeneous system [blank]","None","Finding the determinant of the matrix A","Performing standard matrix multiplication"],a:"b",
 n:"The formula in option (b) did not render in the original. It is meant to be \\((A-\\lambda I)v=0\\)."},
{p:42,q:"",m:1,k:"mcq",t:"lu",s:String.raw`Back substitution is used to solve:`,
 o:[String.raw`The upper triangular system \(Ux=y\) for the unknown vector x`,"None",String.raw`The system involving the permutation matrix \(Px=b\)`,String.raw`The lower triangular system \(Ly=b\) for the intermediate vector y`,String.raw`The original system \(Ax=b\) directly without any decomposition`],a:"a"},
{p:43,q:"",m:1,k:"mcq",t:"iter",s:String.raw`Diagonal dominance ensures:`,
 o:["None","That the method will be faster but not necessarily converge","That the exact solution can be found in one step","That the matrix becomes symmetric about its main diagonal","That the iterative method will converge to the true solution"],a:"e"},
{p:44,q:"",m:1,k:"mcq",t:"vectors",s:String.raw`A vector can be viewed as:`,
 o:["A single scalar value without any directional component","None","A matrix that has exactly one row or exactly one column","A matrix where all non-diagonal elements are zero","A special type of matrix that is always square in shape"],a:"c"},
{p:45,q:"",m:1,k:"mcq",t:"lu",s:String.raw`Cholesky decomposition applies to:`,
 o:["Only diagonal matrices with positive entries","None","Singular matrices whose determinant is zero","Symmetric positive definite matrices","Any square matrix regardless of its properties"],a:"d"},
{p:46,q:"",m:1,k:"mcq",t:"vectors",s:String.raw`Which of the following best distinguishes a point from a vector?`,
 o:["A point has a directional component while a vector does not possess any direction","None","A vector has no magnitude associated with it whereas a point always has a magnitude","A point specifies a fixed location while a vector represents a displacement in position","A point has multiple components in space but a vector has only a single component"],a:"d"},
{p:47,q:"",m:1,k:"mcq",t:"eigen",s:String.raw`If \(A\) is \(n\times n\), then number of eigenvalues is:`,
 o:[String.raw`\(n-1\)`,"Two","One",String.raw`\(n\)`,"None"],a:"d",n:"Counting repeated eigenvalues and complex eigenvalues."},
{p:50,q:"",m:0,k:"calc",t:"lu",g:"B-doo1",s:String.raw`The following system of equations
\[\begin{aligned}52x_1+2x_2-2x_3+4x_4&=-613\\4x_1+161x_2+8x_3-4x_4&=-293\\6x_1+x_2+158x_3-5x_4&=-120\\3x_1+4x_2-7x_3+138x_4&=-258\end{aligned}\]
can also be expressed as \(Ax=b\). Using the Dolittle’s method, the matrix \(A\) can be decomposed as \(A=LU\) where
\[L=\begin{bmatrix}1&0&0&0\\l_{21}&1&2&0\\l_{31}&l_{32}&1&0\\l_{41}&l_{42}&l_{43}&1\end{bmatrix}\quad\text{and}\quad U=\begin{bmatrix}u_{11}&u_{12}&u_{13}&u_{14}\\0&u_{22}&u_{23}&u_{24}\\0&0&u_{33}&u_{34}\\0&0&0&u_{44}\end{bmatrix}\]
Find the numerical value for the missing elements in \(L\) and provide the answers in their respective spaces below. \(l_{21}=\_\_,\ l_{31}=\_\_\)`,
 n:"Part 1 of 4. ERROR IN THE ORIGINAL: L shows a “2” in row 2, column 3. In a Doolittle L that entry must be 0 (L is lower triangular). The lesson treats it as 0. The pages for this question are out of order in the source: 50 → 48 → 49 → 51."},
{p:48,q:"",m:0,k:"part",t:"lu",g:"B-doo1",s:String.raw`\(l_{32}=\_\_,\ l_{41}=\_\_,\ l_{42}=\_\_,\ l_{43}=\_\_\)<br>From the upper triangular matrix, find the numerical value of \(u_{11},u_{12},u_{13},u_{14},u_{22},u_{23},u_{24},u_{33},u_{34}\), and \(u_{44}\).`,n:"Part 2 of 4."},
{p:49,q:"",m:0,k:"part",t:"lu",g:"B-doo1",s:String.raw`\(u_{22},u_{23},u_{24},u_{33},u_{34},u_{44}\) boxes.<br>Given that \(Ly=b\), where \(y=\begin{bmatrix}y_1\\y_2\\y_3\\y_4\end{bmatrix}\), find the value of \(y_1,y_2,y_3\), and \(y_4\).`,n:"Part 3 of 4."},
{p:51,q:"",m:0,k:"part",t:"lu",g:"B-doo1",s:String.raw`\(y_3,y_4\) boxes.<br>What is the value of \(x_1,x_2,x_3\), and \(x_4\)?`,n:"Part 4 of 4."}
]);
