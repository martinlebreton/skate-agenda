import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "default" | "discipline" | "region";
};

export default function Tag({ children, variant = "default" }: Props) {
  const variantClass =
    variant === "discipline"
      ? "bg-brand-ink text-white"
      : variant === "region"
        ? "bg-gray-100 text-ink"
        : "bg-ink text-white";

  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full px-3 py-1 text-xs font-medium leading-none ${variantClass}`}
    >
      {children}
    </span>
  );
}
