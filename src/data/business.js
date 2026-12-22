// Business details for Google (schema.org). Keep these the same as the Contact section and footer.
const URL = 'https://interfaceelevationsandsigns.com';

const BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': `${URL}/#business`,
  name: 'Interface Elevation & Signs',
  url: URL,
  logo: `${URL}/images/logo/logo-main.png`,
  image: `${URL}/opengraph-image.jpg`,
  telephone: '+919003296999',
  email: 'interfaceeands@gmail.com',
  foundingDate: '1998',
  founder: { '@type': 'Person', name: 'M. P. Ganeshan' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '201/6, North Usman Road, T. Nagar',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600017',
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'Country', name: 'India' },
  knowsAbout: [
    'Facade elevation', 'Structural glazing', 'ACP cladding', 'Signage', 'LED displays',
    'House construction', 'Concrete roads', 'Industrial construction',
  ],
};

export default BUSINESS;
