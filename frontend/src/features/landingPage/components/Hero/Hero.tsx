import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <div className="mx-auto w-full max-w-[1750px] px-4 sm:px-6 lg:px-8">
      <section className="relative mt-6 aspect-[16/9] overflow-hidden rounded-lg">
        <HeroSlider />
      </section>
    </div>
  );
}
