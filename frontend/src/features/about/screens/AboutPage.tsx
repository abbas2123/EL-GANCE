import AboutHero from "../components/AboutHero";
import AboutStory from "../components/AboutStory";
import AboutValues from "../components/AboutValues";
import AboutManifesto from "../components/AboutManifesto";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-primary selection:text-background">
      <main>
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <AboutManifesto />
      </main>
    </div>
  );
}
