import PageShell from '@/components/PageShell';

export const metadata = { title: 'Page not found | Interface Elevation & Signs' };

export default function NotFound() {
  return (
    <PageShell>
      <section className="industrial-grid relative">
        <div className="relative z-10 max-w-container mx-auto px-6 py-24 md:py-36">
          <p className="font-heading font-bold text-sm tracking-[0.25em] uppercase text-primary">Error 404</p>
          <h1 className="mt-5 font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight">This page does not exist</h1>
          <p className="mt-5 max-w-lg font-body text-text-secondary leading-relaxed">The link may be old or mistyped. You can go back to the home page, look through our projects or contact us.</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4 font-heading font-bold text-sm tracking-[0.12em] uppercase text-center">
            <a href="/" className="px-8 py-3.5 bg-primary text-black hover:bg-primary-light transition-colors duration-300">Home page</a>
            <a href="/#projects" className="px-8 py-3.5 border border-primary text-primary hover:bg-primary hover:text-black transition-colors duration-300">Our projects</a>
            <a href="/#contact" className="px-8 py-3.5 border border-primary text-primary hover:bg-primary hover:text-black transition-colors duration-300">Contact us</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
