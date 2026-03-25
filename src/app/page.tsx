import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ProfessionalVision } from "@/components/ProfessionalVision";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PreloadThree } from "@/components/PreloadThree";
import { Portfolio } from "@/components/Portfolio";

export default function Home() {
  return (
    <main>
      <PreloadThree />
      <Hero />
      <About />
      <ReviewsSection />
      <ProfessionalVision />
      <Services />
      <Portfolio />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
