import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  value: string;
  label: string;
  onChange: (value: string) => void;
  children: ReactNode;
};

export default function SelectPill({
  value,
  label,
  onChange,
  children,
}: Props) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 appearance-none rounded-full border-2 border-ink bg-white py-2 pl-4 pr-10 text-sm text-ink"
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
      />
    </div>
  );
}
