/** Per-venue favicon / apple-touch icons for layouts that own <head>. */
export function VenueFaviconLinks({
  href,
  appleHref,
}: {
  href: string;
  /** Opaque home-screen icon. Falls back to the tab icon. */
  appleHref?: string;
}) {
  const src = href.trim() || "/logo.png";
  const apple = appleHref?.trim() || src;
  return (
    <>
      <link rel="icon" href={src} sizes="32x32" />
      <link rel="icon" href={src} sizes="192x192" />
      <link rel="shortcut icon" href={src} />
      <link rel="apple-touch-icon" href={apple} />
    </>
  );
}
