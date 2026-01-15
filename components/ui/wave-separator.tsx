type WaveSeparatorProps = {
  flip?: boolean;
  className?: string;
};

function cx(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export function WaveSeparator({ flip, className }: WaveSeparatorProps) {
  return (
    <div className={cx("h-14 w-full overflow-hidden md:h-16", className)} aria-hidden>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={cx("h-full w-full", flip && "rotate-180")}
      >
        <path
          d="M0,32L48,37.3C96,43,192,53,288,74.7C384,96,480,128,576,122.7C672,117,768,75,864,58.7C960,43,1056,53,1152,64C1248,75,1344,85,1392,90.7L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
