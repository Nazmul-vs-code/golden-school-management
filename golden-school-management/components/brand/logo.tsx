type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`relative inline-flex items-center pb-2 ${className}`}>
      <span className="relative z-10 text-xl font-semibold tracking-tight sm:text-2xl">
        <span className="text-primary">Golden</span>{" "}
        <span className="text-text-primary">School</span>
      </span>

      <svg
        aria-hidden="true"
        viewBox="0 0 190 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 w-full"
      >
        <path
          d="M3 8 C34 3 56 10 87 6 C114 3 142 9 187 5"
          fill="none"
          stroke="#000000"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.96"
        />
        <path
          d="M9 9 C45 6 67 11 95 7 C122 4 151 9 181 7"
          fill="none"
          stroke="#000000"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.42"
        />
      </svg>
    </div>
  );
}
