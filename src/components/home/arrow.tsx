const paths = {
  right: "M3.5 9h11M10 4.5 14.5 9 10 13.5",
  out: "M5 13 13 5M6.5 5H13v6.5",
  down: "M9 3v8.5M5 7.75l4 4 4-4M3.5 15h11",
};

export function Arrow({
  to = "right",
  className,
}: {
  to?: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={paths[to]} />
    </svg>
  );
}
