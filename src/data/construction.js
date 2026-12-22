// Captions describe only what each photo shows. Add names and locations once the client confirms them.
const DIR = '/images/construction';

export const WORK_TYPES = ['Concrete Roads', 'Houses', 'Industrial Facilities'];

export const BUILDINGS = [
  { image: `${DIR}/tiled-roof-villas.jpg`, title: 'Tiled-Roof Villas', detail: 'Pillared verandas along a paved, landscaped lane', wide: true },
  { image: `${DIR}/exposed-brick-house.jpg`, title: 'Exposed Brick House', detail: 'Brick walls and a pillared porch under a tiled roof' },
  { image: `${DIR}/two-storey-house.jpg`, title: 'Two-Storey House', detail: 'Sloping tiled roof with upper-floor balconies' },
  { image: `${DIR}/garden-pavilion.jpg`, title: 'Garden Pavilion', detail: 'Tiled roofs on steel posts around a landscaped court', wide: true },
];

export const STAGES = [
  { image: `${DIR}/stage-foundation.jpg`, title: 'Foundation', detail: 'Plinth beams, column starters and block walls' },
  { image: `${DIR}/stage-columns.jpg`, title: 'Columns & Beams', detail: 'Column shuttering set above finished beams' },
  { image: `${DIR}/stage-brickwork.jpg`, title: 'Brickwork', detail: 'Brick walls raised with lintels supported on props' },
  { image: `${DIR}/stage-roof-slab.jpg`, title: 'Roof Slab', detail: 'Steel mesh and electrical conduits laid before concreting' },
  { image: `${DIR}/stage-finishing.jpg`, title: 'Finishing', detail: 'Brick-finish walls, glazing and stone base' },
];

// Shown as their own row in the Projects section
export const CONSTRUCTION_PROJECTS = [
  { image: `${DIR}/gabled-residence.jpg`, title: 'Gabled Residence' },
  { image: `${DIR}/steel-concrete-frame.jpg`, title: 'Steel & Concrete Frame' },
  { image: `${DIR}/school-compound-wall.jpg`, title: 'School Compound Wall' },
  { image: `${DIR}/covered-walkway.jpg`, title: 'Covered Walkway' },
  { image: `${DIR}/tiled-roofing.jpg`, title: 'Tiled Roofing' },
  { image: `${DIR}/villa-street.jpg`, title: 'Villa Street' },
  { image: `${DIR}/concrete-curing.jpg`, title: 'Concrete Curing' },
  { image: `${DIR}/walkway-roof.jpg`, title: 'Steel-Framed Walkway Roof' },
  { image: `${DIR}/school-gate.jpg`, title: 'School Gate & Wall' },
  { image: `${DIR}/paved-walkway.jpg`, title: 'Paved Walkway' },
  { image: `${DIR}/terrace-canopy.jpg`, title: 'Terrace Canopy' },
  { image: `${DIR}/clay-tile-roofs.jpg`, title: 'Clay-Tile Roofs' },
].map((project) => ({ ...project, category: 'CONSTRUCTION' }));
