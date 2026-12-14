import { useState } from "react";
import { MOODBOARD } from "../content";
import Lightbox from "../components/Lightbox";
import NextButton from "../components/NextButton";
import PageHeader from "../components/PageHeader";
import SmartImage from "../components/SmartImage";

export default function Moodboard() {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <PageHeader title={MOODBOARD.title} subtitle={MOODBOARD.subtitle} />

      <div className="mt-12 flex flex-col items-center">
        <button
          type="button"
          onClick={() => {
            if (!failed) setOpen(true);
          }}
          aria-label={failed ? MOODBOARD.placeholderLabel : "Tap to fullscreen the moodboard"}
          className="w-full max-w-[600px] rounded-lg border border-silver bg-card p-2 shadow-xl shadow-black/50"
        >
          <span className="block border border-dashed border-silver/70 p-1">
            <SmartImage
              src={MOODBOARD.imageSrc}
              alt={MOODBOARD.imageAlt}
              eager
              onFail={() => setFailed(true)}
              placeholderLabel={MOODBOARD.placeholderLabel}
              className="aspect-[4/5] w-full object-contain"
              placeholderClassName="aspect-[4/5] w-full text-base"
            />
          </span>
        </button>
        {!failed && <p className="mt-4 text-sm text-muted">{MOODBOARD.tapHint}</p>}
      </div>

      <NextButton to="/fun-facts" />

      {open && (
        <Lightbox
          images={[{ src: MOODBOARD.imageSrc, alt: MOODBOARD.imageAlt }]}
          index={0}
          onClose={() => setOpen(false)}
          onNavigate={() => {}}
        />
      )}
    </div>
  );
}
