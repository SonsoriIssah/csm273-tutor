// MCQ lessons, topic "vectors" (Batch 4). Format: see mcq-lessons-lu.js.
LESSON(16,{concept:"When two vectors are equal.",
 asked:"What must two vectors share to be equal?",
 terms:String.raw`<b>Magnitude</b>: the length of the arrow. <b>Direction</b>: the way the arrow points. <b>Free vector</b>: a vector that may be moved parallel to itself without changing it.`,
 prereq:["What a vector is: a quantity with magnitude and direction.","Components of a vector, e.g. (3, −4)."],
 idea:String.raw`<p>A vector records only <b>how far</b> and <b>which way</b>. It does not record where the arrow is drawn. Sliding an arrow parallel to itself gives the <b>same</b> vector.</p>
<p>Example: \(u\) goes from \((0,0)\) to \((3,-4)\), and \(v\) goes from \((1,1)\) to \((4,-3)\). Then \(v=(4-1,\;-3-1)=(3,-4)=u\). The arrows start at different points, yet the vectors are equal: both have length 5 and point the same way.</p>
<p>In components: \(u=v\) exactly when \(u_i=v_i\) for every \(i\). That is the same condition written with numbers, and it holds in every basis, not in one basis “only”.</p>`,
 steps:["A vector is defined by its magnitude and its direction only.","Its starting point and ending point can change when the arrow is moved, so they cannot decide equality.","So two vectors are equal when they have the same magnitude and the same direction."],
 match:"same magnitude and the same direction",
 wrong:{"exact same starting point":"Vectors are free: the arrow from (1, 1) to (4, −3) equals the arrow from (0, 0) to (3, −4), although they start at different points.","exact same ending point":"Two arrows can end at the same point and still be different vectors: (0, 0)→(2, 2) and (4, 0)→(2, 2) point in different directions.","given basis only":"Equal vectors do have equal components, but in EVERY basis. The word “only” makes the statement wrong: equality does not depend on the basis you choose.","None":"(e) is correct, so None is wrong."},
 tip:"Equal vectors = same length AND same direction. Position does not matter. Compare with the negative of a vector (page 223): same length, opposite direction.",
 practice:{q:"u goes from (0, 0) to (2, 5). v goes from (3, −1) to (5, 4). Then:",o:["u = v, because both equal (2, 5)","u ≠ v, because they start at different points","u ≠ v, because they end at different points","u = −v","None"],a:"a",hint:"Compute v as head minus tail.",sol:"v = (5 − 3, 4 − (−1)) = (2, 5), which is u. Starting and ending points do not matter, only magnitude and direction."}});

LESSON(17,{concept:"The definition of orthonormal vectors.",
 asked:"Which listed property defines orthonormal vectors? (None of them does.)",
 terms:String.raw`<b>Orthogonal</b>: perpendicular, i.e. dot product 0. <b>Normalised</b>: length exactly 1. <b>Orthonormal</b>: both at once.`,
 prereq:["The dot product u·v = u₁v₁ + u₂v₂ + ….","The length ‖v‖ = √(v·v)."],
 idea:String.raw`<p>Vectors \(q_1,\dots,q_k\) are <b>orthonormal</b> when</p>
\[q_i\cdot q_j=0\ \ (i\ne j)\qquad\text{and}\qquad \|q_i\|=1\ \text{for every } i.\]
<p>Example: \(q_1=(0.6,\;0.8)\) and \(q_2=(-0.8,\;0.6)\).</p><ul><li>\(q_1\cdot q_2=-0.48+0.48=0\): orthogonal.</li><li>\(\|q_1\|=\sqrt{0.36+0.64}=1\) and \(\|q_2\|=1\): normalised.</li></ul>
<p>Now test the listed options. Orthonormal vectors are perpendicular, not parallel. They all have the same length, 1, so neither “different” nor “zero” magnitudes. And they are always linearly independent, never dependent. <b>No option describes them, so the answer is None.</b></p>`,
 steps:["Write the definition: pairwise dot products 0, and every length 1.","Check each option against it: parallel (no, they are perpendicular), different magnitudes (no, all are 1), zero magnitude (no, 1), dependent (no, they are independent).","No listed option is right, so choose None."],
 match:"None",
 wrong:{"parallel":"Orthonormal vectors are perpendicular (dot product 0), the opposite of parallel.","different magnitudes":"Every orthonormal vector has magnitude exactly 1, so they all have the SAME magnitude.","zero magnitude":"Each has magnitude 1. A zero vector cannot even be normalised, because you cannot divide by its length 0.","dependent":"Orthonormal vectors are always linearly independent: if c₁q₁ + … + cₖqₖ = 0, dotting with qᵢ gives cᵢ = 0."},
 tip:"This question appeared 3 times with None as the answer. Page 136 asks it the other way round, and there the option “orthogonal and each has a length of exactly one” is listed and correct.",
 practice:{q:"Which pair of vectors is orthonormal?",o:["(0.6, 0.8) and (−0.8, 0.6)","(1, 1) and (1, −1)","(1, 0) and (1, 0)","(0.6, 0.8) and (0.8, 0.6)","None"],a:"a",hint:"Check the dot product AND each length.",sol:"(a): dot product −0.48 + 0.48 = 0 and both lengths are 1. (b) is orthogonal but each length is √2. (c) is the same vector twice. (d) has unit lengths but dot product 0.96, not 0."}});

LESSON(44,{concept:"A vector as a matrix.",
 asked:"How can a vector be viewed in matrix language?",
 terms:String.raw`<b>Column vector</b>: an \(n\times1\) matrix. <b>Row vector</b>: a \(1\times n\) matrix.`,
 prereq:["The size of a matrix: rows × columns."],
 idea:String.raw`<p>A vector with \(n\) components can be written as a matrix with <b>one column</b> or with <b>one row</b>:</p>
\[x=\begin{bmatrix}2\\-1\\5\end{bmatrix}\ (3\times1),\qquad x^T=\begin{bmatrix}2&-1&5\end{bmatrix}\ (1\times3).\]
<p>This is what lets vectors take part in matrix products. In a system \(Ax=b\) with a \(5\times5\) matrix \(A\), the unknowns \(x\) and the right-hand side \(b\) are \(5\times1\) column vectors. The dot product is also a matrix product: \(u\cdot v=u^Tv\), a \((1\times n)(n\times1)=1\times1\) result.</p>`,
 steps:["A vector is a list of n numbers.","Written vertically it is an n×1 matrix, and written horizontally it is a 1×n matrix.","So a vector is a matrix with exactly one row or exactly one column."],
 match:"exactly one row or exactly one column",
 wrong:{"single scalar value":"A scalar is one number with no direction. A vector has n components and a direction.","non-diagonal elements are zero":"That describes a diagonal matrix, which is square.","always square":"A vector is n×1 or 1×n, which is square only in the trivial case n = 1.","None":"(c) is correct, so None is wrong."},
 tip:"In every Ax = b question, x and b are column vectors (n×1). Their size must match the number of columns and rows of A.",
 practice:{q:"A is 5×5 and Ax = b. What are the sizes of x and b?",o:["Both are 5×1","x is 1×5 and b is 5×1","Both are 5×5","x is 5×1 and b is 1×5","None"],a:"a",hint:"Columns of A must equal rows of x.",sol:"A (5×5) times x needs x to have 5 rows, so x is 5×1. The product is (5×5)(5×1) = 5×1, so b is 5×1."}});

LESSON(46,{concept:"The difference between a point and a vector.",
 asked:"What distinguishes a point from a vector?",
 terms:String.raw`<b>Point</b>: a position, such as \(P=(1,2)\). <b>Vector</b>: a displacement, “move this far in this direction”, such as \(\overrightarrow{PQ}\).`,
 prereq:["Coordinates in the plane."],
 idea:String.raw`<p>Both are written as lists of numbers, but they mean different things:</p><ul><li>A <b>point</b> is a fixed location. It has no length and no direction.</li><li>A <b>vector</b> is a displacement: how to get from one point to another. It has a length and a direction, and it can start anywhere.</li></ul>
<p>Example: \(P=(1,2)\) and \(Q=(4,6)\). The vector \(\overrightarrow{PQ}=Q-P=(3,4)\) has length \(\sqrt{9+16}=5\). The same displacement \((3,4)\) moves \((0,0)\) to \((3,4)\), or \((10,10)\) to \((13,14)\).</p>`,
 steps:["Ask what each object describes.","A point describes WHERE something is; a vector describes HOW TO MOVE (distance and direction).","So a point is a fixed location and a vector is a displacement."],
 match:"fixed location while a vector represents a displacement",
 wrong:{"A point has a directional component":"It is the other way round: a vector has a direction and a point does not.","A vector has no magnitude":"Reversed again: every vector has a magnitude (its length), while a point has none.","multiple components in space but a vector":"In n-dimensional space, points and vectors both have n components.","None":"(d) is correct, so None is wrong."},
 tip:"Point = place. Vector = move. The vector between two points is head minus tail: PQ = Q − P.",
 practice:{q:"P = (2, −1) and Q = (5, 3). Which statement is correct?",o:["PQ = (3, 4) is a vector of length 5; P and Q are locations","PQ = (7, 2), because vectors add the points","P is a vector of length √5","Q − P is a point","None"],a:"a",hint:"Subtract the tail from the head.",sol:"PQ = (5 − 2, 3 − (−1)) = (3, 4), with length √(9 + 16) = 5. P and Q are only locations."}});

LESSON(58,{concept:"The magnitude (length) of a vector.",
 asked:"What does the magnitude of a vector represent?",
 terms:String.raw`<b>Magnitude, norm or length</b>: \(\|v\|\). <b>Tail</b>: where the arrow starts. <b>Head</b>: where it ends.`,
 prereq:["Pythagoras' theorem."],
 idea:String.raw`<p>The magnitude is the length of the arrow from tail to head. By Pythagoras:</p>
\[\|v\|=\sqrt{v_1^2+v_2^2+\cdots+v_n^2}.\]
<p>Examples: \(\|(3,4)\|=\sqrt{9+16}=5\) and \(\|(1,2,2)\|=\sqrt{1+4+4}=3\).</p>
<p><b>Midsem link.</b> The angle formula \(\theta=\arccos\dfrac{u\cdot v}{\|u\|\,\|v\|}\) needs two magnitudes. Usually they are not whole numbers, for example \(\|(1,1)\|=\sqrt2=1.41421356\ldots\), which you write as <b>1.4142</b> (truncated to 4 d.p.). See the <a href="#/drill/angle">angle drill</a>.</p>`,
 steps:["Magnitude answers “how long is the arrow?”.","Its components, position and angle are different properties.","So the magnitude is the total length of the vector from its tail to its head."],
 match:"total length or size",
 wrong:{"coordinates of the vector":"Coordinates locate points. A vector's magnitude is a single non-negative number.","individual components along":"Those are the components v₁, v₂, …. The magnitude combines them into one length: √(v₁² + v₂² + …).","orientation or angle":"That is the direction of the vector, not its size.","None":"(d) is correct, so None is wrong."},
 tip:"Square, add, square-root. Never just add the components: ‖(3, 4)‖ is 5, not 7.",
 practice:{q:"The magnitude of v = (2, −3, 6) is:",o:["7","11","49","5","None"],a:"a",hint:"Square each component first, so the minus sign disappears.",sol:"‖v‖ = √(4 + 9 + 36) = √49 = 7. 11 is |2| + |−3| + |6|, and 49 is the square of the answer."}});

LESSON(81,{concept:"Tail and head of a vector AB.",
 asked:String.raw`In \(\overrightarrow{AB}\), what does the point \(A\) stand for?`,
 terms:String.raw`<b>Tail</b>: the starting point of the arrow. <b>Head</b>: the end point, where the arrowhead is.`,
 prereq:["Points and vectors in coordinates."],
 idea:String.raw`<p>\(\overrightarrow{AB}\) is read “from \(A\) to \(B\)”: \(A\) is the <b>tail</b> (start) and \(B\) is the <b>head</b> (end). In coordinates:</p>
\[\overrightarrow{AB}=B-A\qquad(\text{head minus tail}).\]
<p>Example: \(A=(1,1)\) and \(B=(4,5)\), so \(\overrightarrow{AB}=(3,4)\), with length 5. Reversing the order gives the opposite vector: \(\overrightarrow{BA}=(-3,-4)=-\overrightarrow{AB}\).</p>`,
 steps:["Read AB as “from A to B”.","The arrow starts at A and ends at B.","So A is the starting location, the tail."],
 match:"starting location or the tail",
 wrong:{"ending location or the head":"That is B, the second letter.","overall length or size":"The length is ‖AB‖, a number. A is a point.","orientation or angle":"The direction comes from the whole arrow, from A towards B, not from A alone.","None":"(e) is correct, so None is wrong."},
 tip:"First letter = tail, second letter = head. Compute the vector as head minus tail: AB = B − A.",
 practice:{q:"A = (2, −1) and B = (5, 3). Then AB equals:",o:["(3, 4)","(−3, −4)","(7, 2)","(5, 3)","None"],a:"a",hint:"Head minus tail.",sol:"AB = B − A = (5 − 2, 3 − (−1)) = (3, 4). (−3, −4) is BA, and (7, 2) wrongly adds the points."}});

LESSON(89,{concept:"The definition of a vector.",
 asked:"What best describes a vector?",
 terms:String.raw`<b>Scalar</b>: a quantity with magnitude only, such as mass, temperature or speed. <b>Vector</b>: a quantity with magnitude and direction, such as displacement, velocity or force.`,
 prereq:[],
 idea:String.raw`<p>A vector needs <b>two</b> pieces of information: how much (magnitude) and which way (direction). Both are needed to describe it fully.</p>
<p>Example: “20 m/s” is a speed, which is a scalar. “20 m/s due north” is a velocity, which is a vector. In components, \(v=(3,4)\) has magnitude 5 and points in the direction of \((0.6,\;0.8)\).</p>`,
 steps:["A scalar has magnitude only.","A vector adds a direction to the magnitude.","So a vector requires both a magnitude and a direction."],
 match:"requires both a magnitude and a direction",
 wrong:{"A point in a coordinate system":"A point is a location. It has no magnitude or direction.","only magnitude but not any specific direction":"That is a scalar.","A scalar value that has been arbitrarily assigned":"A vector is not a scalar with a direction attached at random. Its direction is part of the quantity itself, like the direction of a force.","None":"The magnitude-and-direction option is correct, so None is wrong."},
 tip:"This definition is asked often. On page 294 the magnitude-and-direction option is missing, and there the answer is None.",
 practice:{q:"Which of these is a vector quantity?",o:["A displacement of 5 km towards the east","A temperature of 30 °C","A mass of 2 kg","A speed of 60 km/h","None"],a:"a",hint:"Look for a direction.",sol:"Only the displacement gives a direction (east). Temperature, mass and speed have magnitude only, so they are scalars."}});

LESSON(136,{concept:"Orthonormal vectors.",
 asked:"Which option describes orthonormal vectors?",
 terms:String.raw`<b>Ortho-</b> = perpendicular (dot product 0). <b>-normal</b> = normalised (length 1).`,
 prereq:["The dot product and the length of a vector."],
 idea:String.raw`<p>The word itself says it: <b>ortho</b>gonal + <b>normal</b>ised. Both conditions must hold:</p>
\[q_i\cdot q_j=0\ (i\ne j),\qquad \|q_i\|=1.\]
<p>To make orthogonal vectors orthonormal, divide each one by its length. Example: \((1,1)\) and \((1,-1)\) are orthogonal, and each has length \(\sqrt2\). Dividing gives \(\big(\tfrac1{\sqrt2},\tfrac1{\sqrt2}\big)\) and \(\big(\tfrac1{\sqrt2},-\tfrac1{\sqrt2}\big)\). With the midsem rule, \(\tfrac1{\sqrt2}=0.70710678\ldots\) is written <b>0.7071</b>.</p>
<p>Where you meet them: the columns of \(Q\) in a QR decomposition, and the columns of any orthogonal matrix.</p>`,
 steps:["Split the word: orthogonal + normalised.","Orthogonal: every pair has dot product 0. Normalised: every vector has length 1.","So orthonormal vectors are orthogonal and each has length exactly one."],
 match:"orthogonal and each has a length of exactly one",
 wrong:{"only orthogonal but not necessarily":"That is just “orthogonal”. Orthonormal also needs every length to be 1.","Parallel vectors":"Orthonormal vectors are perpendicular, not parallel.","only normalized but not necessarily":"That is just a set of unit vectors. Orthonormal also needs them to be perpendicular.","None":"(d) is correct, so None is wrong."},
 tip:"Both halves are needed. Unit but not perpendicular, or perpendicular but not unit, is NOT orthonormal. Pages 17, 113 and 135 ask the same thing with this option missing, so the answer there is None.",
 practice:{q:"u = (1, 1) and v = (1, −1) are orthogonal. To make them orthonormal you must:",o:["Divide each by its length √2","Multiply them together","Replace v by u + v","Nothing: they are already orthonormal","None"],a:"a",hint:"What is the length of each vector?",sol:"u · v = 1 − 1 = 0, so they are already orthogonal, but each has length √2. Dividing by √2 gives unit vectors, (0.7071, 0.7071) and (0.7071, −0.7071) to 4 d.p."}});

LESSON(142,{concept:"The parallelogram law of vector addition.",
 asked:"What does the parallelogram law say about the sum of two vectors?",
 prereq:["Adding vectors by components."],
 idea:String.raw`<p>Draw \(u\) and \(v\) from the same tail. They form two sides of a parallelogram. The <b>diagonal</b> from that common tail is \(u+v\).</p>
<p>In components you simply add: \(u=(3,0)\), \(v=(0,4)\) gives \(u+v=(3,4)\), a diagonal of length 5. This works for any two vectors, whatever their lengths.</p>
<p>If \(u\) and \(v\) are parallel, the parallelogram is flat. The rule still gives \(u+v\), but there is no real parallelogram, so the law is certainly not restricted to parallel vectors.</p>`,
 steps:["Place both vectors tail to tail.","Complete the parallelogram.","The sum is the diagonal from the common tail."],
 match:"diagonal of the parallelogram",
 wrong:{"magnitudes of the vectors must be equal":"Any two vectors form a parallelogram; their lengths can differ.","must be parallel":"Parallel vectors give a flat, degenerate parallelogram. The law is meant for non-parallel vectors.","always result in a zero vector":"u + v = 0 only when v = −u.","None":"(b) is correct, so None is wrong."},
 tip:"Sum = diagonal. In numbers, just add the components.",
 practice:{q:"u = (2, 1) and v = (1, 3) are drawn from the same point. The diagonal of their parallelogram from that point is:",o:["(3, 4), of length 5","(1, −2), of length √5","(2, 3), of length √13","(0, 0)","None"],a:"a",hint:"Add the components.",sol:"u + v = (2 + 1, 1 + 3) = (3, 4), with length √(9 + 16) = 5. (1, −2) is u − v, the OTHER diagonal."}});

LESSON(158,{concept:"Unit vectors.",
 asked:"What is a unit vector?",
 terms:String.raw`<b>Unit vector</b>: a vector of length 1. <b>Normalising</b>: dividing a vector by its length to get the unit vector in the same direction, \(\hat v=v/\|v\|\).`,
 prereq:["The magnitude of a vector."],
 idea:String.raw`<p>A unit vector has magnitude exactly 1. It can point in <b>any</b> direction and can have any number of components. Every non-zero vector gives one:</p>
\[\hat v=\frac{v}{\|v\|},\qquad \|\hat v\|=1.\]
<p>Example: \(v=(3,4)\) has \(\|v\|=5\), so \(\hat v=(0.6,\;0.8)\). The standard unit vectors \(i=(1,0)\) and \(j=(0,1)\) are only two of infinitely many.</p>`,
 steps:["“Unit” means one.","A unit vector's length is exactly 1, whatever its direction.","So it is a vector with magnitude exactly one."],
 match:"magnitude exactly equal to one",
 wrong:{"exactly two different components":"A unit vector can have any number of components, e.g. (1/3, 2/3, 2/3) in 3D.","magnitude of exactly zero":"That is the zero vector, which has no direction and cannot be normalised.","positive x-axis":"i = (1, 0) is ONE unit vector. There are unit vectors in every direction, e.g. (0.6, 0.8).","None":"The magnitude-one option is correct, so None is wrong."},
 tip:"Normalise by dividing by the length, not by the sum of the components.",
 practice:{q:"Using the midsem rule (truncate to 4 d.p.), the unit vector in the direction of v = (1, 2, 2) is:",o:["(0.3333, 0.6666, 0.6666)","(0.3333, 0.6667, 0.6667)","(1, 2, 2)","(0.2, 0.4, 0.4)","None"],a:"a",hint:"‖v‖ = √(1 + 4 + 4) = 3. Then truncate; do not round.",sol:"v / 3 = (0.33333…, 0.66666…, 0.66666…). Truncating to 4 d.p. gives (0.3333, 0.6666, 0.6666). (b) is rounded, and (d) divides by the sum 5 instead of the length 3."}});

LESSON(207,{concept:"Linear dependence.",
 asked:"When is a set of vectors linearly dependent?",
 terms:String.raw`<b>Linear combination</b>: \(c_1v_1+c_2v_2+\cdots+c_kv_k\). <b>Linearly dependent</b>: some combination with not all \(c_i=0\) gives the zero vector.`,
 prereq:["Scalar multiples and sums of vectors."],
 idea:String.raw`<p>The set \(\{v_1,\dots,v_k\}\) is <b>dependent</b> if \(c_1v_1+\cdots+c_kv_k=0\) has a solution with some \(c_i\ne0\). Solving for that \(v_i\) shows that <b>at least one vector is a linear combination of the others</b>. It adds nothing new.</p>
<p>Example: \(v_1=(1,2)\) and \(v_2=(2,4)\) are dependent, because \(v_2=2v_1\), i.e. \(2v_1-v_2=0\). Neither vector is zero.</p>
<p><b>Midsem link.</b> If the columns of \(A\) are dependent, \(A\) is singular. Gaussian elimination then runs into a zero pivot that no row interchange can fix (a whole column of zeros below the diagonal), and \(Ax=b\) has no unique solution.</p>`,
 steps:["Dependent means some non-trivial combination gives 0.","Equivalently, at least one vector is a combination of the others.","That is the listed definition; the other options are special cases or false."],
 match:"At least one vector can be expressed as a linear combination",
 wrong:{"All vectors are orthogonal":"Non-zero orthogonal vectors are always INDEPENDENT: dotting c₁v₁ + … + cₖvₖ = 0 with vᵢ gives cᵢ = 0.","zero vector only":"Any set that contains the zero vector is dependent, but that is only one special case. (1, 2) and (2, 4) are dependent and neither is zero, so this cannot be the definition.","uniquely as a combination":"Dependence needs just ONE vector that is a combination of the others, not each of them. “Uniquely” is about a basis, and a basis is independent.","None":"(b) is correct, so None is wrong."},
 tip:"Quick test for two vectors: dependent ⇔ one is a multiple of the other. For n vectors in n dimensions: dependent ⇔ the matrix with those columns is singular (Gaussian elimination gives a zero row).",
 practice:{q:"Which set is linearly dependent?",o:["(1, 2, 3) and (2, 4, 6)","(1, 0) and (0, 1)","(1, 1) and (1, −1)","(1, 0, 0), (0, 1, 0) and (0, 0, 1)","None"],a:"a",hint:"Is one vector a multiple of another?",sol:"(2, 4, 6) = 2 × (1, 2, 3), so 2v₁ − v₂ = 0. The other sets are independent (in fact orthogonal)."}});

LESSON(215,{concept:"Multiplying a vector by a scalar.",
 asked:"What happens to a vector multiplied by a scalar greater than 1?",
 prereq:["The magnitude of a vector."],
 idea:String.raw`<p>For a scalar \(k\): \(\|kv\|=|k|\,\|v\|\).</p><ul><li>\(k>0\): same direction. \(k\lt 0\): opposite direction.</li><li>\(|k|>1\): longer. \(|k|\lt 1\): shorter.</li></ul>
<p>Example: \(v=(3,4)\) has length 5. Then \(3v=(9,12)\) has length 15, in the same direction. And \(-0.5v=(-1.5,-2)\) has length 2.5, in the opposite direction.</p>
<p>Scalar multiplication never rotates a vector by any other angle, such as 90°.</p>`,
 steps:["k > 0 keeps the direction.","|k| > 1 stretches the vector.","So the magnitude increases and the direction stays the same."],
 match:"Magnitude increases",
 wrong:{"Direction reverses":"Only a NEGATIVE scalar reverses the direction.","Direction changes by 90":"Scalar multiplication only stretches, shrinks or reverses. It never rotates by 90°.","Magnitude decreases":"That happens for 0 < k < 1.","None":"(e) is correct, so None is wrong."},
 tip:"Size: multiply the length by |k|. Direction: the same if k > 0, reversed if k < 0.",
 practice:{q:"Multiplying v = (−2, 6) by −0.5 gives a vector that:",o:["is (1, −3): half as long, opposite direction","is (1, −3): twice as long, same direction","is (−1, 3): half as long, same direction","is perpendicular to v","None"],a:"a",hint:"Multiply each component by −0.5, then compare with v.",sol:"−0.5 × (−2, 6) = (1, −3). Its length is 0.5 × ‖v‖, and the minus sign reverses the direction."}});

LESSON(223,{concept:"The negative of a vector.",
 asked:String.raw`How is \(-\vec v\) defined?`,
 prereq:["Scalar multiplication of vectors."],
 idea:String.raw`<p>\(-v=(-1)v\). It has the <b>same magnitude</b> as \(v\) and points the <b>opposite</b> way, so \(v+(-v)=0\).</p>
<p>Example: \(v=(3,-4)\) and \(-v=(-3,4)\). Both have length 5.</p>
<p>Uses: subtraction is \(u-v=u+(-v)\), and reversing an arrow gives \(\overrightarrow{BA}=-\overrightarrow{AB}\).</p>`,
 steps:["−v means (−1) × v.","Multiplying by −1 keeps the length (|−1| = 1) and reverses the direction.","So −v has the same magnitude and the opposite direction."],
 match:"same magnitude but opposite direction",
 wrong:{"zero magnitude":"That is the zero vector, which is v + (−v), not −v itself.","perpendicular direction":"That would be a rotation by 90°. Multiplying by −1 turns the vector through 180°.","twice the magnitude":"That is 2v.","None":"(c) is correct, so None is wrong."},
 tip:"−v: same length, opposite direction. Compare with equal vectors: same length, same direction.",
 practice:{q:"If AB = (2, −5), then BA equals:",o:["(−2, 5)","(2, −5)","(5, −2)","(0, 0)","None"],a:"a",hint:"Reversing the arrow gives the negative.",sol:"BA = −AB = (−2, 5). It has the same length, √29, and points the opposite way."}});

LESSON(294,{concept:"The definition of a vector (with the textbook option removed).",
 asked:"Which option defines a vector? (None of the listed ones does.)",
 prereq:["Scalars and vectors."],
 idea:String.raw`<p>A vector is a quantity with <b>both</b> magnitude and direction. Check the options against that:</p><ul><li>“magnitude only” describes a scalar;</li><li>“direction only” has no size, so it is incomplete;</li><li>“a fixed point” is a location;</li><li>“a scalar with an assigned orientation” is still a scalar.</li></ul>
<p>The correct description, “both magnitude and direction”, is <b>not listed</b>, so the answer is <b>None</b>.</p>`,
 steps:["Recall the definition: magnitude AND direction.","Look for that option. Each listed option gives only one of the two, or something else entirely.","Since the definition is missing, choose None."],
 match:"None",
 answerNote:"Pages 89 and 248 ask the same idea with the option “a quantity that requires both a magnitude and a direction” listed, and there that option is the answer.",
 wrong:{"scalar quantity with an assigned orientation":"A scalar stays a scalar. A vector is a different kind of quantity, whose direction is part of it.","fixed point in space":"A point is a location with no magnitude or direction.","magnitude only":"That is a scalar.","direction only":"Direction alone, with no size, does not describe a vector. Even a unit vector has a magnitude: 1."},
 tip:"Before choosing a half-right option, check whether it gives BOTH magnitude and direction. If none does, the answer is None.",
 practice:{q:"Which description fits a vector?",o:["A quantity with both size and direction, such as a force of 10 N downwards","A quantity with size only, such as 10 kg","A location, such as (2, 3)","A direction only, such as “north”","None"],a:"a",hint:"Both pieces of information are needed.",sol:"Only (a) has both a size (10 N) and a direction (downwards)."}});
