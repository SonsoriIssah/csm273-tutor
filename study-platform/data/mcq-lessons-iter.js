// MCQ lessons, topic "iter" (Batch 2). Format: see mcq-lessons-lu.js.
LESSON(12,{concept:"The definition of (strict) diagonal dominance.",
 asked:"What does it mean for a matrix to be diagonally dominant?",
 prereq:["Absolute value.","Which entries are diagonal (a_ii) and which are off-diagonal."],
 idea:String.raw`<p>A matrix is (strictly row) diagonally dominant if in <b>every row</b> the diagonal entry outweighs all the others together:
\[|a_{ii}|>\sum_{j\neq i}|a_{ij}|\quad\text{for every } i\]
Example (from the Gauss–Seidel question on page 10), row 1 of \([32,7,8,2]\): \(|32|>7+8+2=17\). ✓</p>`,
 steps:["Take each row separately.","Compare |diagonal entry| with the sum of |other entries| in that row.","Dominant if the diagonal wins in every row."],
 match:"absolute value of the diagonal entry is greater",
 wrong:{"non-diagonal entry is greater":"This swaps diagonal and non-diagonal: it is the diagonal entry that must be larger.","sum of off-diagonal entries is larger":"That is the opposite of dominance (and it forgets absolute values).","symmetric":"Symmetric with positive eigenvalues is positive definite, a different property.","None":"The diagonal-entry option is correct."},
 tip:"Always use ABSOLUTE values: a row like [10, −6, −5] is NOT dominant, because 6 + 5 = 11 > 10.",
 practice:{q:"Is A = [[5, −2, 1], [1, 4, −2], [2, −3, 6]] strictly diagonally dominant?",o:["Yes","No: row 1 fails","No: row 2 fails","No: row 3 fails","None"],a:"a",hint:"Check 5 vs 3, 4 vs 3, 6 vs 5.",sol:"Row 1: 5 > 2 + 1 = 3. Row 2: 4 > 1 + 2 = 3. Row 3: 6 > 2 + 3 = 5. Yes, it is dominant."}});

LESSON(25,{concept:"When to stop an iterative method.",
 asked:"What is the usual stopping rule for Jacobi or Gauss–Seidel?",
 prereq:["Successive approximations x⁽ᵏ⁾."],
 idea:String.raw`<p>We never know the true solution, so we cannot measure the true error. Instead we stop when the iterates stop changing much:
\[\|x^{(k+1)}-x^{(k)}\|<\varepsilon\]
for a chosen tolerance \(\varepsilon\), e.g. \(10^{-4}\). A maximum number of iterations is also set as a safety net.</p>`,
 steps:["The true solution is unknown, so we compare consecutive iterates instead.","When their difference falls below the tolerance, the method has settled.","So stop when successive approximations differ by less than the tolerance."],
 match:"difference between successive approximations",
 wrong:{"determinant":"The coefficient matrix never changes during the iteration, so neither does its determinant.","becomes diagonal":"The matrix is not modified at all; only the vector x changes.","rank":"The rank of A is fixed; it has nothing to do with stopping.","None":"The successive-difference option is correct."},
 tip:"Key words to look for: “successive”, “tolerance”, “change between iterations”.",
 practice:{q:"x⁽³⁾ = [2.0001, 0.9999] and x⁽⁴⁾ = [2.0000, 1.0000], with tolerance ε = 0.001 (max-norm). Should you stop?",o:["Yes, the change is 0.0001 < 0.001","No, the change is too large","No, you must reach the exact solution","Only if det A = 0","None"],a:"a",hint:"Compute the largest component change.",sol:"max(|2.0000 − 2.0001|, |1.0000 − 0.9999|) = 0.0001 < 0.001, so stop."}});

LESSON(28,{concept:"The principle behind the Jacobi method.",
 asked:"What is Gauss–Jacobi built on?",
 terms:String.raw`<b>Fixed-point iteration</b>: rewrite the problem as \(x=g(x)\) and repeat \(x^{(k+1)}=g(x^{(k)})\).`,
 prereq:["Rearranging an equation for one unknown."],
 idea:String.raw`<p>Equation \(i\) is solved for its <b>diagonal</b> unknown \(x_i\), the one multiplied by \(a_{ii}\):
\[x_i=\frac{1}{a_{ii}}\Big(b_i-\sum_{j\ne i}a_{ij}x_j\Big)\]
This has the form \(x=g(x)\), and Jacobi iterates it: a fixed-point iteration.</p>`,
 steps:["Solve equation i for x_i (the variable on the diagonal).","The system becomes x = g(x).","Iterating x⁽ᵏ⁺¹⁾ = g(x⁽ᵏ⁾) is fixed-point iteration."],
 match:"for its diagonal variable",
 wrong:{"non-diagonal variable":"You divide by a_ii, which is large in a dominant system. Solving for a non-diagonal variable would divide by small numbers and usually diverge.","eigenvalues":"Jacobi never computes eigenvalues (they only explain WHY it converges).","determinants":"No determinants are involved.","None":"The diagonal-variable option is correct."},
 tip:"“Diagonal variable” is the key phrase. The same idea answers the question “each equation is solved for…”.",
 practice:{q:"For 10x₁ + 2x₂ = 14 and x₁ + 5x₂ = 7, the Jacobi formula for x₂ is:",o:["x₂ = (7 − x₁)/5","x₂ = (14 − 10x₁)/2","x₂ = 7 − 5x₁","x₂ = (7 − 5x₁)","None"],a:"a",hint:"x₂ is the diagonal variable of equation 2.",sol:"Equation 2 solved for \\(x_2\\): \\(x_2=(7-x_1)/5\\)."}});

LESSON(43,{concept:"What diagonal dominance guarantees.",
 asked:"Why do we care whether a system is diagonally dominant?",
 prereq:["Definition of diagonal dominance."],
 idea:String.raw`<p>Strict diagonal dominance is a <b>sufficient condition for convergence</b>: Jacobi and Gauss–Seidel then converge to the true solution from any starting vector. (A non-dominant system may still converge; dominance simply guarantees it.)</p>`,
 steps:["Diagonal dominance makes each update shrink the error.","So the iterates approach the true solution.","Answer: it ensures the iterative method converges."],
 match:"will converge to the true solution",
 wrong:{"faster but not necessarily converge":"Dominance guarantees convergence; speed is a secondary effect.","exact solution can be found in one step":"Iterative methods need many steps; only the limit is exact.","symmetric":"Dominance says nothing about symmetry: the exam matrices are dominant but not symmetric.","None":"The convergence option is correct."},
 tip:"Pair it with the condition question: diagonal dominance ⇒ convergence (sufficient, not necessary).",
 practice:{q:"A system is NOT diagonally dominant. Then Gauss–Seidel:",o:["May or may not converge","Never converges","Always converges","Converges in one step","None"],a:"a",hint:"Dominance is sufficient, not necessary.",sol:"Without dominance there is no guarantee either way; convergence depends on the spectral radius."}});

LESSON(72,{concept:"What the iterates x⁽⁰⁾, x⁽¹⁾, … are.",
 asked:"What does the sequence of vectors produced by an iterative method represent?",
 prereq:["The idea of an iterative method."],
 idea:String.raw`<p>\(x^{(0)}\) is the initial guess; \(x^{(1)}\) is the first improved estimate; \(x^{(2)}\) the second, and so on. They are <b>successive approximations</b> to the solution of \(Ax=b\). The superscript in brackets counts iterations; it is not a power.</p>`,
 steps:["x⁽⁰⁾ is the guess.","Each new x⁽ᵏ⁾ is a better estimate of the solution.","So the sequence is the successive approximations."],
 match:"successive approximations",
 wrong:{"eigenvalues":"These are vectors approximating x, not eigenvalues.","determinants":"No determinants are produced.","individual entries":"The entries of A are fixed data; the sequence is the unknown vector x.","None":"The successive-approximations option is correct."},
 tip:"Page 290 asks the same thing with x⁽ᵏ⁾, but there the correct phrase is missing, so the answer there is None.",
 practice:{q:"In the Gauss–Seidel questions, x⁽²⁾ is:",o:["The approximation after the 2nd iteration","x squared","The 2nd component of x","The 2nd row of A","None"],a:"a",hint:"The bracketed superscript counts iterations.",sol:"\\(x^{(2)}\\) is the whole vector after two sweeps; \\(x_2\\) (subscript) would be its 2nd component."}});

LESSON(85,{concept:"Speed of Gauss–Seidel vs Jacobi.",
 asked:"How fast does Gauss–Seidel usually converge compared with Jacobi?",
 prereq:["Difference between Jacobi and Gauss–Seidel."],
 idea:String.raw`<p>Gauss–Seidel uses each new value immediately, so later updates in the same sweep already benefit from the improved values. For typical (e.g. diagonally dominant) systems it converges <b>faster</b>, often about twice as fast as Jacobi.</p>`,
 steps:["Gauss–Seidel uses newer information within each sweep.","Better information means a smaller error per sweep.","Generally faster than Jacobi."],
 match:"Faster than Jacobi",
 wrong:{"Identical":"The update rules differ, so the rates generally differ.","Unpredictable":"For the usual classes of matrices the comparison is well understood: GS is faster.","Slower":"Slower is the exception, not the rule.","None":"“Faster than Jacobi” is correct."},
 tip:"“Generally” in the question signals the typical case: Gauss–Seidel is faster.",
 practice:{q:"Which method updates x₂ using the x₁ value computed in the same iteration?",o:["Gauss–Seidel","Jacobi","Both","Neither","None"],a:"a",hint:"Which method uses new values immediately?",sol:"Gauss–Seidel uses \\(x_1^{(k+1)}\\) when computing \\(x_2^{(k+1)}\\)."}});

LESSON(86,{concept:"Which unknown each Jacobi equation is solved for.",
 asked:"In the Jacobi method, for which variable is equation i rearranged?",
 prereq:["Jacobi formula."],
 idea:String.raw`<p>Equation \(i\) is solved for \(x_i\), its <b>diagonal</b> variable (the one with coefficient \(a_{ii}\)). In a system written in the natural order this is the variable “belonging” to that row. Here the options call it the equation's <b>leading</b> variable, the closest available wording.</p>`,
 steps:["Equation i is rearranged for x_i.","x_i is the diagonal variable of row i.","Among the options, “its leading variable” is the one that names this."],
 match:"leading variable",
 answerNote:"The textbook phrase is “its diagonal variable”. “Leading variable” is the intended match.",
 wrong:{"chosen randomly":"The choice is systematic (x_i from equation i), never random.","determinant":"Equations are solved for unknowns, not determinants.","random variable":"Same mistake: the variable is fixed in advance.","None":"“Its leading variable” is the intended answer."},
 tip:"When the exact textbook words are missing, choose the option that means the same thing, and avoid options with “random”.",
 practice:{q:"For 3x₁ + 9x₂ − x₃ = 4 as equation 2 of a system, Jacobi solves it for:",o:["x₂","x₁","x₃","Whichever has the smallest coefficient","None"],a:"a",hint:"Equation 2 → variable 2.",sol:"Equation 2 is solved for \\(x_2\\): \\(x_2=(4-3x_1+x_3)/9\\)."}});

LESSON(87,{concept:"What to do when a system is not diagonally dominant.",
 asked:"If the system is not diagonally dominant, what can be done?",
 prereq:["Diagonal dominance.","Swapping equations does not change the solution."],
 idea:String.raw`<p>Swapping the ORDER of the equations does not change the solution, but it changes which coefficient is on the diagonal. Often a reordering puts the largest coefficient of each equation on the diagonal, making the system dominant. Example: \(x+5y=6,\ 4x+y=5\) is not dominant; swapped, \(4x+y=5,\ x+5y=6\) is.</p>`,
 steps:["Non-dominance does not mean no solution.","Reorder the equations so that big coefficients land on the diagonal.","So the equations may be rearranged to achieve dominance."],
 match:"rearranged to achieve diagonal dominance",
 wrong:{"determinant of the coefficient matrix becomes zero":"Dominance and singularity are unrelated: a non-dominant matrix can easily be invertible.","no solution":"Existence of a solution depends on det A, not on dominance.","cannot be solved":"Direct methods (Gaussian elimination, LU) work regardless of dominance.","None":"The rearrangement option is correct."},
 tip:"Before iterating, check dominance. If it fails, try reordering the rows: it costs nothing.",
 practice:{q:"Reorder to make it diagonally dominant: (1) x + 6y = 7, (2) 5x − y = 4.",o:["Swap the equations","Multiply (1) by 6","It is already dominant","It cannot be made dominant","None"],a:"a",hint:"Which equation has its big coefficient on x?",sol:"Put \\(5x-y=4\\) first (5 > 1) and \\(x+6y=7\\) second (6 > 1)."}});

LESSON(106,{concept:"How Jacobi actually works (versus distractors).",
 asked:"Which description of the Jacobi method is right? (Check whether any listed option is.)",
 prereq:["Jacobi formula."],
 idea:String.raw`<p>Jacobi computes every new component from the <b>previous iteration only</b>: \(x^{(k+1)}_i=(b_i-\sum_{j\ne i}a_{ij}x_j^{(k)})/a_{ii}\). It needs no inverse, no eigenvalues and no determinants. Since that description is not listed, the answer is <b>None</b>.</p>`,
 steps:["Jacobi: rearrange each equation, then substitute the old vector.","Options (b)–(e) describe things Jacobi never does.","So choose None."],
 match:"None",
 wrong:{"inversion":"Only dividing by the diagonal entries a_ii; no matrix inverse.","eigenvalues":"Eigenvalues explain convergence but are never computed.","future iteration":"Values from the future do not exist yet. Even Gauss–Seidel uses only already-computed current values.","determinants":"No determinants are used."},
 tip:"“Uses future values” is a common trap. Gauss–Seidel uses CURRENT (already updated) values; nothing uses future ones.",
 practice:{q:"Jacobi's update for x₃ at iteration k + 1 uses:",o:["x₁⁽ᵏ⁾, x₂⁽ᵏ⁾, x₄⁽ᵏ⁾","x₁⁽ᵏ⁺¹⁾, x₂⁽ᵏ⁺¹⁾, x₄⁽ᵏ⁾","Only x₃⁽ᵏ⁾","x₁⁽ᵏ⁺²⁾","None"],a:"a",hint:"Jacobi only uses the old vector.",sol:"All other components from iteration k. Option (b) is Gauss–Seidel."}});

LESSON(132,{concept:"The basis of the stopping criterion.",
 asked:"What is the stopping criterion of an iterative method based on?",
 prereq:["Stopping rule (see “The iteration stops when…”)."],
 idea:String.raw`<p>The criterion is an error tolerance on the change between <b>successive</b> (consecutive) approximations: stop when \(\|x^{(k+1)}-x^{(k)}\|<\varepsilon\).</p>`,
 steps:["Compare consecutive iterates.","Stop when the change is below the tolerance.","So: tolerance on the change between successive approximations."],
 match:"between successive approximations",
 wrong:{"non-successive":"Comparing iterates that are far apart is not the standard rule; we compare consecutive ones.","eigenvalues":"Eigenvalues are not computed during iteration.","determinant":"det A is constant and irrelevant to stopping.","None":"The successive-approximations option is correct."},
 tip:"“Successive” vs “non-successive”: one prefix decides the answer, so read slowly.",
 practice:{q:"A relative stopping test is:",o:["‖x⁽ᵏ⁺¹⁾ − x⁽ᵏ⁾‖ / ‖x⁽ᵏ⁺¹⁾‖ < ε","det A < ε","‖A‖ < ε","k > ε","None"],a:"a",hint:"Relative = change divided by size.",sol:"Divide the successive change by the size of the current iterate."}});

LESSON(138,{concept:"Which values Jacobi uses.",
 asked:"In Jacobi, what does the next iterate depend on?",
 prereq:["Jacobi vs Gauss–Seidel."],
 idea:"<p>Jacobi uses <b>only the values from the previous iteration</b> for every component. That is exactly what distinguishes it from Gauss–Seidel.</p>",
 steps:["Jacobi's formula has superscript (k) on every x on the right-hand side.","So x⁽ᵏ⁺¹⁾ depends only on x⁽ᵏ⁾.","Choose “only the values from the previous iteration”."],
 match:"Only the values from the previous iteration",
 wrong:{"Only the future":"Future values do not exist yet.","determinant":"No determinant is involved.","Both the current":"Mixing in current values describes Gauss–Seidel, and “future” values are impossible.","None":"The previous-iteration option is correct."},
 tip:"Jacobi = old values only. Gauss–Seidel = newest values available.",
 practice:{q:"Which method can compute all components of x⁽ᵏ⁺¹⁾ in parallel?",o:["Jacobi","Gauss–Seidel","Both","Neither","None"],a:"a",hint:"Which method has no dependence within a sweep?",sol:"Jacobi: each component needs only \\(x^{(k)}\\), so all can be computed at once."}});

LESSON(145,{concept:"The one thing Jacobi cannot do without.",
 asked:"What condition is necessary for the Jacobi method to be defined?",
 prereq:["Jacobi formula divides by a_ii."],
 idea:String.raw`<p>Every Jacobi update divides by \(a_{ii}\). If any diagonal entry is zero the formula breaks down, so <b>all diagonal entries must be non-zero</b>. (Reordering equations can fix a zero diagonal.)</p>`,
 steps:["The formula is x_i = (b_i − Σ a_ij x_j)/a_ii.","Division requires a_ii ≠ 0 for every i.","So the diagonal elements must all be non-zero."],
 match:"diagonal elements of the matrix must all be non-zero",
 wrong:{"identity":"If A were the identity, x = b immediately. Far too restrictive.","exactly zero":"A zero determinant means no unique solution, which is bad, not necessary.","singular":"Singular matrices have no unique solution to converge to.","None":"The non-zero-diagonal option is correct."},
 tip:"“Necessary” (needed to even start: a_ii ≠ 0) vs “sufficient” (guarantees convergence: diagonal dominance). Exams test the difference.",
 practice:{q:"For A = [[0, 2], [3, 1]], before using Jacobi you should:",o:["Swap the two equations","Stop: Jacobi is impossible","Divide by 0","Set a₁₁ = 1","None"],a:"a",hint:"a₁₁ = 0 makes the first update impossible.",sol:"Swapping gives [[3, 1], [0, 2]], with non-zero diagonal (and dominant)."}});

LESSON(160,{concept:"The main weakness of iterative methods.",
 asked:"What is a major disadvantage of Jacobi and Gauss–Seidel compared with direct methods?",
 prereq:["Convergence conditions."],
 idea:String.raw`<p>A direct method (LU, Gaussian elimination) always finishes with the answer when \(A\) is invertible. Jacobi and Gauss–Seidel converge only under conditions (e.g. diagonal dominance, spectral radius \(<1\)). For other systems they <b>may diverge</b>.</p>`,
 steps:["Direct methods always produce the solution for invertible A.","Iterative methods need convergence conditions.","So they may not converge for all systems."],
 match:"may not converge",
 wrong:{"only work for 2x2":"They work for systems of any size; in fact they shine for huge ones.","more memory":"They need LESS memory (no fill-in), which is an advantage.","difficult to implement":"They are among the simplest algorithms to code.","None":"The convergence option is correct."},
 tip:"Advantage: suitable for large sparse systems, low memory. Disadvantage: may not converge. Both appear in the papers.",
 practice:{q:"A major ADVANTAGE of iterative methods over direct methods is:",o:["Suitability for very large sparse systems","They always converge","They give the exact solution","No starting guess is needed","None"],a:"a",hint:"Think of memory and the zero entries.",sol:"They touch only the non-zero entries and need little memory, ideal for large sparse systems."}});

LESSON(189,{concept:"How SOR's relaxation parameter is chosen.",
 asked:"What does the optimal ω for SOR achieve?",
 terms:String.raw`<b>Spectral radius</b> \(\rho(T)\): the largest \(|\lambda|\) of the iteration matrix \(T\). The error shrinks roughly by a factor \(\rho(T)\) per iteration.`,
 prereq:["SOR formula.","Spectral radius and convergence."],
 idea:String.raw`<p>SOR: \(x^{(k+1)}=(1-\omega)x^{(k)}+\omega x_{GS}\). The convergence rate is governed by \(\rho(T_\omega)\); smaller is faster. So \(\omega_{opt}\) is the value that <b>minimises the spectral radius</b> of the SOR iteration matrix.</p>`,
 steps:["Error after k steps ≈ ρ(T)ᵏ × initial error.","The smaller ρ(T), the faster the convergence.","ω_opt minimises ρ(T_ω)."],
 match:"Minimize the spectral radius",
 wrong:{"condition number":"The condition number belongs to A itself; ω cannot change A.","determinant":"det A is fixed; ω does not affect it.","number of rows":"The size of the system is fixed.","None":"The spectral-radius option is correct."},
 tip:"Spectral radius < 1 ⇔ convergence; smaller ⇒ faster. That one fact answers several questions.",
 practice:{q:"SOR with ω = 1 is the same as:",o:["Gauss–Seidel","Jacobi","Gaussian elimination","Divergence","None"],a:"a",hint:"Substitute ω = 1 into the SOR formula.",sol:"\\((1-1)x^{(k)}+1\\cdot x_{GS}=x_{GS}\\): plain Gauss–Seidel."}});

LESSON(213,{concept:"The defining feature of an iterative method.",
 asked:"Which option defines an iterative method? (Check whether any does.)",
 prereq:["The idea of successive approximations."],
 idea:"<p>An iterative method starts from an initial guess and repeatedly applies an update rule to produce better and better approximations, stopping when they agree within a tolerance. None of the options says this, so the answer is <b>None</b>.</p>",
 steps:["Definition: repeated improvement of an approximation.","(a), (b), (c), (e) describe false or unrelated properties.","Choose None."],
 match:"None",
 wrong:{"exact solution instantly":"That describes no method; iterative methods only approach the solution.","always converges":"False: convergence needs conditions such as diagonal dominance.","inverse":"Iterative methods avoid computing the inverse.","determinants":"No determinants are used."},
 tip:"“Always” in an option is a red flag in numerical-methods questions: few things always work.",
 practice:{q:"Which is an iterative method?",o:["Gauss–Seidel","LU decomposition","Cholesky","Gaussian elimination","None"],a:"a",hint:"Which one repeats until a tolerance is met?",sol:"Gauss–Seidel; the others are direct methods."}});

LESSON(234,{concept:"Choosing the starting vector.",
 asked:"What constraints are there on the initial approximation x⁽⁰⁾?",
 prereq:["Convergence from any start under diagonal dominance."],
 idea:String.raw`<p>For a convergent method (e.g. a diagonally dominant system), the iterates converge to the same solution from <b>any</b> starting vector, so \(x^{(0)}\) can be chosen arbitrarily. A good guess just saves iterations. In this course, Gauss–Seidel questions start at \(0\) and Jacobi questions at \([1,2,3,4]^T\).</p>`,
 steps:["Convergence under dominance holds for every starting vector.","So there is no required starting value.","It can be chosen arbitrarily."],
 match:"chosen arbitrarily",
 wrong:{"eigenvector":"No relation between the starting vector and eigenvectors is needed.","zero vector":"Zero is a convenient choice, not a requirement (the Jacobi questions start at [1,2,3,4]).","exactly equal":"If you already knew the true solution you would not need to iterate.","None":"“Can be chosen arbitrarily” is correct."},
 tip:"In the computation questions, USE the x⁽⁰⁾ printed in the question, even though any start would converge.",
 practice:{q:"With x⁽⁰⁾ = 0 in Gauss–Seidel, x₁⁽¹⁾ simplifies to:",o:["b₁/a₁₁","b₁","a₁₁/b₁","0","None"],a:"a",hint:"All other x's are zero.",sol:"\\(x_1^{(1)}=(b_1-0)/a_{11}=b_1/a_{11}\\)."}});

LESSON(241,{concept:"Convergence conditions (when the right one is missing).",
 asked:"Which listed condition ensures convergence? (Check whether any does.)",
 prereq:["Diagonal dominance; spectral radius."],
 idea:"<p>The standard sufficient condition is <b>strict diagonal dominance</b>; the exact criterion is <b>spectral radius of the iteration matrix &lt; 1</b>. Neither is listed, so the answer is <b>None</b>.</p>",
 steps:["Recall the real condition: diagonal dominance (or ρ(T) < 1).","Check the options: identity, det = 0, symmetric only, zero diagonal.","None of them is the condition, so choose None."],
 match:"None",
 wrong:{"identity":"Trivial and far too restrictive; it is not the general condition.","Determinant equals zero":"A singular matrix has no unique solution to converge to.","symmetric only":"Symmetry alone does not ensure convergence.","Diagonal entries are zero":"Then Jacobi/GS cannot even start (division by a_ii)."},
 tip:"If you expected “diagonally dominant” and it is missing, the answer is almost certainly None.",
 practice:{q:"Jacobi converges for every starting vector if and only if:",o:["ρ(T_J) < 1","det A > 0","A is symmetric","a₁₁ = 1","None"],a:"a",hint:"The spectral radius criterion is exact.",sol:"Convergence for every \\(x^{(0)}\\) ⇔ spectral radius of the iteration matrix < 1."}});

LESSON(276,{concept:"When to prefer Jacobi to a direct method.",
 asked:"In what situation is Jacobi generally preferred over direct methods?",
 terms:"<b>Sparse</b>: most entries are zero. <b>Dense</b>: most entries are non-zero.",
 prereq:["Cost of direct vs iterative methods."],
 idea:String.raw`<p>For a huge <b>sparse</b> matrix, elimination fills in the zeros and needs enormous memory and \(\sim n^3\) work. Jacobi touches only the non-zero entries, so each sweep is cheap. Hence: <b>large and sparse</b>. For small dense systems, direct methods are faster and exact.</p>`,
 steps:["Direct methods: about n³ work, and the zeros fill in.","Jacobi: cost proportional to the number of non-zeros per sweep.","So prefer Jacobi when the matrix is large and sparse."],
 match:"large and sparse",
 wrong:{"High precision is required immediately":"Iterative methods approach the answer gradually; direct methods give it at once.","symmetric only":"Symmetry is not the deciding factor.","small and dense":"That is exactly where direct methods win.","None":"Large and sparse is correct."},
 tip:"Large sparse → iterative. Small dense → direct. Same idea as “major advantage of iterative methods”.",
 practice:{q:"A 1,000,000 × 1,000,000 system with about 5 non-zeros per row is best solved by:",o:["An iterative method such as Gauss–Seidel","Cramer's rule","Computing A⁻¹","Full Gaussian elimination","None"],a:"a",hint:"Memory and work.",sol:"Iterative methods only use the ~5 million non-zeros; elimination would fill in and be infeasible."}});

LESSON(290,{concept:"Meaning of x⁽ᵏ⁾ (when the right phrase is missing).",
 asked:"What does x⁽ᵏ⁾ represent? (Check whether the correct description is listed.)",
 prereq:["Successive approximations (see the question on page 72)."],
 idea:String.raw`<p>\(x^{(k)}\) is the <b>k-th approximation</b> to the solution vector. No option says that, so the answer is <b>None</b>.</p>`,
 steps:["x⁽ᵏ⁾ = the approximation after k iterations.","The options list constants, entries, eigenvalues and determinants.","None matches, so choose None."],
 match:"None",
 wrong:{"Constants":"The constants are b, which never changes.","Entries of the matrix":"The entries of A are fixed data.","Eigenvalues":"Eigenvalues are scalars related to A, not the iterates.","Determinants":"Iterates are vectors, not determinants."},
 tip:"Compare page 72, where “successive approximations” IS listed and is the answer.",
 practice:{q:"In iterative methods, x⁽⁰⁾ is called:",o:["The initial approximation (guess)","The exact solution","The zero matrix","The first eigenvector","None"],a:"a",hint:"Where does the iteration start?",sol:"\\(x^{(0)}\\) is the starting guess."}});

LESSON(291,{concept:"The main strength of iterative methods.",
 asked:"What is a major advantage of Jacobi, Gauss–Seidel and SOR over direct methods?",
 prereq:["Sparse vs dense; cost of direct methods."],
 idea:"<p>Iterative methods need little memory and work only with the non-zero entries, so they are <b>more suitable for very large sparse systems</b>.</p>",
 steps:["Their cost per sweep scales with the non-zeros.","No fill-in, so low memory.","Best suited to very large sparse systems."],
 match:"very large sparse systems",
 wrong:{"never require an initial guess":"They ALWAYS need x⁽⁰⁾.","regardless of diagonal dominance":"Convergence can fail without suitable conditions.","exact solutions":"They give approximations that improve with each step.","None":"The large-sparse option is correct."},
 tip:"Options with “never”, “always” or “any matrix regardless” are usually false for iterative methods.",
 practice:{q:"A disadvantage of iterative methods is:",o:["They may not converge","They need a lot of memory","They only work for 2×2 systems","They need A⁻¹","None"],a:"a",hint:"What can go wrong when the matrix is not dominant?",sol:"Convergence is not guaranteed for every system."}});
