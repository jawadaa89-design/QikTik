import "../globals.css";

export const dynamic = "force-dynamic";

export default function BootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>QikTik</title>
      </head>
      <body style={{ margin: 0, background: "#0c110f" }}>{children}</body>
    </html>
  );
}
