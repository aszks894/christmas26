import { useState } from "react";
import { GALLERY } from "../content";
import Lightbox from "../components/Lightbox";
import NextButton from "../components/NextButton";
import PageHeader from "../components/PageHeader";
import SmartImage from "../components/SmartImage";

const TILTS = [-2, 1, -1, 2];

export default function Memories() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const photos = GALLERY.photos;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <PageHeader title={GALLERY.title} subtitle={GALLERY.subtitle} />

      {photos.length === 0 ? (
        <p className="mt-12 text-center text-muted">[Photos coming soon 📸]</p>
      ) : (
        <ul className="mt-12 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, i) => (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`Enlarge photo: ${photo.caption}`}
                style={{ "--tilt": `${TILTS[i % TILTS.length]}deg` } as React.CSSProperties}
                className="group block w-full rounded-md bg-cream p-3 pb-4 shadow-xl shadow-black/50 ring-1 ring-silver/60 transition-transform duration-300 [transform:rotate(var(--tilt))] hover:[transform:rotate(0deg)_scale(1.02)] focus-visible:[transform:rotate(0deg)]"
              >
                <SmartImage
                  src={photo.src}
                  alt={photo.alt}
                  placeholderLabel={photo.caption}
                  className="aspect-[4/3] w-full object-cover"
                  placeholderClassName="aspect-[4/3] !bg-silver/20 !text-ink/60"
                />
                <span className="mt-3 block text-center font-hand text-2xl leading-tight text-ink">
                  {photo.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <NextButton to="/moodboard" />

      {lightboxIndex !== null && (
        <Lightbox
          images={photos.map((p) => ({ src: p.src, caption: p.caption, alt: p.alt }))}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
