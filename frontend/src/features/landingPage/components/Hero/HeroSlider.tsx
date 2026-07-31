import { useEffect, useRef, useState } from "react";
import { heroImages } from "./heroImages";
import { heroSlides } from "./heroData";

const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = Math.min(heroImages.length, heroSlides.length);

  const goTo = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((index + total) % total);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);
  };

  useEffect(() => {
    startInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleNav = (dir: number) => {
    goTo(currentIndex + dir);
    startInterval();
  };

  const slide = heroSlides[currentIndex] ?? heroSlides[0];
  const titleLines = slide.title.split("\n");

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      {/* ── Images ── */}
      {heroImages.slice(0, total).map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Hero ${index + 1}`}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out"
          style={{ opacity: currentIndex === index ? 1 : 0 }}
        />
      ))}

      {/* ── Light overlay so text is always legible ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent" />

      {/* ── Text Content (bottom-left, matching reference) ── */}
      <div key={currentIndex} className="absolute bottom-10 left-10 z-10 max-w-md">
        {/* Season label */}
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/90 uppercase animate-fadeInUp">
          {slide.subtitle}
        </p>

        {/* Title */}
        <h2
          className="mb-6 font-heading text-4xl leading-tight font-normal text-white animate-fadeInUp"
          style={{ animationDelay: "80ms" }}
        >
          {titleLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h2>

        {/* CTA Button */}
        <button
          className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs font-semibold tracking-[0.15em] text-white uppercase transition-all duration-300 hover:bg-primary/85 active:scale-95 animate-fadeInUp cursor-pointer"
          style={{ animationDelay: "160ms" }}
        >
          {slide.button}
        </button>
      </div>

      {/* ── Prev / Next Arrows ── */}
      <button
        onClick={() => handleNav(-1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/35 active:scale-90 cursor-pointer"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={() => handleNav(1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/35 active:scale-90 cursor-pointer"
      >
        <ChevronRight />
      </button>

      {/* ── Dot Indicators (bottom-right) ── */}
      <div className="absolute bottom-10 right-10 z-10 flex items-center gap-2">
        {Array.from({ length: total }).map((_, index) => (
          <button
            key={index}
            onClick={() => {
              goTo(index);
              startInterval();
            }}
            aria-label={`Go to slide ${index + 1}`}
            className="cursor-pointer transition-all duration-300"
          >
            <span
              className={`block rounded-full bg-white transition-all duration-300 ${currentIndex === index
                  ? "w-6 h-1.5 opacity-100"
                  : "w-1.5 h-1.5 opacity-50 hover:opacity-75"
                }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
