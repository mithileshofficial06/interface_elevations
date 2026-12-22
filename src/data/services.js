// One page per service, at /services/<slug>.
// Photos are chosen by what they show, because some labels in projects.js are still wrong. Alt text describes only what is visible.
const PROJECT = '/images/projects';
const WHATSAPP = `${PROJECT}/WhatsApp Image 2026-04-02 at`;
const BUILD = '/images/construction';
const THANGAMAYIL = '/images/thangamayil';

const SERVICES = [
  {
    slug: 'facade-cladding',
    name: 'Facade Elevation & Cladding',
    metaTitle: 'ACP Cladding & Facade Elevation in Chennai',
    metaDescription: 'Facade elevation and cladding for shops, offices and homes: ACP, aluminium, HPL, Fundermax, stone veneer, GRP and GRC. Based in Chennai, working across India since 1998.',
    intro: 'The front of a building is the first thing people see. We design and build elevations for commercial and residential buildings, and fit the cladding that finishes them.',
    work: [
      ['ACP cladding', 'Light, flat aluminium composite panels in many colours and finishes. A common choice for showrooms and offices.'],
      ['Aluminium cladding', 'Aluminium sheets and profiles, which are light and do not rust.'],
      ['HPL and Fundermax panels', 'Dense laminate boards made for outdoor walls, often chosen for a wood look.'],
      ['Stone veneer and stone lamp', 'Thin sheets of real stone, much lighter than full slabs. Some can be lit from behind.'],
      ['GRP and GRC', 'Glass reinforced plastic or concrete, moulded into columns, cornices, screens and patterns.'],
      ['Wood engraving elevation', 'Carved and patterned panels for feature walls and entrances.'],
      ['Styrofoam elevation', 'Light, coated mouldings for borders and decorative shapes.'],
    ],
    quote: ['A photo of the building front', 'The rough width and height', 'The site location', 'The material or look you like, if you have one in mind'],
    photos: [
      { image: `${THANGAMAYIL}/neelankarai-day.jpg`, alt: 'Thangamayil showroom with white leaf-pattern panels in a gold-coloured frame' },
      { image: `${PROJECT}/222.jpeg`, alt: 'Tanishq showroom with brown ribbed cladding and tall printed panels' },
      { image: `${WHATSAPP} 22.56.jpeg`, alt: 'Thangamayil showroom front with a gold lattice screen above the entrance' },
      { image: `${WHATSAPP} 22.57.01.jpeg`, alt: 'Reebok outlet with dark grey panel cladding' },
      { image: `${WHATSAPP} 22.56.51.jpeg`, alt: 'Tanishq showroom front in stone-look cladding, nearing completion' },
      { image: `${WHATSAPP} 22.56.55.jpeg`, alt: 'White classical elevation with pillars and mouldings' },
      { image: `${PROJECT}/dsdsdfs.jpeg`, alt: 'Thangamayil building front covered in a gold lattice pattern' },
    ],
  },
  {
    slug: 'structural-glazing',
    name: 'Structural Glazing',
    metaTitle: 'Structural Glazing & Glass Elevation in Chennai',
    metaDescription: 'Structural glazing and glass elevations for offices, showrooms and commercial buildings. Based in Chennai, working across India since 1998.',
    intro: 'Glass brings in daylight and gives a building a clean, modern face. We build glazed elevations for offices, showrooms and other commercial buildings.',
    work: [
      ['Structural glazing', 'Glass fixed to a frame behind it, so the outside shows one smooth glass surface.'],
      ['Glass elevation', 'Glass fronts for shops, offices and entrances that let people see inside.'],
      ['Glass with cladding', 'Glazing combined with ACP, aluminium or stone, so the whole front is built as one design.'],
    ],
    quote: ['A photo of the building, or the drawings if it is not built yet', 'The rough width and height of the glass area', 'The number of floors', 'The site location'],
    photos: [
      { image: `${PROJECT}/dsd.jpeg`, alt: 'Fastrack store at night with large glass windows on the upper floor' },
      { image: `${PROJECT}/2222.jpeg`, alt: 'Office building with tall blue glazing between grey cladding panels' },
      { image: `${WHATSAPP} 22.56.49.jpeg`, alt: 'Titan World store with a glass shopfront under the sign' },
    ],
  },
  {
    slug: 'signage',
    name: 'Signage & Metal Structures',
    metaTitle: 'Signage & Sign Boards in Chennai',
    metaDescription: 'Illuminated signs, stainless steel and acrylic letters, and mild steel structures for shops, showrooms and offices. Based in Chennai, working across India since 1998.',
    intro: 'From a sign behind a reception desk to letters across a whole building, we make signs that are easy to read and built to last outdoors.',
    work: [
      ['Stainless steel and acrylic letters', 'Raised letters and logos in metal or acrylic, with or without lighting.'],
      ['Illuminated signboards', 'Lit boards and letters that stay readable after dark.'],
      ['Mild steel structures', 'Steel frames that support signboards and building fronts.'],
      ['Connecting bridges', 'Steel bridges that link one building or block to another.'],
      ['MS and SS grills', 'Mild steel and stainless steel grills for windows, balconies and openings.'],
    ],
    quote: ['Your logo or the wording for the sign', 'A photo of the place where it will go', 'The rough width and height', 'Whether it should light up at night'],
    photos: [
      { image: `${THANGAMAYIL}/neelankarai-night.jpg`, alt: 'Thangamayil showroom at night with a lit logo, red letters and glowing panels' },
      { image: `${PROJECT}/21.jpeg`, alt: 'Zimson watch store at night with lit letters in English and Tamil' },
      { image: `${WHATSAPP} 22.56.48.jpeg`, alt: 'Jewellery showroom at night with a lit peacock logo and gold light lines' },
      { image: `${WHATSAPP} 22.56.49.jpeg`, alt: 'Titan World sign in raised white letters on a blue board' },
      { image: `${WHATSAPP} 22.57.00.jpeg`, alt: 'Red Reebok Chennai sign on a white patterned wall behind a counter' },
      { image: `${WHATSAPP} 22.57.02.jpeg`, alt: 'Chandanaz sign in gold letters on a purple panel' },
      { image: `${WHATSAPP} 22.57.03.jpeg`, alt: 'Thangamayil showroom at dusk with a lit logo and pattern' },
    ],
  },
  {
    slug: 'led-displays',
    name: 'LED Screens & Video Walls',
    metaTitle: 'LED Screens & Video Walls in Chennai',
    metaDescription: 'Indoor LED displays, outdoor LED screens and video walls for showrooms, offices and advertising. Based in Chennai, working across India since 1998.',
    intro: 'A screen lets you change your message whenever you like. We install LED screens for advertising, branding and information, indoors and outdoors.',
    work: [
      ['Outdoor LED screens', 'Bright, weather-protected screens built into a building front or set up on their own.'],
      ['Indoor LED displays', 'Screens for showrooms, lobbies and halls, made to be viewed from close up.'],
      ['Video walls', 'Several panels joined together to show one large picture.'],
    ],
    quote: ['Whether the screen is for indoors or outdoors', 'The rough width and height', 'How far away people will be when they look at it', 'A photo of the place and its location'],
    photos: [
      { image: `${PROJECT}/d123.jpeg`, alt: 'Tanishq showroom at dusk with two tall bright screens on the front' },
      { image: `${PROJECT}/22222222.jpeg`, alt: 'The same showroom front being built, with the screen panels in place' },
      { image: `${WHATSAPP} 22.56.50.jpeg`, alt: 'Zimson watch store with a large screen panel set into the front' },
    ],
  },
  {
    slug: 'construction',
    name: 'Construction Works',
    metaTitle: 'Construction Company in Chennai: Houses, Roads, Industrial',
    metaDescription: 'House construction, concrete roads and industrial facilities, from foundation to finishing. Based in Chennai, working across India since 1998.',
    intro: 'We carry out all types of construction work, including concrete roads, houses and industrial facilities, from the foundation to the finished building.',
    work: [
      ['Houses', 'New homes built from the ground up, including the elevation.'],
      ['Concrete roads', 'Concrete roads and paved areas.'],
      ['Industrial facilities', 'Buildings for industrial use.'],
      ['Foundations, columns and roof slabs', 'The structural frame: footings, plinth beams, columns, beams and slabs.'],
      ['Brick and block work', 'Walls raised in brick or concrete block.'],
      ['Tiled roofing', 'Sloping clay-tile roofs for houses, walkways and pavilions.'],
      ['Compound walls and gates', 'Boundary walls and entrance gates.'],
    ],
    quote: ['What you want to build', 'The site location and plot size', 'Drawings or a sketch, if you have them', 'When you would like to start'],
    photos: [
      { image: `${BUILD}/tiled-roof-villas.jpg`, alt: 'Tiled-roof villas with pillared verandas along a paved lane' },
      { image: `${BUILD}/two-storey-house.jpg`, alt: 'Two-storey house with a sloping tiled roof and balconies' },
      { image: `${BUILD}/exposed-brick-house.jpg`, alt: 'Exposed brick house with a tiled roof' },
      { image: `${BUILD}/stage-foundation.jpg`, alt: 'Foundation work with plinth beams and column starters' },
      { image: `${BUILD}/stage-roof-slab.jpg`, alt: 'Steel mesh laid on a roof slab before concreting' },
      { image: `${BUILD}/steel-concrete-frame.jpg`, alt: 'Steel and concrete building frame' },
    ],
  },
];

export default SERVICES;
