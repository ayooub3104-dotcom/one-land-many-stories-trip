import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

interface ImageCarouselProps {
  images: string[];
  alt: string;
  className?: string;
  children?: React.ReactNode;
  /** Set on the main (above-the-fold) image of a page so it loads first. */
  priority?: boolean;
  /** Tall headers with text over the photo: no arrows on phones (swipe and dots still work). */
  hideArrowsOnPhones?: boolean;
}

export default function ImageCarousel({
  images,
  alt,
  className = "",
  children,
  priority = false,
  hideArrowsOnPhones = false,
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);

  const goTo = (nextIndex: number) => {
    setCurrentIndex((nextIndex + images.length) % images.length);
  };

  const prevSlide = () => goTo(currentIndex - 1);
  const nextSlide = () => goTo(currentIndex + 1);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a, button, input, textarea, select")) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    startXRef.current = event.clientX;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    setDragOffset(event.clientX - startXRef.current);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;

    const delta = dragOffset;
    if (Math.abs(delta) > 50) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }

    startXRef.current = null;
    setDragOffset(0);
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerLeave={handlePointerEnd}
      style={{ touchAction: "pan-y" }}
    >
      <div
        dir="ltr" // slides move left to right in every language, Arabic included
        className="flex h-full"
        style={{
          transform: `translate3d(calc(${-currentIndex * 100}% + ${dragOffset}px), 0, 0)`,
          transition: isDragging ? "none" : "transform 420ms ease",
        }}
      >
        {images.map((image, index) => (
          <div key={`${image}-${index}`} className="relative h-full w-full min-w-full flex-shrink-0">
            <img
              src={image}
              alt={`${alt} ${index + 1}`}
              loading={priority && index === 0 ? "eager" : "lazy"}
              decoding="async"
              {...(priority && index === 0 ? { fetchpriority: "high" } : {})}
              draggable={false}
              className="block h-full w-full select-none object-cover object-center"
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-sand-900/60 via-sand-900/20 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-20">{children}</div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              prevSlide();
            }}
            className={`pointer-events-auto absolute left-3 top-1/2 z-40 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-sand-900/35 text-white shadow-lg backdrop-blur-sm transition hover:bg-sand-900/55 ${hideArrowsOnPhones ? "hidden sm:flex" : "flex"}`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Next image"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              nextSlide();
            }}
            className={`pointer-events-auto absolute right-3 top-1/2 z-40 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-sand-900/35 text-white shadow-lg backdrop-blur-sm transition hover:bg-sand-900/55 ${hideArrowsOnPhones ? "hidden sm:flex" : "flex"}`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="pointer-events-auto absolute bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5">
            {images.map((image, index) => (
              <button
                key={`${image}-dot-${index}`}
                type="button"
                aria-label={`Go to image ${index + 1}`}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setCurrentIndex(index);
                }}
                className={`h-2.5 rounded-full transition-all ${
                  index === currentIndex ? "w-6 bg-white" : "w-2.5 bg-white/60 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
