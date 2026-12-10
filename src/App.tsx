import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { BeforeAfterSection } from './components/sections/BeforeAfterSection';
import { DifferentialsSection } from './components/sections/DifferentialsSection';
import { FaqSection } from './components/sections/FaqSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { FloatingWhatsApp } from './components/sections/FloatingWhatsApp';
import { HeroSection } from './components/sections/HeroSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <DifferentialsSection />
        <BeforeAfterSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
