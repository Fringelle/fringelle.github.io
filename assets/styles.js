/* Style library. Every record needs a stylist's sign-off before live use.
   cm: length of the side sections measured from the parting. */
window.LENGTHS = [
  { id: 'cropped', label: 'Cropped', cm: 4 },
  { id: 'short', label: 'Covers the ear', cm: 12 },
  { id: 'jaw', label: 'Jaw', cm: 25 },
  { id: 'collarbone', label: 'Collarbone', cm: 35 },
  { id: 'long', label: 'Past the shoulders', cm: 50 }
];

window.STYLES = [
  {
    id: 'layers', name: 'Long layers, curtain fringe', photo: 'layers', length: 'long', cm: 50,
    hair: ['straight', 'wavy', 'curly'], density: ['medium', 'thick'], aims: ['length', 'bulk'],
    upkeep: 2, daily: 3, skill: 3, minutes: 60, trim: 10,
    line: 'Keeps the length and takes weight off the ends.',
    wash: ['Wash first', 'Cut damp and combed flat so the layers match on both sides. Check the fringe once it is dry, because wavy hair lifts.'],
    steps: [
      ['Set the length', 'Four sections. Comb straight down and take off only what is damaged.', 0],
      ['Build the layers', 'Vertical sections from the crown, lifted straight out from the head and over-directed back to keep length at the front.', 90],
      ['Frame the face', 'Bring the front section forward and slide cut from the cheekbone to the collarbone.', 45],
      ['Cut the fringe', 'Small triangle at the parting. Cut longer than the target, dry it, then point cut to the cheekbone.', 0]
    ],
    finish: 'Light mousse at the root. Rough dry, then bend the front pieces away from the face with a large round brush.',
    path: 'M62 76C66 44 92 28 116 31C150 35 168 62 170 98C172 138 180 176 176 222L108 214C112 180 106 150 98 126C92 112 84 104 74 103C67 94 64 84 62 76Z'
  },
  {
    id: 'lob', name: 'Collarbone lob', photo: 'lob', length: 'collarbone', cm: 35,
    hair: ['straight', 'wavy'], density: ['fine', 'medium', 'thick'], aims: ['easy', 'volume'],
    upkeep: 2, daily: 2, skill: 2, minutes: 45, trim: 8,
    line: 'A clean edge at the collarbone that still ties back.',
    wash: ['Wash first', 'Cut wet for a straight edge. Dry it, then check the line again with the client standing.'],
    steps: [
      ['Cut the guide', 'Part from forehead to nape. Take a thin section at the nape and cut it square, with no lift.', 0],
      ['Drop to the guide', 'Bring down horizontal sections and cut each to the first line with even tension.', 0],
      ['Join the sides', 'Comb the sides down in their natural fall and connect them to the back.', 0],
      ['Soften the ends', 'Point cut into the last centimetre. On thick hair, remove a little weight underneath.', 45]
    ],
    finish: 'Heat protection, then a loose bend through the middle with the ends left straight.',
    path: 'M62 76C66 44 92 28 116 31C150 35 166 62 168 98C170 126 174 150 172 172L92 168C97 150 95 130 91 112C86 96 78 84 62 76Z'
  },
  {
    id: 'bob', name: 'Graduated bob', photo: 'bob', length: 'jaw', cm: 25,
    hair: ['straight', 'wavy'], density: ['fine', 'medium', 'thick'], aims: ['volume'],
    upkeep: 4, daily: 3, skill: 4, minutes: 60, trim: 6,
    line: 'Shorter at the nape so the back sits full and round.',
    wash: ['Wash first', 'Cut wet. The graduation depends on clean sections and the same tension throughout.'],
    steps: [
      ['Shape the nape', 'Cut the nape section close to the head and check both corners are level.', 0],
      ['Stack the back', 'Diagonal sections lifted about 45 degrees. Keep the same lift all the way up to the widest part of the head.', 45],
      ['Carry the line forward', 'Lower the lift as you move to the sides so they stay heavier and reach the jaw.', 0],
      ['Refine when dry', 'Blow dry smooth, check the outline and clean the neckline.', null]
    ],
    finish: 'Smoothing cream and a medium round brush, turned under at the jaw.',
    path: 'M62 76C66 42 92 24 118 28C154 32 174 64 172 96C170 124 156 142 146 152C124 152 106 152 86 152C93 138 93 124 91 112C86 96 78 84 62 76Z'
  },
  {
    id: 'shag', name: 'Shoulder shag', length: 'collarbone', cm: 38,
    hair: ['wavy', 'curly'], density: ['medium', 'thick'], aims: ['volume', 'bulk', 'easy'],
    upkeep: 2, daily: 1, skill: 4, minutes: 60, trim: 10,
    line: 'Short crown layers that let natural wave do the work.',
    wash: ['Wash first, finish dry', 'Set the shape damp. Dry it in its natural pattern and refine what you can see.'],
    steps: [
      ['Set the outline', 'Cut the length a little longer than the target to allow for lift.', 0],
      ['Shorten the crown', 'Lift the crown straight up and cut a short guide.', 90],
      ['Connect the layers', 'Work down from the crown guide in vertical sections, keeping the corners soft.', 90],
      ['Break up the fringe', 'Point cut a light fringe and blend it into the side layers when dry.', 45]
    ],
    finish: 'Salt spray or curl cream, scrunched in. Dry with a diffuser.',
    path: 'M58 88C56 48 84 22 116 26C156 28 172 60 174 92L182 118L174 130L184 156L172 164L176 186L98 178L104 158L92 150L98 128C94 112 86 98 78 90L72 94L67 88L62 93Z'
  },
  {
    id: 'pixie', name: 'Soft pixie', length: 'cropped', cm: 8,
    hair: ['straight', 'wavy'], density: ['fine', 'medium'], aims: ['easy', 'volume'],
    upkeep: 5, daily: 2, skill: 4, minutes: 60, trim: 5,
    line: 'Close at the nape with length left on top to sweep over.',
    wash: ['Wash first', 'Cut damp for control, then refine around the ears and nape when dry.'],
    steps: [
      ['Take the nape down', 'Scissor over comb, following the head shape.', 0],
      ['Shape the sides', 'Vertical sections, cut close and kept soft in front of the ear.', 45],
      ['Layer the top', 'Lift straight up. Keep the front longer than the crown.', 90],
      ['Add texture', 'Point cut the top and fringe on dry hair.', 90]
    ],
    finish: 'A pea of matte paste worked in from the back forward.',
    path: 'M56 92C58 50 86 26 116 30C150 33 164 62 162 92C160 114 152 132 144 146C138 138 134 126 128 112C120 104 112 100 104 104L100 118C96 108 90 98 82 90C74 86 64 91 56 92Z'
  },
  {
    id: 'rounded', curl: true, name: 'Rounded curls', length: 'jaw', cm: 24,
    hair: ['curly', 'coily'], density: ['medium', 'thick'], aims: ['volume', 'bulk'],
    upkeep: 3, daily: 2, skill: 5, minutes: 75, trim: 10,
    line: 'An even, rounded shape cut to how each curl sits.',
    wash: ['Cut dry, wash after', 'Start on clean, dry, stretched-out curls in their natural pattern. Wet hair hides how much each curl shrinks.'],
    steps: [
      ['Read the pattern', 'Look for tighter and looser areas and agree the finished width with the client.', null],
      ['Set the outline', 'Cut curl by curl at the bend, starting at the back.', 45],
      ['Round the shape', 'Lift sections out from the head and remove corners a little at a time.', 90],
      ['Wash and check', 'Cleanse, condition and dry, then even out any curls that sit outside the shape.', null]
    ],
    finish: 'Leave-in conditioner and gel on soaking hair. Diffuse without touching.',
    path: 'M54 96C40 84 46 58 62 52C64 32 90 18 108 24C130 12 158 28 162 46C184 54 190 82 178 96C190 114 180 138 164 142C154 156 132 154 122 146C108 148 96 138 98 122C90 116 84 106 76 100C68 104 58 102 54 96Z'
  },
  {
    id: 'crop', name: 'Textured crop', length: 'cropped', cm: 5,
    hair: ['straight', 'wavy', 'curly'], density: ['fine', 'medium', 'thick'], aims: ['easy', 'volume'],
    upkeep: 4, daily: 1, skill: 2, minutes: 35, trim: 4,
    line: 'Short sides and a broken-up top worn forward.',
    wash: ['Clipper dry, then wash', 'Clippers need clean, dry hair. Wash out the clippings, then cut the top damp.'],
    steps: [
      ['Taper the sides', 'Longest guard first, then work down towards the ear and nape.', null],
      ['Blend the corner', 'Scissor over comb where the sides meet the top.', 45],
      ['Cut the top', 'Lift straight up and cut to an even length, front to back.', 90],
      ['Break up the fringe', 'Point cut deeply so the front edge is uneven.', 45]
    ],
    finish: 'Matte clay on dry hair, pushed forward with the fingers.',
    path: 'M54 88L58 74C62 46 88 30 114 32C146 35 160 60 160 88C160 106 154 120 148 130C140 122 134 112 128 104C116 98 104 98 98 106C96 98 94 90 88 84L80 90L74 82L66 90L60 82Z'
  },
  {
    id: 'sidepart', name: 'Side part with taper', length: 'cropped', cm: 7,
    hair: ['straight', 'wavy'], density: ['fine', 'medium', 'thick'], aims: ['easy', 'bulk'],
    upkeep: 4, daily: 3, skill: 3, minutes: 40, trim: 4,
    line: 'Neat around the ear, combed over from a natural parting.',
    wash: ['Wash first', 'Wet hair shows the natural parting and any crown swirl. Finish the neckline dry.'],
    steps: [
      ['Find the parting', 'Comb back wet and let it fall. Follow where it opens.', null],
      ['Taper the sides', 'Scissor over comb from the ear up, leaving weight near the parting.', 0],
      ['Cut the top', 'Lift and over-direct towards the parting so the far side stays longer.', 90],
      ['Clean the edges', 'Trimmer around the ear and a tapered neckline.', null]
    ],
    finish: 'Water-based pomade on damp hair, combed through and left.',
    path: 'M58 80C58 48 86 26 116 29C148 32 162 60 161 88C160 108 154 122 148 134C142 126 138 114 130 104C118 98 106 100 102 112C98 104 98 94 96 84C82 78 68 78 58 80Z'
  },
  {
    id: 'fade', name: 'Low fade, short quiff', length: 'cropped', cm: 7,
    hair: ['straight', 'wavy', 'curly', 'coily'], density: ['medium', 'thick'], aims: ['volume'],
    upkeep: 5, daily: 3, skill: 4, minutes: 45, trim: 3,
    line: 'Skin at the hairline, height at the front.',
    wash: ['Clipper dry, then wash', 'Fade on dry hair so every line shows. Wash before cutting and styling the top.'],
    steps: [
      ['Set the lowest line', 'Curve it just above the ear and down to the nape.', null],
      ['Blend upwards', 'Open and close the clipper lever, moving up in small steps until no line shows.', null],
      ['Cut the top', 'Lift straight up, increasing the length towards the forehead.', 90],
      ['Join the two', 'Scissor over comb at the corner. Leave it slightly heavier on narrow heads.', 45]
    ],
    finish: 'Blow dry up and back with a vent brush, then a light clay.',
    path: 'M52 70C50 44 74 16 110 22C146 26 160 54 160 82C158 92 154 98 150 102C138 92 122 86 106 88C98 88 92 86 88 80C76 78 62 76 52 70Z'
  },
  {
    id: 'swept', name: 'Swept-back mid length', length: 'short', cm: 18,
    hair: ['straight', 'wavy', 'curly'], density: ['medium', 'thick'], aims: ['length', 'bulk'],
    upkeep: 2, daily: 2, skill: 3, minutes: 45, trim: 8,
    line: 'Tucks behind the ear and stops at the collar.',
    wash: ['Wash first', 'Cut damp. Let it dry naturally before taking any more off the outline.'],
    steps: [
      ['Set the outline', 'Comb down and cut a soft line at the top of the collar.', 0],
      ['Layer the back', 'Vertical sections lifted straight out, following the head.', 90],
      ['Direct the sides', 'Comb the sides back and cut to the layer behind the ear, so the front stays longer.', 90],
      ['Thin the bulk', 'Slide cut behind the ear where the hair pushes out.', 45]
    ],
    finish: 'Light cream on damp hair, combed back and left to dry.',
    path: 'M60 76C62 46 90 28 116 31C150 34 166 62 166 92C166 118 164 140 160 164C150 168 140 166 134 160C130 144 122 128 112 112C104 102 92 96 82 90C72 84 66 80 60 76Z'
  },
  {
    id: 'step', name: 'Step cut', length: 'long', cm: 45,
    hair: ['straight', 'wavy'], density: ['medium', 'thick'], aims: ['length', 'volume', 'bulk'],
    upkeep: 3, daily: 2, skill: 3, minutes: 60, trim: 8,
    line: 'Clear steps through the sides with the length kept at the back.',
    wash: ['Wash first', 'Cut damp and combed flat, so each step sits level on both sides.'],
    steps: [
      ['Set the length', 'Four sections. Cut the longest line at the back, with no lift.', 0],
      ['Cut the first step', 'Bring the front forward and cut the shortest step at the chin or below. Agree the point with the client.', 0],
      ['Add the lower steps', 'Work down in even gaps, keeping each step visible.', 45],
      ['Match both sides', 'Comb both sides forward and compare the steps in the mirror.', null]
    ],
    finish: 'Blow dry with a medium round brush, turning each step in towards the face.',
    path: 'M62 76C66 44 92 28 116 31C150 35 168 62 170 98C172 138 180 176 176 218L126 214L122 186L108 182L110 152L96 148L98 126C92 112 84 104 74 103C67 94 64 84 62 76Z'
  },
  {
    id: 'ucut', name: 'Long U cut', length: 'long', cm: 50,
    hair: ['straight', 'wavy', 'curly'], density: ['fine', 'medium', 'thick'], aims: ['length', 'easy'],
    upkeep: 1, daily: 1, skill: 2, minutes: 35, trim: 12,
    line: 'One length with a curved edge that is longest in the middle.',
    wash: ['Wash first', 'Cut damp with the client standing if the hair falls below the chair back.'],
    steps: [
      ['Find the centre', 'Comb straight down from a centre parting and mark the longest point.', 0],
      ['Cut the curve', 'Work out from the centre to each side, rising a little at a time.', 0],
      ['Check both sides', 'Bring the front pieces forward and compare their length under the chin.', 0],
      ['Dust the ends', 'Dry, then remove any split ends that sit outside the line.', null]
    ],
    finish: 'A little oil through the ends on damp hair. Leave to dry or brush smooth.',
    path: 'M62 76C66 44 92 28 116 31C150 35 168 62 170 98C173 140 182 180 178 224C158 226 136 214 118 194C110 172 106 150 98 126C92 112 84 104 74 103C67 94 64 84 62 76Z'
  },
  {
    id: 'bluntbob', name: 'One-length bob', length: 'jaw', cm: 26,
    hair: ['straight', 'wavy'], density: ['fine', 'medium'], aims: ['volume', 'easy'],
    upkeep: 3, daily: 2, skill: 3, minutes: 45, trim: 7,
    line: 'A solid edge below the jaw that makes fine hair look fuller.',
    wash: ['Wash first', 'Cut wet with even tension. Dry it straight before refining the edge.'],
    steps: [
      ['Cut the guide', 'Thin section at the nape, combed down and cut square.', 0],
      ['Drop to the guide', 'Horizontal sections with the head upright. Keep every section unlifted.', 0],
      ['Join the sides', 'Let the hair fall around the ear before cutting, so the edge does not jump up.', 0],
      ['Clean the edge', 'Dry and check the line from the front, both sides and the back.', null]
    ],
    finish: 'Light smoothing cream. Dry with a flat brush and leave the ends straight.',
    path: 'M62 76C66 42 92 26 118 29C154 33 170 64 170 98C170 122 170 140 168 156L90 156C94 140 94 126 91 112C86 96 78 84 62 76Z'
  },
  {
    id: 'longcurls', curl: true, name: 'Long layered curls', length: 'long', cm: 45,
    hair: ['curly', 'coily'], density: ['medium', 'thick'], aims: ['length', 'bulk', 'volume'],
    upkeep: 2, daily: 2, skill: 4, minutes: 75, trim: 12,
    line: 'Keeps the length and takes away the triangle shape.',
    wash: ['Cut dry, wash after', 'Start on clean, dry curls in their natural pattern, then wash and check the shape.'],
    steps: [
      ['Set the length', 'Cut curl by curl at the bend, starting at the back.', 0],
      ['Lift the crown', 'Shorten the top layers a little at a time so the roots are not weighed down.', 90],
      ['Shape the front', 'Let the front curls fall around the face and cut each where it bends.', 45],
      ['Wash and check', 'Dry fully, then even out any curls that sit outside the shape.', null]
    ],
    finish: 'Leave-in conditioner and curl cream on soaking hair. Diffuse or leave to dry.',
    path: 'M54 88C44 66 60 44 74 44C82 24 112 16 126 26C150 24 170 44 168 62C184 76 184 98 178 108C192 124 190 144 182 152C194 170 188 192 178 196C172 212 152 212 142 204C126 212 108 200 110 186C98 178 98 162 104 154C94 144 94 130 98 120C88 112 78 108 70 100C62 100 56 96 54 88Z'
  },
  {
    id: 'buzz', name: 'Buzz cut', length: 'cropped', cm: 1,
    hair: ['straight', 'wavy', 'curly', 'coily'], density: ['fine', 'medium', 'thick'], aims: ['easy'],
    upkeep: 5, daily: 1, skill: 1, minutes: 20, trim: 3,
    line: 'One short clipper length all over.',
    wash: ['Clipper dry, then wash', 'Clippers need clean, dry hair. Wash out the clippings afterwards.'],
    steps: [
      ['Check the scalp', 'Look for moles, scars and raised areas before starting.', null],
      ['Start longer', 'Use a guard one size longer than agreed and check with the client.', null],
      ['Go over it again', 'Drop to the agreed guard and move against the growth from several directions.', null],
      ['Clean the edges', 'Trimmer around the ears and a tapered neckline.', null]
    ],
    finish: 'Light moisturiser on the scalp. Use sunscreen outdoors.',
    path: 'M60 84C62 50 88 34 114 35C144 37 158 60 158 88C158 106 152 120 146 130C138 122 132 112 126 104C116 98 106 100 100 108C97 98 94 88 86 80C76 76 66 80 60 84Z'
  },
  {
    id: 'midfade', name: 'Mid fade, short natural top', length: 'cropped', cm: 4,
    hair: ['wavy', 'curly', 'coily'], density: ['medium', 'thick'], aims: ['easy', 'bulk'],
    upkeep: 5, daily: 1, skill: 4, minutes: 45, trim: 3,
    line: 'Short faded sides with the natural texture left on top.',
    wash: ['Clipper dry, then wash', 'Fade on dry hair so every line shows. Wash before shaping the top.'],
    steps: [
      ['Set the lowest line', 'Curve it level with the top of the ear and down towards the nape.', null],
      ['Blend upwards', 'Open and close the clipper lever, moving up in small steps until no line shows.', null],
      ['Shape the top', 'Pick the hair out and cut to a rounded outline, a little at a time.', 90],
      ['Define the edges', 'Follow the natural hairline. Do not push it back.', null]
    ],
    finish: 'Curl cream on damp hair, worked through with the fingers.',
    path: 'M56 82C54 52 82 28 114 30C146 33 160 58 159 84C156 92 152 98 148 100C136 92 122 88 106 90C98 90 92 88 88 84C78 82 66 82 56 82Z'
  }
];
