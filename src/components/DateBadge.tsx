type Props = {
  date: string;
};

export default function DateBadge({ date }: Props) {
  const dateObj = new Date(date);
  const weekday = dateObj
    .toLocaleDateString("fr-FR", { weekday: "short" })
    .replace(/\.$/, "")
    .toLocaleUpperCase("fr-FR");
  const day = dateObj.toLocaleDateString("fr-FR", { day: "2-digit" });
  const month = dateObj
    .toLocaleDateString("fr-FR", { month: "short" })
    .replace(/\.$/, "")
    .toLocaleUpperCase("fr-FR");

  return (
    <time
      dateTime={date}
      aria-label={dateObj.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })}
      className="absolute right-3 top-3 flex h-16 w-16 flex-col items-center justify-center border-2 border-ink bg-white text-ink shadow-sticker"
    >
      <span className="text-[9px] font-semibold leading-none">{weekday}</span>
      <span className="mt-0.5 text-lg font-bold leading-none">{day}</span>
      <span className="mt-0.5 text-[9px] font-semibold leading-none">
        {month}
      </span>
    </time>
  );
}
