import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { VideosSection } from "@/components/sections/videos";
import { CorporateReelsSection } from "@/components/sections/corporate-reels";
import { ServicesSection } from "@/components/sections/services";
import { ContactSection } from "@/components/sections/contact";
import { CtaSection } from "@/components/sections/cta";
import { Chatbot } from "@/components/chatbot";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />

      <main>
        <HeroSection />
        <VideosSection />
        <CorporateReelsSection />
        <ServicesSection />
        <ContactSection />
        <CtaSection />
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}
