// End-of-semester exam prep: the one guide, the one checklist (both cover the whole course, in the order it was taught:
// see TOPICS in data/topics.js) and the drill lessons for determinants, iterative methods and eigenvalues.
// The lessons for Gaussian elimination, LU, Crout, Cholesky, QR and angles are in data/midsem-content.js (its name is
// historical: it was written for the midsem, and nothing on the site is a separate midsem section any more).
// Source: the lecture notes in the course folder and the past papers. Numbers come from final.js and midsem.js.
// Rules (the student's choice): 4 d.p., truncate every written number, margin 0.002 or 0.1%.
// The exam format has not been announced, so the guide prepares for both objective questions and written computations.
var ENDSEM = {
guide:[
["1. What the exam covers, in the order you were taught",String.raw`<p>The end-of-semester exam covers the <b>whole course</b>, from the first lecture on vectors to eigenvalues. The course outline gives it 70% of the course mark and says it is written online. The nine topics below are in the order of your notes, and everything on this site follows the same order.</p>
[[course]]
<p>Some topics have no computation to drill (matrix basics and special matrices): their objective questions are the practice.</p>`, true],
["2. The rules for every number you write",String.raw`<ol>
<li><b>4 decimal places, no fractions.</b> Every number you write is a decimal: write \(0.4285\), never \(\tfrac37\). Keep the zeros, so that every number visibly has 4 decimal places: \(2.5000\), \(-3.0000\).</li>
<li><b>Truncate, do not round.</b> If a number has more than 4 decimal places, delete every digit after the 4th. Keep the sign, and never round up:
<table class="formulas"><tr><td>Calculator shows</td><td>You write</td><td>Note</td></tr>
<tr><td>2.718281828</td><td>2.7182</td><td>Rounding would give 2.7183, which is wrong here.</td></tr>
<tr><td>0.666666667</td><td>0.6666</td><td></td></tr>
<tr><td>−1.234567</td><td>−1.2345</td><td>Negative numbers: just delete the digits (this cuts toward zero).</td></tr>
<tr><td>4.99999</td><td>4.9999</td><td>Do not turn this into 5.</td></tr>
<tr><td>3.5</td><td>3.5000</td><td>Nothing to cut; pad with zeros.</td></tr>
<tr><td>−0.00003</td><td>0.0000</td><td>Too small to show at 4 d.p.</td></tr></table></li>
<li><b>When to truncate: every number you WRITE.</b> Compute each new number as ONE calculator expression made of numbers already on your paper, then truncate the result before writing it. Example: \(a_{32}\leftarrow 4-(0.4285)(3)\): type <span class="kbd">4−0.4285×3=</span>, the display shows 2.7145, so you write 2.7145. Later steps then use 2.7145. Never use a longer value kept in Ans or a memory: that is not what is on your paper.</li>
<li><b>Angles in radians</b> (topic 1). Put the calculator in RAD mode before the exam starts, and check for the small R on the display. An angle between vectors, \(\theta=\cos^{-1}(\cdot)\), then lies between 0 and \(\pi\approx3.1415\).</li>
<li><b>Whole numbers stay exact</b> (topics 4, 6, 7 and 9). Determinants, minors, cofactors and adjoints of whole-number matrices are whole numbers: write them in full. So are the rows of a Gauss–Jordan reduction with whole-number multiples, and \(A^TA\) in the SVD.</li>
<li><b>Divide once, at the end.</b> When an answer is a quotient of whole numbers (Cramer's \(|A_i|/|A|\), an entry of \(\text{adj}A/|A|\), Gauss–Jordan's \(z_i/d_i\)), work out the whole numbers first and divide once. Multiplying truncated decimals together moves the last digit.</li>
<li><b>Notation for elimination and LU</b> (topics 4 and 5): \(m_{ik}=a_{ik}/a_{kk}\), the row operation \(R_i\to R_i-m_{ik}R_k\), in LU \(l_{ik}=m_{ik}\), and \(Lz=b,\ Ux=z\). Your lecturer's LU sample writes \(m\) with the opposite sign (\(m_{ik}=-a_{ik}/a_{kk}\), \(l_{ik}=-m_{ik}\)); the rows, \(L\), \(U\) and \(x\) are the same either way. See <a href="#/theory">his worked samples</a>.</li>
<li><b>Huge or tiny values do not mean you are wrong.</b> Entries of a reduced matrix and final answers can be large (e.g. 1234.5678) or small (e.g. 0.0003). Do not restart because a number “looks strange”. Use the quick checks in section 7 instead.</li>
</ol>
<div class="note"><b>The margin of error.</b> Two students who truncate at different moments can differ by up to about 0.001 in the last places, a little more on a 5×5 with pivoting. Your lecturer accepts a margin of error, so this site does too: a decimal answer is marked correct (green) when it is <b>within 0.002</b> of the site's, or within 0.1% of it for answers above 2, and a small note shows the site's value. <b>Whole-number answers</b> (determinants, minors, cofactors, eigenvalues, the entries of \(A^k\)) are marked exactly: no truncation is involved, so a difference means an arithmetic slip.</div>
<p><b>When a question says "rounded to 4 decimal places"</b> (the past papers' Jacobi and Gauss–Seidel questions do), round instead. The last digit then differs by at most 1 from the truncated value, which is inside the margin. The site's stored past-paper answers are rounded; the drills truncate.</p>`],
["3. What the questions look like",String.raw`<p><b>The format has not been announced.</b> So prepare for both kinds of question:</p><ul>
<li><b>Objective questions</b> (multiple choice). The past papers have 127 different ones, each with a full lesson, sorted into the nine topics.</li>
<li><b>Written computations</b> of 11 to 13 marks, where you show every stage of the working. The drills generate new numbers every time and check every value you write.</li></ul>
<p>The computations in the past papers and in your lecturer's samples come back with new numbers but the same shape:</p>
<table class="formulas">
<tr><td><b>Gaussian elimination</b> (topic 4)</td><td>Your lecturer's samples: naive, or with partial pivoting. Your notes ask for systems up to 5×5. Drill: <a href="#/drill/gauss">Gaussian elimination</a>.</td></tr>
<tr><td><b>Gauss–Jordan</b> (topic 4)</td><td>In your notes: a worked 3×3 example, the inverse from \([A\,|\,I]\), and an exercise with a 3×3 and a 4×4 system. In the past papers: one objective question. Drill: <a href="#/drill/gj">Gauss–Jordan</a>.</td></tr>
<tr><td><b>LU, PLU and Crout</b> (topic 5)</td><td>Doolittle and Crout on 4×4 systems, PLU (partial pivoting) on 3×3. You give the entries of \(L\) and \(U\), the middle vector, then \(x\). Drills: <a href="#/drill/lu">LU</a>, <a href="#/drill/crout">Crout</a>.</td></tr>
<tr><td><b>Determinants and inverses</b> (topic 6)</td><td>In the objective questions (properties, small determinants, singular matrices) and in your notes' exercises: 3×3 and 4×4 determinants, cofactors, inverses, Cramer's rule. Drills: <a href="#/drill/det">determinant</a>, <a href="#/drill/cramer">Cramer</a>, <a href="#/drill/inverse">inverse</a>, <a href="#/drill/pinv">pseudoinverse</a>.</td></tr>
<tr><td><b>Cholesky, QR and SVD</b> (topic 7)</td><td>Cholesky on a 4×4 symmetric matrix, Gram–Schmidt QR on a 3×3 system. The SVD is a reading exercise in your notes and one objective question in the past papers. Drills: <a href="#/drill/cholesky">Cholesky</a>, <a href="#/drill/qr">Gram–Schmidt QR</a>, <a href="#/drill/svd">SVD</a>.</td></tr>
<tr><td><b>Jacobi or Gauss–Seidel</b> (topic 8)</td><td>Always 4×4 with the same off-diagonal entries and \(b=(5000,-3000,4000,2000)\): only the diagonal changes. Gauss–Seidel starts from \(x^{(0)}=0\), Jacobi from \(x^{(0)}=(1,2,3,4)\). Three iterations. Drills: <a href="#/drill/jacobi">Jacobi</a>, <a href="#/drill/gs">Gauss–Seidel</a>.</td></tr>
<tr><td><b>4×4 eigenvalues</b> (topic 9)</td><td>A matrix whose column 1 is zero below \(a_{11}\) and whose row 4 is zero before \(a_{44}\). Eigenvalues in ascending order, then each eigenvector with one component fixed at 10. Drill: <a href="#/drill/eig4">the 4×4 eigen question</a>.</td></tr></table>
<p>The <a href="#/mock">mock paper</a> can be set to a short paper (8 objectives and 2 computations) or a long one like the past papers (19 objectives and 6 computations).</p>`],
["4. A study plan in the same order",String.raw`<p>Work through the topics from 1 to 9. The <a href="#/checklist">checklist</a> follows this order, one method at a time, and opens the next stage when you pass a test on new numbers.</p><ol>
<li><b>Vectors</b>: length, dot product, the angle in radians, orthonormal sets, independence.</li>
<li><b>Matrix basics</b>: the product, the transpose, the trace.</li>
<li><b>Special matrices</b>: triangular, symmetric, orthogonal, permutation.</li>
<li><b>Gaussian elimination</b>: naive first, then with partial pivoting, up to 5×5. Then <b>Gauss–Jordan</b>: solve a 3×3, and find an inverse.</li>
<li><b>LU</b>: A = LU, then PA = LU with pivoting, then Crout. Learn the <a href="#/likely">8 key objectives on LU</a>.</li>
<li><b>Determinants</b>: 3×3, then 4×4, and the properties. Then Cramer's rule, the adjoint inverse and the pseudoinverse.</li>
<li><b>Cholesky and Gram–Schmidt QR</b>, then the <b>SVD</b> (its form first; the computation is extra).</li>
<li><b>Iterative methods</b>: Jacobi, then Gauss–Seidel (4×4, the past-paper template), then SOR.</li>
<li><b>Eigenvalues and eigenvectors</b>: 2×2 with diagonalisation and powers, 3×3, then the past papers' 4×4 question.</li></ol>
<p>Then take <b>mock papers</b> under time, at least one a week in the last weeks.</p>
<p><b>Each day:</b> read a lesson, follow its worked example with the step-through button, do one timed drill, and answer the objective questions of the same topic.</p>`],
["5. The idea behind topics 4 to 6: elementary row operations (EROs)",String.raw`<p>There are three EROs. Gaussian elimination and LU use only the first and the third.</p>
<table class="formulas">
<tr><td><b>1. Interchange</b></td><td>\(R_i\leftrightarrow R_j\)</td><td>Used for pivoting. Changes the sign of \(\det A\).</td></tr>
<tr><td><b>2. Scale</b></td><td>\(R_i\leftarrow kR_i,\ k\neq0\)</td><td>Not needed for Gaussian elimination; Gauss–Jordan uses it. Multiplies \(\det A\) by \(k\).</td></tr>
<tr><td><b>3. Replacement</b></td><td>\(R_i\to R_i-m_{ik}R_k\), with \(m_{ik}=\frac{a_{ik}}{a_{kk}}\)</td><td>Creates the zeros. Your lecturer writes the ratio itself: \(R_i\to R_i-\frac{a_{ik}}{a_{kk}}R_k\). Does not change \(\det A\).</td></tr></table>
<p>Each ERO can be undone, so it never changes the solution of the system. That is why the triangular system you end with has the same \(x\) as the original one. Always apply an ERO to the <b>whole row</b>, including the \(b\) entry. Changing only part of an equation changes its meaning.</p>
<p><b>How to write it in the exam:</b> <span class="kbd">R2 → R2 − (0.4285)R1</span> (here \(m_{21}=0.4285\)) or <span class="kbd">R1 ↔ R3</span>, written next to the matrix it produces, as your lecturer does.</p>`],
["6. Time budget for a 5×5 system",String.raw`<p>A 5×5 Gaussian elimination needs about 55 calculator expressions:</p><ul>
<li><b>Stage 1:</b> 4 multipliers and 4 rows × 5 new entries</li>
<li><b>Stage 2:</b> 3 multipliers and 3 rows × 4 entries</li>
<li><b>Stage 3:</b> 2 multipliers and 2 rows × 3 entries</li>
<li><b>Stage 4:</b> 1 multiplier and 1 row × 2 entries</li>
<li><b>Back substitution:</b> 5 values</li></ul>
<p>That is 10 multipliers, 40 entries and 5 unknowns. At 15–20 seconds each, the whole question takes about 15–18 minutes. Use the drill's timer until you are reliably under 20 minutes.</p>
<ol>
<li>Write \([A\,|\,b]\) neatly in 6 columns, with plenty of space between stages.</li>
<li><b>Each stage, in the same order:</b> find the pivot (largest absolute value) → interchange rows → write the multipliers → compute the new rows → write the whole new matrix.</li>
<li>Back substitution from \(x_5\) up to \(x_1\).</li>
<li>Quick checks (next section), then box your final answers.</li></ol>`],
["7. Quick checks that cost seconds, topic by topic",String.raw`<ul>
<li><b>Gaussian elimination and LU with pivoting: \(|m|\le1\) for every multiplier.</b> Partial pivoting guarantees it. If you get \(|m|>1\), you picked the wrong pivot.</li>
<li><b>Write the zeros, do not compute them.</b> The entries under each pivot are exactly 0 by the choice of \(m\). Copy the pivot row unchanged: once a row has been a pivot row, it never changes again.</li>
<li><b>The 3×3 calculator check.</b> After stage 2 of a 5×5 system, rows 3–5 contain only \(x_3,x_4,x_5\). They form a 3×3 system that your calculator CAN solve (EQN mode, 3 unknowns). Its answers should match your \(x_3,x_4,x_5\) to the last digit or two.</li>
<li><b>Gauss–Jordan:</b> after every operation, the column you worked on must show the new 0, and the zeros made earlier must still be there. If one has gone, you used the wrong row.</li>
<li><b>SVD:</b> \(\lambda_1+\lambda_2\) is the sum of the squares of all the entries of \(A\), \(v_1\cdot v_2=0\) and \(u_1\cdot u_2=0\).</li>
<li><b>LU:</b> row \(i\) of \(L\) times column \(j\) of \(U\) should give entry \((i,j)\) of \(PA\) (or of \(A\) without pivoting), up to truncation.</li>
<li><b>Determinant and inverse:</b> if your calculator has a matrix mode, use it to check \(|A|\) and \(A^{-1}\) after you have worked them out by hand. The exam asks for the working.</li>
<li><b>Iterations:</b> store each new value in a memory as soon as you write it (Gauss–Seidel uses it straight away).</li>
<li><b>Eigenvalues:</b> they add up to the trace (the sum of the diagonal) and multiply to \(|A|\). Check both before you look for eigenvectors.</li>
<li><b>Eigenvectors:</b> multiply \(A\) by your vector: you must get \(\lambda\) times the same vector.</li>
<li><b>Any solution \(x\):</b> substitute it into one original equation (choose the one with the biggest coefficients). The left side should equal the right side to within a few units in the 3rd or 4th decimal place.</li></ul>`],
["8. Working fast with a calculator limited to 3×3",String.raw`<p>The calculator cannot hold a 5×5 matrix, so speed comes from organisation and from its memories. The key names below are for the Casio fx-991ES/EX family. Other models have the same features under similar names, so practise the exact keys on your own calculator before the exam.</p>
<ul>
<li><b>Store the ratio once per row.</b> Store the truncated multiplier \(m=a_{ik}/a_{kk}\), sign included: <span class="kbd">0.4285</span> <span class="kbd">SHIFT</span> <span class="kbd">RCL</span> <span class="kbd">A</span> (STO A). Each entry of that row is then <span class="kbd">old − A × pivot-entry</span>, whether the operation is written with − or with +, so you never retype it and never mistype it.</li>
<li><b>CALC repeats a formula.</b> Type <span class="kbd">X−A×Y</span> once, then press <span class="kbd">CALC</span>. The calculator asks for A (press = to keep it), then X (the old entry) and Y (the pivot-row entry). Press = to get the result, then CALC again for the next entry: the formula stays on screen.</li>
<li><b>Store the truncated value, not Ans.</b> Ans and the memories hold all the digits. Store what you WROTE (the truncated number), otherwise your next steps will not match your paper.</li>
<li><b>Back substitution</b>: type each \(x_i\) as one expression, e.g. <span class="kbd">(2.1034−1.5×0.4285−0.25×1.2)÷3.75</span>, using your written \(x\) values.</li>
<li><b>EQN mode (3 unknowns)</b> is your check for the last three unknowns (see the 3×3 check above). <b>MATRIX mode (3×3)</b> can check a 3×3 matrix product if a question asks for one.</li></ul>`]
],
drills:{
gj:{name:"Gauss–Jordan elimination: solve a system, or find the inverse",short:"Gauss–Jordan",n:3,
 intro:"Carry elimination on until the matrix is diagonal: zeros below and above every pivot. Each row then has one unknown, so there is no back substitution. The same work on [A | I] gives the inverse.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a system \(Ax=b\). <b>Asked:</b> the unknowns (version “solve”), or \(A^{-1}\) and then the unknowns (version “inverse”).</p>
<p>Your lecturer's example, worked in the <a href="#/build/gj">step-by-step page</a>: \(x_1+x_2+x_3=1,\ 4x_1+3x_2-x_3=6,\ 3x_1+5x_2+3x_3=4\). It ends at \(D=\text{diag}(10,-2,-10)\), \(z=(10,-1,5)\), so \(x=(1,\ 0.5,\ -0.5)\). An objective question asks how the method differs from Gaussian elimination: <a href="#/q/79">page 79</a>.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) The aim.</b> \([A\,|\,b]\to[D\,|\,z]\) with \(D\) diagonal. Row operations never change the solution, so \(Dx=z\) has the same \(x\), and row \(i\) of it says \(d_ix_i=z_i\):
\[x_i=\frac{z_i}{d_i}\]</p>
<p><b>(b) Clearing one entry.</b> The pivot is \(p\) and the entry to remove, in the same column, is \(a\). Combine the two rows so that this column gives 0. With whole numbers:
\[R_i\to\frac{|p|}{g}R_i\mp\frac{|a|}{g}R_k\]
where \(g\) is the largest number that divides both \(a\) and \(p\). Use \(-\) when \(a\) and \(p\) have the same sign, \(+\) when they differ. Example from your notes: pivot \(-10\), entry \(-5\): \(R_2\to2R_2-R_3\), because \(2(-5)-(-10)=0\). Pivot \(-10\), entry \(1\): \(R_1\to10R_1+R_3\).</p>
<p><b>(c) Why whole numbers.</b> Whole numbers stay exact, so nothing is truncated until the last division. You could also use \(R_i\to R_i-\frac{a}{p}R_k\) as in Gaussian elimination: \(D\) and \(z\) then look different, but each \(z_i\div d_i\) is the same. The drill accepts any correct multiple of a row: it marks \(d_i\) and \(z_i\) together.</p>
<p><b>(d) The inverse.</b> Put \(I\) next to \(A\) and do the same operations on the whole row. They turn \(A\) into \(I\), so together they are \(A^{-1}\), and they turn \(I\) into \(A^{-1}\):
\[[A\,|\,I]\to[D\,|\,K]\to[I\,|\,A^{-1}]\]
\[(A^{-1})_{ij}=\frac{k_{ij}}{d_i}\]
Then \(x=A^{-1}b\). It is the same inverse as the <a href="#/drill/inverse">adjoint method</a> of topic 6.</p>
<p><b>(e) Compared with Gaussian elimination.</b> Gaussian elimination stops at an upper triangular matrix and substitutes back. Gauss–Jordan goes on to a diagonal matrix, or to \(I\) if you divide each row by its pivot (the <b>reduced row-echelon form</b>). It is more arithmetic, but it gives the inverse too.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write \([A\,|\,b]\), or \([A\,|\,I]\) for the inverse.</li>
<li><b>Downwards:</b> column 1, then column 2 (and column 3 for 4×4): make every entry below the pivot 0. Write each operation next to the matrix, for example \(NR_2=R_2-4R_1\) as your lecturer does (NR means new row).</li>
<li><b>Upwards:</b> start from the LAST column and clear the entries above its pivot; then the column before it, and so on. In this order the zeros you have made stay 0.</li>
<li>If a pivot is 0, interchange its row with one below it.</li>
<li>Solve: \(x_i=z_i\div d_i\). Inverse: divide every entry of the right half by the \(d_i\) of its row, then \(x_i=(\text{row }i\text{ of the right half})\cdot b\div d_i\).</li>
<li>Check: substitute \(x\) into the original equations.</li></ol>
<div class="note"><b>A slip in the slides.</b> In your lecturer's Iteration 4 the operation is printed as \(R_1-5R_2\), but the numbers under it come from \(R_1+5R_2\): \(10+5(-2)=0\) and \(15+5(-1)=10\). The final answer on the slide is right.</div>`],
["4. Common mistakes",String.raw`<ul>
<li>Forgetting the numbers after the bar: the operation is on the whole row.</li>
<li>Multiplying only one of the two rows. In \(R_2\to2R_2-R_3\) every number of \(R_2\) is doubled, also the ones that are not being cleared.</li>
<li>Stopping when the matrix is upper triangular. That is Gaussian elimination; here the entries above the diagonal must become 0 too.</li>
<li>Clearing upwards from the first column: later steps fill the zeros in again. Start from the last column.</li>
<li>Interchanging rows of \(A\) before writing \([A\,|\,I]\): you would find the inverse of a different matrix. Interchange the rows of the whole \([A\,|\,I]\).</li></ul>`]
 ],
 practice:"Reduce to a diagonal matrix, then divide."},
svd:{name:"Singular value decomposition (A = UΣVᵀ)",short:"SVD",n:2,
 intro:"Every matrix is a product of an orthogonal matrix, a diagonal one and another orthogonal one. Work from AᵀA: its eigenvalues give the singular values, its eigenvectors give V, and multiplying A by them gives U.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a matrix \(A\), here 2×2 or 3×2. <b>Asked:</b> \(U\), \(\Sigma\) and \(V\) with \(A=U\Sigma V^T\).</p>
<p>Your notes leave the SVD as a <b>reading exercise</b>: they give the form \(A=U\Sigma V^T\), what each matrix is, and when it is useful, but no worked example. The past papers ask only for the form (<a href="#/q/107">page 107</a>). So learn section 2 (a) and (e) first; the computation here is the standard textbook method, in case one is set. It uses the 2×2 eigenvalue method, which topic 9 teaches in full: <a href="#/drill/eig2">eigen 2×2</a>.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) The three pieces</b>, for an \(m\times n\) matrix \(A\):</p>
<table class="formulas"><tr><td>\(U\)</td><td>\(m\times m\), orthogonal. Its columns \(u_i\) are the <b>left singular vectors</b>.</td></tr>
<tr><td>\(\Sigma\)</td><td>\(m\times n\), diagonal. The <b>singular values</b> \(\sigma_1\ge\sigma_2\ge\dots\ge0\).</td></tr>
<tr><td>\(V\)</td><td>\(n\times n\), orthogonal. Its columns \(v_i\) are the <b>right singular vectors</b>.</td></tr></table>
<p><b>(b) Why \(A^TA\).</b> \(A^TA=(U\Sigma V^T)^T(U\Sigma V^T)=V\Sigma^T(U^TU)\Sigma V^T=V(\Sigma^T\Sigma)V^T\), because \(U^TU=I\). This is the diagonalisation of the symmetric matrix \(A^TA\): its eigenvectors are the \(v_i\), and its eigenvalues are
\[\lambda_i=\sigma_i^2,\qquad\text{so}\qquad\sigma_i=\sqrt{\lambda_i}.\]</p>
<p><b>(c) The columns of \(U\).</b> Multiply \(A=U\Sigma V^T\) by \(V\) on the right: \(AV=U\Sigma\), so
\[Av_i=\sigma_iu_i,\qquad u_i=\frac{Av_i}{\sigma_i}.\]
With \(w_i\) the whole-number eigenvector before you divide by its length, \(u_i=Aw_i\div\|Aw_i\|\) is the same vector without truncation on the way.</p>
<p><b>(d) A 3×2 matrix.</b> \(U\) has a third column with no singular value. It is a unit vector perpendicular to \(u_1\) and \(u_2\): \(u_3=u_1\times u_2\).</p>
<p><b>(e) What it is for</b> (your notes). It works for <b>any</b> matrix, square or not. It is robust for ill-conditioned and least-squares problems and for <b>rank-deficient</b> matrices: the rank is the number of nonzero \(\sigma_i\). It is the generalisation of the eigenvalue decomposition to matrices that are not square. The <a href="#/drill/pinv">pseudoinverse</a> comes from it too: \(A^+=V\Sigma^+U^T\), with each nonzero \(\sigma_i\) replaced by \(1/\sigma_i\).</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>\(A^TA\): dot the columns of \(A\) with each other. It is 2×2 and symmetric.</li>
<li>\(\lambda^2-(\text{trace})\lambda+\det=0\). Write the eigenvalues with the <b>largest first</b>.</li>
<li>\(\sigma_i=\sqrt{\lambda_i}\), truncated. Put them on the diagonal of \(\Sigma\), which has the shape of \(A\).</li>
<li>For each \(\lambda_i\): row 1 of \((A^TA-\lambda_iI)w=0\) gives \(w_i\) in whole numbers. Take its first component positive. \(v_i=w_i\div\|w_i\|\).</li>
<li>\(u_i=Aw_i\div\|Aw_i\|\). For a 3×2 matrix also \(u_3=u_1\times u_2\).</li>
<li>Write \(A=U\Sigma V^T\) with the \(v_i\) in the <b>rows</b> of \(V^T\), and multiply back to check.</li></ol>
<p><b>A wide matrix</b> (2×3): do the SVD of \(A^T\), which is tall. If \(A^T=U\Sigma V^T\) then \(A=V\Sigma^TU^T\): the two orthogonal matrices change places.</p>
<p><b>Signs.</b> \(v_i\) and \(u_i\) may both be multiplied by \(-1\), and the product stays the same. The drill fixes the sign by asking for a positive first component in each \(v_i\). A book may show the other sign.</p>`],
["4. Common mistakes",String.raw`<ul>
<li>Using the eigenvalues of \(A\). The singular values come from \(A^TA\), and you take the <b>square root</b>.</li>
<li>Putting the smaller singular value first. The order is largest first, and the columns of \(U\) and \(V\) follow it.</li>
<li>Leaving the eigenvectors at whole numbers: \(U\) and \(V\) are orthogonal, so every column has length 1.</li>
<li>Choosing the sign of \(u_i\) yourself. It comes from \(Av_i\).</li>
<li>Writing \(V\) where \(V^T\) belongs.</li></ul>`]
 ],
 practice:"Find U, Σ and V."},
det:{name:"Determinants by cofactor expansion",short:"Determinant (cofactors)",n:3,
 intro:"Expand along row 1: each entry times its cofactor, added up. A cofactor is a smaller determinant (the minor) with a chessboard sign. For a 4×4, every minor is a 3×3 that you expand the same way.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a square matrix \(A\), 3×3 or 4×4 (your notes' exercises have both).</p>
<p><b>Asked:</b> the minors and cofactors along a row (row 1 here), and \(|A|\). Objective questions also test the <b>properties</b> in section 2: a determinant you can find without any arithmetic. See the past papers' <a href="#/topic/det">determinant questions</a>.</p>`, true],
["2. The formulas, and where each one comes from",String.raw`<p><b>(a) 2×2.</b> \(\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc\).</p>
<p><b>(b) Minor and cofactor.</b> The minor \(M_{ij}\) is the determinant left when you delete row \(i\) and column \(j\). The cofactor is \(C_{ij}=(-1)^{i+j}M_{ij}\): the sign follows a chessboard that starts with + in the top-left corner:
\[\begin{bmatrix}+&-&+&-\\-&+&-&+\\+&-&+&-\\-&+&-&+\end{bmatrix}\]</p>
<p><b>(c) Laplace (cofactor) expansion.</b> Along any row \(i\): \(|A|=\sum_j a_{ij}C_{ij}\). Along any column \(j\): \(|A|=\sum_i a_{ij}C_{ij}\). Every row and every column gives the same number, so pick the one with the most zeros: a zero entry kills its whole term. For a 3×3 along row 1:
\[|A|=a_{11}\begin{vmatrix}a_{22}&a_{23}\\a_{32}&a_{33}\end{vmatrix}-a_{12}\begin{vmatrix}a_{21}&a_{23}\\a_{31}&a_{33}\end{vmatrix}+a_{13}\begin{vmatrix}a_{21}&a_{22}\\a_{31}&a_{32}\end{vmatrix}\]</p>
<p><b>(d) The diagonal rule (Sarrus), 3×3 only.</b> Copy columns 1 and 2 to the right; add the three products going down-right and subtract the three going up-right. It does NOT work for 4×4.</p>
<p><b>(e) The properties</b> (from your notes). For \(n\times n\) matrices:</p><ol>
<li>\(|A^T|=|A|\).</li>
<li>Swapping two rows (or columns) changes the sign.</li>
<li>Multiplying one row by \(k\) multiplies \(|A|\) by \(k\). So \(|kA|=k^n|A|\): every one of the \(n\) rows is multiplied.</li>
<li>Adding a multiple of one row to another leaves \(|A|\) unchanged. (This is why elimination works: \(|A|\) = product of the pivots, times \(-1\) for each row swap.)</li>
<li>A row of zeros, or two equal or proportional rows, gives \(|A|=0\).</li>
<li>A triangular (or diagonal) matrix: \(|A|\) is the product of the diagonal entries.</li>
<li>\(|AB|=|A|\,|B|\), and \(|A^{-1}|=1/|A|\).</li>
<li>\(A\cdot\text{adj}A=|A|\,I\).</li>
<li>\(A\) is invertible exactly when \(|A|\ne0\). A homogeneous system \(Ax=0\) has a nontrivial solution exactly when \(|A|=0\) (your notes' example: \(\begin{vmatrix}1&-2&3\\a&3&2\\6&1&a\end{vmatrix}=0\) gives \(a=-8\) or \(a=5\)).</li></ol>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write the chessboard of signs for the row you expand along.</li>
<li>For each entry of that row: cross out its row and column, write the minor and evaluate it (a 2×2 for a 3×3; a 3×3 for a 4×4, expanded along its own first row).</li>
<li>Attach the signs to get the cofactors.</li>
<li>\(|A|=\) sum of (entry × cofactor). A zero entry: write 0 for its term and skip its minor.</li>
<li>Check a 3×3 with the diagonal rule, or expand along a different row.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Forgetting the sign: \(C_{12}=-M_{12}\).</li>
<li>Using the diagonal rule on a 4×4.</li>
<li>\(|kA|=k|A|\): wrong. It is \(k^n|A|\).</li>
<li>\(|A+B|=|A|+|B|\): wrong in general (only \(|AB|=|A||B|\) holds).</li>
<li>Sign slips inside a minor: write \((a)(d)-(b)(c)\) with brackets around negative numbers.</li></ul>`]
 ],
 practice:"Find the determinant by cofactor expansion along row 1."},
cramer:{name:"Cramer's rule",short:"Cramer's rule",n:3,
 intro:"Each unknown is a quotient of two determinants: xᵢ = |Aᵢ| ÷ |A|, where Aᵢ is A with column i replaced by b. Work out the whole-number determinants first, then divide once.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a square system \(Ax=b\) (2×2 or 3×3 in your notes).</p>
<p><b>Asked:</b> \(|A|\), each \(|A_i|\) and the unknowns. Your notes' examples: \(2x+3y=2,\ -5x+7y=3\) gives \(x=\tfrac{5}{29},\ y=\tfrac{16}{29}\); and a 3×3 with \(|A|=-11\).</p>`, true],
["2. The formula, and where it comes from",String.raw`<p>\[x_i=\frac{|A_i|}{|A|},\qquad A_i=A\text{ with column }i\text{ replaced by }b.\]</p>
<p><b>Why it works.</b> Replace column 1 of the identity matrix by \(x\): call it \(X_1\). Then \(AX_1\) is \(A\) with column 1 replaced by \(Ax=b\), which is \(A_1\). Take determinants: \(|A|\,|X_1|=|A_1|\). Expanding \(|X_1|\) along row 1 gives just \(x_1\). So \(x_1=|A_1|/|A|\); the same for every \(i\).</p>
<p><b>When it applies:</b> only when \(|A|\ne0\). If \(|A|=0\) the system has no solution or infinitely many, and Cramer's rule cannot tell you which.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write \(A\) and \(b\). Find \(|A|\). If it is 0, stop.</li>
<li>For each unknown: write \(A_i\) (column \(i\) replaced by \(b\)) and find \(|A_i|\), a whole number.</li>
<li>\(x_i=|A_i|\div|A|\), one division, truncated to 4 d.p.</li>
<li>Substitute into one equation to check.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Replacing a row instead of a column.</li>
<li>Putting \(b\) in the wrong column (column \(i\) for \(x_i\)).</li>
<li>Dividing the wrong way: it is \(|A_i|\) over \(|A|\).</li>
<li>Forgetting a minus sign carried by \(|A|\).</li></ul>`]
 ],
 practice:"Solve the system by Cramer's rule."},
inverse:{name:"The inverse by the adjoint method",short:"Inverse (adjoint)",n:3,
 intro:"A⁻¹ = adj(A) ÷ |A|, where adj(A) is the TRANSPOSE of the matrix of cofactors. Then x = A⁻¹b. Nine 2×2 determinants, one transpose, nine divisions.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a 3×3 matrix \(A\), and often a right-hand side \(b\) (your notes call this the "determinant–inverse approach" to solving \(Ax=b\)).</p>
<p><b>Asked:</b> \(|A|\), the cofactors, \(\text{adj}A\), \(A^{-1}\), and then \(x=A^{-1}b\). Your notes' example: \(A=\begin{bmatrix}1&2&3\\4&5&6\\8&8&9\end{bmatrix}\), \(|A|=-3\), \(\text{adj}A=\begin{bmatrix}-3&6&-3\\12&-15&6\\-8&8&-3\end{bmatrix}\), and \(b=(6,15,24)\) gives \(x=(0,3,0)\).</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a)</b> \(A^{-1}=\dfrac{1}{|A|}\,\text{adj}A\), with \(\text{adj}A=C^T\) (the cofactor matrix, transposed).</p>
<p><b>(b) Why.</b> Row \(i\) of \(A\) times column \(i\) of \(C^T\) is \(\sum_j a_{ij}C_{ij}\): the expansion of \(|A|\) along row \(i\). Row \(i\) of \(A\) times column \(k\ne i\) of \(C^T\) is the expansion of a matrix with two equal rows, which is 0. So \(A\cdot\text{adj}A=|A|I\); divide by \(|A|\).</p>
<p><b>(c) 2×2 shortcut.</b> \(\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}\): swap the diagonal, change the signs of the other two.</p>
<p><b>(d) Solving.</b> \(Ax=b\Rightarrow x=A^{-1}b\). Do it as \(x_i=\big[(\text{row } i\text{ of adj}A)\cdot b\big]\div|A|\): whole numbers first, one division at the end.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>\(|A|\) (expand along row 1). If it is 0, there is no inverse: stop.</li>
<li>The nine cofactors, row by row: minor (2×2) with the chessboard sign.</li>
<li>Write \(C\), then \(\text{adj}A=C^T\) (rows become columns).</li>
<li>Check one entry of \(A\cdot\text{adj}A\): the diagonal must give \(|A|\), the rest 0.</li>
<li>\(A^{-1}\): divide each entry of \(\text{adj}A\) by \(|A|\), truncated.</li>
<li>\(x\): each row of \(\text{adj}A\) times \(b\), divided by \(|A|\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Forgetting to transpose: \(\text{adj}A\) is \(C^T\), not \(C\).</li>
<li>Wrong chessboard sign on a cofactor (the middle entry \(C_{22}\) is +).</li>
<li>Multiplying the truncated \(A^{-1}\) by \(b\) and getting a last digit that is off. Use the adjoint's whole numbers and divide once.</li>
<li>Writing \(A^{-1}\) when \(|A|=0\).</li></ul>`]
 ],
 practice:"Find A⁻¹ by the adjoint method and hence solve the system."},
pinv:{name:"The pseudoinverse and least squares",short:"Pseudoinverse",n:3,
 intro:"For a non-square A: tall (more equations than unknowns) A⁺ = (AᵀA)⁻¹Aᵀ gives the least-squares solution; wide (fewer equations) A⁺ = Aᵀ(AAᵀ)⁻¹ gives the shortest exact solution. Either way the matrix you invert is a 2×2.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a non-square \(A\) (3×2 or 4×2 tall; 2×3 or 2×4 wide) and \(b\).</p>
<p><b>Asked:</b> \(A^TA\) (or \(AA^T\)), its inverse, \(A^+\), and \(x=A^+b\). Your notes' example: \(A=\begin{bmatrix}1&2\\3&4\\5&6\end{bmatrix}\), \(b=(7,8,9)\) gives \(x=(-6,\ 6.5)\).</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) Tall \(A\) (overdetermined).</b> Usually no \(x\) makes \(Ax=b\) exactly. The best \(x\) makes the error \(b-Ax\) as short as possible; then the error is perpendicular to every column of \(A\): \(A^T(b-Ax)=0\), the <b>normal equations</b> \(A^TAx=A^Tb\). If the columns are independent, \(A^TA\) is invertible:
\[x=(A^TA)^{-1}A^Tb,\qquad A^+=(A^TA)^{-1}A^T.\]</p>
<p><b>(b) Wide \(A\) (underdetermined).</b> Infinitely many solutions. The shortest one lies in the row space: \(x=A^Tw\). Substitute: \(AA^Tw=b\), so \(w=(AA^T)^{-1}b\) and
\[x=A^T(AA^T)^{-1}b,\qquad A^+=A^T(AA^T)^{-1}.\]
(Your notes state the tall formula. For a wide matrix \(A^TA\) is singular, so the inverse moves to the other side.)</p>
<p><b>(c) A square invertible \(A\)</b>: both formulas give \(A^+=A^{-1}\) (your notes' example \(\begin{bmatrix}1&2\\3&4\end{bmatrix}^+=\begin{bmatrix}-2&1\\1.5&-0.5\end{bmatrix}\)).</p>
<p><b>(d) Shapes.</b> \(A\) is \(m\times n\); \(A^+\) is \(n\times m\), the shape of \(A^T\).</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Decide: tall or wide. Write \(A^T\).</li>
<li>The 2×2 product: \(A^TA\) (columns dotted with columns) or \(AA^T\) (rows dotted with rows). It is symmetric.</li>
<li>Its determinant and adjoint (swap the diagonal, negate the rest), then the inverse.</li>
<li>\(A^+\): multiply the adjoint and \(A^T\) as whole numbers, then divide every entry by the determinant once.</li>
<li>\(x=A^+b\), again with whole numbers first and one division.</li>
<li>Check: tall, \(A^T(b-Ax)\approx0\); wide, \(Ax=b\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Using \((A^TA)^{-1}A^T\) on a wide matrix: \(A^TA\) is then 3×3 or 4×4 and singular.</li>
<li>Writing \(A^TA\) when you mean \(AA^T\): check the size, it must be 2×2.</li>
<li>Expecting \(Ax=b\) exactly in the tall case: least squares only minimises the error.</li></ul>`]
 ],
 practice:"Find the pseudoinverse and x = A⁺b."},
jacobi:{name:"Gauss–Jacobi iteration",short:"Jacobi",n:4,
 intro:"Make each diagonal unknown the subject of its equation, start from a guess x⁽⁰⁾, and compute every new value from the OLD values only. Repeat. The past papers ask for 3 iterations on a 4×4 system.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> \(Ax=b\) (4×4 in the past papers), a starting vector \(x^{(0)}\) and the number of iterations (or a tolerance \(\epsilon\)).</p>
<p><b>Asked:</b> every component of \(x^{(1)},x^{(2)},x^{(3)}\). Past papers: <a href="#/w/H-Q11">H-Q11</a>, <a href="#/w/J-Q8">J-Q8</a>, <a href="#/w/K-Q19">K-Q19</a>. They always use the same off-diagonal entries, \(b=(5000,-3000,4000,2000)\) and \(x^{(0)}=(1,2,3,4)\); only the diagonal changes. The drill's 4×4 uses exactly this template.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a)</b> Equation \(i\) is \(a_{ii}x_i+\sum_{j\ne i}a_{ij}x_j=b_i\). Solve it for \(x_i\):
\[x_i^{(k+1)}=\frac{b_i-\sum_{j\ne i}a_{ij}x_j^{(k)}}{a_{ii}}.\]
Every value on the right is from iteration \(k\).</p>
<p><b>(b) Matrix form</b> (your notes): split \(A=L+D+U\) (strictly lower, diagonal, strictly upper). Then \(Dx=b-(L+U)x\) gives \(x^{(k+1)}=D^{-1}\big[b-(L+U)x^{(k)}\big]\). It is the same formula, row by row.</p>
<p><b>(c) When it converges.</b> If \(A\) is strictly <b>diagonally dominant</b> (in every row, \(|a_{ii}|\gt\sum_{j\ne i}|a_{ij}|\)), Jacobi converges from any start. If a system is not, try reordering the equations so the large entries sit on the diagonal (your notes do this).</p>
<p><b>(d) When to stop.</b> After the number of iterations asked, or when \(\max_i|x_i^{(k+1)}-x_i^{(k)}|\lt\epsilon\).</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Check diagonal dominance, row by row.</li>
<li>Write the iteration formula for each unknown (diagonal unknown as the subject).</li>
<li>Iteration 1: substitute \(x^{(0)}\) into every formula. Truncate each value.</li>
<li>Iteration 2: substitute the values of iteration 1 into every formula. Continue.</li>
<li>Write a table: one column per iteration.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Using a new value inside the same iteration: that is Gauss–Seidel, not Jacobi.</li>
<li>Sign errors: the formula SUBTRACTS \(a_{ij}x_j\); a negative \(a_{ij}\) times a negative \(x_j\) is still a positive product to subtract.</li>
<li>Dividing by the wrong diagonal entry.</li>
<li>Rounding when the question says truncate (or the other way round: the past papers say "rounded").</li></ul>`]
 ],
 practice:"Perform the iterations of the Jacobi method."},
gs:{name:"Gauss–Seidel iteration",short:"Gauss–Seidel",n:4,
 intro:"The same formulas as Jacobi, but each new value is used the moment it is written: x₁ new goes straight into the formula for x₂, and so on. It usually converges about twice as fast.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> \(Ax=b\), \(x^{(0)}\) and the number of iterations. <b>Asked:</b> \(x^{(1)},x^{(2)},x^{(3)}\).</p>
<p>Past papers: <a href="#/w/A-Q11">A-Q11</a>, <a href="#/w/E-GS">E-GS</a>, <a href="#/w/G-GS">G-GS</a>, all 4×4 with \(b=(5000,-3000,4000,2000)\), starting from \(x^{(0)}=0\), "rounded to 4 decimal places". Your notes' example: \(20x+y-2z=17,\ 3x+20y-z=-18,\ 2x-3y+20z=25\) from \((1,1,1)\) reaches \((1,-1,1)\) in 3 iterations.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p>\[x_i^{(k+1)}=\frac{b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j\gt i}a_{ij}x_j^{(k)}}{a_{ii}}.\]
Below the diagonal (\(j\lt i\)) the values are already new; above it they are still old.</p>
<p><b>Matrix form</b> (your notes): \((D+L)x^{(k+1)}=b-Ux^{(k)}\). Solving this lower-triangular system from the top is exactly the formula above.</p>
<p><b>Convergence:</b> diagonal dominance is enough, as for Jacobi. Gauss–Seidel uses better values sooner, so it usually needs fewer iterations.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Check diagonal dominance.</li>
<li>Write the formulas, marking which values are new (\(k+1\)) and which are old (\(k\)).</li>
<li>Iteration 1: \(x_1\) from \(x^{(0)}\); \(x_2\) from the new \(x_1\) and the old \(x_3,x_4\); \(x_3\) from the new \(x_1,x_2\); \(x_4\) from all three new values.</li>
<li>Repeat. Write a table.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Using old values for everything (that is Jacobi).</li>
<li>Using the new value of an unknown that comes LATER in the order: only \(x_j\) with \(j\lt i\) are new.</li>
<li>Not storing the new values: Gauss–Seidel needs each one immediately.</li></ul>`]
 ],
 practice:"Perform the iterations of the Gauss–Seidel method."},
sor:{name:"Successive over-relaxation (SOR)",short:"SOR",n:3,
 intro:"First compute the Gauss–Seidel value, then step past it: xᵢ new = (1 − ω)·xᵢ old + ω·(Gauss–Seidel value). With ω = 1 it is Gauss–Seidel; 1 < ω < 2 over-relaxes to converge faster.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> \(Ax=b\), \(x^{(0)}\), the relaxation factor \(\omega\) and the number of iterations. <b>Asked:</b> the iterates.</p>
<p>Your notes' example: the Gauss–Seidel system above with \(\omega=1.25\) and \(x^{(0)}=(1,1,1)\) gives \(x^{(1)}=(0.8750,\ -1.4766,\ 0.9263)\) (rounded; truncated, the last digits are \(-1.4765\) and \(0.9262\)).</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) Component form.</b>
\[x_i^{(k+1)}=(1-\omega)\,x_i^{(k)}+\omega\,\frac{b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j\gt i}a_{ij}x_j^{(k)}}{a_{ii}}.\]
The fraction is the Gauss–Seidel value. SOR moves from the old value towards it, and with \(\omega\gt1\) past it.</p>
<p><b>(b) Matrix form</b> (your notes): \((D+\omega L)x^{(k+1)}=\big[(1-\omega)D-\omega U\big]x^{(k)}+\omega b\). Solving it row by row from the top gives (a).</p>
<p><b>(c) The factor \(\omega\)</b> must lie in \((0,2)\) for convergence. \(\omega=1\): Gauss–Seidel. \(\omega\lt1\): under-relaxation (slower but steadier). \(1\lt\omega\lt2\): over-relaxation (faster, when \(\omega\) is chosen well).</p>
<p><b>(d) In one expression.</b> Type each new value as one expression, \((1-\omega)x_i^{(k)}+\omega[\dots]\div a_{ii}\), and truncate once. If you write the Gauss–Seidel value down first (truncated) and then blend, the last digit can differ by 1: that is inside the margin.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write the Gauss–Seidel formula for each unknown, then the SOR blend with the given \(\omega\) (so \(1-\omega\) is a fixed number, e.g. \(-0.25\) for \(\omega=1.25\)).</li>
<li>For \(x_1,x_2,\dots\) in order: Gauss–Seidel value (new values below the diagonal), blend, truncate, store.</li>
<li>Repeat for each iteration; table at the end.</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Blending with the NEW value instead of the old one: \((1-\omega)\) multiplies \(x_i^{(k)}\).</li>
<li>Using old values below the diagonal: SOR is built on Gauss–Seidel.</li>
<li>Forgetting that \(1-\omega\) is negative when \(\omega\gt1\).</li></ul>`]
 ],
 practice:"Perform the iterations of SOR."},
eig2:{name:"Eigenvalues, eigenvectors and powers (2×2)",short:"Eigen 2×2 and Aⁿ",n:2,
 intro:"Solve det(A − λI) = 0 for λ, then (A − λI)v = 0 for each eigenvector. Put the eigenvectors in X and the eigenvalues in D: A = XDX⁻¹, so Aᵏ = XDᵏX⁻¹ and only the eigenvalues need powering.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a 2×2 matrix (or 3×3, next drill). <b>Asked:</b> the characteristic polynomial, the eigenvalues, an eigenvector for each, and sometimes \(D\), \(X\) and a power \(A^k\).</p>
<p>Your notes' examples: \(\begin{bmatrix}2&1\\1&2\end{bmatrix}\) has \(\lambda=1,3\) with \(v=(-1,1),(1,1)\); \(\begin{bmatrix}4&1\\0&2\end{bmatrix}\) has \(\lambda=2,4\), and \(A^5=XD^5X^{-1}\). Objective questions: <a href="#/topic/eigen">eigen topic</a>.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) Definition.</b> \(Av=\lambda v\) with \(v\ne0\). Rewrite: \((A-\lambda I)v=0\). A nonzero solution exists only when \(A-\lambda I\) is singular: \(\det(A-\lambda I)=0\).</p>
<p><b>(b) 2×2.</b> \(\det\begin{bmatrix}a-\lambda&b\\c&d-\lambda\end{bmatrix}=\lambda^2-(a+d)\lambda+(ad-bc)=\lambda^2-(\text{tr}A)\lambda+|A|\). Solve with the quadratic formula.</p>
<p><b>(c) Checks.</b> \(\lambda_1+\lambda_2=\text{tr}A\) and \(\lambda_1\lambda_2=|A|\) (for any size: sum = trace, product = determinant). So \(A\) is singular exactly when 0 is an eigenvalue. A triangular matrix has its diagonal entries as eigenvalues.</p>
<p><b>(d) Special cases</b> (your notes). A negative discriminant gives complex eigenvalues: \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\) has \(\lambda=\pm i\). A repeated eigenvalue may have only one independent eigenvector, and then \(A\) cannot be diagonalised. A symmetric matrix always has real eigenvalues and perpendicular eigenvectors.</p>
<p><b>(e) Eigenvectors.</b> \(A-\lambda I\) has a zero row after elimination; one unknown is free. Set it to 1 (or any convenient number: every nonzero multiple of an eigenvector is an eigenvector).</p>
<p><b>(f) Diagonalisation.</b> \(X=[v_1\ v_2]\), \(D=\text{diag}(\lambda_1,\lambda_2)\) in the same order. \(AX=XD\), so \(A=XDX^{-1}\) and \(D=X^{-1}AX\). Then \(A^k=XD^kX^{-1}\): the \(X^{-1}X\) pairs in the middle cancel, and \(D^k=\text{diag}(\lambda_1^k,\lambda_2^k)\).</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>\(p(\lambda)=\lambda^2-(\text{tr}A)\lambda+|A|\). Solve; sort ascending. Check sum and product.</li>
<li>For each \(\lambda\): write \(A-\lambda I\), take one row, set the free unknown to 1, solve for the other.</li>
<li>\(X\) (eigenvectors as columns; scale them to whole numbers), \(D\), \(D^k\).</li>
<li>\(X^{-1}=\frac{1}{|X|}\text{adj}X\). \(A^k=(XD^k)\,\text{adj}X\div|X|\).</li>
<li>Check: \(A^2\) by direct multiplication should match \(k=2\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>\(\det(A)-\lambda\) instead of \(\det(A-\lambda I)\): subtract \(\lambda\) on the diagonal only.</li>
<li>Putting the eigenvalues in \(D\) in a different order from the eigenvectors in \(X\).</li>
<li>Computing \(A^k\) as \(XD^kX\) (forgetting the inverse) or as \(X^{-1}D^kX\) (wrong side).</li>
<li>Calling \(v=0\) an eigenvector.</li></ul>`]
 ],
 practice:"Find the eigenvalues and eigenvectors, then a power of A."},
eig3:{name:"Eigenvalues and eigenvectors (3×3)",short:"Eigen 3×3",n:3,
 intro:"Expand det(A − λI) along the row or column with zeros: one linear factor comes out and a 2×2 block is left, giving a quadratic. Then one free unknown per eigenvector.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a 3×3 matrix. <b>Asked:</b> \(p(\lambda)\), the eigenvalues in ascending order, an eigenvector for each.</p>
<p>Your notes' example: \(\begin{bmatrix}4&8&3\\0&-1&0\\0&-2&2\end{bmatrix}\): \(\lambda=-1,2,4\) with \(v=(-3,\tfrac32,1),\ (-\tfrac32,0,1),\ (1,0,0)\). The drill's matrices have a zero pattern like this (a column or row that is zero away from the diagonal), so the cubic factorises by hand.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a)</b> Expand \(\det(A-\lambda I)\) along a column that is zero below (or above) the diagonal: only the diagonal term survives, \((a_{kk}-\lambda)\times\) the 2×2 determinant left. Then
\[p(\lambda)=(a_{kk}-\lambda)\big[\lambda^2-(\text{tr }B)\lambda+|B|\big],\]
where \(B\) is the remaining 2×2 block.</p>
<p><b>(b) General 3×3</b>: \(p(\lambda)=-\lambda^3+(\text{tr}A)\lambda^2-(M_{11}+M_{22}+M_{33})\lambda+|A|\). Without a zero pattern you would look for a whole-number root among the divisors of \(|A|\), then divide.</p>
<p><b>(c) Eigenvectors.</b> Row reduce \(A-\lambda I\) (a zero row appears), set the free unknown to 1 and read off the others.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>Write \(A-\lambda I\). Find the column or row with two zeros. Expand along it.</li>
<li>Roots: the linear factor's, and the quadratic's by the formula. Sort; check sum = trace and product = \(|A|\).</li>
<li>For each \(\lambda\): \(A-\lambda I\), reduce, free unknown = 1, solve.</li>
<li>Check one: \(Av=\lambda v\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Expanding along a row without zeros and getting lost in the cubic.</li>
<li>For \(\lambda\) equal to a diagonal entry in a zero column, the eigenvector is often a unit vector like \((1,0,0)\): do not miss it.</li>
<li>Giving an eigenvector with all components 0.</li></ul>`]
 ],
 practice:"Find the eigenvalues (ascending) and an eigenvector for each, taking the free unknown as 1."},
eig4:{name:"The past papers' 4×4 eigenvalue question",short:"Eigen 4×4 (past papers)",n:4,
 intro:"Column 1 is zero below a₁₁ and row 4 is zero before a₄₄, so det(A − λI) = (a₁₁ − λ)(a₄₄ − λ)·[2×2 block]. Eigenvalues in ascending order, then each eigenvector with the component shown as 10 fixed at 10.",
 sections:[
["1. What the question gives and asks",String.raw`<p><b>Given:</b> a 4×4 matrix like <a href="#/w/A-Q22">A-Q22</a>: \(\begin{bmatrix}-1&-13&-2&14\\0&2&-4&-10\\0&15&18&18\\0&0&0&3\end{bmatrix}\), and four vector patterns such as \(V_1=(10,p,q,r)\), \(V_2=(s,t,10,u)\), \(V_3=(v,w,10,x)\), \(V_4=(y,z_1,10,z_2)\).</p>
<p><b>Asked:</b> \(\lambda_1\le\lambda_2\le\lambda_3\le\lambda_4\), and the unknown components \(p,\dots,z_2\) (4 d.p.). The paper says to "choose an appropriate arbitrary constant": that means scale each eigenvector so the component shown as 10 is 10. The past papers have seven different versions of this question (some repeated in several papers), and the site solves and checks all seven.</p>`, true],
["2. The formulas, and where they come from",String.raw`<p><b>(a) The characteristic polynomial.</b> Expand \(\det(A-\lambda I)\) along column 1 (only \(a_{11}-\lambda\) is nonzero), then the 3×3 left along its last row (only \(a_{44}-\lambda\)):
\[p(\lambda)=(a_{11}-\lambda)(a_{44}-\lambda)\big[\lambda^2-(a_{22}+a_{33})\lambda+(a_{22}a_{33}-a_{23}a_{32})\big].\]
Two eigenvalues you can read off; two from the quadratic.</p>
<p><b>(b) The eigenvectors, quickly.</b> Write \((A-\lambda I)v=0\) as four equations and use the zeros:</p><ul>
<li>\(\lambda=a_{11}\): \(v=(1,0,0,0)\), so \((10,0,0,0)\) when the first component is 10.</li>
<li>\(\lambda\) from the block: row 4 says \((a_{44}-\lambda)x_4=0\), so \(x_4=0\). Row 3 (or 2) gives the ratio \(x_2:x_3\). Row 1 gives \(x_1=-(a_{12}x_2+a_{13}x_3)/(a_{11}-\lambda)\).</li>
<li>\(\lambda=a_{44}\): \(x_4\) is free. Rows 2 and 3 are a 2×2 system for \(x_2,x_3\); row 1 gives \(x_1\).</li></ul>
<p><b>(c) Scaling.</b> Solve with the free unknown = 1, then multiply the whole vector by \(10\div\)(the component that must be 10). Work with fractions until the end, then truncate each component once.</p>`],
["3. The procedure: exactly what to write",String.raw`<ol>
<li>\(p(\lambda)\) as in (a). The four eigenvalues; sort ascending; check the sum = trace.</li>
<li>For each eigenvalue, in that order: the eigenvector with a free unknown = 1, as fractions.</li>
<li>Scale so the marked component is 10. Write the other components to 4 d.p. (truncated).</li>
<li>Check one: \(AV=\lambda V\).</li></ol>`],
["4. Common mistakes",String.raw`<ul>
<li>Matching the vector patterns to the eigenvalues out of order: \(V_1\) goes with the SMALLEST \(\lambda\).</li>
<li>Scaling by the wrong component: the pattern shows which position is 10.</li>
<li>Truncating halfway and multiplying by 10 afterwards: the error is multiplied too. Keep fractions.</li></ul>`]
 ],
 practice:"Find the eigenvalues in ascending order and the unknown eigenvector components."}
},
checklist:{
 intro:"The whole course in the order you were taught, one method at a time. Each stage is a test on numbers you have never seen; passing it opens the next.",
 rules:String.raw`<ol>
<li><b>Learn first.</b> Each stage links to its lesson, your lecturer's sample (where there is one) and a fully worked example of the same kind and size. Read them until you can explain every step.</li>
<li><b>Then take the test.</b> Work the system on paper with the exam rules: 4 d.p., truncate every written number, whole numbers exact, angles in radians. Type every value, then press <b>Submit for marking</b>. The timer is optional; if it is running, your time is saved with the pass.</li>
<li><b>You pass when no box is wrong.</b> A box is marked correct (green) when your answer is exactly right or within the margin of error: no more than 0.002 from the site's answer (or 0.1% of it, for answers above 2). Your lecturer accepts a margin of error, because truncating at a different moment, or keeping more digits in the calculator, moves the last digits. Red means wrong.</li>
<li><b>Only your first submission on a set of numbers counts.</b> The full solution opens after you submit, so you can find where you went wrong. To try again, take new numbers.</li>
<li>Pressing Enter in a box moves to the next box; it never submits.</li>
<li><b>The order is a suggestion.</b> A locked stage has an <b>Open this stage now</b> button if you want to go straight to it. Passing a stage always opens the one after it.</li></ol>`,
 // q is the id of the topic (data/topics.js) the stage belongs to; ids are kept from the two earlier checklists so passes survive.
 stages:[
{id:"v-ang3",q:"vectors",kind:"angle",n:3,title:"Angle between two vectors in radians, 3 components",
 focus:String.raw`Three numbers first: \(u\cdot v\), \(\|u\|\) and \(\|v\|\). Then \(\cos\theta=\dfrac{u\cdot v}{\|u\|\|v\|}\), and \(\theta=\cos^{-1}(\cdot)\) with the calculator in RAD mode.`,
 learn:[["#/drill/angle","Lesson: angle between vectors"]]},
{id:"g-n3",q:"systems",kind:"gauss",n:3,piv:false,title:"Naive Gaussian elimination, 3×3 (warm-up)",
 focus:String.raw`Learn the moves on a small system. For each entry below the pivot: \(m_{ik}=a_{ik}/a_{kk}\), then \(R_i\to R_i-m_{ik}R_k\). No row interchanges. Then back substitution from the last row. Your lecturer's sample 1 is exactly this.`,
 learn:[["#/drill/gauss","Lesson: Gaussian elimination"],["#/theory/th-s1","Lecturer's sample 1"]]},
{id:"g-n4",q:"systems",kind:"gauss",n:4,piv:false,title:"Naive Gaussian elimination, 4×4",
 focus:String.raw`Three stages instead of two: 6 m values, then 4 unknowns. Carry the truncated values forward: every new number is computed from numbers you have written.`,
 learn:[["#/drill/gauss","Lesson: Gaussian elimination"]]},
{id:"g-n5",q:"systems",kind:"gauss",n:5,piv:false,title:"Naive Gaussian elimination, 5×5",
 focus:String.raw`The largest size your notes ask for: 4 stages, 10 m values, 5 unknowns. After stage 2, rows 3 to 5 form a 3×3 system that your calculator's equation solver can check.`,
 learn:[["#/drill/gauss","Lesson: Gaussian elimination"]]},
{id:"g-p4",q:"systems",kind:"gauss",n:4,piv:true,title:"Gaussian elimination with partial pivoting, 4×4",
 focus:String.raw`New: before each stage, compare the absolute values in the pivot column, from the pivot row down. Swap the row with the largest one into the pivot position (on a tie, take the topmost). Write the swap before the multipliers. Every \(|m|\le1\). Your lecturer's sample 2.`,
 learn:[["#/drill/gauss","Lesson: Gaussian elimination"],["#/theory/th-s2","Lecturer's sample 2"]]},
{id:"g-p5",q:"systems",kind:"gauss",n:5,piv:true,title:"Gaussian elimination with partial pivoting, 5×5",
 focus:String.raw`The largest size, with pivoting: up to 4 interchanges. After a swap, the m values are computed from the NEW pivot row.`,
 learn:[["#/drill/gauss","Lesson: Gaussian elimination"]]},
{id:"gj3",q:"systems",kind:"gj",n:3,piv:true,title:"Gauss–Jordan, 3×3: solve by reducing to a diagonal matrix",
 focus:String.raw`Clear below the pivots, then above them, starting from the last column. Use whole-number multiples such as \(R_2\to2R_2-R_3\), so nothing is truncated until \(x_i=z_i\div d_i\). Any correct multiple of a row is accepted.`,
 learn:[["#/drill/gj","Lesson: Gauss–Jordan"],["#/build/gj","Lecturer's example, step by step"]]},
{id:"gji3",q:"systems",kind:"gj",n:3,piv:false,title:"Inverse by Gauss–Jordan on [A | I], 3×3, then x = A⁻¹b",
 focus:String.raw`The same operations on rows of six numbers. When the left half is diagonal, divide each row by its \(d_i\): the right half is \(A^{-1}\). Then \(x=A^{-1}b\).`,
 learn:[["#/drill/gj","Lesson: Gauss–Jordan"]]},
{id:"lu-n3",q:"lu",kind:"lu",n:3,piv:false,title:"LU decomposition without pivoting (A = LU), 3×3",
 focus:String.raw`The same elimination, on \(A\) alone. Keep every m and write the same number, \(l_{ik}=m_{ik}\), into \(L\) (1s on its diagonal). \(U\) is the final matrix. Then \(Lz=b\) from the top (no division) and \(Ux=z\) from the bottom. Your lecturer's sample 3.`,
 learn:[["#/drill/lu","Lesson: LU decomposition"],["#/theory/th-s3","Lecturer's sample 3"]]},
{id:"lu-n4",q:"lu",kind:"lu",n:4,piv:false,title:"LU decomposition without pivoting, 4×4",
 focus:String.raw`6 m values, 6 l values, 10 u values, then 4 z values and 4 unknowns.`,
 learn:[["#/drill/lu","Lesson: LU decomposition"]]},
{id:"lu-p4",q:"lu",kind:"lu",n:4,piv:true,title:"LU decomposition with partial pivoting (PA = LU), 4×4",
 focus:String.raw`New: when you swap two rows, also swap the l values already stored in those rows. At the end, reorder \(b\) the same way (\(Pb\)) and solve \(Lz=Pb\), then \(Ux=z\). Extra sample 4 on the theory page.`,
 learn:[["#/drill/lu","Lesson: LU decomposition"],["#/theory/th-s4","Extra sample 4"]]},
{id:"e-cr4",q:"lu",kind:"crout",n:4,title:"Crout, 4×4 (A = LU, ones on the diagonal of U)",
 focus:String.raw`Column \(k\) of \(L\), then row \(k\) of \(U\) (ones on the diagonal of \(U\)), and so on. Then \(Lz=b\) and \(Ux=z\). No row operations: each entry is one expression.`,
 learn:[["#/drill/crout","Lesson: Crout"]]},
{id:"e-det3",q:"det",kind:"det",n:3,title:"Determinant of a 3×3 by cofactors",
 focus:String.raw`Three 2×2 minors, the chessboard signs (+ − +), then \(|A|=a_{11}C_{11}+a_{12}C_{12}+a_{13}C_{13}\). Check with the diagonal rule.`,
 learn:[["#/drill/det","Lesson: determinants"]]},
{id:"e-det4",q:"det",kind:"det",n:4,title:"Determinant of a 4×4 by cofactors",
 focus:String.raw`Four 3×3 minors, each expanded along its own first row. The signs along row 1 are + − + −. Zeros in row 1 save you a whole minor.`,
 learn:[["#/drill/det","Lesson: determinants"]]},
{id:"e-cr3",q:"det",kind:"cramer",n:3,title:"Cramer's rule, 3×3",
 focus:String.raw`Four determinants: \(|A|\), then \(|A_1|,|A_2|,|A_3|\) with column \(i\) replaced by \(b\). One division each.`,
 learn:[["#/drill/cramer","Lesson: Cramer's rule"]]},
{id:"e-inv3",q:"det",kind:"inverse",n:3,title:"Inverse by the adjoint, 3×3, then x = A⁻¹b",
 focus:String.raw`Nine cofactors, then TRANSPOSE to get \(\text{adj}A\). \(A^{-1}=\text{adj}A\div|A|\). For \(x\), use the adjoint's whole numbers and divide once.`,
 learn:[["#/drill/inverse","Lesson: the adjoint inverse"]]},
{id:"e-pt",q:"det",kind:"pinv",n:3,piv:true,title:"Pseudoinverse of a tall matrix: least squares",
 focus:String.raw`\(A^TA\) (2×2), its inverse, \(A^+=(A^TA)^{-1}A^T\), \(x=A^+b\). Multiply whole numbers first, divide once.`,
 learn:[["#/drill/pinv","Lesson: the pseudoinverse"]]},
{id:"e-pw",q:"det",kind:"pinv",n:3,piv:false,title:"Pseudoinverse of a wide matrix: minimum norm",
 focus:String.raw`Now \(AA^T\) is the 2×2 you invert: \(A^+=A^T(AA^T)^{-1}\). The answer solves \(Ax=b\) exactly.`,
 learn:[["#/drill/pinv","Lesson: the pseudoinverse"]]},
{id:"e-ch4",q:"qr",kind:"cholesky",n:4,title:"Cholesky, 4×4 (A = HᵀH, symmetric)",
 focus:String.raw`\(A=H^TH\): square roots on the diagonal, truncated too.`,
 learn:[["#/drill/cholesky","Lesson: Cholesky"]]},
{id:"qr3",q:"qr",kind:"qr",n:3,piv:false,title:"Gram–Schmidt QR, 3×3",
 focus:String.raw`A different idea: turn the columns of \(A\) into orthonormal vectors \(e_1,e_2,e_3\) (the columns of \(Q\)), keeping the numbers you use on the way (\(R\)). Then \(z=Q^Tb\) and \(Rx=z\). The drill page also has 4×4 for extra practice.`,
 learn:[["#/drill/qr","Lesson: Gram–Schmidt QR"]]},
{id:"svd2",q:"qr",kind:"svd",n:2,title:"SVD of a 2×2 matrix (A = UΣVᵀ)",
 focus:String.raw`\(A^TA\), its eigenvalues with the largest first, \(\sigma_i=\sqrt{\lambda_i}\), then \(v_i\) (length 1, first component positive) and \(u_i=Av_i/\sigma_i\). Your notes leave this as reading, so it is the one stage you can leave for last. The drill page also has 3×2.`,
 learn:[["#/drill/svd","Lesson: SVD"],["#/build/svd","Standard example, step by step"]]},
{id:"e-j3",q:"iter",kind:"jacobi",n:3,title:"Jacobi, 3×3 (warm-up)",
 focus:String.raw`Every new value uses only the previous iteration's values. Three iterations.`,
 learn:[["#/drill/jacobi","Lesson: Jacobi"]]},
{id:"e-j4",q:"iter",kind:"jacobi",n:4,title:"Jacobi, 4×4: the past-paper template",
 focus:String.raw`\(b=(5000,-3000,4000,2000)\), \(x^{(0)}=(1,2,3,4)\), the papers' off-diagonal entries. Twelve values.`,
 learn:[["#/drill/jacobi","Lesson: Jacobi"],["#/w/H-Q11","Past paper H-Q11"]]},
{id:"e-gs4",q:"iter",kind:"gs",n:4,title:"Gauss–Seidel, 4×4: the past-paper template",
 focus:String.raw`From \(x^{(0)}=0\). Use each new value at once: \(x_2\) uses the new \(x_1\), \(x_4\) uses the new \(x_1,x_2,x_3\).`,
 learn:[["#/drill/gs","Lesson: Gauss–Seidel"],["#/w/A-Q11","Past paper A-Q11"]]},
{id:"e-sor3",q:"iter",kind:"sor",n:3,title:"SOR, 3×3",
 focus:String.raw`The Gauss–Seidel value, then \((1-\omega)x_{\text{old}}+\omega\cdot\text{(GS value)}\), in one expression.`,
 learn:[["#/drill/sor","Lesson: SOR"]]},
{id:"e-eig2",q:"eigen",kind:"eig2",n:2,title:"Eigen 2×2, diagonalisation and Aᵏ",
 focus:String.raw`\(\lambda^2-(\text{tr}A)\lambda+|A|=0\), eigenvectors with the free unknown 1, then \(A^k=XD^kX^{-1}\) in whole numbers.`,
 learn:[["#/drill/eig2","Lesson: eigen 2×2"]]},
{id:"e-eig3",q:"eigen",kind:"eig3",n:3,title:"Eigen 3×3",
 focus:String.raw`Expand \(\det(A-\lambda I)\) along the column or row with zeros: a linear factor and a quadratic.`,
 learn:[["#/drill/eig3","Lesson: eigen 3×3"]]},
{id:"e-eig4",q:"eigen",kind:"eig4",n:4,title:"The past papers' 4×4 eigen question",
 focus:String.raw`\((a_{11}-\lambda)(a_{44}-\lambda)\times\)(2×2 block). Ascending eigenvalues; each eigenvector scaled so the marked component is 10.`,
 learn:[["#/drill/eig4","Lesson: eigen 4×4"],["#/w/A-Q22","Past paper A-Q22"]]}
 ]}
};
