import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/AboutSection";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <div className="h-48 gradient-hero flex items-center justify-center">
          <div className="absolute inset-0 bg-[#260526] opacity-50" />
          <h1 className="text-5xl font-heading font-bold text-white relative z-10">
            About Us
          </h1>
        </div>
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
