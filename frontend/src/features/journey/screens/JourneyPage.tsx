import JourneyHero from "../components/JourneyHero";
import JourneyTimeline from "../components/JourneyTimeline";
import JourneyCraft from "../components/JourneyCraft";

export default function JourneyPage() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-primary selection:text-background">
      <main>
        <JourneyHero />
        <JourneyTimeline />
        <JourneyCraft />
      </main>
    </div>
  );
}
