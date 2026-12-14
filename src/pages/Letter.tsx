import { Fragment } from "react";
import { LETTER } from "../content";
import NextButton from "../components/NextButton";
import PageHeader from "../components/PageHeader";

export default function Letter() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <PageHeader title={LETTER.title} />

      <article className="letter-card mx-auto mt-12 max-w-2xl rounded-lg bg-cream p-6 shadow-2xl shadow-black/60 ring-1 ring-silver md:p-12">
        <div className="mb-8 h-1 rounded-full bg-gradient-to-r from-sky via-silver to-sage" aria-hidden="true" />
        {LETTER.body.map((paragraph, i) => (
          <Fragment key={i}>
            {paragraph.split(/\n\n+/).map((chunk, j) => (
              <p
                key={j}
                className="whitespace-pre-line font-hand text-2xl leading-snug text-ink md:text-[1.7rem]"
                style={{ marginBottom: "1.25em" }}
              >
                {chunk}
              </p>
            ))}
          </Fragment>
        ))}
        <p className="text-right font-hand text-3xl text-ink">{LETTER.signOff}</p>
      </article>

      <NextButton to="/playlist" />
    </div>
  );
}
