'use strict';
/* Question bank. t: mcq tf num fill match order multi reason. d: 1 easy .. 4 advanced. top: topic. m: marks. h: hint ladder. e: explanation. */
const TOPICS = { def: 'Quadrilaterals and types', par: 'Parallelogram properties', conv: 'Converses and tests', mid: 'Midpoint Theorem', med: 'Medians and centroid', var: 'Varignon parallelogram', til: 'Tiling the plane' };
const DLEV = { 1: 'Foundation', 2: 'Standard', 3: 'Higher order', 4: 'Advanced' };
const TOPIC_HINTS = {
  def: ['Draw the figure and mark every vertex, side and angle.', 'Recall: interior angles of a simple quadrilateral add up to 360°, and a convex one has all angles below 180°.'],
  par: ['Mark which sides are parallel and which angles are alternate or co-interior.', 'Use Theorem 1: opposite sides equal, opposite angles equal, diagonals bisect each other, adjacent angles add up to 180°.'],
  conv: ['Ask: which pair of facts do I know, and which test (Theorems 2 to 5) uses exactly those?', 'The tests: both pairs of opposite sides equal, both pairs of opposite angles equal, diagonals bisect each other, or one pair equal and parallel.'],
  mid: ['Look for midpoints of two sides of a triangle. What joins them?', 'Midpoint Theorem: the segment is parallel to the third side and half its length. Converse: a line through a midpoint, parallel to a side, bisects the other side.'],
  med: ['A median joins a vertex to the midpoint of the opposite side. Where do the medians meet?', 'The centroid divides each median in the ratio 2 : 1, the longer part touching the vertex.'],
  var: ['Draw the diagonals AC and BD. The Varignon sides are parallel to them.', 'PQ = SR = ½AC and QR = PS = ½BD. Equal diagonals give a rhombus; perpendicular diagonals give a rectangle.'],
  til: ['Think about the angles around one point in the tiling.', 'Angles around a point add up to 360°. Method 1 uses half-turns about the midpoints of the sides.']
};
const QB = []; let _qn = 0;
function Q(o) { o.id = o.id || 'q' + (++_qn); o.src = o.src || 'practice'; if (!o.m) o.m = ({ mcq: 1, tf: 1, fill: 1, num: o.d >= 2 ? 2 : 1, match: 2, order: 3, multi: 3, reason: 3 })[o.t] || 1; QB.push(o); return o; }
const mc = (top, d, q, o, a, e, h, x) => Q(Object.assign({ t: 'mcq', top, d, q, o, a, e, h }, x || {}));
const tf = (top, d, q, a, e, h, x) => Q(Object.assign({ t: 'tf', top, d, q, a, e, h }, x || {}));
const nm = (top, d, q, a, e, h, x) => Q(Object.assign({ t: 'num', top, d, q, a, e, h }, x || {}));
const rs = (top, d, m, q, key, model, h, x) => Q(Object.assign({ t: 'reason', top, d, m, q, key, model, h }, x || {}));
const AR = ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true but R is false', 'A is false but R is true'];
const ar = (top, d, A, R, a, e, h, x) => Q(Object.assign({ t: 'mcq', top, d, q: 'Assertion (A): ' + A + '\nReason (R): ' + R, o: AR, a, e, h, ar: 1 }, x || {}));
const figQ = (spec) => spec;

/* ---------- definitions ---------- */
nm('def', 1, 'How many diagonals does a quadrilateral have?', 2, 'A 4-gon has two diagonals, AC and BD (they join non-adjacent vertices).');
mc('def', 1, 'Which segment is a diagonal of quadrilateral ABCD?', ['AB', 'BC', 'AC', 'DA'], 2, 'A diagonal joins two vertices that are not adjacent. A and C are not adjacent.');
tf('def', 1, 'In a convex quadrilateral every interior angle is less than 180°.', true, 'That is the definition of a convex quadrilateral.');
nm('def', 1, 'In quadrilateral ABCD, ∠A = 80°, ∠B = 100° and ∠C = 90°. Find ∠D (in degrees).', 90, 'The interior angles add up to 360°: ∠D = 360° − (80° + 100° + 90°) = 90°.', ['The angles of a quadrilateral add up to…']);
mc('def', 2, 'Which of these is NOT a valid name for quadrilateral ABCD?', ['CDAB', 'BADC', 'CBAD', 'ACBD'], 3, 'A valid name traces the boundary in order: ACBD jumps along the diagonal AC, so it names a different (self-intersecting) figure.', null);
tf('def', 2, 'The figure CUTS, whose sides AB and CD cross each other, is an ordinary quadrilateral.', false, 'Points where the sides cross lie on two sides, so Definition 1 fails. It is a self-intersecting quadrilateral.');
nm('def', 2, 'A non-convex quadrilateral has an interior angle of 200°. What do the other three interior angles add up to (in degrees)?', 160, 'The four angles add up to 360°, so the other three add up to 360° − 200° = 160°.', ['The sum of the interior angles is still 360° for a non-convex quadrilateral.']);
mc('def', 2, 'The diagonals of a quadrilateral do not intersect. The quadrilateral is…', ['convex', 'non-convex', 'a parallelogram', 'a rectangle'], 1, 'Convex quadrilaterals have intersecting diagonals. So it must be non-convex.');
tf('def', 2, 'If one interior angle of a quadrilateral is greater than 180°, the quadrilateral is non-convex.', true, 'Convex means all angles are below 180°, so one reflex angle makes it non-convex.');
mc('def', 2, 'Why must a quadrilateral have no three collinear vertices?', ['Otherwise two adjacent sides lie along one line, giving a triangle or overlapping sides', 'Otherwise the diagonals would be parallel', 'Otherwise the angles would not add up to 360°', 'Otherwise the figure would be non-planar'], 0, 'With three collinear vertices, two adjacent sides lie on the same line, as in NOPE and SILY.');
Q({ t: 'match', top: 'def', d: 2, q: 'Match each description with the correct term.', pairs: [['All interior angles are less than 180°', 'Convex'], ['One interior angle is greater than 180°', 'Non-convex'], ['Two sides cross each other', 'Self-intersecting'], ['Vertices not all in one plane', 'Non-planar']], e: 'These are the four kinds of 4-gon figures discussed at the start of 12.1.' });
mc('def', 3, 'ABCD has AB ∥ DC. Which statement is true? (Exercise 12.1 Q3)', ['ABCD must be convex', 'ABCD must be non-convex', 'ABCD must be self-intersecting', 'ABCD can be convex or non-convex'], 0, 'If AB ∥ DC, then C and D lie on the same side of AB at equal distance from it, which forces the diagonals to intersect. So ABCD is convex.');
mc('def', 3, 'A, B, C are non-collinear. If D lies inside triangle ABC, then ABCD is…', ['convex', 'non-convex', 'self-intersecting', 'not a quadrilateral'], 1, 'D is a dent: the interior angle at D is greater than 180°.');
mc('def', 3, 'A, B, C are non-collinear and D lies in the region beyond side AB, on the opposite side of line AB from C (inside the angle at C). Then ABCD is…', ['convex', 'non-convex', 'self-intersecting', 'a parallelogram'], 2, 'The segment CD crosses side AB, so two sides cross: ABCD is self-intersecting.', ['Draw the picture and see whether sides BC and DA, or AB and CD, cross.']);
nm('def', 3, 'Four points, no three collinear, can be joined in different orders to form quadrilaterals (self-intersecting and non-convex allowed). How many different quadrilaterals do they form?', 3, 'There are 4!/(4 × 2) = 3 distinct cyclic orders: ABCD, ABDC, ACBD.', ['Count the orders around a cycle, ignoring the starting point and direction.']);
nm('def', 3, 'How many diagonals does a hexagon have?', 9, 'n(n − 3)/2 = 6 × 3 / 2 = 9.', ['Each vertex joins to n − 3 others by a diagonal.']);
nm('def', 3, 'In a self-intersecting quadrilateral ABCD, sides AB and CD meet at E with ∠AED = 100°. Find ∠A + ∠B + ∠C + ∠D (in degrees).', 160, 'The sum is 360° − 2∠AED = 360° − 200° = 160°.', ['Use triangles AED and BEC; ∠AED and ∠BEC are vertically opposite.']);
nm('def', 3, 'Three sides of a quadrilateral are 3, 4 and 10. What is the largest whole-number length the fourth side can have?', 16, 'The fourth side x must be less than 3 + 4 + 10 = 17 (and more than 3). The largest integer is 16.', ['The longest side must be shorter than the sum of the other three.'], { tol: 0 });
ar('def', 2, 'A figure with three collinear vertices is not a quadrilateral.', 'Two adjacent sides would then lie along the same line.', 0, 'The book rules out figures like NOPE and SILY for exactly this reason.');
rs('def', 3, 3, 'Explain, using Definition 1, why a bow-tie shaped figure with sides AB, BC, CD, DA (AB crossing CD) is not an ordinary quadrilateral.', ['States Definition 1: every point other than the four vertices lies on exactly one side', 'Identifies the crossing point of AB and CD as lying on two sides', 'Concludes the definition fails, so it is a self-intersecting quadrilateral, not an ordinary one'], 'Definition 1 requires every point of the figure other than A, B, C, D to lie on exactly one of the four segments. At the crossing point of AB and CD, the point lies on two sides. So the definition is not satisfied, and the figure is only a self-intersecting quadrilateral.');
rs('def', 4, 4, 'Show that the sum of the interior angles of a non-convex quadrilateral is 360°.', ['Draws a diagonal that lies inside the quadrilateral (the one from the reflex vertex)', 'Splits it into two triangles', 'Uses the angle sum of a triangle (180° each)', 'Adds the angles correctly to get 360°, noting the reflex angle is the sum of two triangle angles'], 'In non-convex ABCD with the reflex angle at D, the diagonal DB lies inside the figure. It splits ABCD into △ABD and △CBD. The angle at D is split into ∠ADB + ∠BDC and the angle at B is split too, so the four angles of ABCD together make up all the angles of the two triangles: 180° + 180° = 360°.');

/* ---------- parallelogram properties ---------- */
tf('par', 1, 'The opposite sides of a parallelogram are equal.', true, 'Theorem 1(a).');
mc('par', 1, 'In parallelogram ABCD, ∠A = 70°. Then ∠C is…', ['70°', '110°', '20°', '140°'], 0, 'Opposite angles of a parallelogram are equal (Theorem 1(b)).');
mc('par', 1, 'The diagonals of a parallelogram…', ['are always equal', 'are always perpendicular', 'bisect each other', 'are always parallel'], 2, 'Theorem 1(c).');
nm('par', 1, 'In parallelogram ABCD, ∠A = 70°. Find ∠B (in degrees).', 110, 'Adjacent angles are supplementary: ∠B = 180° − 70° = 110°.');
tf('par', 2, 'The diagonals of every parallelogram are equal.', false, 'Only a rectangle (a parallelogram with equal diagonals) has equal diagonals. A general parallelogram does not.');
tf('par', 2, 'The diagonals of a rhombus are perpendicular.', true, 'Every rhombus has perpendicular diagonals. (A rhombus with a right angle is a square.)');
mc('par', 2, 'A parallelogram with one right angle is a…', ['rhombus', 'rectangle', 'trapezium', 'kite'], 1, 'Adjacent angles add to 180°, so all angles are 90°: a rectangle. (Exercise 12.2 Q1(i).)');
mc('par', 2, 'In parallelogram ABCD the diagonal AC bisects ∠A. Then ABCD is a…', ['rectangle', 'rhombus', 'trapezium', 'kite that is not a rhombus'], 1, 'Alternate angles give ∠DAC = ∠DCA, so DA = DC, and two adjacent sides equal make it a rhombus (Exercise 12.2 Q2).');
nm('par', 2, 'In parallelogram ABCD, AB = (2x + 3) cm and CD = (3x − 2) cm. Find x.', 5, 'Opposite sides are equal: 2x + 3 = 3x − 2, so x = 5.');
nm('par', 2, 'The diagonals of parallelogram ABCD meet at O. AC = 16 cm and BD = 10 cm. Find OA (in cm).', 8, 'The diagonals bisect each other, so OA = ½ × 16 = 8.');
nm('par', 2, 'In parallelogram ABCD, ∠A = (2x + 10)° and ∠B = (3x − 10)°. Find ∠A (in degrees).', 82, 'Adjacent angles add to 180°: 5x = 180, x = 36, so ∠A = 2(36) + 10 = 82°.');
mc('par', 3, 'Which parallelogram always has equal diagonals?', ['rhombus', 'rectangle', 'any parallelogram', 'none'], 1, 'In a rectangle △ABD ≅ △DCA (SSS), so AC = BD. A general parallelogram or rhombus does not have equal diagonals.');
mc('par', 3, 'A quadrilateral has diagonals that bisect each other at right angles. It must be a…', ['square', 'rectangle', 'rhombus', 'kite only'], 2, 'Bisecting diagonals make it a parallelogram (Theorem 4); perpendicular diagonals then make adjacent sides equal (SAS). So it is a rhombus. (Exercise 12.2 Q3(ii).)');
ar('par', 3, 'Every rectangle is a parallelogram.', 'In a rectangle, the opposite sides are parallel.', 0, 'A parallelogram is defined by two pairs of parallel opposite sides, which a rectangle has.');
rs('par', 3, 3, 'Prove that the diagonals of a parallelogram bisect each other.', ['Names the intersection point E of the diagonals', 'AD = CB (opposite sides) and uses alternate angles for AD ∥ BC', 'Proves △AED ≅ △CEB (ASA or AAS)', 'Concludes EA = EC and EB = ED by CPCT'], 'Let the diagonals AC and BD meet at E. AD = CB (Theorem 1(a)); ∠EAD = ∠ECB and ∠EDA = ∠EBC (alternate angles, AD ∥ BC). So △AED ≅ △CEB by ASA, hence EA = EC and EB = ED.');
rs('par', 3, 3, 'Show that a parallelogram with equal diagonals is a rectangle.', ['Takes parallelogram ABCD with AC = BD', 'Shows △ABD ≅ △DCA (SSS) using AB = DC, AD = DA and BD = CA', 'Deduces ∠A = ∠D and uses ∠A + ∠D = 180°', 'Concludes ∠A = 90° so it is a rectangle'], 'In parallelogram ABCD, AB = DC (opposite sides), AD is common to △ABD and △DCA, and BD = CA (given). So △ABD ≅ △DCA by SSS, giving ∠BAD = ∠CDA. But ∠BAD + ∠CDA = 180° (co-interior angles, AB ∥ DC). So each is 90°, and the parallelogram is a rectangle.');
mc('par', 4, 'ABCD is a parallelogram with AB ≠ BC. The four angle bisectors meet pairwise at P, Q, R, S. The figure PQRS is a…', ['rhombus', 'rectangle', 'square', 'parallelogram that is not a rectangle'], 1, 'Each corner of PQRS is a right angle because half of two adjacent angles (which add to 180°) add to 90°. If AB = BC it would collapse, which is why AB ≠ BC is assumed. (Exercise 12.2 Q4.)');
Q({ t: 'multi', top: 'par', d: 3, q: 'In parallelogram ABCD, AB = 8 cm, BC = 5 cm, ∠A = 65° and the diagonals meet at O with AC = 12 cm and BD = 9 cm.', steps: [
  { q: 'Find CD (cm).', o: ['5', '8', '65', '12'], a: 1 }, { q: 'Find ∠C (degrees).', o: ['115', '65', '25', '130'], a: 1 }, { q: 'Find ∠B (degrees).', o: ['65', '115', '25', '180'], a: 1 }, { q: 'Find OB (cm).', o: ['9', '6', '4.5', '12'], a: 2 }], e: 'CD = AB = 8 (opposite sides); ∠C = ∠A = 65°; ∠B = 180° − 65° = 115°; OB = ½BD = 4.5 cm.' });

/* ---------- converses and tests ---------- */
mc('conv', 1, 'Which of these alone is NOT enough to show a quadrilateral is a parallelogram?', ['Both pairs of opposite sides equal', 'Both pairs of opposite angles equal', 'One pair of opposite sides equal', 'The diagonals bisect each other'], 2, 'One pair of equal opposite sides is not enough (an isosceles trapezium has equal legs). Theorem 5 also needs those sides to be parallel.');
tf('conv', 1, 'A quadrilateral with both pairs of opposite sides equal is a parallelogram.', true, 'Theorem 2 (for an ordinary non-self-intersecting quadrilateral).');
mc('conv', 2, 'Theorem 2 (equal opposite sides ⇒ parallelogram) is proved using which congruence test?', ['SSS', 'SAS', 'ASA', 'RHS'], 0, '△ACD ≅ △CAB by SSS (AB = CD, AD = CB, AC common).');
mc('conv', 2, 'Theorem 3 (equal opposite angles ⇒ parallelogram) relies on…', ['the angle sum of a quadrilateral being 360°', 'the Midpoint Theorem', 'SSS congruence', 'the converse of Pythagoras'], 0, 'It gives 2(∠A + ∠B) = 360°, so ∠A + ∠B = 180°.');
mc('conv', 2, 'Theorem 4 (diagonals bisect each other ⇒ parallelogram) is proved using…', ['SAS congruence', 'SSS congruence', 'the Midpoint Theorem', 'the angle sum'], 0, '△AED ≅ △CEB by SAS (EA = EC, ∠AED = ∠CEB, ED = EB).');
mc('conv', 2, 'The diagonals of PQRS meet at O with PO = OR = 5 cm and QO = OS = 7 cm. PQRS is a…', ['parallelogram', 'rectangle', 'rhombus', 'trapezium only'], 0, 'The diagonals bisect each other (Theorem 4). We cannot say rectangle or rhombus without more information.');
tf('conv', 2, 'If one pair of opposite sides of a quadrilateral is parallel and a different pair of opposite sides is equal, it must be a parallelogram.', false, 'An isosceles trapezium has one pair parallel and the legs (the other pair) equal, yet it is not a parallelogram. The same pair must be equal and parallel.');
mc('conv', 3, 'ABCD has AB = CD = 6 cm and AB ∥ CD. Which is the best conclusion?', ['ABCD is a parallelogram (Theorem 5)', 'ABCD is a rhombus', 'ABCD is a rectangle', 'ABCD is a trapezium only'], 0, 'One pair of opposite sides is equal and parallel, so Theorem 5 applies.');
mc('conv', 3, 'Which quadrilateral has equal diagonals but is not a parallelogram?', ['isosceles trapezium', 'rectangle', 'square', 'rhombus'], 0, 'The isosceles trapezium: its diagonals are equal but do not bisect each other. (Exercise 12.2 Q3(iii).)');
mc('conv', 3, 'A kite has perpendicular diagonals. Is it always a rhombus?', ['Yes', 'No, only if the diagonals also bisect each other', 'No, only if the diagonals are equal', 'No, it is never a rhombus'], 1, 'A kite with perpendicular diagonals is a rhombus only when the other diagonal is also bisected (all four sides equal).');
nm('conv', 3, 'In quadrilateral ABCD, ∠A = (3x + 10)° and ∠C = (5x − 30)°. If ABCD is a parallelogram, find x.', 20, 'Opposite angles are equal: 3x + 10 = 5x − 30, so x = 20.');
ar('conv', 3, 'If the diagonals of a quadrilateral are equal then it must be a rectangle.', 'An isosceles trapezium has equal diagonals.', 3, 'A is false (isosceles trapezium is a counterexample) and R is true.');
mc('conv', 3, 'Which statement about an “anti-parallelogram” (a self-intersecting quadrilateral with both pairs of opposite sides equal) is correct?', ['It is a parallelogram by Theorem 2', 'It shows Theorem 2 needs the quadrilateral to be non-self-intersecting', 'It has parallel opposite sides', 'It is a non-convex quadrilateral'], 1, 'Equal opposite sides do not force a parallelogram if the figure crosses itself, so Theorem 2 is about ordinary quadrilaterals.');
mc('conv', 4, 'ABCD is a parallelogram and P, Q are points on diagonal BD with DP = BQ. APCQ is a parallelogram because…', ['AC and PQ bisect each other (Theorem 4)', 'AP = CQ only', 'AP ∥ CQ only', 'APCQ is a rhombus'], 0, 'O, the midpoint of BD, has OP = OQ (OB = OD, DP = BQ). The diagonals AC and PQ both have midpoint O. (End-of-chapter Q4.)');
rs('conv', 3, 3, 'Prove Theorem 2: if both pairs of opposite sides of a quadrilateral are equal, it is a parallelogram.', ['Joins a diagonal, say AC', 'Proves △ACD ≅ △CAB by SSS', 'Uses CPCT to get equal alternate angles', 'Concludes AB ∥ DC and AD ∥ BC'], 'Join AC. In △ACD and △CAB: AB = CD, AD = CB, AC = CA, so they are congruent by SSS. Then ∠BAC = ∠DCA and ∠DAC = ∠BCA (CPCT). These are alternate angles for transversal AC, so AB ∥ DC and AD ∥ BC. Hence ABCD is a parallelogram.');
rs('conv', 4, 4, 'ABCD is a parallelogram and AC bisects ∠A. Show that AC also bisects ∠C and that ABCD is a rhombus.', ['Uses AB ∥ DC to get ∠BAC = ∠DCA', 'Uses AD ∥ BC to get ∠DAC = ∠BCA', 'Combines with ∠BAC = ∠DAC to show ∠DCA = ∠BCA (bisects ∠C)', 'Shows DA = DC (equal angles in △ACD) so adjacent sides are equal, giving a rhombus'], 'AC bisects ∠A so ∠BAC = ∠DAC. Since AB ∥ DC, ∠BAC = ∠DCA; since AD ∥ BC, ∠DAC = ∠BCA. Hence ∠DCA = ∠BCA, so AC bisects ∠C. In △ACD, ∠DAC = ∠DCA, so DA = DC. A parallelogram with two adjacent sides equal is a rhombus.');
rs('conv', 4, 4, 'Prove Theorem 5: if one pair of opposite sides of a quadrilateral is equal and parallel, then it is a parallelogram.', ['Notes AB ∥ DC and AB = DC and that the diagonals meet at E', 'Alternate angles ∠EAB = ∠ECD and ∠EBA = ∠EDC', 'Proves △EAB ≅ △ECD (ASA)', 'Deduces the diagonals bisect each other and applies Theorem 4'], 'Let AB ∥ DC and AB = DC, with the diagonals meeting at E. ∠EAB = ∠ECD and ∠EBA = ∠EDC (alternate angles), and AB = CD, so △EAB ≅ △ECD by ASA. Then EA = EC and EB = ED, so the diagonals bisect each other. By Theorem 4, ABCD is a parallelogram.');

/* ---------- midpoint theorem ---------- */
nm('mid', 1, 'In △ABC, P and Q are the midpoints of AB and AC. If BC = 10 cm, find PQ (cm).', 5, 'PQ = ½BC = 5 cm (Midpoint Theorem).');
tf('mid', 1, 'The segment joining the midpoints of two sides of a triangle is parallel to the third side.', true, 'Midpoint Theorem (Theorem 6).');
nm('mid', 1, 'D, E, F are the midpoints of the sides of △ABC, whose perimeter is 24 cm. Find the perimeter of △DEF (cm).', 12, 'Each side of △DEF is half the corresponding side of △ABC, so the perimeter is 12 cm.');
nm('mid', 2, 'In △ABC, P and Q are the midpoints of AB and AC and PQ = 7.5 cm. Find BC (cm).', 15, 'BC = 2 × PQ = 15 cm.');
nm('mid', 2, 'In △ABC, P is the midpoint of AB and the line through P parallel to BC meets AC at Q. If AC = 18 cm, find AQ (cm).', 9, 'By Theorem 7, Q is the midpoint of AC, so AQ = 9 cm.');
nm('mid', 2, 'In △ABC, AB = 8 cm, BC = 10 cm and CA = 14 cm. Find the perimeter of the triangle formed by joining the midpoints of the sides (cm).', 16, 'The new triangle has sides 4, 5 and 7, so the perimeter is 16 cm (half of 32).');
nm('mid', 2, 'In trapezium ABCD, AB ∥ DC, AB = 10 cm and DC = 6 cm. E and F are the midpoints of AD and BC. Find EF (cm).', 8, 'EF = ½(AB + CD) = 8 cm (End-of-chapter Q7).');
tf('mid', 2, 'A line through the midpoint of one side of a triangle always bisects another side.', false, 'Only a line through the midpoint that is also parallel to a side bisects the third side.');
mc('mid', 2, 'Which theorem is used to show BCRP is a parallelogram in the proof of the Midpoint Theorem?', ['Theorem 5 (equal and parallel sides)', 'Theorem 3', 'Theorem 8', 'Pythagoras theorem'], 0, 'BP and CR are equal and parallel, so BCRP is a parallelogram by Theorem 5.');
mc('mid', 3, 'In △ABC, M and N are the midpoints of AB and AC and D is any point on BC. Which statement is correct?', ['MN bisects AD', 'MN is perpendicular to AD', 'MN = AD', 'MN trisects AD'], 0, 'Let AD meet MN at X; in △ABD, M is the midpoint of AB and MX ∥ BD, so X is the midpoint of AD (Exercise 12.3 Q2).');
nm('mid', 3, 'In trapezium ABCD (AB ∥ DC), E is the midpoint of AD and EF ∥ AB meets BC at F. If EF = 9 cm and AB = 12 cm, find CD (cm).', 6, 'EF = ½(AB + CD) so CD = 18 − 12 = 6 cm.');
mc('mid', 3, 'In △ABC, D, E, F are the midpoints of BC, CA, AB. Which quadrilateral is AFDE?', ['a trapezium that is not a parallelogram', 'a parallelogram', 'a kite', 'not a quadrilateral'], 1, 'FD ∥ AC and DE ∥ AB (Midpoint Theorem), so both pairs of opposite sides of AFDE are parallel.');
nm('mid', 4, 'In trapezium ABCD, AB ∥ DC, AB = 14 cm and CD = 8 cm. G and H are the midpoints of the diagonals AC and BD. Find GH (cm).', 3, 'With M the midpoint of AD, MH = ½AB = 7 and MG = ½CD = 4 on the same line, so GH = 7 − 4 = 3 cm. (Generally GH = ½(AB − CD).)', ['Let M be the midpoint of AD. What are MG and MH?']);
mc('mid', 4, 'AP = 1, AQ = 5, PQ ∥ BC, P on AB, Q on AC. If PB = 1/3, then QC is…', ['5/3', '5', '15', '1/3'], 0, 'AP : PB = 3 : 1 gives AQ : QC = 3 : 1, so QC = 5/3. (End-of-chapter Q11.)');
mc('mid', 4, 'ABCD is a trapezium with parallel sides AD = 3 cm and BC = 5 cm; E and F are the midpoints of the non-parallel sides AB and DC. The ratio of the areas of AEFD and EBCF is…', ['3 : 5', '7 : 9', '9 : 16', '1 : 1'], 1, 'EF = 4 cm. Both parts have the same height. Areas ∝ (3 + 4) : (4 + 5) = 7 : 9. (End-of-chapter Q9.)');
ar('mid', 3, 'In △ABC, if P is the midpoint of AB and Q lies on AC with PQ ∥ BC, then PQ = ½BC.', 'The line through the midpoint of one side parallel to another side bisects the third side.', 0, 'By the converse (Theorem 7), Q is the midpoint of AC, and then the Midpoint Theorem gives PQ = ½BC.');
rs('mid', 4, 4, 'State and prove the Midpoint Theorem.', ['States: the segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length', 'Constructs the line through C parallel to BA meeting PQ extended at R', 'Proves △APQ ≅ △CRQ (AAS) and gets CR = AP = BP', 'Shows BCRP is a parallelogram (Theorem 5) and concludes PQ ∥ BC and PQ = ½BC'], 'Statement: in △ABC, if P and Q are the midpoints of AB and AC, then PQ ∥ BC and PQ = ½BC. Proof: draw the line through C parallel to BA meeting PQ extended at R. In △APQ and △CRQ: AQ = CQ, ∠AQP = ∠CQR (vertically opposite), ∠APQ = ∠CRQ (alternate angles) so they are congruent (AAS). Then CR = AP = BP and PQ = QR. BP and CR are equal and parallel, so BCRP is a parallelogram (Theorem 5). Hence PR ∥ BC and PR = BC, so PQ ∥ BC and PQ = ½BC.');
rs('mid', 3, 3, 'In △ABC, M and N are the midpoints of AB and AC and D is any point on BC. Prove that MN bisects AD.', ['States MN ∥ BC by the Midpoint Theorem', 'Lets AD meet MN at X and applies Theorem 7 in △ABD', 'Concludes X is the midpoint of AD'], 'By the Midpoint Theorem MN ∥ BC. Let AD meet MN at X. In △ABD, M is the midpoint of AB and MX ∥ BD, so by the converse of the Midpoint Theorem X is the midpoint of AD.');
rs('mid', 4, 4, 'In quadrilateral ABCD with AB ∥ DC and AB ≠ CD, G and H are the midpoints of AC and BD. Prove GH ∥ AB.', ['Takes the midpoint M of AD', 'MG ∥ DC (Midpoint Theorem in △ADC)', 'MH ∥ AB (Midpoint Theorem in △ABD)', 'Concludes M, G, H lie on one line parallel to AB'], 'Let M be the midpoint of AD. In △ADC, M and G are midpoints so MG ∥ DC. In △ABD, M and H are midpoints so MH ∥ AB. Since AB ∥ DC, both MG and MH are parallel to AB through M, so M, G, H are collinear and GH ∥ AB.');
Q({ t: 'multi', top: 'mid', d: 3, q: 'P, Q, R are the midpoints of the sides AB, AC, BC of △ABC, with AB = 12 cm, AC = 10 cm, BC = 8 cm.', steps: [{ q: 'PQ = ?', o: ['4 cm', '5 cm', '6 cm', '8 cm'], a: 0 }, { q: 'QR = ?', o: ['4 cm', '5 cm', '6 cm', '10 cm'], a: 2 }, { q: 'PR = ?', o: ['4 cm', '5 cm', '6 cm', '12 cm'], a: 1 }, { q: 'Perimeter of △PQR?', o: ['15 cm', '30 cm', '10 cm', '20 cm'], a: 0 }], e: 'PQ = ½BC = 4, QR = ½AB = 6, PR = ½AC = 5, perimeter 15 cm (half of 30).' });

/* ---------- medians ---------- */
nm('med', 1, 'G is the centroid of △ABC and the median AD = 12 cm. Find AG (cm).', 8, 'The centroid divides AD in the ratio 2 : 1 from the vertex, so AG = ⅔ × 12 = 8 cm.');
tf('med', 1, 'The three medians of a triangle meet at a single point.', true, 'Theorem 8: they are concurrent at the centroid.');
mc('med', 1, 'The centroid divides each median in the ratio…', ['1 : 1', '2 : 1 (vertex part longer)', '1 : 2 (vertex part shorter)', '3 : 1'], 1, 'The longer part is towards the vertex: 2 : 1.');
nm('med', 2, 'G is the centroid and AD is a median. If GD = 4 cm, find AD (cm).', 12, 'GD is ⅓ of the median, so AD = 12 cm.');
nm('med', 2, 'G is the centroid and AD is a median with AG = 10 cm. Find GD (cm).', 5, 'AG : GD = 2 : 1, so GD = 5 cm.');
tf('med', 2, 'The centroid is the midpoint of each median.', false, 'It divides each median 2 : 1, not 1 : 1.');
mc('med', 2, 'Which earlier theorem is the main tool in the proof of the Centroid Theorem?', ['Midpoint Theorem', 'Theorem 3', 'Varignon’s theorem', 'Theorem 1(b)'], 0, 'The proof applies the Midpoint Theorem in △ABC and in △MBC.');
nm('med', 3, 'The median BE of △ABC has BE = 18 cm and G is the centroid. Find GE (cm).', 6, 'GE = ⅓ × 18 = 6 cm.');
mc('med', 3, 'G is the centroid of △ABC. The area of △GBC is what fraction of the area of △ABC?', ['1/2', '1/3', '1/4', '2/3'], 1, 'The six small triangles formed by the medians have equal area, and △GBC consists of two of them: 2/6 = 1/3.');
mc('med', 4, 'G is the centroid of △ABC. A line through G parallel to BC meets AB at P and AC at Q. Then PQ = …', ['(1/3)BC', '(1/2)BC', '(2/3)BC', 'BC'], 2, 'Triangles APQ and ABC are similar with ratio AG : AD = 2 : 3 (AD the median), so PQ = ⅔BC. (Preview of Grade 10; here use Exercise 11 style division.)', ['How far from A is the line along the median AD?']);
rs('med', 4, 4, 'In △ABC, medians BQ and CP meet at M. Prove CM = 2MP.', ['Takes midpoints X, Y of BM and CM', 'Uses the Midpoint Theorem in △ABC and △MBC: PQ ∥ BC, XY ∥ BC, PQ = XY = ½BC', 'Proves △MPQ ≅ △MYX (ASA)', 'Deduces MP = MY = YC so CM = 2MP'], 'Let X, Y be the midpoints of BM, CM. By the Midpoint Theorem in △ABC, PQ ∥ BC and PQ = ½BC; in △MBC, XY ∥ BC and XY = ½BC. So PQ ∥ XY and PQ = XY and △MPQ ≅ △MYX (ASA). Hence MP = MY, and MY = YC (Y is the midpoint of CM). So CM = CY + YM = 2MP.');
rs('med', 3, 3, 'Why do all three medians of a triangle pass through the same point?', ['Two medians BQ and CP meet at M with BM : MQ = 2 : 1', 'The medians BQ and AR meet at N with BN : NQ = 2 : 1', 'Only one point of BQ divides it in the ratio 2 : 1 from B, so M = N'], 'Medians BQ and CP meet at M with BM : MQ = 2 : 1. Medians BQ and AR meet at N with BN : NQ = 2 : 1. Both M and N lie on BQ and divide it in the same ratio from B, so M = N. Hence all three medians pass through M.');

/* ---------- Varignon ---------- */
tf('var', 1, 'The midpoints of the sides of any quadrilateral form a parallelogram.', true, 'Varignon’s theorem (Theorem 9).');
nm('var', 1, 'The diagonal AC of quadrilateral ABCD is 12 cm. P and Q are the midpoints of AB and BC. Find PQ (cm).', 6, 'PQ = ½AC = 6 cm.');
mc('var', 2, 'The diagonals of ABCD are equal. The Varignon parallelogram PQRS is a…', ['rectangle', 'rhombus', 'square', 'trapezium'], 1, 'PQ = ½AC and QR = ½BD are equal, so PQRS has four equal sides: a rhombus.');
mc('var', 2, 'ABCD is a rhombus. The Varignon parallelogram of ABCD is a…', ['rhombus', 'rectangle', 'square', 'trapezium'], 1, 'A rhombus has perpendicular diagonals, so PQ ∥ AC and QR ∥ BD meet at 90°: a rectangle (a square only if the rhombus is a square).');
mc('var', 2, 'ABCD is a square. The Varignon parallelogram is a…', ['square', 'rectangle but not a square', 'rhombus but not a square', 'general parallelogram'], 0, 'The diagonals of a square are equal and perpendicular, so PQRS is both a rhombus and a rectangle.');
nm('var', 2, 'The diagonals of quadrilateral ABCD are 10 cm and 14 cm. Find the perimeter of its Varignon parallelogram (cm).', 24, 'The sides are 5 and 7, so the perimeter is 2(5 + 7) = 24 cm.');
tf('var', 2, 'Varignon’s theorem is true even for a non-convex quadrilateral.', true, 'The proof only uses the Midpoint Theorem in four triangles, so it does not need convexity (End-of-chapter Q13).');
mc('var', 3, 'The Varignon parallelogram PQRS of ABCD is a square. Then the diagonals of ABCD are…', ['equal only', 'perpendicular only', 'equal and perpendicular', 'parallel'], 2, 'Square = rhombus (diagonals equal) and rectangle (diagonals perpendicular). (Exercise 12.3 Q5(iii).)');
mc('var', 3, 'For a convex quadrilateral ABCD, the area of its Varignon parallelogram is what fraction of the area of ABCD?', ['1/4', '1/3', '1/2', '2/3'], 2, 'Each corner triangle (such as △PBQ) has ¼ of the area of the matching triangle ABC or BCD, and the four corners together remove half of the area.');
mc('var', 4, 'When does the Varignon “parallelogram” of a quadrilateral collapse to a segment?', ['When the diagonals are equal', 'When the diagonals are perpendicular', 'When the diagonals AC and BD are parallel', 'Never'], 2, 'The sides of PQRS are parallel to AC and BD, so it degenerates when AC ∥ BD (only possible for a self-intersecting quadrilateral). (End-of-chapter Q13(ii).)');
mc('var', 4, 'P, Q, R, S lie on the sides AB, BC, CD, DA of ABCD and PQRS is a parallelogram. Must P, Q, R, S be the midpoints?', ['Yes, always', 'No, e.g. points a fixed fraction along each side of a square', 'Yes, if ABCD is convex', 'Only if AB = CD'], 1, 'In a square, points 3/10 of the way along each side also form a square, but are not midpoints. (End-of-chapter Q14.)');
nm('var', 4, 'The Varignon parallelogram of a convex quadrilateral has area 30 cm². Find the area of the quadrilateral (cm²).', 60, 'Varignon area = half the area of ABCD, so the area is 60 cm².');
rs('var', 4, 4, 'Prove that the midpoints of the sides of a quadrilateral are the vertices of a parallelogram.', ['Names P, Q, R, S as the midpoints of AB, BC, CD, DA', 'PQ ∥ AC and SR ∥ AC by the Midpoint Theorem in △ABC and △ADC', 'QR ∥ BD and PS ∥ BD by the Midpoint Theorem in △BCD and △BAD', 'Concludes both pairs of opposite sides of PQRS are parallel'], 'Let P, Q, R, S be the midpoints of AB, BC, CD, DA. In △ABC, PQ ∥ AC; in △ADC, SR ∥ AC, so PQ ∥ SR. In △BCD, QR ∥ BD; in △BAD, PS ∥ BD, so QR ∥ PS. Both pairs of opposite sides of PQRS are parallel, so it is a parallelogram.');
rs('var', 3, 3, 'ABCD has equal diagonals. Show that its Varignon parallelogram is a rhombus.', ['Uses PQ = ½AC and QR = ½BD', 'Uses AC = BD to get PQ = QR', 'A parallelogram with two adjacent sides equal is a rhombus'], 'PQRS is a parallelogram with PQ = ½AC and QR = ½BD (Midpoint Theorem). Since AC = BD, PQ = QR. A parallelogram with two adjacent sides equal is a rhombus.');

/* ---------- tiling ---------- */
tf('til', 1, 'The plane can be tiled with copies of any given parallelogram.', true, 'Push a rectangular grid sideways to get a parallelogram grid.');
mc('til', 1, 'In any tiling, the angles around a vertex must add up to…', ['90°', '180°', '360°', '720°'], 2, 'They fill a full turn.');
mc('til', 2, 'Why can a regular pentagon not tile the plane?', ['108° does not divide 360° exactly', 'It has five sides', 'It is not symmetric', 'It is a convex polygon'], 0, 'Three angles give 324° and four give 432°; neither is 360°.');
nm('til', 2, 'A regular hexagon has interior angles of 120°. How many hexagons meet at a vertex of the tiling?', 3, '360° ÷ 120° = 3.');
mc('til', 2, 'Method 1 of tiling with a quadrilateral uses…', ['a 180° rotation about the midpoint of each side', 'a 90° rotation about each vertex', 'a reflection in each side', 'a translation only'], 0, 'A half-turn about the midpoint of a side places a copy exactly against that side.');
mc('til', 2, 'To tile the plane with a triangle, two copies are first combined to form a…', ['square', 'parallelogram', 'trapezium', 'kite'], 1, 'A triangle and its half-turn about the midpoint of a side form a parallelogram.');
tf('til', 2, 'A non-convex quadrilateral cannot tile the plane.', false, 'Every quadrilateral can tile the plane, including a non-convex DART.');
mc('til', 3, 'Method 2 of tiling is based on which theorem?', ['Theorem 9 (Varignon)', 'Theorem 3', 'Theorem 8', 'Theorem 2'], 0, 'The Varignon parallelograms form a grid, and the copies are placed on it.');
mc('til', 3, 'Which set of regular polygons can each tile the plane by itself?', ['triangle, square, hexagon', 'triangle, pentagon, hexagon', 'square, pentagon, octagon', 'pentagon, hexagon, octagon'], 0, 'Their interior angles 60°, 90°, 120° divide 360°. A pentagon (108°) and an octagon (135°) do not.');
mc('til', 3, 'In Method 1, what are the two translations that map the tiling to itself?', ['By the vectors AB and AD', 'By the diagonal vectors AC and BD', 'By vectors of half the sides', 'There is none'], 1, 'Two half-turns about the midpoints of adjacent sides compose to a translation by twice the distance between them, which equals the diagonal vector.');
mc('til', 4, 'Around a vertex in the quadrilateral tiling of Method 1, the angles that meet are…', ['four copies of the same angle', 'each of the four angles ∠A, ∠B, ∠C, ∠D once', 'two right angles and two others', 'always 90° each'], 1, 'Four copies are fitted around a point so that each of the four angles is used once; they add up to 360°.');
mc('til', 1, 'In 2023, a new shape was found that tiles the plane only aperiodically. It is called the…', ['hat', 'kite', 'dart', 'star'], 0, 'Smith, Myers, Kaplan and Goodman-Strauss found the “hat”.');
rs('til', 3, 3, 'Describe how to tile the plane with copies of any quadrilateral SOME using Method 1.', ['Starts with a copy and rotates it by 180° about the midpoint of a side', 'Repeats at every side of every copy', 'Explains the angles around a vertex are the four angles of SOME, adding to 360°'], 'Take a copy of SOME and rotate another copy by 180° about the midpoint of the side OM; it fits exactly against the first. Repeat this at every side of every copy added. Around each vertex, the four angles of the quadrilateral each appear once, and they add up to 360°, so there are no gaps or overlaps.');

/* ---------- generators ---------- */
const GEN = {
  par(seed) { const r = rng(seed), x = 40 + Math.floor(r() * 9) * 5, k = Math.floor(r() * 3);
    const asks = [['∠C', x], ['∠B', 180 - x], ['∠D', 180 - x]];
    return { t: 'num', top: 'par', d: 1, m: 1, q: `In parallelogram ABCD, ∠A = ${x}°. Find ${asks[k][0]} (in degrees).`, a: asks[k][1], e: k === 0 ? 'Opposite angles are equal.' : 'Adjacent angles add up to 180°.', h: ['Opposite angles are equal; adjacent angles add to 180°.'] }; },
  par2(seed) { const r = rng(seed), x = 3 + Math.floor(r() * 8), p = 2 + Math.floor(r() * 3), q = 1 + Math.floor(r() * 4);
    const k = x - q; // CD = (p+1)y - k equals AB = p y + q exactly when y = x
    const cd = `${p + 1}x ${k >= 0 ? '− ' + k : '+ ' + (-k)}`;
    return { t: 'num', top: 'par', d: 2, m: 2, q: `In parallelogram ABCD, AB = (${p}x + ${q}) cm and CD = (${cd}) cm. Find x.`, a: x, e: `Opposite sides are equal: ${p}x + ${q} = ${cd}, so x = ${x}.`, h: ['Set the two opposite sides equal and solve for x.'], tol: 0 }; },
  par3(seed) { const r = rng(seed), ac = 2 * (4 + Math.floor(r() * 6)), bd = 2 * (3 + Math.floor(r() * 5));
    return { t: 'num', top: 'par', d: 2, m: 2, q: `The diagonals AC = ${ac} cm and BD = ${bd} cm of parallelogram ABCD meet at O. Find OA + OB (in cm).`, a: ac / 2 + bd / 2, e: `The diagonals bisect each other: OA = ${ac / 2}, OB = ${bd / 2}.`, h: ['The diagonals of a parallelogram bisect each other.'] }; },
  mid(seed) { const r = rng(seed), bc = 2 * (3 + Math.floor(r() * 12)), k = Math.floor(r() * 3);
    if (k === 0) return { t: 'num', top: 'mid', d: 1, m: 1, q: `P and Q are the midpoints of sides AB and AC of △ABC and BC = ${bc} cm. Find PQ (cm).`, a: bc / 2, e: 'PQ = ½BC.', h: ['Use the Midpoint Theorem.'] };
    if (k === 1) return { t: 'num', top: 'mid', d: 2, m: 2, q: `P and Q are the midpoints of AB and AC of △ABC and PQ = ${bc / 2} cm. Find BC (cm).`, a: bc, e: 'BC = 2PQ.', h: ['PQ is half of BC.'] };
    const a = 2 * (3 + Math.floor(r() * 6)), b = 2 * (3 + Math.floor(r() * 6)), c = 2 * (3 + Math.floor(r() * 6));
    return { t: 'num', top: 'mid', d: 2, m: 2, q: `The sides of △ABC are ${a} cm, ${b} cm and ${c} cm. Find the perimeter (in cm) of the triangle formed by joining the midpoints of its sides.`, a: (a + b + c) / 2, e: 'Each new side is half of a side of △ABC, so the perimeter is half.', h: ['Each side of the medial triangle is half of a side of ABC.'] }; },
  trap(seed) { const r = rng(seed), a = 2 * (2 + Math.floor(r() * 8)), b = 2 * (2 + Math.floor(r() * 8)) + 2 * (1 + Math.floor(r() * 3)); const k = Math.floor(r() * 2);
    if (k === 0) return { t: 'num', top: 'mid', d: 2, m: 2, q: `In trapezium ABCD with AB ∥ DC, AB = ${a + b} cm and DC = ${a} cm. E and F are the midpoints of the non-parallel sides AD and BC. Find EF (cm).`, a: (2 * a + b) / 2, e: `EF = ½(AB + DC) = ½(${a + b} + ${a}).`, h: ['EF is the mid-segment of the trapezium: half the sum of the parallel sides.'], tol: 0.01 };
    return { t: 'num', top: 'mid', d: 3, m: 2, q: `In trapezium ABCD with AB ∥ DC, E and F are the midpoints of the non-parallel sides. EF = ${a + b} cm and AB = ${2 * (a + b) - a} cm. Find DC (cm).`, a: a, e: `EF = ½(AB + DC) so DC = 2·EF − AB = ${2 * (a + b)} − ${2 * (a + b) - a}.`, h: ['EF = ½(AB + DC).'] }; },
  cent(seed) { const r = rng(seed), md = 3 * (2 + Math.floor(r() * 8)), k = Math.floor(r() * 3);
    const ask = [['AG', 2 * md / 3, `The centroid G divides the median AD (= ${md} cm) in the ratio 2 : 1.`], ['GD', md / 3, `GD is one third of the median AD = ${md} cm.`]][k % 2];
    if (k < 2) return { t: 'num', top: 'med', d: 1, m: 1, q: `G is the centroid of △ABC and the median AD = ${md} cm. Find ${ask[0]} (cm).`, a: ask[1], e: ask[2], h: ['The centroid divides a median 2 : 1 from the vertex.'] };
    return { t: 'num', top: 'med', d: 2, m: 2, q: `G is the centroid of △ABC. The part GD of the median AD is ${md / 3} cm. Find the length of the whole median AD (cm).`, a: md, e: 'GD is ⅓ of AD.', h: ['GD is one third of the median.'] }; },
  vari(seed) { const r = rng(seed), ac = 2 * (3 + Math.floor(r() * 8)), bd = 2 * (3 + Math.floor(r() * 8)), k = Math.floor(r() * 2);
    if (k === 0) return { t: 'num', top: 'var', d: 2, m: 2, q: `The diagonals of a quadrilateral are ${ac} cm and ${bd} cm. Find the perimeter (cm) of the parallelogram formed by joining the midpoints of its sides.`, a: ac + bd, e: `The sides are ${ac / 2} and ${bd / 2}, so the perimeter is 2(${ac / 2} + ${bd / 2}) = ${ac + bd} cm.`, h: ['The sides of the Varignon parallelogram are half the diagonals.'] };
    return { t: 'num', top: 'var', d: 3, m: 2, q: `The area of the quadrilateral ABCD is ${ac * bd} cm². Find the area (cm²) of its Varignon parallelogram.`, a: ac * bd / 2, e: 'The Varignon parallelogram has half the area of the quadrilateral.', h: ['What fraction of the area does the Varignon parallelogram have?'] }; },
  diag(seed) { const r = rng(seed), n = 5 + Math.floor(r() * 6), k = Math.floor(r() * 2);
    return k === 0 ? { t: 'num', top: 'def', d: 2, m: 2, q: `How many diagonals does a polygon with ${n} sides have?`, a: n * (n - 3) / 2, e: `n(n − 3)/2 = ${n}(${n - 3})/2 = ${n * (n - 3) / 2}.`, h: ['Each vertex has n − 3 diagonals; each diagonal is counted twice.'], tol: 0 }
      : { t: 'num', top: 'def', d: 2, m: 2, q: `Find the sum of the interior angles (in degrees) of a polygon with ${n} sides.`, a: (n - 2) * 180, e: `(n − 2) × 180° = ${(n - 2) * 180}°.`, h: ['Split the polygon into triangles from one vertex.'], tol: 0 }; },
  sum4(seed) { const r = rng(seed), a = 60 + Math.floor(r() * 5) * 5, b = 70 + Math.floor(r() * 6) * 5, c = 80 + Math.floor(r() * 5) * 5;
    return { t: 'num', top: 'def', d: 1, m: 1, q: `Three interior angles of a quadrilateral are ${a}°, ${b}° and ${c}°. Find the fourth (in degrees).`, a: 360 - a - b - c, e: `360° − (${a}° + ${b}° + ${c}°) = ${360 - a - b - c}°.`, h: ['The four interior angles add up to 360°.'], tol: 0 }; },
  tile(seed) { const r = rng(seed), ns = [3, 4, 5, 6, 8, 10, 12], n = ns[Math.floor(r() * ns.length)], ang = (n - 2) * 180 / n, ok = 360 % ang === 0;
    return { t: 'mcq', top: 'til', d: 3, m: 1, q: `Each interior angle of a regular ${n}-gon is ${ang}°. Can copies of this regular polygon alone tile the plane?`, o: ['Yes, the angles fit exactly around a point', 'No, the angles around a point cannot add up to exactly 360°'], a: ok ? 0 : 1, e: `360° ÷ ${ang}° = ${fmt(360 / ang, 2)}, which ${ok ? 'is a whole number' : 'is not a whole number'}.`, h: ['Check whether 360° is a multiple of the interior angle.'] }; },
  conv(seed) { const r = rng(seed), x = 10 + Math.floor(r() * 12), y = 2 + Math.floor(r() * 3), c = 10 + 5 * Math.floor(r() * 5);
    const rhs = y * x + c; // A = yx + c ; C = (y+1)x - (x - c)... choose C = (y + 1)x - k with k = x - c
    const k = x - c; const cs = `${y + 1}x ${k >= 0 ? '− ' + k : '+ ' + (-k)}`;
    return { t: 'num', top: 'conv', d: 3, m: 2, q: `In parallelogram ABCD, ∠A = (${y}x + ${c})° and ∠C = (${cs})°. Find ∠A (in degrees).`, a: rhs, e: `∠A = ∠C gives ${y}x + ${c} = ${cs}, so x = ${x} and ∠A = ${rhs}°.`, h: ['Opposite angles of a parallelogram are equal: set the two expressions equal.'], tol: 0 }; }
};
const GENKEYS = Object.keys(GEN);
function genQ(kind, seed) { const o = GEN[kind](seed); o.id = 'g:' + kind + ':' + seed; o.gen = 1; o.src = 'generated'; return o; }
/* proof-order questions generated from the theorem data */
function orderQ(thmId, partIdx) {
  const th = thmById(thmId), p = th.parts[partIdx || 0]; const stepsTxt = p.steps.map(s => s.t);
  return { id: 'o:' + thmId + ':' + (partIdx || 0), t: 'order', top: th.tags[0], d: 3, m: 3, gen: 1, src: 'proof', q: 'Arrange the steps of the proof of ' + (th.n === '1' ? 'Theorem 1' + (p.k ? p.k : '') : 'Theorem ' + th.n) + ' in a correct order.', given: p.given, prove: p.prove, steps: p.steps, e: 'Follow the dependency of ideas: construction, facts, congruence, conclusion.' };
}
function getQ(id) {
  if (!id) return null;
  if (id[0] === 'g' && id[1] === ':') { const [, k, sd] = id.split(':'); return GEN[k] ? genQ(k, +sd) : null; }
  if (id[0] === 'o' && id[1] === ':') { const [, t, p] = id.split(':'); return thmById(t) ? orderQ(t, +p) : null; }
  return QB.find(q => q.id === id) || null;
}
function allOrderIds() { const o = []; THMS.forEach(t => t.parts.forEach((p, i) => o.push('o:' + t.id + ':' + i))); return o; }

/* ---------- checking ---------- */
function parseNum(s) {
  s = String(s).trim().replace(/[°,]/g, '').replace(/\s*(cm²|cm2|cm|degrees|degree|deg)\s*$/i, '').replace('−', '-').trim();
  const f = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); if (f) return +f[1] / +f[2];
  return /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN;
}
function checkQ(q, resp) {
  switch (q.t) {
    case 'mcq': case 'tf': return { ok: resp === q.a, score: resp === q.a ? 1 : 0 };
    case 'num': { const v = parseNum(resp); const tol = q.tol != null ? q.tol : 0.011; const ok = isFinite(v) && Math.abs(v - q.a) <= tol; return { ok, score: ok ? 1 : 0, bad: !isFinite(v) }; }
    case 'fill': { const n = String(resp).trim().toLowerCase().replace(/\s+/g, ' '); const ok = q.a.some(a => a.toLowerCase() === n); return { ok, score: ok ? 1 : 0 }; }
    case 'match': { const c = q.pairs.filter((p, i) => resp && resp[i] === p[1]).length; return { ok: c === q.pairs.length, score: c / q.pairs.length }; }
    case 'order': { const exp = q.steps.map((s, i) => s.g != null ? s.g : i); const got = (resp || []).map(i => q.steps[i] && (q.steps[i].g != null ? q.steps[i].g : i)); const c = got.filter((g, i) => g === exp[i]).length; return { ok: got.length === exp.length && c === exp.length, score: c / exp.length }; }
    case 'multi': { const c = q.steps.filter((s, i) => resp && resp[i] === s.a).length; return { ok: c === q.steps.length, score: c / q.steps.length }; }
    case 'reason': { const n = (resp || []).filter(Boolean).length; return { ok: n / q.key.length >= 0.75, score: n / q.key.length, self: true }; }
  }
  return { ok: false, score: 0 };
}
function answerText(q) {
  switch (q.t) {
    case 'mcq': return q.o[q.a]; case 'tf': return q.a ? 'True' : 'False'; case 'num': return fmt(q.a, 2) + (q.unit ? ' ' + q.unit : '');
    case 'fill': return q.a[0]; case 'match': return q.pairs.map(p => p[0] + ' → ' + p[1]).join('; ');
    case 'multi': return q.steps.map(s => s.o[s.a]).join(', '); case 'reason': return q.model; case 'order': return q.steps.map((s, i) => (i + 1) + '. ' + s.t.replace(/`/g, '')).join('  ');
  }
  return '';
}
