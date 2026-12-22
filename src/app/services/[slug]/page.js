import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import BUSINESS from '@/data/business';
import SERVICES from '@/data/services';

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }) {
  const service = SERVICES.find(({ slug }) => slug === params.slug);
  if (!service) return {};
  const title = `${service.metaTitle} | Interface Elevation & Signs`;
  const url = `/services/${service.slug}`;
  return {
    title,
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: { title, description: service.metaDescription, url, siteName: BUSINESS.name, locale: 'en_IN', type: 'website', images: '/opengraph-image.jpg' },
    twitter: { card: 'summary_large_image', title, description: service.metaDescription },
  };
}

const encodePath = (path) => path.split('/').map(encodeURIComponent).join('/');
const HEADING = 'font-heading font-bold text-2xl md:text-3xl text-white';

export default function ServicePage({ params }) {
  const service = SERVICES.find(({ slug }) => slug === params.slug);
  if (!service) notFound();

  const [mainPhoto, ...photos] = service.photos;
  const others = SERVICES.filter(({ slug }) => slug !== service.slug);
  const whatsApp = `https://wa.me/919003296999?text=${encodeURIComponent(`Hello, I would like to ask about ${service.name}.`)}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.metaDescription,
    url: `${BUSINESS.url}/services/${service.slug}`,
    provider: { '@id': BUSINESS['@id'] },
    areaServed: BUSINESS.areaServed,
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="relative industrial-grid border-b border-white/10">
        <div className="relative z-10 max-w-container mx-auto px-6 py-12 md:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <nav aria-label="Breadcrumb" className="font-body text-sm text-text-secondary">
              <a href="/" className="hover:text-primary">Home</a> / <a href="/#services" className="hover:text-primary">Services</a>
            </nav>
            <h1 className="mt-5 font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight">{service.name}</h1>
            <p className="mt-6 font-body text-base md:text-lg text-text-secondary leading-relaxed">{service.intro}</p>
            <div className="mt-9 flex flex-col sm:flex-row gap-4 font-heading font-bold text-sm tracking-[0.12em] uppercase text-center">
              <a href="/#contact" className="px-8 py-3.5 bg-primary text-black hover:bg-primary-light transition-colors duration-300">Get a free quote</a>
              <a href={whatsApp} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 border border-primary text-primary hover:bg-primary hover:text-black transition-colors duration-300">Ask on WhatsApp</a>
            </div>
          </div>
          <div className="relative aspect-[4/3] border-2 border-primary/30">
            <Image src={encodePath(mainPhoto.image)} alt={mainPhoto.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" quality={65} className="object-cover" />
          </div>
        </div>
      </section>

      <section className="max-w-container mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-[1fr_340px] gap-14 lg:gap-20 items-start">
        <div>
          <h2 className={HEADING}>What we do</h2>
          <dl className="mt-8 border-b border-white/10">
            {service.work.map(([name, text]) => (
              <div key={name} className="py-5 border-t border-white/10 grid md:grid-cols-[230px_1fr] gap-x-8 gap-y-1.5">
                <dt className="font-heading font-semibold text-white">{name}</dt>
                <dd className="font-body text-text-secondary leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="border border-primary/30 p-7">
          <h2 className="font-heading font-bold text-lg text-white">For a quicker quote, send us</h2>
          <ul className="mt-5 space-y-3 list-disc pl-5 marker:text-primary font-body text-text-secondary leading-relaxed">
            {service.quote.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="mt-6 font-body text-text-secondary">Call <a href="tel:+919003296999" className="text-primary underline underline-offset-4 whitespace-nowrap">+91 9003296999</a></p>
        </aside>
      </section>

      <section className="max-w-container mx-auto px-6 pb-16 md:pb-24">
        <h2 className={HEADING}>From our projects</h2>
        <div className="mt-8 flex flex-wrap gap-4">
          {photos.map(({ image, alt }) => (
            <div key={image} className="relative h-[280px] md:h-[340px] flex-1 basis-[340px] border border-primary/20">
              <Image src={encodePath(image)} alt={alt} fill sizes="(min-width: 1024px) 580px, (min-width: 640px) 50vw, 100vw" quality={65} className="object-cover" />
            </div>
          ))}
        </div>
        <a href="/#projects" className="mt-8 inline-block font-heading font-semibold text-primary underline underline-offset-8 hover:text-primary-light">See all projects</a>
      </section>

      <section className="border-t border-white/10 bg-section">
        <div className="max-w-container mx-auto px-6 py-14">
          <h2 className="font-heading font-bold text-lg text-white">Other services</h2>
          <ul className="mt-5 flex flex-col md:flex-row md:flex-wrap gap-x-10 gap-y-4 font-body">
            {others.map(({ slug, name }) => (
              <li key={slug}><a href={`/services/${slug}`} className="text-text-secondary underline underline-offset-4 decoration-primary/50 hover:text-primary">{name}</a></li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
