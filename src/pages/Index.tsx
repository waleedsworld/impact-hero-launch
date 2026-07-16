import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import InfoSection from "@/components/InfoSection";
import TournamentDetails from "@/components/TournamentDetails";
import TournamentHighlights from "@/components/TournamentHighlights";
import RegistrationInfo from "@/components/RegistrationInfo";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Navbar />
      <main id="top" className="min-h-screen">
        <Hero />
        <Countdown />
        <InfoSection />
        <TournamentDetails />
        <TournamentHighlights />
        <RegistrationInfo />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
};

export default Index;
