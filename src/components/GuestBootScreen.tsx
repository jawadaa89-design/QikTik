/** Full-screen QikTik mark shown while a scanned guest page is opening. */
export function GuestBootScreen() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="flex min-h-[100svh] w-full flex-col items-center justify-center gap-5 bg-[#0c110f] px-6"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/qiktik-logo.png?v=3"
        alt="QikTik"
        width={160}
        height={58}
        className="h-12 w-auto rounded-md bg-[#f6f3ee] px-2 py-1 object-contain shadow-sm"
      />
      <span
        aria-hidden
        className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#c4a35a]"
      />
    </div>
  );
}
