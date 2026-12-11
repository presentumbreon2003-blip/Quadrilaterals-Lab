'use strict';
UNITS.push({
  id: 'u4', n: '12.3.2', title: 'Medians and the centroid', sub: 'Theorem 8: three medians, one point, ratio 2 : 1', time: 25, tags: ['med', 'mid'],
  goals: ['Discover that the three medians are concurrent', 'Prove the 2 : 1 division using the Midpoint Theorem', 'Explain why all three medians share one point', 'Use the centroid ratio in numerical problems'],
  blocks: [
    ['p', 'A **median** of a triangle joins a vertex to the midpoint of the opposite side. In △ABC with P, Q, R the midpoints of AB, AC, BC, the medians are AR, BQ and CP. Draw them in several triangles. They always seem to pass through **one point** (they are *concurrent*).'],
    ['p', 'There is more. If M is the common point, compare CM with MP (the two parts of the median CP). It seems that `CM : MP = 2 : 1`, and the same for the other medians.'],
    ['thm', 'Theorem 8 (Centroid Theorem)', 'The three medians of a triangle pass through a common point, which divides each median in the ratio **2 : 1**, the longer part being towards the vertex. This point is called the **centroid** of the triangle.'],
    ['fig', { w: 300, h: 200, pts: (() => { const A = [150, 20], B = [30, 175], C = [270, 175]; return { A, B, C, P: G.mid(A, B), Q: G.mid(A, C), R: G.mid(B, C), M: G.cen(A, B, C) }; })(), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'A', ''], ['A', 'R', 'a'], ['B', 'Q', 'a'], ['C', 'P', 'a']], lp: { P: [-12, 0], Q: [12, 0], R: [0, 17], M: [12, -3] }, cap: 'Medians AR, BQ, CP meet at the centroid M' }],
    ['h', 'Proving it with two medians first'],
    ['p', 'Three medians at once is hard to track. Take only CP and BQ, meeting at M. We want `CM = 2MP` and `BM = 2MQ`. The Midpoint Theorem only gives a 1 : 1 ratio, so we **bisect CM and BM**: let Y and X be the midpoints of CM and BM.'],
    ['fig', { w: 300, h: 200, pts: (() => { const A = [150, 20], B = [30, 175], C = [270, 175], M = G.cen(A, B, C); return { A, B, C, P: G.mid(A, B), Q: G.mid(A, C), M, X: G.mid(B, M), Y: G.mid(C, M) }; })(), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'A', ''], ['B', 'Q', 'a'], ['C', 'P', 'a'], ['P', 'Q', 'c'], ['X', 'Y', 'c']], lp: { P: [-12, 0], Q: [12, 0], M: [12, -3], X: [-12, 8], Y: [12, 8] }, cap: 'PQ and XY are both parallel to BC and equal to ½ BC' }],
    ['list', ['In `△ABC`, PQ ∥ BC and `PQ = ½BC` (Midpoint Theorem).', 'In `△MBC`, XY ∥ BC and `XY = ½BC` (Midpoint Theorem again).', 'So PQ ∥ XY and PQ = XY, and `△MPQ ≅ △MYX` by ASA.', 'Hence MQ = MX = XB and MP = MY = YC. Therefore `CM : MP = 2 : 1` and `BM : MQ = 2 : 1`.']],
    ['h', 'Why the third median passes through the same point'],
    ['p', 'Repeat the argument with medians AR and BQ meeting at N: `BN : NQ = 2 : 1`. But we also have `BM : MQ = 2 : 1`. **Only one point on BQ divides it in the ratio 2 : 1**, so M and N are the same point. Therefore all three medians pass through M, and M divides each in the ratio 2 : 1.'],
    ['lab', 'centroid', 'Drag the vertices and read the ratios along each median. Turn on “six small triangles”.'],
    ['think', 'A second proof (partly given in the book): let M be the intersection of CP and BQ, and extend AM to a point S so that BSCM is a parallelogram. Where must S be on the line AM?', 'Choose S so that **M is the midpoint of AS** (so AM = MS). In △ABS … since P and Q are midpoints, PM ∥ BS and MQ ∥ SC follow from the Midpoint Theorem, so BSCM has both pairs of opposite sides parallel. Then its diagonals BC and MS bisect each other, so the intersection X of AM with BC is the midpoint of BC. Hence AM is the third median.'],
    ['ex', 'Worked example', 'The median AD of △ABC has length 9 cm, and G is the centroid. Find AG and GD.\n**Solution.** G divides AD in the ratio 2 : 1 from the vertex A, so AG = (2/3) × 9 = **6 cm** and GD = (1/3) × 9 = **3 cm**.'],
    ['ex', 'Worked example', 'G is the centroid of △ABC and BG = 8 cm, where BE is the median from B. Find BE.\n**Solution.** BG is 2/3 of the median BE, so BE = 8 × 3/2 = **12 cm**, and GE = 4 cm.'],
    ['mis', 'The 2 : 1 ratio is measured **from the vertex**: the longer part touches the vertex. Writing “vertex part : side part = 1 : 2” is a common slip. Also, the centroid is not the midpoint of a median.'],
    ['check', 'u4c1', 'G is the centroid of △ABC and AD is a median with GD = 5 cm. What is AD?', ['10 cm', '15 cm', '7.5 cm', '20 cm'], 1, 'GD is 1/3 of the median (the shorter part), so AD = 3 × 5 = 15 cm and AG = 10 cm.'],
    ['check', 'u4c2', 'Which tool from earlier in the chapter is used to show that the 2 : 1 division happens?', ['Midpoint Theorem', 'Theorem 3', 'Pythagoras theorem', 'Angle sum property of a pentagon'], 0, 'We bisect CM and BM and use the Midpoint Theorem in △ABC and △MBC.'],
    ['ref', 'practice-med', 'Practise centroid problems']
  ]
});

UNITS.push({
  id: 'u5', n: '12.3.3', title: 'Varignon’s theorem: midpoints of a quadrilateral', sub: 'Theorem 9: the Midpoint Theorem for quadrilaterals', time: 20, tags: ['var', 'mid'],
  goals: ['Discover that midpoints of the sides of any quadrilateral form a parallelogram', 'Prove it with the Midpoint Theorem', 'Connect the shape of PQRS to the diagonals of ABCD', 'Know the special cases (rhombus, rectangle, square, degenerate)'],
  blocks: [
    ['p', 'We started this section with the triangle formed by the midpoints of a triangle’s sides. What happens if we join the midpoints of the sides of a **quadrilateral**? Experiment. The new quadrilateral looks like a parallelogram!'],
    ['thm', 'Theorem 9 (Midpoint Theorem for Quadrilaterals / Varignon’s theorem)', 'The midpoints of the four sides of a quadrilateral are the vertices of a **parallelogram**, called the **Varignon parallelogram** of the original quadrilateral.'],
    ['fig', { w: 300, h: 200, pts: (() => { const A = [40, 130], B = [90, 25], C = [265, 70], D = [235, 180]; return { A, B, C, D, P: G.mid(A, B), Q: G.mid(B, C), R: G.mid(C, D), S: G.mid(D, A) }; })(), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['P', 'Q', 'a'], ['Q', 'R', 'a'], ['R', 'S', 'a'], ['S', 'P', 'a'], ['A', 'C', 'dash thin'], ['B', 'D', 'dash thin']], fill: [[['P', 'Q', 'R', 'S'], 'a']], lp: { P: [-10, -4], Q: [12, -6], R: [14, 6], S: [-2, 16] }, cap: 'PQRS is a parallelogram. Its sides are parallel to the diagonals AC and BD' }],
    ['p', '**Proof.** Let P, Q, R, S be the midpoints of AB, BC, CD, DA.'],
    ['list', ['In `△ABC`, P and Q are midpoints, so `PQ ∥ AC` (Midpoint Theorem).', 'In `△ADC`, S and R are midpoints, so `SR ∥ AC`. Therefore `PQ ∥ SR`.', 'In `△BCD`, Q and R are midpoints, so `QR ∥ BD`. In `△BAD`, P and S are midpoints, so `PS ∥ BD`. Therefore `QR ∥ PS`.', 'Both pairs of opposite sides of PQRS are parallel, so **PQRS is a parallelogram**.']],
    ['obs', 'The proof also shows `PQ = ½AC = SR` and `QR = ½BD = PS`. So **the sides of PQRS are half the diagonals of ABCD**, and **their directions are the directions of the diagonals**.'],
    ['h', 'What decides the shape of PQRS?'],
    ['table', ['If the diagonals of ABCD are…', 'then the Varignon parallelogram PQRS is a…', 'Reason'], [
      ['equal (AC = BD)', 'rhombus', 'PQ = ½AC and QR = ½BD are equal'],
      ['perpendicular (AC ⟂ BD)', 'rectangle', 'PQ ∥ AC and QR ∥ BD meet at 90°'],
      ['equal and perpendicular', 'square', 'both reasons together'],
      ['parallel to each other', 'degenerate (a segment)', 'PQ ∥ QR so the four points lie on a line']]],
    ['lab', 'varignon', 'Drag A, B, C, D. Use the presets to make PQRS a rhombus, rectangle or square.'],
    ['p', '**Is the theorem true for non-convex and self-intersecting quadrilaterals?** The proof used only the Midpoint Theorem in triangles ABC, ADC, BCD and BAD. It never used convexity. So yes, the theorem holds for non-convex and self-intersecting 4-gons too, even though the pictures look strange (End-of-chapter Exercise 13). The same reasoning even works when the four points are not in one plane (the textbook asks you to explore this in End-of-chapter Exercise 13).'],
    ['mis', 'Varignon’s theorem says the midpoints form a **parallelogram**, not a rectangle or rhombus. PQRS is a rectangle only when the diagonals of ABCD are perpendicular, and a rhombus only when they are equal. A square ABCD gives a square PQRS because its diagonals are both equal and perpendicular.'],
    ['why', 'Varignon’s theorem is the bridge to tiling. Method 2 of the tiling section places copies of any quadrilateral on the *grid* of its Varignon parallelograms. The Varignon parallelogram tiles the plane (the opening idea of the chapter), so it can be used as a scaffold.'],
    ['check', 'u5c1', 'The diagonals of a quadrilateral ABCD are 10 cm and 14 cm. The sides of its Varignon parallelogram are…', ['10 cm and 14 cm', '5 cm and 7 cm', '5 cm each', '24 cm'], 1, 'Each side of PQRS is half a diagonal of ABCD: PQ = SR = ½ × 10 = 5 cm and QR = PS = ½ × 14 = 7 cm.'],
    ['check', 'u5c2', 'ABCD has perpendicular diagonals of different lengths. Its Varignon parallelogram is a…', ['square', 'rhombus', 'rectangle', 'general parallelogram'], 2, 'Sides parallel to perpendicular diagonals meet at 90°, so PQRS is a rectangle. Unequal diagonals mean unequal sides, so it is not a square.'],
    ['check', 'u5c3', 'The diagonals of ABCD are equal. PQRS is always a…', ['rectangle', 'rhombus', 'square', 'trapezium'], 1, 'PQ = ½AC and QR = ½BD are equal, so all four sides of PQRS are equal: a rhombus.']
  ]
});

UNITS.push({
  id: 'u6', n: '12.4', title: 'Tiling the plane with any 4-gon', sub: 'Answering the chapter’s opening question', time: 30, tags: ['til'],
  goals: ['Explain why 360° around a vertex is the key', 'Describe Method 1 (half-turns about edge midpoints) precisely', 'Describe Method 2 (placing copies on the Varignon grid)', 'Explain why a regular pentagon cannot tile the plane', 'Tile with a non-convex DART'],
  blocks: [
    ['p', 'There are many ways to tile the plane with one shape or several shapes: ancient mosaics, M.C. Escher’s artwork, a honeycomb, decorative patterns. We saw that any parallelogram tiles the plane. We now show that **any 4-gon does**. (The book focuses on experimental checking and invites you to prove the methods yourself.)'],
    ['think', 'In any tiling, consider a vertex where tiles meet. What must the angles around that vertex add up to? How could four copies of a quadrilateral SOME be arranged around a point?', 'The angles around a point total `360°`. The four angles of the quadrilateral also add up to `360°`. So take four copies and fit them around a common point so that **each of the four angles is used once**. There are several ways to arrange them. One of them continues into a full tiling.'],
    ['h', 'Method 1: half-turns about the midpoints of the sides'],
    ['p', 'Start with a quadrilateral SOME. Rotate a copy by `180°` about the **midpoint of the side OM**. The rotated copy fits exactly against the original along OM. Now do the same at **every side of every copy** you add. Each step places four new copies around a copy. The result is a tiling.'],
    ['list', ['The second ring of copies fits perfectly because each new copy can be obtained by rotating **any one of its neighbours**, and both ways give the same result.', 'Around each vertex, the four angles of the quadrilateral appear once each, so they fill `360°`.', 'The copies form two orientations (original and half-turned), arranged on a **lattice**: translating by the diagonal vectors AC and BD maps the pattern to itself.']],
    ['lab', 'tiling', 'Choose “Method 1”. Drag the quadrilateral’s vertices. Check the gap and overlap readouts.'],
    ['h', 'Method 2: use the grid of Varignon parallelograms'],
    ['p', 'Imagine drawing the Varignon parallelogram in every copy of SOME in the tiling. They line up as a **grid**, the same parallelogram tiling we saw at the start of the chapter. So reverse the thinking: draw the parallelogram grid first, then place copies of SOME so that each copy’s Varignon parallelogram sits on a grid cell. Copies placed this way meet exactly at their vertices, and the gaps between them are themselves congruent copies of SOME, which you fill in.'],
    ['mis', 'Only about **half** of the plane is covered by the Varignon cells of the copies in the tiling (each cell is half the area of its quadrilateral). That is why Method 2 places copies on alternate cells, and the remaining gaps are exactly more copies. In the lab, Method 2 shows the Varignon grid as a dashed overlay on the Method 1 tiling.'],
    ['h', 'What about a non-convex quadrilateral?'],
    ['p', 'Exercise 12.4 Q2 asks you to tile with a non-convex DART. **Both methods work**, because Method 1 only rotates about midpoints of sides and Method 2 uses Theorem 9 (true for non-convex 4-gons too). Try it in the lab by dragging a vertex inside the triangle formed by the other three.'],
    ['h', 'A shape that does not work: the regular pentagon'],
    ['p', 'Exercise 12.4 Q1: why can a regular pentagon not tile the plane? Each interior angle is `108°`. Around a vertex the angles must add up to `360°`, but `3 × 108° = 324°` leaves a gap of `36°`, and `4 × 108° = 432°` overshoots. No whole number of `108°` angles gives `360°`, so there is always a gap or an overlap. (Irregular pentagons can tile, and the most recent method was found in 2015.)'],
    ['h', 'Beyond periodic tilings'],
    ['p', 'Some sets of shapes tile the plane only **aperiodically**: the pattern never exactly repeats. Aperiodic tilings helped describe the atomic arrangements of quasicrystals, discovered by Dan Shechtman (Chemistry Nobel Prize, 2011). In 2023 four mathematicians (Smith, Myers, Kaplan and Goodman-Strauss) found the “hat”, the first single shape that tiles only aperiodically.'],
    ['ex', 'Tiling with a triangle (End-of-chapter Q1)', 'Take any △ABC. Rotate a copy by 180° about the midpoint of BC. The triangle and its copy together form a **parallelogram** (opposite sides equal by congruence, Theorem 2). A parallelogram tiles the plane, so the triangle tiles the plane too. The Tiling Lab has a “Triangle” mode.'],
    ['check', 'u6c1', 'Method 1 rotates a copy of the quadrilateral by…', ['90° about a vertex', '180° about the midpoint of a side', '180° about a vertex', '360° about the centre'], 1, 'A half-turn about the midpoint of a side sends that side to itself (swapping its endpoints), so the copy fits exactly against the original.'],
    ['check', 'u6c2', 'Why can a regular pentagon not tile the plane?', ['Its angles (108°) cannot add up to exactly 360° around a point', 'It has an odd number of sides', 'It is not convex', 'Its sides are too long'], 0, 'No whole number of 108° angles makes 360°.'],
    ['check', 'u6c3', 'Which statement about tiling with quadrilaterals is true?', ['Only rectangles tile the plane', 'Only convex quadrilaterals tile the plane', 'Every quadrilateral, even non-convex, tiles the plane', 'Only parallelograms tile the plane'], 2, 'Both methods work for any 4-gon, including a non-convex DART.']
  ]
});

UNITS.push({
  id: 'u7', n: '12.5', title: 'Chapter summary and connections', sub: 'The whole chapter on one page', time: 10, tags: ['def', 'par', 'conv', 'mid', 'med', 'var', 'til'],
  goals: ['Recall every result in the chapter', 'See how the theorems depend on each other'],
  blocks: [
    ['list', [
      '**Quadrilateral.** For four distinct points A, B, C, D in a plane with no three collinear, quadrilateral ABCD is the set of points on the segments AB, BC, CD, DA, provided every point other than A, B, C, D lies on exactly one of these segments.',
      'A quadrilateral is **convex** when all internal angles are less than `180°`, equivalently when its diagonals intersect.',
      'These converses are true: opposite sides equal ⇒ parallelogram; opposite angles equal ⇒ parallelogram; diagonals bisect each other ⇒ parallelogram; one pair of opposite sides equal and parallel ⇒ parallelogram.',
      '**Midpoint Theorem.** The segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length.',
      '**Converse.** The line through the midpoint of one side parallel to a second side bisects the third side.',
      '**Centroid.** The medians are concurrent at the centroid, which divides each median 2 : 1.',
      '**Varignon.** The midpoints of the sides of any 4-gon form a parallelogram.',
      '**Tiling.** The plane can be tiled with any given 4-gon.']],
    ['ref', 'theorems', 'See the theorem relationship map'],
    ['ref', 'revise', 'Go to revision: flashcards and one-page sheets']
  ]
});
