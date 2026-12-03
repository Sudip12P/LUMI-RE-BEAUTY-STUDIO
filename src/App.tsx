import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingEnquirySection } from './components/BookingEnquirySection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationContactSection } from './components/LocationContactSection';
import { OpeningHoursSection } from './components/OpeningHoursSection';
import { ServicesSection } from './components/ServicesSection';
import { SignatureExperiences } from './components/SignatureExperiences';
import { StudioSection } from './components/StudioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUs } from './components/WhyChooseUs';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectServiceForEnquiry = useCallback((serviceLabel: string) => {
    setSelectedService(serviceLabel);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F5EEE8] text-[#49362F]">
      {/* Section 01 — Sticky Header */}
      <Header />

      {/* Main Content */}
      <main>
        {/* Section 02 — Hero */}
        <HeroSection />

        {/* Section 03 — About Us */}
        <AboutSection />

        {/* Section 04 — Our Services */}
        <ServicesSection
          onSelectServiceForEnquiry={handleSelectServiceForEnquiry}
        />

        {/* Section 05 — Signature Experiences */}
        <SignatureExperiences
          onSelectExperienceForEnquiry={handleSelectServiceForEnquiry}
        />

        {/* Section 06 — Why Choose Us */}
        <WhyChooseUs />

        {/* Section 07 — Beauty Gallery & Lightbox */}
        <GallerySection />

        {/* Section 08 — Our Studio */}
        <StudioSection />

        {/* Section 09 — Testimonials (Clearly Labelled Sample Content) */}
        <TestimonialsSection />

        {/* Section 10 — Opening Hours */}
        <OpeningHoursSection />

        {/* Section 11 — Booking Enquiry */}
        <BookingEnquirySection preselectedService={selectedService} />

        {/* Section 12 — Location & Contact */}
        <LocationContactSection />
      </main>

      {/* Section 13 — Footer */}
      <Footer onSelectCategoryFromFooter={handleSelectServiceForEnquiry} />
    </div>
  );
}
