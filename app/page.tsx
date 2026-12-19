import { Contact } from '@/components/Contact';
import { CtaBanner } from '@/components/CtaBanner';
import { DeferredSections } from '@/components/DeferredSections';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { Founder } from '@/components/Founder';
import { Gallery } from '@/components/Gallery';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Motion } from '@/components/Motion';
import { LocalMarket } from '@/components/LocalMarket';
import { Process } from '@/components/Process';
import { Testimonials } from '@/components/Testimonials';
import { Reviews } from '@/components/Reviews';
import { StructuredData } from '@/components/StructuredData';
import { WhatsAppButton } from '@/components/WhatsAppButton';

// Runs before the page is laid out. A direct link to a section, a reload or going back must land in
// the right place, so those visits lay out every section from the start (see DeferredSections).
const FULL_LAYOUT = `if(location.hash||performance.getEntriesByType('navigation')[0]?.type!=='navigate')document.documentElement.setAttribute('data-full','')`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: FULL_LAYOUT }} />
      <StructuredData />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Gallery />
        <CtaBanner />
        <Process />
        <Testimonials />
        <Founder />
        <LocalMarket />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <DeferredSections />
      <Motion />
      <WhatsAppButton />
    </>
  );
}
