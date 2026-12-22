// The Art page (/art). Files are in public/art/, with smaller copies for the page in public/art/thumbs/.
// Each row of a gallery fills the page width without cropping, so group pieces by how large
// you want them: fewer in a row means bigger. width and height are the full image's size.

export const artIntro = 'I’m Lydia, a UX designer by trade and a self-taught artist who began learning in January of 2022 (1.5 years). My goal is to learn to create art that informs and tells stories.'

export const galleries = [
  {
    id: 'portraits',
    title: 'Portraits',
    rows: [
      [
        { src: '/art/portrait-dark-coat.jpg', thumb: '/art/thumbs/portrait-dark-coat.jpg', width: 1740, height: 1922, alt: 'Painted profile portrait of a man with dark hair and a high-collared coat' },
        { src: '/art/two-faces.jpg', thumb: '/art/thumbs/two-faces.jpg', width: 1422, height: 1026, alt: 'Grayscale studies of two faces, a man and a woman with drop earrings' },
        { src: '/art/charcoal-heads.jpg', thumb: '/art/thumbs/charcoal-heads.jpg', width: 1608, height: 1734, alt: 'Three charcoal-style head studies' },
      ],
      [
        { src: '/art/sci-fi-portrait.jpg', thumb: '/art/thumbs/sci-fi-portrait.jpg', width: 1624, height: 1795, alt: 'Portrait of a woman in profile wearing a bright blue patterned collar' },
        { src: '/art/portrait-orange.jpg', thumb: '/art/thumbs/portrait-orange.jpg', width: 810, height: 1083, alt: 'Digital portrait of a face in three-quarter view on a deep orange background' },
        { src: '/art/portrait-short-hair.png', thumb: '/art/thumbs/portrait-short-hair.jpg', width: 1850, height: 2036, alt: 'Painted portrait of a woman with short wavy brown hair' },
      ],
    ],
  },
  {
    id: 'illustrations',
    title: 'Finished Illustrations',
    rows: [
      [
        { src: '/art/zelda-forest.jpg', thumb: '/art/thumbs/zelda-forest.jpg', width: 2500, height: 1621, alt: 'A pale robed figure before an overgrown stone shrine in a blue forest' },
        { src: '/art/atreus.jpg', thumb: '/art/thumbs/atreus.jpg', width: 1858, height: 1888, alt: 'Atreus from God of War holding a bow in a snowy forest, with a glowing squirrel' },
      ],
      [
        { src: '/art/man-and-child.jpg', thumb: '/art/thumbs/man-and-child.jpg', width: 1179, height: 1443, alt: 'An older man with a cane on a bench, and a child sitting beside him feeding birds' },
        { src: '/art/bubbles.jpg', thumb: '/art/thumbs/bubbles.jpg', width: 2500, height: 1618, alt: 'A woman floating inside a glowing bubble among potion bottles on a deep blue background' },
      ],
      [
        { src: '/art/skull-landscape.jpg', thumb: '/art/thumbs/skull-landscape.jpg', width: 2073, height: 1246, alt: 'A giant glowing skull on a misty shore, with small figures beside it' },
        { src: '/art/courtyard.jpg', thumb: '/art/thumbs/courtyard.jpg', width: 1570, height: 1236, alt: 'A person standing in the archway of a yellow building with green plants' },
      ],
    ],
  },
  {
    id: 'figures',
    title: 'Figures',
    rows: [
      [
        { src: '/art/figures-denim.jpg', thumb: '/art/thumbs/figures-denim.jpg', width: 1304, height: 1894, alt: 'Two standing figures, one in a blue top and cream trousers and one in a dark turtleneck' },
        { src: '/art/athletes.jpg', thumb: '/art/thumbs/athletes.jpg', width: 1542, height: 1780, alt: 'Two athletes, one running and one crouching' },
        { src: '/art/figures-sweater.jpg', thumb: '/art/thumbs/figures-sweater.jpg', width: 1484, height: 1888, alt: 'Two standing figures, one in a striped shirt and one in a yellow, white and navy sweater' },
        { src: '/art/figures-suit.jpg', thumb: '/art/thumbs/figures-suit.jpg', width: 1406, height: 2050, alt: 'A seated man in a burgundy suit and a standing woman in a white blouse' },
        { src: '/art/child-winter.jpg', thumb: '/art/thumbs/child-winter.jpg', width: 985, height: 1734, alt: 'A child in a navy winter coat and an orange knit hat' },
      ],
    ],
  },
  {
    id: 'objects',
    title: 'Objects, props, & buildings',
    rows: [
      [
        { src: '/art/pencil-case.jpg', thumb: '/art/thumbs/pencil-case.jpg', width: 1738, height: 1438, alt: 'A red and cream patterned zip pouch' },
        { src: '/art/handbag.png', thumb: '/art/thumbs/handbag.jpg', width: 2224, height: 1786, alt: 'A brown and white handbag with a chain strap' },
        { src: '/art/trail-sign.jpg', thumb: '/art/thumbs/trail-sign.jpg', width: 1772, height: 1548, alt: 'A wooden trail sign standing among mossy rocks' },
      ],
      [
        { src: '/art/temple.jpg', thumb: '/art/thumbs/temple.jpg', width: 1842, height: 1270, alt: 'A small temple gate with curved roofs reflected in green water' },
        { src: '/art/lighthouse.jpg', thumb: '/art/thumbs/lighthouse.jpg', width: 2140, height: 1976, alt: 'A red lighthouse and house in dry grass, with a small figure in front' },
        { src: '/art/stool.jpg', thumb: '/art/thumbs/stool.jpg', width: 1244, height: 1032, alt: 'A round blue-gray upholstered stool with metal legs' },
      ],
    ],
  },
]

// Shown after "About me"
export const learning = {
  id: 'learning',
  title: 'Currently learning',
  note: 'Composition, environments, perspective',
  rows: [
    [
      { src: '/art/comic-compositions.jpg', thumb: '/art/thumbs/comic-compositions.jpg', width: 2080, height: 1441, alt: 'Four grayscale comic panel compositions' },
      { src: '/art/one-point-perspective.jpg', thumb: '/art/thumbs/one-point-perspective.jpg', width: 2500, height: 1481, alt: 'Grayscale room interior drawn in one-point perspective' },
    ],
    [
      { src: '/art/pen-composition.jpg', thumb: '/art/thumbs/pen-composition.jpg', width: 748, height: 774, alt: 'Pen drawing of a figure walking a path through a landscape' },
      { src: '/art/mini-landscapes.jpg', thumb: '/art/thumbs/mini-landscapes.jpg', width: 1731, height: 679, alt: 'Six small painted landscapes' },
      { src: '/art/pen-blocks.jpg', thumb: '/art/thumbs/pen-blocks.jpg', width: 1477, height: 1372, alt: 'Sketchbook pages of pen-drawn blocks in intuitive perspective' },
    ],
  ],
}

export const aboutArt = {
  title: 'About me',
  blocks: [
    { type: 'heading', text: 'I’m a full-time UX/UI designer' },
    { type: 'text', text: 'I work in the San Francisco Bay Area in California, USA.' },
    { type: 'heading', text: 'I don’t have any art/design background outside of my job' },
    { type: 'text', text: 'I never went to art or design school (I’m also self-taught in UX). So I often lack some basic concepts that other artists are aware of.' },
    { type: 'heading', text: 'What I’ve learned so far' },
    { type: 'text', text: 'So far, I’ve been learning to “draw what I see”.' },
    { type: 'list', items: [
      'Drawing objects using a combination of basic shapes like spheres and cubes',
      'Drawing figures heavily based on a live, photographed, or 3D model reference',
      'Drawing and painting portraits',
      'Basic digital painting',
      'Creating an illustration with a basic focal point (simple rule of thirds grid)',
    ] },
    { type: 'text', text: 'What I haven’t learned yet (but am learning):' },
    { type: 'list', items: [
      'Perspective',
      'Drawing from imagination',
      'Composition',
      'Intermediate to advanced anatomy',
      'Basic environments, such as interiors, exteriors, and landscapes',
    ] },
    { type: 'heading', text: 'I struggle with combining skills into full illustrations' },
    { type: 'text', text: 'It seems easy enough to keep learning separate skills and advancing things that way, but I have trouble combining everything into a full illustration. For example, I felt like I made a lot of progress in drawing figures, objects, and faces by themselves as a study, but I struggled with making a balanced and interesting composition out of those same elements.' },
    { type: 'text', text: 'I believe there are two main problems - lack of technical skill when it comes to perspective, and knowledge about how to design a pleasing composition.' },
    { type: 'heading', text: 'I have 3 goals' },
    { type: 'list', items: [
      'Improve my technical skills so I can render things as I imagine them.',
      'Produce sequential art that can tell a story (storyboarding, graphic novels, comics).',
      'Produce art that informs a world or narrative (concept art).',
    ] },
  ],
}
