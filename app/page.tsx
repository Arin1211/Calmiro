import Navbar         from "@/components/Navbar";
import Hero           from "@/components/Hero";
import TrustStrip     from "@/components/TrustStrip";
import About          from "@/components/About";
import ExpertiseCards from "@/components/ExpertiseCards";
import SessionSteps   from "@/components/SessionSteps";
import SessionDetails from "@/components/SessionDetails";
import FAQ            from "@/components/FAQ";
import FinalCTA       from "@/components/FinalCTA";
import Footer         from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <ExpertiseCards />
        <SessionSteps />
        <SessionDetails />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
