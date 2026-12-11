'use strict';
/* Theorem pages. Each part has proof steps {t,r,g}; steps with the same g may be reordered among themselves. */
const FIG = {
  par: (extra) => Dg(Object.assign({ w: 300, h: 190, pts: Object.assign(SH.par(), { E: [155, 100] }), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', '']], par: [['A', 'B', 1], ['D', 'C', 1], ['A', 'D', 2], ['B', 'C', 2]], lp: { E: [10, 16] }, hide: ['E'] }, extra || {})),
  quad: (extra) => Dg(Object.assign({ w: 300, h: 190, pts: { A: [50, 40], B: [250, 30], C: [270, 150], D: [30, 160] }, segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', '']] }, extra || {})),
  tri: (extra) => Dg(Object.assign({ w: 300, h: 200, pts: { A: [150, 20], B: [40, 170], C: [270, 170] }, segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'A', '']] }, extra || {}))
};
const THM_PTS_PAR = () => Object.assign(SH.par(), { E: G.lerp(SH.par().A, SH.par().C, .5) });
const THMS = [
  {
    id: 't1', n: '1', title: 'Properties of a parallelogram', kind: 'Theorem', lab: 'parallelogram', tags: ['par'],
    ifthen: 'If a quadrilateral is a parallelogram, then (a) its opposite sides are equal, (b) its opposite angles are equal, (c) its diagonals bisect each other.',
    converse: 'Each part has a true converse: Theorem 2, Theorem 3 and Theorem 4.',
    idea: 'Cut the parallelogram along a diagonal into two congruent triangles, or use co-interior angles. All proofs use parallel-line angle facts.',
    uses: ['Alternate and co-interior angles', 'Congruence (ASA / AAS)'], usedBy: ['t2', 't3', 't4', 't5', 't6', 'tiling'],
    apps: ['Showing opposite sides or angles equal in parallelogram problems', 'Finding the midpoint of a diagonal'],
    mistakes: ['Assuming diagonals of a parallelogram are equal (that holds only for a rectangle)', 'Assuming diagonals are perpendicular (only a rhombus)', 'Concluding “adjacent angles are equal” (they add to 180°)'],
    ex: 'Exercise 12.2 Q1–Q4; End-of-chapter Q4, Q8',
    parts: [
      { k: 'a', title: '(a) Opposite sides are equal', given: 'ABCD is a parallelogram: AB ∥ DC and AD ∥ BC.', prove: '`AB = DC` and `AD = BC`.',
        fig: () => FIG.par({ fill: [[['A', 'C', 'D'], 'a']], segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash']] }),
        steps: [
          { t: 'Join the diagonal AC.', r: 'Construction', g: 1 },
          { t: '`∠BAC = ∠DCA`', r: 'Alternate angles: AB ∥ DC, transversal AC', g: 2 },
          { t: '`∠DAC = ∠BCA`', r: 'Alternate angles: AD ∥ BC, transversal AC', g: 2 },
          { t: '`AC = CA`', r: 'Common side', g: 2 },
          { t: '`△ACD ≅ △CAB`', r: 'ASA congruence', g: 3 },
          { t: '`AB = DC` and `AD = BC`', r: 'CPCT (corresponding parts of congruent triangles)', g: 4 }] },
      { k: 'b', title: '(b) Opposite angles are equal', given: 'ABCD is a parallelogram.', prove: '`∠A = ∠C` and `∠B = ∠D`.',
        fig: () => FIG.par({ arcs: [['A', 'B', 'D', 'x', 20, 'a'], ['B', 'C', 'A', '180°−x', 22, 'c'], ['C', 'D', 'B', 'x', 20, 'a'], ['D', 'A', 'C', '180°−x', 22, 'c']] }),
        steps: [
          { t: '`BC ∥ AD` with transversal AB, so `∠A + ∠B = 180°`', r: 'Co-interior angles are supplementary', g: 1 },
          { t: 'Similarly `∠B + ∠C = 180°`, `∠C + ∠D = 180°`, `∠D + ∠A = 180°`', r: 'Same reasoning for each pair of adjacent angles', g: 2 },
          { t: 'From `∠A + ∠B = ∠B + ∠C` we get `∠A = ∠C`', r: 'Subtract ∠B from both sides', g: 3 },
          { t: 'From `∠B + ∠C = ∠C + ∠D` we get `∠B = ∠D`', r: 'Subtract ∠C from both sides', g: 3 }] },
      { k: 'c', title: '(c) Diagonals bisect each other', given: 'ABCD is a parallelogram with diagonals AC and BD meeting at E.', prove: '`EA = EC` and `EB = ED`.',
        fig: () => Dg({ w: 300, h: 190, pts: THM_PTS_PAR(), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash'], ['B', 'D', 'a dash']], fill: [[['A', 'E', 'D'], 'a'], [['C', 'E', 'B'], 'c']], lp: { E: [10, 16] } }),
        steps: [
          { t: 'Let the diagonals AC and BD meet at E.', r: 'Construction', g: 1 },
          { t: '`AD = CB`', r: 'Theorem 1(a): opposite sides of a parallelogram are equal', g: 2 },
          { t: '`∠EAD = ∠ECB`', r: 'Alternate angles: AD ∥ BC, transversal AC', g: 2 },
          { t: '`∠EDA = ∠EBC`', r: 'Alternate angles: AD ∥ BC, transversal BD', g: 2 },
          { t: '`△AED ≅ △CEB`', r: 'ASA congruence', g: 3 },
          { t: '`EA = EC` and `EB = ED`', r: 'CPCT (corresponding parts of congruent triangles)', g: 4 }] }]
  },
  {
    id: 't2', n: '2', title: 'Converse of (a): opposite sides equal', kind: 'Theorem', lab: 'identify', tags: ['conv'],
    ifthen: 'If the opposite sides of a quadrilateral are equal, then it is a parallelogram.', converse: 'Theorem 1(a) is the original statement.',
    idea: 'Retrace the proof of 1(a) backwards. The same congruence △ACD ≅ △CAB, but now proved by SSS.',
    uses: ['Congruence (SSS)', 'Alternate angles'], usedBy: ['tiling'], apps: ['Showing a constructed figure is a parallelogram', 'Tiling a triangle (two copies make a parallelogram)'],
    mistakes: ['Forgetting the figure must be a genuine (non-self-intersecting) quadrilateral: an anti-parallelogram has equal opposite sides but is not a parallelogram'], ex: 'Exercise 12.2; End-of-chapter Q1',
    parts: [{ k: '', title: 'Proof', given: 'Quadrilateral ABCD with `AB = DC` and `AD = BC`.', prove: 'ABCD is a parallelogram.',
      fig: () => FIG.quad({ pts: { A: [40, 150], B: [210, 150], C: [270, 50], D: [100, 50] }, ticks: [['A', 'B', 1], ['D', 'C', 1], ['A', 'D', 2], ['B', 'C', 2]], segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash']] }),
      steps: [
        { t: 'Join the diagonal AC.', r: 'Construction', g: 1 },
        { t: '`AB = CD`, `AD = CB` and `AC = CA`', r: 'Given, and the common side AC', g: 2 },
        { t: '`△ACD ≅ △CAB`', r: 'SSS congruence', g: 3 },
        { t: '`∠BAC = ∠DCA` and `∠DAC = ∠BCA`', r: 'CPCT (corresponding parts of congruent triangles)', g: 4 },
        { t: '`AB ∥ DC` and `AD ∥ BC`', r: 'Alternate angles are equal, so the lines are parallel', g: 5 },
        { t: 'ABCD is a parallelogram', r: 'Definition: both pairs of opposite sides are parallel', g: 6 }] }]
  },
  {
    id: 't3', n: '3', title: 'Converse of (b): opposite angles equal', kind: 'Theorem', lab: 'identify', tags: ['conv'],
    ifthen: 'If the opposite angles of a quadrilateral are equal, then it is a parallelogram.', converse: 'Theorem 1(b) is the original statement. Equivalent form: if each pair of adjacent angles is supplementary, then the quadrilateral is a parallelogram.',
    idea: 'The angle sum is 360°, so doubling gives ∠A + ∠B = 180°. Co-interior angles then give the parallel lines.',
    uses: ['Angle sum of a quadrilateral', 'Co-interior angles'], usedBy: ['tiling'], apps: ['Showing a figure is a parallelogram from angle data'],
    mistakes: ['Using only one pair of equal opposite angles (a kite has one pair of equal opposite angles but is not a parallelogram)'], ex: 'Think and Reflect after Theorem 3',
    parts: [{ k: '', title: 'Proof', given: 'Quadrilateral ABCD with `∠A = ∠C` and `∠B = ∠D`.', prove: 'ABCD is a parallelogram.',
      fig: () => FIG.quad({ pts: { A: [40, 150], B: [210, 150], C: [270, 50], D: [100, 50] }, arcs: [['A', 'B', 'D', 'x', 20, 'a'], ['B', 'C', 'A', 'y', 20, 'c'], ['C', 'D', 'B', 'x', 20, 'a'], ['D', 'A', 'C', 'y', 20, 'c']] }),
      steps: [
        { t: '`∠A + ∠B + ∠C + ∠D = 360°`', r: 'Angle sum of a quadrilateral', g: 1 },
        { t: '`2(∠A + ∠B) = 360°`, so `∠A + ∠B = 180°`', r: 'Given: opposite angles are equal', g: 2 },
        { t: '`2(∠B + ∠C) = 360°`, so `∠B + ∠C = 180°`', r: 'Given: opposite angles are equal', g: 2 },
        { t: '`AD ∥ BC`', r: 'Co-interior angles ∠A + ∠B = 180° (transversal AB)', g: 3 },
        { t: '`AB ∥ DC`', r: 'Co-interior angles ∠B + ∠C = 180° (transversal BC)', g: 3 },
        { t: 'ABCD is a parallelogram', r: 'Definition: both pairs of opposite sides are parallel', g: 4 }] }]
  },
  {
    id: 't4', n: '4', title: 'Converse of (c): diagonals bisect each other', kind: 'Theorem', lab: 'identify', tags: ['conv'],
    ifthen: 'If the diagonals of a quadrilateral bisect each other, then it is a parallelogram.', converse: 'Theorem 1(c) is the original statement.',
    idea: 'Two pairs of triangles around E are congruent by SAS (vertically opposite angles at E).',
    uses: ['Congruence (SAS)', 'Vertically opposite angles'], usedBy: ['t5', 'tiling'], apps: ['Midpoint-based constructions', 'Proving a figure from diagonals is a parallelogram'],
    mistakes: ['Equal diagonals do not suffice; the diagonals must *bisect each other*', 'Perpendicular diagonals alone do not suffice either'], ex: 'Exercise 12.2 Q3; End-of-chapter Q4, Q8',
    parts: [{ k: '', title: 'Proof', given: 'Quadrilateral ABCD whose diagonals meet at E with `EA = EC` and `EB = ED`.', prove: 'ABCD is a parallelogram.',
      fig: () => Dg({ w: 300, h: 190, pts: THM_PTS_PAR(), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash'], ['B', 'D', 'a dash']], ticks: [['A', 'E', 1], ['E', 'C', 1], ['B', 'E', 2], ['E', 'D', 2]], lp: { E: [10, 16] } }),
      steps: [
        { t: 'The diagonals meet at E with `EA = EC` and `EB = ED`.', r: 'Given', g: 1 },
        { t: '`∠AED = ∠CEB`', r: 'Vertically opposite angles', g: 2 },
        { t: '`△AED ≅ △CEB`', r: 'SAS congruence', g: 3 },
        { t: '`∠DAE = ∠BCE`', r: 'CPCT (corresponding parts of congruent triangles)', g: 4 },
        { t: '`AD ∥ BC`', r: 'Alternate angles are equal (transversal AC)', g: 5 },
        { t: 'Similarly `△EAB ≅ △ECD`, so `AB ∥ DC`', r: 'SAS, CPCT, then alternate angles', g: 5 },
        { t: 'ABCD is a parallelogram', r: 'Definition: both pairs of opposite sides are parallel', g: 6 }] }]
  },
  {
    id: 't5', n: '5', title: 'One pair of equal and parallel sides', kind: 'Theorem', lab: 'identify', tags: ['conv'],
    ifthen: 'If one pair of opposite sides of a quadrilateral is equal and parallel, then it is a parallelogram.', converse: 'Every parallelogram has this property (it follows from Theorem 1(a) and the definition).',
    idea: 'Parallel sides force the diagonals to intersect; ASA shows the triangles EAB and ECD are congruent, so the diagonals bisect each other and Theorem 4 applies.',
    uses: ['Theorem 4', 'Congruence (ASA)'], usedBy: ['t6', 't7'], apps: ['The key step in proving the Midpoint Theorem (BCRP is a parallelogram)'],
    mistakes: ['Using “one pair parallel and a different pair equal”. The same pair of sides must be both equal and parallel'], ex: 'Exercise 12.1 Q3; Midpoint Theorem proof',
    parts: [{ k: '', title: 'Proof', given: 'Quadrilateral ABCD with `AB ∥ DC` and `AB = DC`.', prove: 'ABCD is a parallelogram.',
      fig: () => Dg({ w: 300, h: 190, pts: THM_PTS_PAR(), segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['A', 'C', 'a dash'], ['B', 'D', 'a dash']], par: [['A', 'B', 1], ['D', 'C', 1]], ticks: [['A', 'B', 1], ['D', 'C', 1]], fill: [[['A', 'E', 'B'], 'a'], [['C', 'E', 'D'], 'c']], lp: { E: [10, 16] } }),
      steps: [
        { t: 'The diagonals AC and BD meet at a point E.', r: 'AB ∥ DC forces ABCD to be convex (Exercise 12.1 Q3)', g: 1 },
        { t: '`∠EAB = ∠ECD`', r: 'Alternate angles: AB ∥ DC, transversal AC', g: 2 },
        { t: '`∠EBA = ∠EDC`', r: 'Alternate angles: AB ∥ DC, transversal BD', g: 2 },
        { t: '`AB = CD`', r: 'Given', g: 2 },
        { t: '`△EAB ≅ △ECD`', r: 'ASA congruence', g: 3 },
        { t: '`EA = EC` and `EB = ED`', r: 'CPCT (corresponding parts of congruent triangles)', g: 4 },
        { t: 'ABCD is a parallelogram', r: 'Theorem 4: the diagonals bisect each other', g: 5 }] }]
  },
  {
    id: 't6', n: '6', title: 'Midpoint Theorem', kind: 'Theorem', lab: 'midpoint', tags: ['mid'],
    ifthen: 'If P and Q are the midpoints of sides AB and AC of △ABC, then PQ ∥ BC and PQ = ½ BC.', converse: 'Theorem 7 (and, in End-of-chapter Exercise 22, other converses).',
    idea: 'Extend PQ to R so that QR = PQ (equivalently draw CR ∥ BA). Then BCRP is a parallelogram, which gives both conclusions.',
    uses: ['Theorem 5', 'Congruence (AAS)'], usedBy: ['t7', 't8', 't9'], apps: ['Perimeter of the medial triangle = half the perimeter', 'Proving midpoints and parallels in a triangle', 'Medians and Varignon proofs'],
    mistakes: ['Applying it when the points are not both midpoints', 'Stating PQ = ½ BC but forgetting PQ ∥ BC (or the reverse)'], ex: 'Exercise 12.3 Q1–Q4; End-of-chapter Q15',
    parts: [{ k: '', title: 'Proof', given: 'In △ABC, P is the midpoint of AB and Q is the midpoint of AC.', prove: '`PQ ∥ BC` and `PQ = ½ BC`.',
      fig: () => { const A = [150, 20], B = [40, 170], C = [270, 170], P = G.mid(A, B), Q = G.mid(A, C), R = [2 * Q[0] - P[0], 2 * Q[1] - P[1]]; return Dg({ w: 300, h: 200, pts: { A, B, C, P, Q, R }, segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'A', ''], ['P', 'R', 'a'], ['C', 'R', 'c dash']], fill: [[['A', 'P', 'Q'], 'a'], [['C', 'R', 'Q'], 'c']], lp: { P: [-12, 2], Q: [-2, -9], R: [14, 0], A: [0, -8] } }); },
      steps: [
        { t: 'Through C draw the line `l` parallel to BA. Extend PQ to meet `l` at R.', r: 'Construction', g: 1 },
        { t: '`AQ = CQ`', r: 'Q is the midpoint of AC', g: 2 },
        { t: '`∠AQP = ∠CQR`', r: 'Vertically opposite angles', g: 2 },
        { t: '`∠APQ = ∠CRQ`', r: 'Alternate angles: AP ∥ RC, transversal PR', g: 2 },
        { t: '`△APQ ≅ △CRQ`', r: 'AAS congruence', g: 3 },
        { t: '`CR = AP` and `PQ = QR`', r: 'CPCT (corresponding parts of congruent triangles)', g: 4 },
        { t: '`CR = BP`', r: 'AP = BP because P is the midpoint of AB', g: 5 },
        { t: 'BCRP is a parallelogram', r: 'Theorem 5: BP and CR are equal and parallel', g: 6 },
        { t: '`PQ ∥ BC`', r: 'PR ∥ BC: opposite sides of a parallelogram are parallel', g: 7 },
        { t: '`PQ = ½PR = ½BC`', r: 'PQ = QR, and PR = BC by Theorem 1(a)', g: 8 }] }]
  },
  {
    id: 't7', n: '7', title: 'Converse of the Midpoint Theorem', kind: 'Theorem', lab: 'midpoint', tags: ['mid'],
    ifthen: 'If P is the midpoint of AB and the line through P parallel to BC meets AC at Q, then Q is the midpoint of AC (and PQ = ½ BC).', converse: 'It is a converse of Theorem 6. In Grade 10 it generalises to the Basic Proportionality Theorem.',
    idea: 'Run the proof of the Midpoint Theorem backwards. A second proof uses the fact that only one line through P is parallel to BC.',
    uses: ['Theorem 6 or Theorem 5', 'Uniqueness of the parallel through a point', 'Congruence (AAS)'], usedBy: ['t8'], apps: ['Showing a line bisects a segment (Exercise 12.3 Q2)', 'Trapezium mid-segment (End-of-chapter Q7)', 'Trisecting a segment'],
    mistakes: ['Using it when P is not a midpoint. A parallel through a non-midpoint does not bisect the third side'], ex: 'Exercise 12.3 Q2, Q3; End-of-chapter Q7, Q12, Q15(ii)',
    parts: [{ k: '', title: 'Proof (running the proof backwards)', given: 'In △ABC, P is the midpoint of AB. The line through P parallel to BC meets AC at Q.', prove: 'Q is the midpoint of AC, and `PQ = ½ BC`.',
      fig: () => { const A = [150, 20], B = [40, 170], C = [270, 170], P = G.mid(A, B), Q = G.mid(A, C), R = [2 * Q[0] - P[0], 2 * Q[1] - P[1]]; return Dg({ w: 300, h: 200, pts: { A, B, C, P, Q, R }, segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'A', ''], ['P', 'R', 'a'], ['C', 'R', 'c dash']], par: [['P', 'Q', 1], ['B', 'C', 1]], lp: { P: [-12, 2], Q: [-2, -9], R: [14, 0], A: [0, -8] } }); },
      steps: [
        { t: 'Through C draw the line parallel to BA, meeting line PQ at R.', r: 'Construction', g: 1 },
        { t: 'BCRP is a parallelogram', r: 'BP ∥ CR (construction) and PR ∥ BC (given)', g: 2 },
        { t: '`CR = BP = PA`', r: 'Opposite sides of a parallelogram; P is the midpoint of AB', g: 3 },
        { t: '`∠AQP = ∠CQR` and `∠APQ = ∠CRQ`', r: 'Vertically opposite angles; alternate angles (AP ∥ RC)', g: 4 },
        { t: '`△APQ ≅ △CRQ`', r: 'AAS congruence', g: 5 },
        { t: '`AQ = QC`, so Q is the midpoint of AC', r: 'CPCT (corresponding parts of congruent triangles)', g: 6 },
        { t: '`PQ = QR`, so `PQ = ½PR = ½BC`', r: 'CPCT, and PR = BC (opposite sides of a parallelogram)', g: 6 }] }],
    alt: 'Second proof. Let M be the midpoint of AC. By the Midpoint Theorem PM ∥ BC. There is only one line through P parallel to BC, so line PM and line PQ coincide. They therefore meet AC at the same point: M = Q.'
  },
  {
    id: 't8', n: '8', title: 'Centroid Theorem', kind: 'Theorem', lab: 'centroid', tags: ['med'],
    ifthen: 'The three medians of a triangle pass through one point (the centroid), which divides each median in the ratio 2 : 1 with the longer part towards the vertex.', converse: 'The centroid is the unique point that divides each median 2 : 1 from the vertex.',
    idea: 'Bisect BM and CM. Two applications of the Midpoint Theorem give congruent triangles, and the 2 : 1 ratio follows. A ratio fixes a unique point, so all three medians meet.',
    uses: ['Theorem 6 (Midpoint Theorem)', 'Congruence (ASA)'], usedBy: [], apps: ['Finding median lengths: AG = 2/3 AD', 'Cut-and-reassemble puzzles (End-of-chapter Q6)', 'Trisecting a segment'],
    mistakes: ['Reversing the ratio (the longer part is towards the vertex)', 'Applying 2 : 1 to angle bisectors or altitudes, which do not have this property'], ex: 'End-of-chapter Q6, Q12(ii)',
    parts: [{ k: '', title: 'Proof', given: 'In △ABC, P, Q are midpoints of AB, AC. The medians BQ and CP meet at M.', prove: '`CM : MP = 2 : 1` and `BM : MQ = 2 : 1`, and the third median also passes through M.',
      fig: () => { const A = [150, 20], B = [30, 175], C = [270, 175], M = G.cen(A, B, C); return Dg({ w: 300, h: 200, pts: { A, B, C, P: G.mid(A, B), Q: G.mid(A, C), M, X: G.mid(B, M), Y: G.mid(C, M) }, segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'A', ''], ['B', 'Q', 'a'], ['C', 'P', 'a'], ['P', 'Q', 'c'], ['X', 'Y', 'c']], lp: { P: [-12, 0], Q: [12, 0], M: [12, -3], X: [-12, 8], Y: [12, 8] } }); },
      steps: [
        { t: 'Let medians BQ and CP meet at M. Let X, Y be the midpoints of BM and CM.', r: 'Construction', g: 1 },
        { t: '`PQ ∥ BC` and `PQ = ½BC`', r: 'Midpoint Theorem in △ABC', g: 2 },
        { t: '`XY ∥ BC` and `XY = ½BC`', r: 'Midpoint Theorem in △MBC', g: 2 },
        { t: '`PQ ∥ XY` and `PQ = XY`', r: 'Both are parallel to BC and equal to ½BC', g: 3 },
        { t: '`△MPQ ≅ △MYX`', r: 'ASA congruence (alternate angles, PQ = XY)', g: 4 },
        { t: '`MP = MY = YC` and `MQ = MX = XB`', r: 'CPCT; X and Y are midpoints of BM and CM', g: 5 },
        { t: '`CM : MP = 2 : 1` and `BM : MQ = 2 : 1`', r: 'CM = MY + YC = 2MP, and BM = 2MQ', g: 6 },
        { t: 'Medians AR and BQ meet at N and `BN : NQ = 2 : 1`', r: 'Same argument with medians AR and BQ', g: 7 },
        { t: 'M = N, so all three medians pass through M', r: 'Only one point divides BQ in the ratio 2 : 1 from B', g: 8 }] }]
  },
  {
    id: 't9', n: '9', title: 'Varignon’s theorem (Midpoint Theorem for quadrilaterals)', kind: 'Theorem', lab: 'varignon', tags: ['var'],
    ifthen: 'If P, Q, R, S are the midpoints of the sides AB, BC, CD, DA of a quadrilateral ABCD, then PQRS is a parallelogram.', converse: 'Exercise 14 asks whether four points on the sides forming a parallelogram must be midpoints. They need not be.',
    idea: 'Each side of PQRS is the midpoint segment of a triangle cut off by a diagonal, so it is parallel to a diagonal of ABCD.',
    uses: ['Theorem 6 (Midpoint Theorem)'], usedBy: ['tiling'], apps: ['Tiling Method 2', 'PQ = ½AC, QR = ½BD: shapes of PQRS from the diagonals', 'Works for non-convex and self-intersecting 4-gons'],
    mistakes: ['Thinking PQRS is always a rectangle or a rhombus (it is a general parallelogram)', 'Forgetting the proof needs the diagonals AC and BD as the “third sides”'], ex: 'Exercise 12.3 Q4, Q5; End-of-chapter Q13, Q14',
    parts: [{ k: '', title: 'Proof', given: 'P, Q, R, S are the midpoints of AB, BC, CD, DA of quadrilateral ABCD.', prove: 'PQRS is a parallelogram.',
      fig: () => { const A = [40, 130], B = [90, 25], C = [265, 70], D = [235, 180]; return Dg({ w: 300, h: 200, pts: { A, B, C, D, P: G.mid(A, B), Q: G.mid(B, C), R: G.mid(C, D), S: G.mid(D, A) }, segs: [['A', 'B', ''], ['B', 'C', ''], ['C', 'D', ''], ['D', 'A', ''], ['P', 'Q', 'a'], ['Q', 'R', 'a'], ['R', 'S', 'a'], ['S', 'P', 'a'], ['A', 'C', 'dash thin'], ['B', 'D', 'dash thin']], lp: { P: [-10, -4], Q: [12, -6], R: [14, 6], S: [-2, 16] } }); },
      steps: [
        { t: '`PQ ∥ AC`', r: 'Midpoint Theorem in △ABC (P, Q midpoints of AB, BC)', g: 1 },
        { t: '`SR ∥ AC`', r: 'Midpoint Theorem in △ADC (S, R midpoints of DA, CD)', g: 1 },
        { t: '`QR ∥ BD`', r: 'Midpoint Theorem in △BCD (Q, R midpoints of BC, CD)', g: 1 },
        { t: '`PS ∥ BD`', r: 'Midpoint Theorem in △BAD (P, S midpoints of AB, DA)', g: 1 },
        { t: '`PQ ∥ SR` and `QR ∥ PS`', r: 'Two lines parallel to the same line are parallel to each other', g: 2 },
        { t: 'PQRS is a parallelogram', r: 'Definition: both pairs of opposite sides are parallel', g: 3 }] }]
  }
];
const REASON_POOL = ['Given', 'Construction', 'Common side', 'ASA congruence', 'SAS congruence', 'SSS congruence', 'AAS congruence', 'RHS congruence', 'Vertically opposite angles', 'Angle sum of a triangle is 180°', 'Pythagoras theorem', 'Definition of a median', 'Theorem 4: the diagonals bisect each other', 'Theorem 2: opposite sides are equal', 'Alternate angles are equal, so the lines are parallel', 'Co-interior angles are supplementary', 'CPCT (corresponding parts of congruent triangles)', 'Midpoint Theorem'];
const thmById = id => THMS.find(t => t.id === id);

/* dependency map data */
const MAP_NODES = [
  { id: 'cong', label: 'Congruence tests (SSS SAS ASA AAS)', layer: 0, row: 0, base: 1 },
  { id: 'ang', label: 'Alternate and co-interior angles', layer: 0, row: 1, base: 1 },
  { id: 'sum', label: 'Angle sum 360°', layer: 0, row: 2, base: 1 },
  { id: 'uniq', label: 'One parallel through a point', layer: 0, row: 3, base: 1 },
  { id: 't1', label: 'Thm 1 Properties', layer: 1, row: 0, thm: 't1' },
  { id: 't2', label: 'Thm 2 Converse (a)', layer: 1, row: 1, thm: 't2' },
  { id: 't3', label: 'Thm 3 Converse (b)', layer: 1, row: 2, thm: 't3' },
  { id: 't4', label: 'Thm 4 Converse (c)', layer: 2, row: 0, thm: 't4' },
  { id: 't5', label: 'Thm 5 Equal and parallel', layer: 3, row: 0, thm: 't5' },
  { id: 't6', label: 'Thm 6 Midpoint Theorem', layer: 4, row: 0, thm: 't6' },
  { id: 't7', label: 'Thm 7 Converse', layer: 5, row: 0, thm: 't7' },
  { id: 't8', label: 'Thm 8 Centroid', layer: 5, row: 1, thm: 't8' },
  { id: 't9', label: 'Thm 9 Varignon', layer: 5, row: 2, thm: 't9' },
  { id: 'til', label: 'Tiling with any 4-gon', layer: 6, row: 1, route: 'learn-u6' }
];
const MAP_EDGES = [['cong', 't1'], ['ang', 't1'], ['ang', 't2'], ['cong', 't2'], ['sum', 't3'], ['ang', 't3'], ['t1', 't4', 'x'], ['cong', 't4'], ['t4', 't5'], ['ang', 't5'], ['t5', 't6'], ['cong', 't6'], ['t6', 't7'], ['uniq', 't7'], ['t5', 't7'], ['t6', 't8'], ['cong', 't8'], ['t6', 't9'], ['t9', 'til'], ['t2', 'til'], ['t3', 'til'], ['t4', 'til']];
const MAP_CONV = [['t1', 't2'], ['t1', 't3'], ['t1', 't4'], ['t6', 't7']];

/* glossary */
const GLOSS = [
  ['Quadrilateral (4-gon)', 'Four distinct points A, B, C, D in a plane with no three collinear, together with the segments AB, BC, CD, DA, provided every other point lies on exactly one segment.', 'learn-u1'],
  ['Vertex', 'A corner point of the quadrilateral: A, B, C, D.', 'learn-u1'],
  ['Side (edge)', 'One of the four segments AB, BC, CD, DA.', 'learn-u1'],
  ['Diagonal', 'A segment joining two vertices that are not adjacent: AC and BD.', 'learn-u1'],
  ['Adjacent sides / angles / vertices', 'Sides sharing an endpoint, angles at the two ends of a side, and the two endpoints of a side.', 'learn-u1'],
  ['Opposite sides / angles', 'Sides with no common endpoint (AB and CD), angles at vertices that are not adjacent (∠A and ∠C).', 'learn-u1'],
  ['Internal (interior) angle', 'The angle at a vertex measured on the inside of the quadrilateral; it can exceed 180° in a non-convex quadrilateral.', 'learn-u1'],
  ['Convex quadrilateral', 'All interior angles are less than 180°; equivalently the diagonals intersect.', 'learn-u1'],
  ['Non-convex quadrilateral', 'Has one interior angle greater than 180° (a dent), e.g. DART. Its diagonals do not intersect.', 'learn-u1'],
  ['Self-intersecting quadrilateral', 'Two non-adjacent sides cross each other (like CUTS). Not a quadrilateral in the ordinary sense.', 'learn-u1'],
  ['Non-planar quadrilateral', 'Four vertices that do not all lie in one plane (like BENT).', 'learn-u1'],
  ['Collinear points', 'Points lying on one straight line.', 'learn-u1'],
  ['Transversal', 'A line that cuts two or more other lines.', 'learn-u2'],
  ['Alternate angles', 'Equal angles on opposite sides of a transversal between two parallel lines.', 'learn-u2'],
  ['Co-interior angles', 'Angles on the same side of a transversal between two parallel lines; they add up to 180°.', 'learn-u2'],
  ['Parallelogram', 'A quadrilateral whose opposite sides are parallel.', 'learn-u2'],
  ['Rhombus', 'A parallelogram with all sides equal (equivalently two adjacent sides equal).', 'learn-u2'],
  ['Rectangle', 'A parallelogram with a right angle (so all angles are right angles).', 'learn-u2'],
  ['Square', 'A quadrilateral that is both a rectangle and a rhombus.', 'learn-u2'],
  ['Trapezium', 'A quadrilateral with at least one pair of parallel sides (in this chapter, AB ∥ DC).', 'learn-u2'],
  ['Converse', 'Swaps the “if” and “then” parts of a statement. A converse of a true statement need not be true.', 'learn-u2'],
  ['CPCT', 'Corresponding parts of congruent triangles are equal.', 'thm-t1'],
  ['Midpoint', 'The point of a segment that divides it into two equal parts.', 'learn-u3'],
  ['Midpoint Theorem', 'The segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length.', 'thm-t6'],
  ['Auxiliary construction', 'An extra line or point added to a figure to make a proof possible (e.g. the line through C parallel to BA).', 'learn-u3'],
  ['Median', 'A segment joining a vertex of a triangle to the midpoint of the opposite side.', 'learn-u4'],
  ['Concurrent lines', 'Lines passing through one common point.', 'learn-u4'],
  ['Centroid', 'The common point of the three medians; it divides each median 2 : 1 from the vertex.', 'thm-t8'],
  ['Varignon parallelogram', 'The parallelogram formed by joining the midpoints of consecutive sides of a quadrilateral.', 'thm-t9'],
  ['Tiling (tessellation)', 'Covering the plane with copies of shapes with no gaps and no overlaps.', 'learn-u6'],
  ['Aperiodic tiling', 'A tiling that never repeats exactly, such as the 2023 “hat” tiling.', 'learn-u6'],
  ['Linkage', 'A mechanism of bars joined at pivots; a four-bar linkage can take convex, non-convex and self-intersecting positions.', 'learn-u1'],
  ['Pantograph', 'A parallelogram-based device that makes exact scaled copies of a drawing.', 'learn-u2'],
  ['Scissors congruence', 'Whether one straight-sided figure can be cut into pieces and reassembled into another.', 'learn-u4']
].map(([t, d, r], i) => ({ id: 'g' + i, t, d, r }));

/* flashcards: id, front, back, tag */
const CARDS = [
  ['Define a quadrilateral ABCD.', 'Four distinct points in a plane, no three collinear; the points on AB, BC, CD, DA such that every point other than the vertices lies on exactly one segment.', 'def'],
  ['What makes a quadrilateral convex?', 'All interior angles are less than 180° (equivalently, its diagonals intersect).', 'def'],
  ['How can the interior angle of a non-convex quadrilateral exceed 180°?', 'At the dent vertex the interior angle is a reflex angle; the four interior angles still add up to 360°.', 'def'],
  ['Why is a bow-tie (CUTS) not an ordinary quadrilateral?', 'Points at the crossing lie on two sides, violating “exactly one segment”.', 'def'],
  ['Name the diagonals of ABCD.', 'AC and BD.', 'def'],
  ['Theorem 1(a)', 'Opposite sides of a parallelogram are equal.', 'par'],
  ['Theorem 1(b)', 'Opposite angles of a parallelogram are equal. Adjacent angles are supplementary.', 'par'],
  ['Theorem 1(c)', 'The diagonals of a parallelogram bisect each other.', 'par'],
  ['Theorem 2', 'Opposite sides equal ⇒ parallelogram (SSS on △ACD and △CAB).', 'conv'],
  ['Theorem 3', 'Opposite angles equal ⇒ parallelogram (angle sum gives ∠A + ∠B = 180°).', 'conv'],
  ['Theorem 4', 'Diagonals bisect each other ⇒ parallelogram (SAS twice).', 'conv'],
  ['Theorem 5', 'One pair of opposite sides equal AND parallel ⇒ parallelogram.', 'conv'],
  ['Which congruence test proves 1(a)? Which proves Theorem 2?', '1(a): ASA. Theorem 2: SSS. Both use the same triangles △ACD ≅ △CAB.', 'conv'],
  ['Which congruence test proves Theorem 4?', 'SAS (EA = EC, ∠AED = ∠CEB, ED = EB).', 'conv'],
  ['Is “diagonals equal ⇒ rectangle” true?', 'Not for every quadrilateral (isosceles trapezium). It is true for a parallelogram: a parallelogram with equal diagonals is a rectangle.', 'par'],
  ['A parallelogram with a right angle is a…', 'Rectangle.', 'par'],
  ['A rhombus with perpendicular diagonals: is it a square?', 'No. Every rhombus has perpendicular diagonals. A square needs a right angle as well.', 'par'],
  ['Midpoint Theorem (Theorem 6)', 'The segment joining midpoints of two sides of a triangle is parallel to the third side and half its length.', 'mid'],
  ['Key construction in the Midpoint Theorem proof', 'Draw a line through C parallel to BA and extend PQ to meet it at R; then BCRP is a parallelogram.', 'mid'],
  ['Converse of the Midpoint Theorem (Theorem 7)', 'The line through the midpoint of one side parallel to another side bisects the third side.', 'mid'],
  ['Second proof of Theorem 7 uses…', 'The uniqueness of the line through a given point parallel to a given line.', 'mid'],
  ['Medians: what is special?', 'They are concurrent at the centroid, which divides each median 2 : 1 (longer part to the vertex).', 'med'],
  ['If a median is 12 cm, how far is the centroid from the vertex?', '8 cm (2/3 of 12).', 'med'],
  ['How does the proof of Theorem 8 get a 2 : 1 ratio?', 'Bisect BM and CM at X and Y, use the Midpoint Theorem twice (PQ = XY = ½BC) and congruent triangles MPQ and MYX.', 'med'],
  ['Why do all three medians pass through one point?', 'Two pairs of medians both divide BQ in the ratio 2 : 1, and only one point of BQ does that.', 'med'],
  ['Varignon’s theorem', 'The midpoints of the sides of any quadrilateral form a parallelogram.', 'var'],
  ['How long are the sides of the Varignon parallelogram?', 'Half the diagonals of ABCD: PQ = SR = ½AC, QR = PS = ½BD.', 'var'],
  ['When is the Varignon parallelogram a rhombus?', 'When the diagonals of ABCD are equal.', 'var'],
  ['When is the Varignon parallelogram a rectangle?', 'When the diagonals of ABCD are perpendicular.', 'var'],
  ['When is the Varignon parallelogram a square?', 'When the diagonals of ABCD are equal and perpendicular.', 'var'],
  ['Does Varignon’s theorem hold for a non-convex quadrilateral?', 'Yes. The proof uses only the Midpoint Theorem in four triangles.', 'var'],
  ['What is the area of the Varignon parallelogram of a convex quadrilateral?', 'Half the area of the quadrilateral.', 'var'],
  ['Why can any 4-gon tile the plane? (idea)', 'Four angles add up to 360°, so four copies fit around a point; half-turns about side midpoints continue the pattern.', 'til'],
  ['Describe Method 1 of tiling', 'Rotate a copy by 180° about the midpoint of each side, repeatedly.', 'til'],
  ['Describe Method 2 of tiling', 'Draw the grid of Varignon parallelograms, place copies of the quadrilateral on alternate cells; the gaps are further copies.', 'til'],
  ['Why does a regular pentagon not tile the plane?', 'Its angle is 108°, and 360 is not a multiple of 108.', 'til'],
  ['How do you tile the plane with a triangle?', 'Two copies (one rotated 180° about the midpoint of a side) form a parallelogram, which tiles.', 'til'],
  ['Sum of interior angles of a quadrilateral (even non-convex)?', '360°.', 'def'],
  ['Sum of angles of a self-intersecting quadrilateral?', 'Less than 360° (for crossing sides AB and CD meeting at E the sum is 360° − 2∠AED).', 'def'],
  ['Number of diagonals of an n-gon', 'n(n − 3)/2. (4-gon: 2, 5-gon: 5, 6-gon: 9.)', 'def'],
  ['Sum of interior angles of an n-gon', '(n − 2) × 180°.', 'def']
].map(([f, b, tag], i) => ({ id: 'c' + i, f, b, tag }));

/* one-page revision sheets */
const SHEETS = [
  { id: 'sh1', title: 'Theorems at a glance', blocks: [
    ['table', ['No.', 'Statement', 'Key idea'], [
      ['1(a)', 'Parallelogram: opposite sides equal', 'Diagonal, ASA'], ['1(b)', 'Opposite angles equal', 'Co-interior angles'], ['1(c)', 'Diagonals bisect each other', 'ASA / AAS'],
      ['2', 'Opposite sides equal ⇒ parallelogram', 'SSS'], ['3', 'Opposite angles equal ⇒ parallelogram', 'Angle sum 360°'], ['4', 'Diagonals bisect ⇒ parallelogram', 'SAS'],
      ['5', 'One pair equal and parallel ⇒ parallelogram', 'ASA then Thm 4'], ['6', 'Midpoint Theorem', 'Extend PQ; BCRP parallelogram'], ['7', 'Converse of Thm 6', 'Reverse proof / unique parallel'],
      ['8', 'Medians concurrent, 2 : 1', 'Bisect BM, CM; Thm 6 twice'], ['9', 'Varignon', 'Thm 6 in four triangles']]]] },
  { id: 'sh2', title: 'Formulas and ratios', blocks: [
    ['list', ['Quadrilateral angle sum: `360°`. n-gon angle sum: `(n − 2) × 180°`. Diagonals of an n-gon: `n(n − 3)/2`.', 'Midpoint Theorem: `PQ = ½ BC`, `PQ ∥ BC`.', 'Trapezium mid-segment (AB ∥ DC, E, F midpoints of AD, BC): `EF = ½(AB + CD)`.', 'Centroid: `AG : GD = 2 : 1`, `AG = ⅔ AD`, `GD = ⅓ AD`.', 'Varignon: `PQ = SR = ½AC`, `QR = PS = ½BD`. Area of PQRS = ½ area of ABCD (convex).', 'Parallelogram: adjacent angles add to `180°`; if one angle is x, the others are `180° − x`, x, `180° − x`.', 'Quadrilateral with sides a ≤ b ≤ c ≤ d exists only if `a + b + c > d` (End-of-chapter Q19).']]] },
  { id: 'sh3', title: 'Which test do I use?', blocks: [
    ['table', ['You know…', 'Conclude', 'Use'], [
      ['Both pairs of opposite sides parallel', 'Parallelogram', 'Definition'], ['Both pairs of opposite sides equal', 'Parallelogram', 'Theorem 2'], ['Both pairs of opposite angles equal', 'Parallelogram', 'Theorem 3'],
      ['Diagonals bisect each other', 'Parallelogram', 'Theorem 4'], ['One pair of sides equal and parallel', 'Parallelogram', 'Theorem 5'], ['Midpoints of two sides of a triangle', 'Segment ∥ third side, half length', 'Theorem 6'],
      ['Midpoint of one side + parallel to another', 'Bisects the third side', 'Theorem 7'], ['Median lengths', '2 : 1 division', 'Theorem 8'], ['Midpoints of 4 sides', 'Parallelogram', 'Theorem 9']]]] },
  { id: 'sh4', title: 'Proof strategies', blocks: [
    ['list', ['**Parallel and equal ⇒ parallelogram.** If you can get one pair of sides both equal and parallel, Theorem 5 finishes it.', '**Midpoints in a triangle** ⇒ think Midpoint Theorem. **Midpoint + parallel** ⇒ think Theorem 7.', '**Join a diagonal** to split a quadrilateral into two triangles and use congruence.', '**Extend a segment** by its own length to build a parallelogram.', '**Prove a converse** by running the proof backwards, justifying every step.', '**To show M = N**, show both divide the same segment in the same ratio (centroid proof).', 'Always give a **reason** for each line: Given, Construction, a theorem name, a congruence test, CPCT.']]] },
  { id: 'sh5', title: 'Common mistakes', blocks: [
    ['list', ['Using Theorem 5 with a *different* pair of sides equal and parallel.', 'Saying “diagonals equal ⇒ rectangle” without checking the figure is a parallelogram.', 'Reversing the 2 : 1 centroid ratio.', 'Using the Midpoint Theorem for points that are not midpoints.', 'Assuming every quadrilateral is convex, or assuming the diagonals always intersect.', 'Claiming a Varignon parallelogram is a rectangle in general.', 'Calling a 4-gon “a parallelogram” because it has two equal sides.', 'Quoting “opposite sides equal” for a self-intersecting 4-gon.']]] },
  { id: 'sh6', title: 'Classification of quadrilaterals', blocks: [
    ['table', ['Shape', 'Sides', 'Angles', 'Diagonals'], [
      ['Parallelogram', 'Opposite sides parallel and equal', 'Opposite equal; adjacent add to 180°', 'Bisect each other'],
      ['Rectangle', 'Opposite sides equal and parallel', 'All 90°', 'Equal and bisect each other'],
      ['Rhombus', 'All four equal', 'Opposite equal', 'Perpendicular, bisect each other and the angles'],
      ['Square', 'All four equal', 'All 90°', 'Equal, perpendicular, bisect each other'],
      ['Trapezium', 'One pair parallel', 'Co-interior angles on each leg add to 180°', 'Not special in general'],
      ['Isosceles trapezium', 'One pair parallel, legs equal', 'Base angles equal', 'Equal (not bisecting)'],
      ['Kite', 'Two pairs of adjacent sides equal', 'One pair of opposite angles equal', 'One diagonal bisects the other at 90°']]]] }
];
