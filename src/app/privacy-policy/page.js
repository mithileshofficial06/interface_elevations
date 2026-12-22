import PageShell from '@/components/PageShell';

const TITLE = 'Privacy Policy | Interface Elevation & Signs';
const DESCRIPTION = 'What Interface Elevation & Signs does with the details you send through this website, and how to have them corrected or deleted.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/privacy-policy' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/privacy-policy', siteName: 'Interface Elevation & Signs', locale: 'en_IN', type: 'website', images: '/opengraph-image.jpg' },
};

const Section = ({ title, children }) => (
  <section className="mt-11">
    <h2 className="font-heading font-bold text-xl md:text-2xl text-white">{title}</h2>
    <div className="mt-4 space-y-4">{children}</div>
  </section>
);

const LINK = 'text-primary underline underline-offset-4 hover:text-primary-light';

export default function PrivacyPolicy() {
  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-24 font-body text-text-secondary leading-relaxed">
        <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight">Privacy Policy</h1>
        <p className="mt-4 text-sm">Last updated: 22 December 2026</p>
        <p className="mt-8">This page explains what Interface Elevation &amp; Signs does with the details you give us through this website.</p>

        <Section title="What we collect">
          <p>When you send the enquiry form, we receive your name, phone number, location and the service you need. Your email address and message are optional.</p>
          <p>When you call, email or message us on WhatsApp, we receive whatever you choose to share there.</p>
        </Section>

        <Section title="Why we need it">
          <p>We use your details to reply to you, plan a site visit and prepare a quote for your project.</p>
        </Section>

        <Section title="Who can see it">
          <p>Enquiries are saved in a private Google Sheet, and a copy is emailed to our business inbox. Only our team and the developer who looks after this website can see them.</p>
          <p>We do not sell your details. We share them only when your project needs it, or when the law requires it.</p>
        </Section>

        <Section title="How long we keep it">
          <p>We keep your enquiry while we are working on it, and afterwards as a record of the work. You can ask us to delete it at any time, and we will unless the law requires us to keep it.</p>
        </Section>

        <Section title="Website visits">
          <p>We count visits with Vercel Web Analytics, which does not use cookies. It shows us which pages are viewed, the country and type of device used, and which website a visitor came from. We also count taps on the call, WhatsApp and email links, and whether an enquiry was sent. None of this tells us who you are.</p>
          <p>Your browser remembers that you have seen our opening animation until you close the tab.</p>
          <p>The map and the lettering on this site are loaded from Google, so Google receives your internet address when you open a page. WhatsApp links open WhatsApp, which has its own privacy policy.</p>
        </Section>

        <Section title="Your choices">
          <p>You can ask us what details we hold about you, have them corrected or deleted, or tell us to stop contacting you. Call or email us and we will do it.</p>
        </Section>

        <Section title="Questions and complaints">
          <p>
            Interface Elevation &amp; Signs<br />
            201/6, North Usman Road, T. Nagar, Chennai 600017<br />
            Phone: <a href="tel:+919003296999" className={LINK}>+91 9003296999</a><br />
            Email: <a href="mailto:interfaceeands@gmail.com" className={LINK}>interfaceeands@gmail.com</a>
          </p>
        </Section>
      </article>
    </PageShell>
  );
}
