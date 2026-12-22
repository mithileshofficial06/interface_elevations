import '@/styles/globals.css';
import BUSINESS from '@/data/business';

export const metadata = {
  title: 'Interface Elevation & Signs | Construction, Facade & Signage, Chennai',
  description:
    '27+ years of expertise in facade elevation, structural glazing, ACP cladding, LED displays and signage across India. We also build houses, concrete roads and industrial facilities. Based in Chennai, serving Pan-India.',
  keywords: [
    'facade elevation Chennai',
    'signage solutions India',
    'ACP cladding',
    'structural glazing',
    'LED display installation',
    'building elevation',
    'industrial signs',
    'HPL cladding',
    'glass elevation',
    'construction signage',
    'construction company Chennai',
    'house construction',
    'concrete road construction',
    'industrial building construction',
  ],
  metadataBase: new URL('https://interfaceelevationsandsigns.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Interface Elevation & Signs | Construction, Facade & Signage',
    description: '27+ years of expertise in facade elevation, structural glazing, ACP cladding, LED displays and signage across India. We also build houses, concrete roads and industrial facilities.',
    type: 'website',
    url: 'https://interfaceelevationsandsigns.com',
    siteName: 'Interface Elevation & Signs',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interface Elevation & Signs | Construction, Facade & Signage',
    description: '27+ years of expertise in facade elevation, structural glazing, ACP cladding, and signage across India. We also build houses, concrete roads and industrial facilities.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Runs before the page is drawn, so the intro never flashes when it should be skipped
const SKIP_INTRO = `try {
  // Go straight to a linked section. The browser's smooth scroll would still be moving when holdAtLinkedSection places the page.
  if (location.hash) document.documentElement.style.scrollBehavior = 'auto';
  if (sessionStorage.getItem('introSeen') || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches)
    document.documentElement.classList.add('skip-intro');
} catch (e) {}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKIP_INTRO }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-text-primary font-body antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS) }} />
      </body>
    </html>
  );
}
