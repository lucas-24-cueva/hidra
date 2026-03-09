import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ContactBanner from "@/components/ContactBanner";
import About from "@/components/About";
import Services from "@/components/Services";
import TechStack from "@/components/TechStack";
import Process from "@/components/Process";
import OptIn from "@/components/OptIn";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-hydra-dark)] text-white relative overflow-hidden">
      {/* Abstract Background Vectors */}
      {/* Top right wave */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse_at_top_right,_var(--color-hydra-darker),_transparent_70%)] pointer-events-none z-0" />
      {/* Mid left wave */}
      <div className="absolute top-[30%] left-[-10%] w-[60%] h-[40%] bg-[radial-gradient(ellipse_at_center,_var(--color-hydra-darker),_transparent_70%)] pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <ContactBanner />
        <About />
        <Services />
        <TechStack />
        <Process />
        <OptIn />
        <Footer />
      </div>
    </main>
  );
}
