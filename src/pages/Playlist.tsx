import { PLAYLIST } from "../content";
import PageHeader from "../components/PageHeader";
import SmartImage from "../components/SmartImage";

function SpotifyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.57 14.24a.75.75 0 0 1-1.03.24c-2.81-1.72-6.36-2.11-10.54-1.16a.75.75 0 0 1-.34-1.46c4.57-1.05 8.53-.6 11.67 1.33.35.21.46.66.24 1.05zm1.4-3.11a.94.94 0 0 1-1.29.31c-3.22-1.97-8.13-2.54-11.95-1.4a.94.94 0 0 1-.55-1.8c4.37-1.32 9.82-.64 13.52 1.62.45.28.58.86.27 1.27zm.13-3.19C14.4 7.75 8.05 7.3 3.56 8.64a1.13 1.13 0 0 1-.65-2.16C8.1 4.95 15.2 5.48 19.4 8a1.13 1.13 0 0 1-1.3 1.94z" />
    </svg>
  );
}

export default function Playlist() {
  const valid = PLAYLIST.url.startsWith("https://open.spotify.com/");

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 text-center md:px-8">
      <PageHeader title={PLAYLIST.title} subtitle={PLAYLIST.note} />

      <div className="mx-auto mt-12 aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border-2 border-silver bg-card shadow-2xl shadow-black/60 ring-4 ring-silver/20">
        <SmartImage
          src={PLAYLIST.coverSrc}
          alt={PLAYLIST.coverLabel}
          eager
          placeholderLabel={`🎵 ${PLAYLIST.coverLabel}`}
          className="h-full w-full object-cover"
          placeholderClassName="h-full w-full text-lg font-medium"
        />
      </div>

      <div className="mt-10 flex justify-center">
        {valid ? (
          <a
            href={PLAYLIST.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center gap-3 rounded-full bg-spotify px-9 text-lg font-semibold text-white shadow-lg shadow-black/40 transition-all hover:-translate-y-0.5 hover:bg-sage hover:text-ink"
          >
            <SpotifyIcon />
            {PLAYLIST.buttonText}
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex min-h-14 cursor-not-allowed items-center gap-3 rounded-full border border-silver/50 px-9 text-lg font-semibold text-muted opacity-70"
          >
            <SpotifyIcon />
            {PLAYLIST.comingSoonText}
          </button>
        )}
      </div>
    </div>
  );
}
