'use strict';
/* Learning units. Block types: p h def thm obs mis why ex fig figs list think check lab ref */
const UNITS = [];
const T = (...a) => a; // tiny alias for readability
const mini = (pts, o) => Object.assign({ w: 150, h: 110, pts }, o || {});
const poly = n => n.map((_, i) => [n[i], n[(i + 1) % n.length]]);

UNITS.push({
  id: 'u0', n: '12.0', title: 'Starting point: tiling the floor', sub: 'Why quadrilaterals matter, and the question this chapter answers', time: 8, tags: ['til', 'def'],
  goals: ['See why a tiling question starts the chapter', 'Understand how a rectangle grid turns into a parallelogram grid', 'Know the plan of the chapter'],
  blocks: [
    ['p', 'A quadrilateral is also called a **4-gon**. You meet them everywhere: floors made of square tiles, window panes, kite frames, football pitches. When a floor is covered with square tiles we say the plane has been **tiled** by squares.'],
    ['think', 'Can we use *any* given quadrilateral to tile the plane? If not, which ones can be used and which cannot?', 'Tiling means covering the plane with copies of the shape (or shapes) with **no gaps and no overlaps**. Rectangles are easy. An irregular quadrilateral looks hard, but the chapter ends by showing that **every** quadrilateral tiles the plane. The reason is built from parallelograms, midpoints and the Varignon parallelogram.'],
    ['h', 'From a rectangle grid to a parallelogram grid'],
    ['p', 'Imagine a rectangular grid made from two sets of long sticks, one horizontal and one vertical, pinned together at each crossing so that every pin can rotate. Hold the bottom stick fixed and push the vertical sticks sideways. Each set of sticks stays parallel to itself, but the angle between the two sets is no longer `90°`.'],
    ['figs', [
      { w: 190, h: 150, pts: { a: [20, 20], b: [80, 20], c: [140, 20], d: [20, 70], e: [80, 70], f: [140, 70], g: [20, 120], h: [80, 120], i: [140, 120] }, hide: ['a','b','c','d','e','f','g','h','i'], segs: [['a', 'c', ''], ['d', 'f', ''], ['g', 'i', ''], ['a', 'g', ''], ['b', 'h', ''], ['c', 'i', ''] ], cap: 'Rectangular grid' },
      { w: 190, h: 150, pts: { a: [50, 20], b: [110, 20], c: [170, 20], d: [30, 70], e: [90, 70], f: [150, 70], g: [10, 120], h: [70, 120], i: [130, 120] }, hide: ['a','b','c','d','e','f','g','h','i'], segs: [['a', 'c', ''], ['d', 'f', ''], ['g', 'i', ''], ['a', 'g', ''], ['b', 'h', ''], ['c', 'i', ''] ], cap: 'Pushed sideways: parallelogram grid' }]],
    ['obs', 'The squares became parallelograms, and there are still no gaps or overlaps. So **the plane can be tiled by copies of any fixed parallelogram.**'],
    ['h', 'What this chapter does'],
    ['list', ['Gives a precise **definition of a quadrilateral** (and explains convex, non-convex and self-intersecting 4-gons).', 'Studies **parallelograms**: their properties and four tests that recognise them (Theorems 1 to 5).', 'Uses parallelograms to prove the **Midpoint Theorem** (6), its converse (7), the **Centroid Theorem** (8) and **Varignon’s theorem** (9).', 'Finally shows how **any** 4-gon tiles the plane.']],
    ['lab', 'tiling', 'Preview the finish line: try the Tiling Lab now, or return to it at the end of the chapter.'],
    ['check', 'u0c1', 'In a tiling of the plane, what must be true at every point where several tiles meet?', ['The angles of the tiles around that point add up to 360°', 'The angles add up to 180°', 'There must be exactly four tiles', 'The tiles must all be congruent squares'], 0, 'The tiles fit around the point with no gaps and no overlaps, so the angles around the point fill a full turn, 360°.']
  ]
});

UNITS.push({
  id: 'u1', n: '12.1', title: 'What exactly is a quadrilateral?', sub: 'Definition 1, terminology, convex and non-convex', time: 18, tags: ['def'],
  goals: ['State Definition 1 and test examples against it', 'Use the terms vertex, side, diagonal, adjacent, opposite', 'Distinguish convex, non-convex and self-intersecting 4-gons', 'Name a quadrilateral correctly'],
  blocks: [
    ['p', 'Informally a quadrilateral is “a figure with four straight sides”. But some four-sided pictures behave badly, so we need a careful definition. First recall triangles: ∆ABC is made of the points on segments AB, BC, CA, **provided A, B, C are not collinear**. If they are collinear we only get a line segment.'],
    ['figs', [
      mini({ A: [20, 80], B: [75, 80], C: [130, 80] }, { cap: 'A, B, C collinear: not a triangle' }),
      mini({ A: [75, 15], B: [20, 90], C: [130, 90] }, { cap: 'Non-collinear: a triangle' })]],
    ['h', 'Why the definition needs three conditions'],
    ['p', 'Take four distinct points A, B, C, D and draw segments AB, BC, CD, DA. Three things can go wrong:'],
    ['figs', [
      mini({ A: [20, 30], B: [60, 80], C: [130, 80], D: [130, 80] }, { hide: ['D'], segs: poly(['A', 'B', 'C']), cap: 'Collinear vertices: a triangle or overlapping sides' }),
      mini({ A: [20, 25], B: [125, 90], C: [125, 25], D: [20, 90] }, { segs: poly(['A', 'B', 'C', 'D']), cap: 'Self-intersecting (CUTS)' }),
      mini({ A: [75, 55], B: [20, 20], C: [75, 100], D: [130, 20] }, { segs: poly(['A', 'B', 'C', 'D']), cap: 'Non-convex (DART)' })]],
    ['list', ['**Collinear vertices.** If three vertices are collinear, two adjacent sides lie along one line, giving a triangle or sides that overlap. So **no three vertices may be collinear**.', '**Non-planar.** All four vertices must lie in the same plane. Four-sided figures that do not are *non-planar quadrilaterals* (like BENT in the book). We study only planar ones, except in a few exercises.', '**Self-intersecting.** Two sides can cross each other (CUTS). Ordinarily this is not called a quadrilateral. If we include it, we call it a *self-intersecting quadrilateral*. To rule it out we require that every point of the figure other than the vertices lies on **exactly one** side.']],
    ['def', 'Definition 1 (Quadrilateral)', 'Let A, B, C, D be four distinct points in a plane. The points on the four segments AB, BC, CD, DA form the **quadrilateral ABCD** if every such point other than A, B, C, D lies on **exactly one** of the four segments.'],
    ['mis', 'A figure that merely “looks like” four sides is not automatically a quadrilateral. A bow-tie (two sides cross) breaks the “exactly one segment” rule at the crossing point. Unless a question says otherwise, “quadrilateral” always means **planar and non-self-intersecting**.'],
    ['h', 'Vocabulary'],
    ['list', ['**Vertices:** A, B, C, D.', '**Sides (edges):** AB, BC, CD, DA.', '**Diagonals:** AC and BD (they join vertices that are not adjacent).', '**Adjacent vertices:** the two ends of a side. **Adjacent sides:** two sides sharing an endpoint. **Adjacent angles:** internal angles at adjacent vertices.', '**Opposite sides:** two sides with no common endpoint (AB and CD; BC and DA). **Opposite angles:** angles at vertices that are not adjacent (∠A and ∠C; ∠B and ∠D).']],
    ['fig', { w: 300, h: 190, pts: SH.quad(), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash'], ['B', 'D', 'a dash']], text: [[150, 100, 'diagonals', 'a']], cap: 'Quadrilateral ABCD with diagonals AC and BD' }],
    ['p', 'The same quadrilateral can be named `ABCD`, `BCDA`, `CDAB`, `DABC`, `DCBA`, `ADCB`, `BADC` or `CBAD`, and **no other order**. You must trace the vertices around the boundary, either direction, from any starting point. (`ACBD` would be a different, self-intersecting figure.)'],
    ['check', 'u1c1', 'Which of these is NOT a valid name for the quadrilateral ABCD?', ['CDAB', 'DCBA', 'ACBD', 'BADC'], 2, 'You must go around the boundary. ACBD jumps across the figure (A to C is a diagonal), so it names a different figure.'],
    ['h', 'Convex and non-convex quadrilaterals'],
    ['p', 'A quadrilateral like DART has a “dent”, as if a bite were taken out of a triangle. At the dent vertex the internal angle is **more than 180°**. We call such a quadrilateral **non-convex**.'],
    ['def', 'Convex quadrilateral', 'A quadrilateral is **convex** when **all** its internal angles are less than `180°`. Equivalent test: its **diagonals intersect**. In a non-convex quadrilateral the diagonals do not meet (the segments themselves miss each other).'],
    ['figs', [
      { w: 220, h: 150, pts: { A: [30, 125], B: [195, 120], C: [180, 25], D: [50, 40] }, segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash'], ['B', 'D', 'a dash']], cap: 'Convex: diagonals cross' },
      { w: 220, h: 150, pts: { A: [20, 125], B: [200, 125], C: [110, 20], D: [110, 85] }, segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash'], ['B', 'D', 'a dash']], lp: { D: [0, 20], C: [0, -8] }, cap: 'Non-convex: ∠D > 180°, diagonals miss' }]],
    ['p', 'The interior angle at a vertex needs a careful definition in the non-convex case. That is Exercise 12.1 Q2 (hint: use the opposite vertex). The Explorer lab below measures **interior** angles correctly, including reflex ones.'],
    ['lab', 'explorer', 'Drag the four vertices. Watch the classification and the sum of interior angles.'],
    ['why', '**Why care about odd 4-gons?** Four-bar linkages in machines move through convex, non-convex and even self-intersecting positions. Engineers must account for all of them.'],
    ['check', 'u1c2', 'In quadrilateral ABCD the interior angle at D is 210°. The quadrilateral is…', ['convex', 'non-convex', 'self-intersecting', 'impossible'], 1, 'A convex quadrilateral needs every interior angle below 180°. An interior angle above 180° is a dent, so the quadrilateral is non-convex. (The other angles must then add up to 150°.)'],
    ['check', 'u1c3', 'The diagonals of a quadrilateral do not intersect. Which one can it be?', ['A convex quadrilateral', 'A non-convex quadrilateral', 'A parallelogram', 'A rectangle'], 1, 'Convex quadrilaterals have diagonals that cross. Parallelograms and rectangles are convex. Only a non-convex one has non-intersecting diagonals.']
  ]
});

UNITS.push({
  id: 'u2', n: '12.2', title: 'Parallelograms: properties and tests', sub: 'Theorem 1 and its converses, Theorems 2 to 5', time: 35, tags: ['par', 'conv'],
  goals: ['State and prove the three properties of a parallelogram (Theorem 1)', 'State the three converses and the equal-parallel-sides test', 'Prove each converse by “retracing the proof backwards”', 'Choose the right test for a given situation'],
  blocks: [
    ['p', 'A **parallelogram** is a quadrilateral whose opposite sides are parallel. Rhombuses, rectangles and squares are all special parallelograms. To test whether a given quadrilateral is a parallelogram, must we check that both pairs of opposite sides are parallel? Perhaps there are shorter tests. We begin with what we already know.'],
    ['thm', 'Theorem 1 (properties of a parallelogram)', '(a) The opposite sides of a parallelogram are equal.\n(b) The opposite angles of a parallelogram are equal.\n(c) The diagonals of a parallelogram bisect each other.'],
    ['fig', { w: 300, h: 190, pts: Object.assign(SH.par(), { E: [155, 100] }), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash'], ['B', 'D', 'a dash']], ticks: [['A', 'B', 1], ['D', 'C', 1], ['A', 'D', 2], ['B', 'C', 2]], par: [['A', 'B', 1], ['D', 'C', 1], ['A', 'D', 2], ['B', 'C', 2]], lp: { E: [10, 16] }, cap: 'Equal sides carry matching tick marks; parallel sides carry matching arrows' }],
    ['ref', 'thm-t1', 'Read the full proofs of Theorem 1 on the theorem page'],
    ['h', 'Reading a proof: the key ideas'],
    ['list', ['**(a)** Draw diagonal AC. It is a transversal for AB ∥ DC and for AD ∥ BC, so alternate angles are equal. Then `△ACD ≅ △CAB` by ASA, giving AB = DC and AD = BC.', '**(b)** Co-interior angles on the same side of a transversal add up to `180°`: so `∠A + ∠B = 180°`, `∠B + ∠C = 180°` and so on. Algebra gives `∠A = ∠C` and `∠B = ∠D`.', '**(c)** Let the diagonals meet at E. By (a) and alternate angles, `△AED ≅ △CEB` (ASA or AAS), so EA = EC and EB = ED.']],
    ['h', 'Converses: which ones are true?'],
    ['p', 'To investigate a converse we first write the statement in “If … then …” form, then swap the “if” and “then” parts.'],
    ['list', ['**(a)** If a quadrilateral is a parallelogram, then its opposite sides are equal. **Converse:** if the opposite sides of a quadrilateral are equal, then it is a parallelogram.', '**(b)** If a quadrilateral is a parallelogram, then its opposite angles are equal. **Converse:** if the opposite angles are equal, then it is a parallelogram.', '**(c)** If a quadrilateral is a parallelogram, then its diagonals bisect each other. **Converse:** if the diagonals bisect each other, then it is a parallelogram.']],
    ['p', 'Experiment first. Use the Identification Lab to try to build a quadrilateral that satisfies a condition but is **not** a parallelogram.'],
    ['lab', 'identify', 'Try each preset, then drag the points. Which conditions force a parallelogram?'],
    ['obs', 'All three converse statements are **true**. A converse is not automatically true (for example, “if x = y then x² = y²” does not reverse, because x and y may have opposite signs), so each one needs a proof. When it works, **running the original proof backwards** is a good strategy, but every step must be justified in the new direction.'],
    ['thm', 'Theorem 2 (converse of (a))', 'If the opposite sides of a quadrilateral are equal in length, then it is a parallelogram.'],
    ['p', '**Idea:** join AC. `△ACD ≅ △CAB` by **SSS**, so corresponding angles are equal. The alternate angles with transversal AC give AB ∥ DC and AD ∥ BC. Notice that both this proof and the proof of (a) use the same congruence `△ACD ≅ △CAB`, but they prove it by different tests (SSS here, ASA there) and draw different conclusions.'],
    ['mis', 'Theorem 2 is about an ordinary (non-self-intersecting) quadrilateral. A *self-intersecting* 4-gon can have both pairs of opposite sides equal and still not be a parallelogram (an “anti-parallelogram”). The Identification Lab has a preset that shows this.'],
    ['thm', 'Theorem 3 (converse of (b))', 'If the opposite angles of a quadrilateral are equal, then it is a parallelogram.'],
    ['p', '**Idea:** the angle sum is `360°`, so `360° = ∠A + ∠B + ∠C + ∠D = 2(∠A + ∠B) = 2(∠B + ∠C)`. Hence `∠A + ∠B = ∠B + ∠C = 180°`. Co-interior angles supplementary gives BC ∥ AD (transversal AB) and AB ∥ DC (transversal BC).'],
    ['think', 'The angles add to 360°. If opposite angles are equal, what can we say about adjacent angles? Complete: “If each pair of adjacent angles in a quadrilateral ABCD …, then ABCD is a parallelogram.”', 'Equal opposite angles make each pair of adjacent angles **supplementary** (add to `180°`). Conversely, if every pair of adjacent angles is supplementary, then opposite angles are equal and ABCD is a parallelogram. So Theorem 3 can be restated: “If each pair of adjacent angles is supplementary, then ABCD is a parallelogram.”'],
    ['thm', 'Theorem 4 (converse of (c))', 'A quadrilateral whose diagonals bisect each other is a parallelogram.'],
    ['p', '**Idea:** let the diagonals meet at E with EA = EC and EB = ED. Vertically opposite angles at E are equal, so `△AED ≅ △CEB` by **SAS**. Then `∠DAE = ∠ECB`, alternate angles with transversal AC give AD ∥ BC. Likewise `△EAB ≅ △ECD` gives AB ∥ DC.'],
    ['thm', 'Theorem 5 (equal and parallel sides test)', 'A quadrilateral with **one pair** of opposite sides that are **equal and parallel** is a parallelogram.'],
    ['p', '**Idea:** suppose AB ∥ DC and AB = DC. The diagonals must intersect (because AB ∥ DC forces the quadrilateral to be convex, Exercise 12.1 Q3). Let them meet at E. Then `△EAB ≅ △ECD` by ASA, so the diagonals bisect each other, and Theorem 4 finishes the proof.'],
    ['h', 'Summary of the tests'],
    ['list', ['Both pairs of opposite sides **parallel** (definition)', 'Both pairs of opposite sides **equal** (Theorem 2)', 'Both pairs of opposite angles **equal** (Theorem 3)', 'Diagonals **bisect each other** (Theorem 4)', 'One pair of opposite sides **equal and parallel** (Theorem 5)']],
    ['mis', '“One pair of opposite sides parallel” alone gives only a **trapezium**. “One pair of opposite sides equal” alone is not enough either (an isosceles trapezium has equal legs). The word *and* in Theorem 5 matters: the same pair must be both equal and parallel.'],
    ['h', 'Special parallelograms'],
    ['table', ['Shape', 'Extra condition on a parallelogram', 'Extra property'], [
      ['Rectangle', 'One angle is 90°', 'All angles 90°; diagonals equal'],
      ['Rhombus', 'Two adjacent sides equal', 'All sides equal; diagonals perpendicular and bisect the angles'],
      ['Square', 'Rectangle and rhombus together', 'All sides equal, all angles 90°, diagonals equal and perpendicular']]],
    ['check', 'u2c1', 'In quadrilateral ABCD, AB = CD = 6 cm and AB ∥ CD. What can we conclude?', ['ABCD is a parallelogram', 'ABCD is a rhombus', 'ABCD is a trapezium only', 'Nothing'], 0, 'One pair of opposite sides is equal and parallel, so Theorem 5 says ABCD is a parallelogram.'],
    ['check', 'u2c2', 'The diagonals of a quadrilateral PQRS meet at O with PO = OR and QO = OS. PQRS is a…', ['parallelogram', 'rectangle', 'rhombus', 'kite'], 0, 'Diagonals bisecting each other is exactly Theorem 4, so PQRS is a parallelogram. More (rectangle, rhombus) needs extra information about angles or sides.'],
    ['check', 'u2c3', 'Which statement is true for every quadrilateral whose diagonals are equal?', ['It is a rectangle', 'It is a parallelogram', 'It could be an isosceles trapezium', 'It is a square'], 2, 'Equal diagonals do not force a parallelogram. An isosceles trapezium has equal diagonals but is not a parallelogram. The converse needs “and the diagonals bisect each other”. (See Exercise 12.2 Q3.)']
  ]
});

UNITS.push({
  id: 'u3', n: '12.3.1', title: 'The Midpoint Theorem and its converse', sub: 'Theorems 6 and 7: the first big application of parallelograms', time: 30, tags: ['mid'],
  goals: ['Discover the four-triangle pattern from the midpoints of a triangle', 'Prove the Midpoint Theorem using a parallelogram', 'State and prove its converse (Theorem 7)', 'Apply both in numerical and proof questions'],
  blocks: [
    ['p', 'Parallelograms are also a **tool inside geometry**. We use them to prove an important fact about every triangle. First, discover it.'],
    ['p', '**Activity.** Cut out two copies of the same triangle. On one, mark the midpoint of each side (fold two vertices together to find it). Join the three midpoints and cut along those lines to get four small triangles. Compare them with each other and with the intact copy.'],
    ['fig', { w: 300, h: 190, pts: Object.assign(SH.tri(), { P: G.mid([150, 22], [30, 165]), Q: G.mid([150, 22], [270, 165]), R: G.mid([30, 165], [270, 165]) }), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'A', ''], ['P', 'Q', 'a'], ['Q', 'R', 'a'], ['R', 'P', 'a']], lp: { P: [-12, 0], Q: [12, 0], R: [0, 18] }, cap: 'The midpoints divide the triangle into four triangles that look congruent' }],
    ['obs', 'The four small triangles appear **congruent to each other**, and each is a half-size copy of the original. But no congruence test applies directly because too many quantities are unknown. So break the problem into smaller steps: look at **one** new segment, say PQ. It appears to be **parallel to the third side and half as long**.'],
    ['thm', 'Theorem 6 (Midpoint Theorem)', 'The segment joining the midpoints of two sides of a triangle is **parallel to the third side** and **half its length**.'],
    ['fig', { w: 300, h: 200, pts: (() => { const A = [150, 20], B = [40, 170], C = [270, 170], P = G.mid(A, B), Q = G.mid(A, C), R = [Q[0] + (Q[0] - P[0]), Q[1] + (Q[1] - P[1])]; return { A, B, C, P, Q, R }; })(), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'A', ''], ['P', 'R', 'a'], ['C', 'R', 'c dash']], fill: [[['A', 'P', 'Q'], 'a'], [['C', 'R', 'Q'], 'c']], lp: { P: [-12, 2], Q: [-2, -9], R: [14, 0], A: [0, -8] }, cap: 'Proof construction: extend PQ to R with CR ∥ BA. Then ∆APQ ≅ ∆CRQ' }],
    ['p', '**The key idea (an auxiliary construction).** Draw the line `l` through C parallel to BA, and let it meet the line PQ at R. In `△APQ` and `△CRQ`: AQ = CQ (Q is a midpoint); `∠AQP = ∠CQR` (vertically opposite angles); `∠APQ = ∠CRQ` (alternate angles, AP ∥ RC). So `△APQ ≅ △CRQ` by AAS. Therefore `CR = AP = BP` and `PQ = QR`. Now BP and CR are **equal and parallel**, so by Theorem 5, **BCRP is a parallelogram**. Hence PR ∥ BC, so PQ ∥ BC, and `PQ = ½PR = ½BC`.'],
    ['why', 'The line through C “came out of nowhere”. That is typical of auxiliary constructions: they are learned with experience, so do not be discouraged. Notice how the **parallelogram test (Theorem 5) did the real work**. End-of-chapter Exercise 15 gives another proof, extending PQ by its own length.'],
    ['lab', 'midpoint', 'Drag A, B, C. Turn on the proof construction to see R and the parallelogram BCRP.'],
    ['ex', 'Worked example', 'In △ABC, D, E, F are the midpoints of BC, CA, AB. If AB = 12 cm, BC = 14 cm and CA = 10 cm, find the perimeter of △DEF.\n**Solution.** By the Midpoint Theorem, DE = ½AB = 6 cm, EF = ½BC = 7 cm, FD = ½CA = 5 cm. Perimeter of △DEF = 6 + 7 + 5 = **18 cm**, which is half the perimeter of △ABC (36 cm).'],
    ['check', 'u3c1', 'In △ABC, P and Q are midpoints of AB and AC and BC = 18 cm. PQ equals…', ['6 cm', '9 cm', '18 cm', '36 cm'], 1, 'PQ = ½ BC = 9 cm by the Midpoint Theorem.'],
    ['h', 'Reversing the theorem'],
    ['think', 'Read the statement again. Natural questions: (1) a segment PQ (P on AB, Q on AC) that is parallel to the third side and has half its length; (2) a line through the midpoint of one side parallel to another side. What can we say?', 'For (2) the line seems to **bisect the remaining side**. That is Theorem 7. For (1), the segment’s endpoints must be the midpoints (Exercise 22 in the end-of-chapter exercises gives the full discussion).'],
    ['thm', 'Theorem 7 (Converse of the Midpoint Theorem)', 'The line drawn through the midpoint of one side of a triangle and **parallel to another side** bisects the third side. (And the resulting segment is half the length of the parallel side.)'],
    ['p', '**Proof by running the proof backwards.** P is the midpoint of AB and the line through P parallel to BC meets AC at Q. Draw the line through C parallel to BA, meeting line PQ at R. Now BCRP has BP ∥ CR and PR ∥ BC, so it is a parallelogram, and `CR = BP = PA`. With the vertical angles at Q and the alternate angles, `△APQ ≅ △CRQ`. So AQ = QC (Q is the midpoint of AC) and PQ = QR, giving `PQ = ½BC`.'],
    ['p', '**A second proof.** Ignore the line through P for a moment, and let M be the midpoint of AC. By the Midpoint Theorem PM ∥ BC. But there is only **one line through P parallel to BC**, so line PM = line PQ. Both meet AC in the same point, so M = Q. It may look like cheating to prove a converse with the theorem itself, but the new ingredient is the **uniqueness of the parallel line**.'],
    ['mis', 'The converse says the line must pass through a **midpoint** and be **parallel**. If P is not a midpoint, a line through P parallel to BC does *not* bisect AC. In Grade 10 you will see what it does instead (the Basic Proportionality Theorem).'],
    ['check', 'u3c2', 'In △ABC, P is the midpoint of AB. A line through P parallel to BC meets AC at Q. If AC = 14 cm, then AQ is…', ['5 cm', '7 cm', '10 cm', '14 cm'], 1, 'By Theorem 7, Q is the midpoint of AC, so AQ = 7 cm.'],
    ['ex', 'Worked example (Exercise 12.3 Q2)', 'In △ABC, M and N are midpoints of AB and AC. D is any point on BC. Show that MN bisects AD.\n**Solution.** Let AD meet MN at X. In △ABD, M is the midpoint of AB and MX ∥ BD (since MN ∥ BC). By Theorem 7, X is the midpoint of AD. So MN bisects AD.']
  ]
});
