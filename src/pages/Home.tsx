import { Link } from "react-router";
import { HOME, SITE } from "../content";

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-65px)] flex-col items-center justify-center px-5 py-16 text-center">
      <p aria-hidden="true" className="text-6xl">
        🎄
      </p>
      <h1
        tabIndex={-1}
        className="mt-6 max-w-3xl font-display text-5xl font-bold leading-tight text-cream outline-none md:text-7xl"
      >
        {HOME.heroTitle}
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted md:text-xl">{HOME.heroSubtitle}</p>
      <Link
        to="/memories"
        className="mt-10 inline-flex min-h-12 items-center rounded-full bg-sky px-8 text-base font-semibold text-ink shadow-lg shadow-black/40 transition-all hover:-translate-y-0.5 hover:bg-sage"
      >
        {HOME.startButtonText}
      </Link>
      <footer className="mt-20 text-sm text-silver/70">{SITE.footerText}</footer>
    </div>
  );
}
