import { AnnouncementBar } from '@/components/surefit/announcement-bar'
import { Header } from '@/components/surefit/header'
import { HeroSection } from '@/components/surefit/hero-section'
import { TrustStrip } from '@/components/surefit/trust-strip'
import { AboutSection } from '@/components/surefit/about-section'
import { TrainingOptionsSection } from '@/components/surefit/training-options-section'
import { GroupTrainingSection } from '@/components/surefit/group-training-section'
import { TimetableSection } from '@/components/surefit/timetable-section'
import { PersonalTrainingSection } from '@/components/surefit/personal-training-section'
import { GallerySection } from '@/components/surefit/gallery-section'
import { LocationSection } from '@/components/surefit/location-section'
import { FAQSection } from '@/components/surefit/faq-section'
import { FinalCTA } from '@/components/surefit/final-cta'
import { Footer } from '@/components/surefit/footer'
import { FloatingWhatsAppButton } from '@/components/surefit/floating-whatsapp-button'

export default function Page() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <TrustStrip />
        <AboutSection />
        <TrainingOptionsSection />
        <GroupTrainingSection />
        <TimetableSection />
        <PersonalTrainingSection />
        <GallerySection />
        <LocationSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  )
}
