import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "default" | "discipline";
};

export default function Tag({ children, variant = "default" }: Props) {
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full px-3 py-1 text-xs font-medium leading-none text-white ${
        variant === "discipline" ? "bg-brand-ink" : "bg-ink"
      }`}
    >
      {children}
    </span>
  );
}
