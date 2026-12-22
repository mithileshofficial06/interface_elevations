import Image from 'next/image';
import Footer from './Footer';
import VisitTracking from './VisitTracking';
import NAV_LINKS from '@/data/navigation';

const LINK = 'font-heading text-sm font-medium tracking-wider uppercase text-text-secondary hover:text-primary transition-colors duration-300';

/* Header, footer and contact bar for every page except the home page.
   Links to the home page are plain <a> tags: it must load in full for its intro and animations to run. */
export default function PageShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col pb-[50px] md:pb-0">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background">
        <div className="max-w-container mx-auto flex items-center justify-between px-6 py-3">
          <a href="/" aria-label="Interface Elevation & Signs, home page">
            <Image src="/images/logo/logo-main.png" alt="" width={200} height={50} priority className="h-10 md:h-12 w-auto object-contain" />
          </a>
          <nav aria-label="Main" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => <a key={href} href={href} className={LINK}>{label}</a>)}
          </nav>
          <details className="md:hidden group">
            <summary className="list-none [&::-webkit-details-marker]:hidden px-3 py-2 border border-primary/50 font-heading text-xs font-bold tracking-wider uppercase text-primary cursor-pointer">Menu</summary>
            <nav aria-label="Main" className="absolute left-0 right-0 top-full flex flex-col border-b border-white/10 bg-background px-6 pb-4">
              {NAV_LINKS.map(({ label, href }) => <a key={href} href={href} className={`${LINK} py-3 border-t border-white/10`}>{label}</a>)}
            </nav>
          </details>
        </div>
      </header>

      <main className="flex-1">{children}</main>
      <Footer />

      <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden font-heading font-bold text-sm tracking-wide text-center text-white">
        <a href="tel:+919003296999" className="flex-1 py-[15px] bg-section border-t border-primary/30">Call Now</a>
        <a href="https://wa.me/919003296999" target="_blank" rel="noopener noreferrer" className="flex-1 py-[15px] bg-[#128C4A]">WhatsApp</a>
      </div>
      <VisitTracking />
    </div>
  );
}
