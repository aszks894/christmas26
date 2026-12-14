import { useEffect, useRef } from "react";

export interface LightboxImage {
  src: string;
  caption?: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const image = images[index];
  const multi = images.length > 1;

  const prev = () => onNavigate((index - 1 + images.length) % images.length);
  const next = () => onNavigate((index + 1) % images.length);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  if (!image) return null;

  const arrowBtn =
    "flex min-h-11 min-w-11 items-center justify-center rounded-full border border-silver/60 bg-card/80 text-xl text-cream backdrop-blur transition-colors hover:bg-sage hover:text-ink";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption ?? image.alt}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-night/95 p-4"
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null || !multi) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) {
          if (dx < 0) next();
          else prev();
        }
        touchX.current = null;
      }}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 flex min-h-11 min-w-11 items-center justify-center rounded-full border border-silver/60 bg-card/80 text-lg text-cream hover:bg-sky hover:text-ink"
      >
        ✕
      </button>

      {multi && (
        <button
          type="button"
          aria-label="Previous photo"
          className={`${arrowBtn} absolute left-3 top-1/2 -translate-y-1/2 md:left-6`}
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
        >
          ‹
        </button>
      )}

      <figure
        className="pop-in flex max-h-full flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[78vh] max-w-full rounded-lg border border-silver/50 object-contain shadow-2xl"
        />
        {image.caption && (
          <figcaption className="mt-4 font-hand text-2xl text-cream">{image.caption}</figcaption>
        )}
      </figure>

      {multi && (
        <button
          type="button"
          aria-label="Next photo"
          className={`${arrowBtn} absolute right-3 top-1/2 -translate-y-1/2 md:right-6`}
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
        >
          ›
        </button>
      )}
    </div>
  );
}
