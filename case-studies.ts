export type Crop = [left: number, top: number, width: number, height: number]
export type ImagePanel = {
  file: string
  alt: string
  height: number
  crop?: Crop
  fit?: 'cover'
  video?: boolean
}
type Panel = ImagePanel | { columns: 1 | 2 | 3 | 4; height: number; images: ImagePanel[]; edgeToEdge?: boolean }
type Study = {
  hero: ImagePanel
  kicker?: string
  intro: string[]
  facts: [string, string][]
  sections: [string, ...string[]][]
  panels: Panel[]
  next: ProjectId
  preview: ImagePanel
  glows: [string, string]
}
export type ProjectId = 'ridgid-perch' | 'keelo' | 'rani' | 'rover'

const image = (file: string, alt: string, height = 696, crop?: Crop): ImagePanel => ({ file, alt, height, crop })
const photo = (file: string, alt: string, height = 696): ImagePanel => ({ ...image(file, alt, height), fit: 'cover' })
const clip = (file: string, alt: string, height = 696, crop?: Crop): ImagePanel => ({ ...image(file, alt, height, crop), fit: 'cover', video: true })

export const studies: Record<ProjectId, Study> = {
  'ridgid-perch': {
    hero: image('a7c5af55671a63ee', 'Orange and black PERCH vacuum with a pair of mounting hooks', 683, [0, -0.5, 100, 101]),
    intro: ['PERCH is a small capacity wet/dry vacuum built for machine shops. PERCH can be mounted to walls using RIDGID Fix-&-Go brackets. For non-wall mounted use, PERCH can easily be re-mounted to a variety of tables or carts with its adjustable hooks.'],
    facts: [['Sponsor', 'Emerson Tool Company'], ['Timeline', '12 weeks'], ['Year', 'Fall 2026'], ['Professor', 'Kevin Shankwieler']],
    sections: [
      ['PROJECT BRIEF', 'Design and develop a small capacity wet/dry vacuum for the RIDGID brand tailored towards tradespeople that helps to optimize workflows while imagining the future of the brand.'],
      ['LEADING QUESTION', 'What does a small capacity wet/dry vacuum that exemplifies lean manufacturing methods by reducing excess movement and saving time look like in a standard machine shop?'],
    ],
    panels: [
      image('65cad586e91be18e', 'RIDGID PERCH title slide and front view'),
      image('d30e4b2ee03a7762', 'Design brief', 508, [0.01, -17.65, 100, 136.86]),
      image('18f0dcf208bd7c10', 'Machine shop users, workspace photos, and research takeaways'),
      image('85afd3a362742770', 'Lean manufacturing: areas of excess and methods'),
      image('e10cf36ac063feb8', 'Machine shop workflow map'),
      image('4c14184e522816a2', 'Second machine shop workflow map'),
      image('898a54dc95d39f90', 'Machine shop workflow map showing repeated trips'),
      image('350c0d0a4c551d19', 'Leading question', 492, [-0.05, -19.11, 100.11, 141.46]),
      image('e30e7d1a2b9f68ea', 'Ideation and development', 310, [-0.05, -55.48, 100.11, 224.52]),
      { columns: 2, height: 826, images: [
        photo('d75688f691ef784e', 'Under-table vacuum concept sketch'),
        photo('11b4523a509d7a71', 'Bench-mounted vacuum concept sketch'),
        image('e5a4a39992c513c9', 'Portable vacuum concept sketch', 696, [-0.08, 0.07, 100.9, 100]),
        photo('c54b469011a04b31', 'Wall-mounted vacuum concept sketch'),
      ] },
      image('770cb94655213df2', 'Concept development: vacuum form sketches'),
      image('bd5d0186aa5bab45', 'Visual brand language exploration'),
      image('26950a7d7f599a68', 'Form development in cardboard'),
      { columns: 4, height: 750, images: [
        photo('fa275b4836c31820', 'Cardboard mock-up mounted to a machine'),
        photo('7bab8ad07dd0c93b', 'Mock-up on a workshop bench'),
        photo('8473b048e27e5da1', 'Profile of the cardboard form'),
        photo('578751aedcde0dd7', 'Cardboard body with cylinder detail'),
        photo('129de94dfb1f12a1', 'Testing the cardboard mounting bracket'),
        photo('a44eea47b4eb1eb0', 'Mock-up fitted to a work surface'),
        photo('57564c77b0687c6a', 'Detail of the mock-up mounting points'),
        photo('6a0611092c7fc77a', 'Front view of the final cardboard form'),
      ] },
      image('b91bbdffab4ac03b', 'Final design', 310, [0, -56.32, 100, 224.27]),
      image('9789fc610130636e', 'Final PERCH render and features'),
      image('100e4ae48a614521', 'Cantilever clamps'),
      image('baa7d706a8c25648', 'Adjustable hooks'),
      image('1ff811be04a05df8', 'Locking handle'),
      { columns: 2, height: 907, images: [
        clip('e440f6a25bf3e64c', 'Operating the prototype handle'),
        clip('3ce72f8c74a230c5', 'Adjusting the prototype clamps'),
      ] },
      image('46380a0d001e4ec0', 'Wall-mounting the PERCH'),
      { columns: 3, height: 696, images: [
        clip('0582f09fee05a068', 'Approaching the wall mount', 696, [-70.05, -2.41, 241.58, 105.48]),
        clip('ff7def35e4f989ed', 'Attaching the prototype to the wall', 696, [-71.37, -2.99, 244.55, 106.77]),
        clip('60440c47f222dd8b', 'Checking the mounted prototype', 696, [-71.86, -3.21, 243.56, 106.34]),
      ] },
      image('583776458c9a1d2a', 'Unlatch-and-push release detail'),
      { columns: 1, height: 779, images: [clip('bf03656ed1d8fb74', 'Demonstration of the mount release')] },
      image('f1fd2367f899d99a', 'Hose storage and attachment'),
      photo('0ac8713ab76947f1', 'Outcome', 310),
      image('9f8d2e0f8ecd9217', 'Vacuum placement in a machine shop', 535, [0, -17.41, 100, 129.95]),
      image('2b0a39b73c73f503', 'Workflow map showing movement and time savings'),
      image('e2167ec6ee5fd709', 'Alternative uses in plumbing and van transport'),
    ],
    next: 'keelo',
    preview: image('2f09e230ee7e60b6', 'KEELO plywood play table', 367),
    glows: ['2d595be95ff41f5e.svg', '340e22b502bb631e.svg'],
  },
  keelo: {
    hero: image('2f09e230ee7e60b6', 'KEELO plywood play table with an arch cutout', 754, [0.04, -2.98, 100, 109.65]),
    intro: ['KEELO is a multi-faceted play table that enables and encourages independent play and imagination. Each side of KEELO is unique, inviting little learners to use their creativity while playing.'],
    facts: [['Primary Material', 'Birch Plywood'], ['Timeline', '6 weeks'], ['Year', 'Spring 2026'], ['Professor', 'Stephen Chininis']],
    sections: [
      ['LEADING QUESTION', 'What does furniture that encourages parents to spend more time and engage with their children in an open-ended way look like?'],
      ['RECOGNITION', 'SIT Furniture Design Awards Winner in Kid’s Furniture', 'SIT Furniture Design Awards Winner in Children and Baby Table', 'Atlanta Design Festival 2026'],
    ],
    panels: [
      photo('8e31152ec5649591', 'Cardboard prototype next to the finished KEELO'),
      image('93495045f4a85219', 'Visual references for children’s furniture'),
      image('04543d7b52c5d6d0', 'Illustrated play scenarios'),
      image('d3d34733d49af1dc', 'Early cardboard models'),
      image('cda5a72661a1be3e', 'Concept sketches and model'),
      image('c1011025099a5408', 'Testing furniture configurations with prototypes'),
      image('07cdf4773f3778d4', 'Orthographic sketches and construction notes'),
      image('cb2780c454f21b7a', 'Exploded model and joinery'),
      image('0276a5b921ff14a2', 'Fabrication photos and plywood patterns'),
      image('6fc0b632bb04c43c', 'Playing on an upright side of KEELO'),
      image('7f4bbe3dca662ee9', 'Using KEELO as a hammock'),
      image('dcf21306e4f79671', 'Sitting on KEELO'),
      image('03c3e01dc71e3f2e', 'Repositioning the table'),
      image('e66afbd2c876f120', 'Using KEELO as a table'),
      image('833010a6c585386f', 'Using KEELO as a reading nook'),
    ],
    next: 'rani',
    preview: photo('81fd6f9330f01114', 'Embroidered RANI slippers', 367),
    glows: ['17c38109c730f04f.svg', 'feaf221e453c3e80.svg'],
  },
  rani: {
    hero: image('81fd6f9330f01114', 'Embroidered RANI slippers worn on a set of steps', 754, [0.04, -6.78, 100, 109.65]),
    intro: ['Complete your look with Rani, a slice of authentic Indian culture, tradition, and celebration in an elegant but playful slipper.', 'Rani is the perfect fusion of comfort, color, and culture to perfect any look.'],
    facts: [['Primary Material', 'Wool Felt'], ['Timeline', '6 weeks'], ['Year', 'Spring 2025'], ['Professor', 'Kimberly Snyder']],
    sections: [['RECOGNITION', 'Global Footwear Awards Women’s Footwear Honorable Mention']],
    panels: [
      image('4f8be62d81ddf457', 'RANI title slide and embroidered slippers'),
      image('9caeedb823cc987c', 'Footwear research and references'),
      image('78b91c2dcf90fe3f', 'Initial footwear sketches'),
      image('ae03e6e14f811003', 'First slipper prototype and fitting'),
      image('7c5328d2058ee4a6', 'Second slipper prototype and fitting'),
      image('ab40c85cafd4460b', 'Third slipper prototype and fitting'),
      image('855264a6438d1dd4', 'Material and color studies'),
      image('08c82d15789d650a', 'Final pattern and fabrication'),
      image('82b632c93179772c', 'Finished RANI slippers'),
    ],
    next: 'rover',
    preview: image('64829d0f3690cc14', 'Purple ROVER leash attachment', 367, [-19.46, -0.01, 119.43, 100]),
    glows: ['373fe4f968f55c1a.svg', '12327a1852f98cea.svg'],
  },
  rover: {
    hero: photo('08c59089e5a9fea9', 'Exploded view of the purple ROVER leash attachment', 754),
    kicker: 'Dog Walking Safety Device',
    intro: ['Rover is a device that fits around existing dog leashes to aid with dog walking. Primarily for children ages 10+ learning to walk their dogs, Rover helps parents ensure the safety of their child and their dog is being maintained.'],
    facts: [['Softwares', 'Solidworks, Arduino'], ['Timeline', '12 Week'], ['Year', 'Spring 2026'], ['Professor', 'Stephen Chininis']],
    sections: [],
    panels: [
      image('86eb79a6aaa90291', 'ROVER project overview and timeline'),
      image('b1816cfff8e42998', 'Phase I', 315, [0, -52.9, 100, 220.71]),
      image('87f435b5451a0958', 'Interview excerpts and leading questions', 647, [-0.05, 0, 100.11, 107.57]),
      image('f3f0299c9719261e', 'Concept 1 interaction sketches'),
      image('a8511b42192b8b2b', 'Concept 2 interaction sketches'),
      image('32c8f90fd58d0ee5', 'User interaction flow', 642, [-0.05, 0, 100.11, 108.41]),
      clip('c95631782f0ce242', 'Workshop prototype demonstration', 935, [0.01, -105.28, 100, 234.97]),
      image('664bd5a440e7bf61', 'Storyboard of children walking their dogs'),
      image('78a27bf5ec9bdd7d', 'Electronic components and prototype diagram'),
      clip('bc4d49be0fcce820', 'Testing the prototype electronics'),
      image('901d9b6447077b33', 'Early handle models'),
      image('a5beef4c254450e7', 'Form studies and handle references'),
      image('936c037e2ca168f9', '3D printed handle iterations'),
      image('174bf85cde6fc3ea', 'Exploded view of the leash handle'),
      image('93778e24285cf1d3', 'Construction and assembly', 633, [-0.05, -9.95, 100.11, 109.95]),
      { columns: 2, height: 470, edgeToEdge: true, images: [
        image('968e9ee65fe22155', 'Audience member viewing the ROVER prototype on a laptop', 446, [-14.56, -37.07, 170.93, 155.62]),
        image('fc0a7d0e67a8b62e', 'ROVER presentation in front of an audience', 446, [-40.24, -54.6, 180.53, 164.36]),
      ] },
      image('207eb1110eca0a08', 'Phase II', 315, [0, -52.9, 100, 220.71]),
      image('3fab8716ce88a259', 'Research participants and insights', 534, [-0.05, -9.36, 100.11, 130.34]),
      image('80e4aa129d00e47f', 'Design criteria ranked by priority'),
      image('aeb9e854ff2f309f', 'Handle concepts and testing'),
      clip('cd9b30fa79b2403a', 'Light-up attachment prototype', 898, [19.17, -10.13, 61.6, 150.81]),
      image('54332505e728b907', 'Exploded view of the secondary attachment'),
      image('7f71c434b20e6fe4', 'Main takeaways from field testing'),
      image('2234405d7bc5fa34', 'Final ROVER product rendering'),
    ],
    next: 'ridgid-perch',
    preview: photo('b5218d879ac9f49e', 'RIDGID PERCH wet/dry vacuum', 367),
    glows: ['e3a478063c860dfe.svg', '41999bdb559b2be1.svg'],
  },
}
