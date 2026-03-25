import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ProfessionalVision } from "@/components/ProfessionalVision";
import { ArticlesSection } from "@/components/ArticlesSection";
import { FAQ } from "@/components/FAQ";
import { Pricing } from "@/components/Pricing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="pt-16 md:pt-20">
      <About />
      <Services />
      <ReviewsSection />
      <ProfessionalVision />
      <ArticlesSection />
      <FAQ />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
