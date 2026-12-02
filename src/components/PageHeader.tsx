interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="mb-5 md:mb-8">
      <div className="flex h-16 items-center gap-3 md:h-12">
        <img
          src="/logo-skateevent.svg"
          alt=""
          className="h-12 w-12 shrink-0 rounded-xl md:hidden"
        />
        <div className="min-w-0">
          <h1 className="text-base font-bold tracking-tight text-ink sm:text-lg md:sr-only">
            {title}
          </h1>
          <p className="line-clamp-2 text-sm leading-5 text-brand-ink">
            {subtitle}
          </p>
        </div>
      </div>
    </header>
  );
}
