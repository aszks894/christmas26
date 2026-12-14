import { Link } from "react-router";
import { NEXT_BUTTON_TEXT } from "../content";

interface NextButtonProps {
  to: string;
  label?: string;
}

export default function NextButton({ to, label = NEXT_BUTTON_TEXT }: NextButtonProps) {
  return (
    <div className="no-print mt-12 flex justify-center">
      <Link
        to={to}
        className="inline-flex min-h-12 items-center rounded-full bg-sky px-8 text-base font-semibold text-ink shadow-lg shadow-black/40 transition-all hover:-translate-y-0.5 hover:bg-sage hover:shadow-silver/20"
      >
        {label}
      </Link>
    </div>
  );
}
