// Locations come from the signs in the photos. Text describes only what the photos show.
const DIR = '/images/thangamayil';
const NEELANKARAI = 'Neelankarai, Chennai';
const PALLIKARANAI = 'Pallikaranai, Chennai';

// The night photo is lined up with the day photo, so the two must always be cropped together
export const DAY = { image: `${DIR}/neelankarai-day.jpg`, title: 'Thangamayil Showroom by Day', location: NEELANKARAI, alt: 'Thangamayil showroom by day, with white leaf-pattern panels in a gold-coloured frame' };
export const NIGHT = { image: `${DIR}/neelankarai-night.jpg`, title: 'Thangamayil Showroom at Night', location: NEELANKARAI, alt: 'The same showroom at night, with the panels, roof edge, logo and name lit up' };

export const NEELANKARAI_PHOTOS = [
  { image: `${DIR}/neelankarai-night-side.jpg`, title: 'Thangamayil Showroom, Side View at Night', location: NEELANKARAI, caption: 'From the other side, at night' },
  { image: `${DIR}/neelankarai-day-side.jpg`, title: 'Thangamayil Showroom, Side View by Day', location: NEELANKARAI, caption: 'From the other side, by day' },
];

export const PALLIKARANAI_PHOTOS = [
  { image: `${DIR}/pallikaranai-scaffolding.jpg`, title: 'Thangamayil Showroom in Scaffolding', location: PALLIKARANAI, caption: 'Panels, roof edge and sign lit at dusk' },
  { image: `${DIR}/pallikaranai-panels.jpg`, title: 'Leaf-Pattern Panels and Roof Edge', location: PALLIKARANAI, caption: 'Leaf-pattern panels up close' },
  { image: `${DIR}/pallikaranai-side.jpg`, title: 'Lit Picture Panel on the Side Wall', location: PALLIKARANAI, caption: 'Lit picture panel on the side', position: 'left' },
];

export const ALL_PHOTOS = [NIGHT, DAY, ...NEELANKARAI_PHOTOS, ...PALLIKARANAI_PHOTOS];
