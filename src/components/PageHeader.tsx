interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h1 tabIndex={-1} className="font-display text-4xl font-bold text-cream outline-none md:text-5xl">
        {title}
      </h1>
      {subtitle && <p className="mt-3 text-base text-muted md:text-lg">{subtitle}</p>}
    </div>
  );
}
