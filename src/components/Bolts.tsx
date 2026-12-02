type Props = {
  className?: string;
};

export default function Bolts({ className = "" }: Props) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 20 8"
      fill="currentColor"
      className={className}
    >
      <circle cx="4" cy="4" r="2" />
      <circle cx="16" cy="4" r="2" />
    </svg>
  );
}
