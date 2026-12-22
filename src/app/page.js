import IntroAnimation from '@/components/IntroAnimation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import MajorProject from '@/components/MajorProject';
import Services from '@/components/Services';
import Construction from '@/components/Construction';
import WhyChooseUs from '@/components/WhyChooseUs';
import ProjectsHorizontal from '@/components/ProjectsHorizontal';
import Clients from '@/components/Clients';
import Contact from '@/components/ContactForm';
import Footer from '@/components/Footer';
import VisitTracking from '@/components/VisitTracking';

export default function Home() {
  return (
    <IntroAnimation>
      <main>
        <Hero />
        <About />
        <MajorProject />
        <Services />
        <Construction />
        <WhyChooseUs />
        <ProjectsHorizontal />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <VisitTracking />
    </IntroAnimation>
  );
}
