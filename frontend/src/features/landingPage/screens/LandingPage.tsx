import Hero from "../components/Hero/Hero";
import FeaturedCollections from "../components/FeaturedCollections/FeaturedCollections";
import BrandStory from "../components/BrandStory/BrandStory";
import Newsletter from "../components/Newsletter/Newsletter";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-primary selection:text-background">
      <main>
        <Hero />
        <FeaturedCollections />
        <BrandStory />
        <Newsletter />
      </main>
    </div>
  );
}
