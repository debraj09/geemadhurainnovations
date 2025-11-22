import { Header } from "@/components/Header";
import { HeroSlider } from "@/components/HeroSlider";
import { ScrollingNews } from "@/components/ScrollingNews";
import { UpdatesSection } from "@/components/UpdatesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BlogSection } from "@/components/BlogSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <HeroSlider />
        <ScrollingNews />
        <UpdatesSection />
        <ServicesSection />
        <AboutSection />
        <TestimonialsSection />
        <BlogSection />
        <NewsletterSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
