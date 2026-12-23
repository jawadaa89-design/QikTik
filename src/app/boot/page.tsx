import { GuestBootRedirect } from "@/components/GuestBootRedirect";

type Props = {
  searchParams: Promise<{ next?: string }>;
};

function safeNext(value: string | undefined): string {
  const next = value?.trim() || "";
  if (!next.startsWith("/r/")) return "/";
  if (next.startsWith("//") || next.includes("://")) return "/";
  return next;
}

/** Fast scan landing: logo and spinner, then the restaurant home. */
export default async function BootPage({ searchParams }: Props) {
  const params = await searchParams;
  return <GuestBootRedirect href={safeNext(params.next)} />;
}
