import SERVICES from '@/data/services';

const URL = 'https://interfaceelevationsandsigns.com';

export default function sitemap() {
  return [
    { url: URL, changeFrequency: 'monthly', priority: 1 },
    ...SERVICES.map(({ slug }) => ({ url: `${URL}/services/${slug}`, changeFrequency: 'monthly', priority: 0.8 })),
  ];
}
