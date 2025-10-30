import Hero from "@/components/Hero";
import InfoSection from "@/components/InfoSection";
import TournamentDetails from "@/components/TournamentDetails";
import TournamentHighlights from "@/components/TournamentHighlights";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <InfoSection />
      <TournamentDetails />
      <TournamentHighlights />
    </main>
  );
};

export default Index;
