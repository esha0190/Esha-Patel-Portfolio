type GalleryImage = readonly [file: string, alt: string, width?: number]
type GalleryRow = readonly [height: number, images: readonly GalleryImage[]]

type Collection = {
  title: string
  year: string
  rows: readonly GalleryRow[]
}

export const galleryCollections = {
  cad: [
    {
      title: 'RIDGID Wet/Dry Vacuum',
      year: '2026',
      rows: [
        [625, [['86d48914209476d4', 'Front render of the orange and black RIDGID wet/dry vacuum']]],
        [402, [
          ['23bebfccb3f0496d', 'Close-up of the vacuum controls'],
          ['fb2d8dcf84d734d0', 'Close-up of the orange tool holder and handle'],
          ['6038c1b8cf59bce7', 'Person using the vacuum beside a workbench'],
        ]],
        [398, [
          ['83d9a328c2c75995', 'Close-up of the orange side latch'],
          ['cc5e55f8bb6f8ad3', 'Rear view of the vacuum and its hose storage'],
        ]],
      ],
    },
    {
      title: 'Electric Razor',
      year: '2026',
      rows: [
        [625, [['b94145277ed9ac3c', 'Blue electric razor rendered on a dark background']]],
        [527, [
          ['751a52adef1f2429', 'Pink electric razor colorway'],
          ['c2c769480cf4d779', 'Green electric razor colorway'],
          ['907db86e2156d6ec', 'Blue electric razor colorway'],
        ]],
        [398, [
          ['aa3bc03eb3af0353', 'Close-up of the blue razor’s cutting head'],
          ['36006b4bbc75c049', 'Close-up of the underside of the blue razor'],
        ]],
        [625, [['1c4f4d9cc1a4239f', 'Pink razor angled across a plum background']]],
      ],
    },
    {
      title: 'Planters & Watering Can',
      year: '2025',
      rows: [
        [625, [['50e532a5b8dfedc8', 'Planters and watering can in a sunlit living room']]],
        [527, [
          ['f60a074aedad5bc0', 'Two green planters displayed beside the watering can', 814],
          ['9f88a99914d76059', 'An individual green planter and its foliage', 398],
        ]],
        [398, [
          ['2e66740d38495ccb', 'Detail of the rounded planter base and supports'],
          ['3cf35dd2402c4fd7', 'Detail of the textured planter base beneath its green shell'],
        ]],
      ],
    },
  ],
  sketches: [
    {
      title: 'RYOBI Marker Brand Exploration',
      year: '2026',
      rows: [
        [804, [['5a4b1ca7475a0a27', 'Lime-green and black RYOBI marker concept surrounded by pencil sketches']]],
        [398, [
          ['2f02bb5525868e89', 'Early pencil sketches exploring RYOBI marker shapes'],
          ['667cf41874a7543b', 'Pencil studies of alternative marker bodies and tips'],
        ]],
        [398, [
          ['8aec61797f96d36d', 'Marker form studies with notes and lime-green accents'],
          ['87336211c7f3880b', 'Additional RYOBI marker concepts sketched from different angles'],
        ]],
      ],
    },
    {
      title: 'ELECTRIK | Flashlight Concepts',
      year: '2026',
      rows: [
        [258, [
          ['608deddde04b03a9', 'ELECTRIK flashlight concept, first perspective'],
          ['9ae4258b6de88cf5', 'ELECTRIK flashlight concept, low side perspective'],
          ['0259af521fcf4467', 'ELECTRIK flashlight concept with green accents'],
        ]],
        [394, [
          ['d8c883f0c5a8652b', 'Flashlight sketch with the lens illuminated'],
          ['2a24384addb4c0d2', 'Flashlight sketch showing the green side details'],
        ]],
      ],
    },
    {
      title: 'AVIONN | Genesis Brand Exploration',
      year: '2026',
      rows: [
        [625, [['aab96fc578e27827', 'Blue and purple AVIONN concept vehicle illustration']]],
        [398, [
          ['3aebb6a0bc7d923c', 'AVIONN concept sheet with linework and a purple vehicle study'],
          ['fc59f2ac4ffaeea9', 'AVIONN concept sheet exploring an alternate vehicle perspective'],
        ]],
        [398, [
          ['b274db5664a27615', 'Blue pen thumbnails exploring vehicle silhouettes'],
          ['09ae677cb29a1429', 'Blue pen thumbnails exploring additional vehicle forms'],
        ]],
      ],
    },
    {
      title: 'Other Works',
      year: '2025 - 2026',
      rows: [
        [800, [['74ed49f4e8733dcc', 'Monochrome sketches of an angular, branching sculptural form']]],
        [398, [
          ['4d02aa2ec4d93584', 'Shaded still-life drawing of geometric solids'],
          ['fcdb751e532396a7', 'Perspective study of a rounded mechanical form'],
        ]],
        [525, [
          ['ba56eb7e682f1c36', 'Angular form study in yellow and ochre'],
          ['ba3ddfa647384934', 'Angular form study in orange and magenta'],
          ['c1134cd6d35a3371', 'Angular form study in blue and violet'],
        ]],
      ],
    },
  ],
} satisfies Record<'cad' | 'sketches', readonly Collection[]>
