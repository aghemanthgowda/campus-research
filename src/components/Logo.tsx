export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-panel shadow-panel">
        <svg
          viewBox="0 0 32 32"
          width="20"
          height="20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 21V11l8-4 8 4v10"
            stroke="#3B82F6"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="15" r="2.4" fill="#60A5FA" />
          <path
            d="M11 24h10"
            stroke="#3B82F6"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-tight text-white">
          Campus Research
        </span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
          Submission Portal
        </span>
      </span>
    </span>
  );
}
