const SPARKLES = [
  { className: "guest-home-sparkle guest-home-sparkle-a" },
  { className: "guest-home-sparkle guest-home-sparkle-b" },
  { className: "guest-home-sparkle guest-home-sparkle-c" },
  { className: "guest-home-sparkle guest-home-sparkle-d" },
  { className: "guest-home-sparkle guest-home-sparkle-e" },
  { className: "guest-home-sparkle guest-home-sparkle-f" },
  { className: "guest-home-sparkle guest-home-sparkle-g" },
] as const;

/** Small gold twinkles around the guest-home logo. */
export function LogoSparkles() {
  return (
    <span className="guest-home-sparkles" aria-hidden>
      {SPARKLES.map((sparkle) => (
        <svg
          key={sparkle.className}
          viewBox="0 0 24 24"
          className={sparkle.className}
        >
          <path
            d="M12 0.8 13.7 9.4 23.2 12 13.7 14.6 12 23.2 10.3 14.6 0.8 12 10.3 9.4Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </span>
  );
}
