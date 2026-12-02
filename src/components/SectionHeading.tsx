import Bolts from "./Bolts";

type Props = {
  eyebrow: string;
  title: string;
};

export default function SectionHeading({ eyebrow, title }: Props) {
  return (
    <h2 className="flex flex-col">
      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
        <Bolts className="h-2 w-5" />
        {eyebrow}
      </span>
      <span className="text-xl font-bold text-accent">{title}</span>
    </h2>
  );
}
