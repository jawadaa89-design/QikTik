"use client";

import { FormEvent, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { GuestBackHome } from "@/components/GuestBackHome";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { QikTikLogo } from "@/components/QikTikLogo";
import { VenueLogo } from "@/components/VenueLogo";
import { useVenueName, useVenueSlug } from "@/components/VenueProvider";
import { useVenueBrand } from "@/components/VenueThemeProvider";
import { guestWifiNetworks } from "@/lib/venue-brand";
import { getGuestPosition } from "@/hooks/usePresence";
import {
  WifiJoinSheet,
  WifiIcon,
  joinWifiNetwork,
} from "@/components/WifiJoinSheet";
import { venueMainPath } from "@/lib/venue-paths";
import {
  GuestLowerBackdrop,
  guestLowerPageClass,
} from "@/components/GuestLowerBackdrop";

type CallState = "idle" | "sending" | "sent" | "cooldown";

export default function CallWaiterPage() {
  const t = useTranslations("pickup");
  const tWifi = useTranslations("wifi");
  const locale = useLocale();
  const router = useRouter();
  const venueSlug = useVenueSlug();
  const venueName = useVenueName();

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [state, setState] = useState<CallState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [outside, setOutside] = useState(false);
  const [wifiSheet, setWifiSheet] = useState(false);
  const brand = useVenueBrand();
  const venuePhone = brand.phone?.trim() || "";
  const networks = guestWifiNetworks(brand);
  const onlyNetwork = networks.length === 1 ? networks[0] : null;

  useEffect(() => {
    if (state !== "sent") return;
    const timer = window.setTimeout(() => {
      router.replace(venueMainPath(venueSlug, locale));
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [state, router, venueSlug, locale]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (state !== "idle") return;

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError(t("callWaiterNameRequired"));
      return;
    }

    setError(null);
    setOutside(false);
    setState("sending");
    try {
      const pos = await getGuestPosition();
      const res = await fetch("/api/v1/pickup/call-waiter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: trimmedName,
          comment: comment.trim() || undefined,
          venueSlug,
          lat: pos?.lat,
          lng: pos?.lng,
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 429) {
        setState("cooldown");
        setError(t("callWaiterCooldown"));
        window.setTimeout(() => {
          setState("idle");
          setError(null);
        }, 15_000);
        return;
      }
      if (!res.ok) {
        const code = data?.error?.code;
        if (code === "NAME_REQUIRED") {
          setError(t("callWaiterNameRequired"));
        } else if (code === "OUTSIDE_ZONE") {
          setOutside(true);
          setError(t("callWaiterOutside"));
        } else {
          setError(data?.error?.message ?? t("callWaiterError"));
        }
        setState("idle");
        return;
      }
      setComment("");
      setState("sent");
    } catch {
      setState("idle");
      setError(t("callWaiterError"));
    }
  }

  return (
    <main className={`guest-shell flex min-h-full flex-col px-5 pb-8 pt-8 ${guestLowerPageClass}`}>
      <GuestLowerBackdrop />
      <div className="relative mb-2 min-h-10">
        <LanguageSwitcher className="absolute start-0 top-0 z-10 shrink-0" />
        <QikTikLogo className="absolute end-0 top-0 z-10" />
      </div>
      <GuestBackHome className="mb-4" />

      <div className="mx-auto mb-6 flex w-full max-w-md flex-col items-center">
        <VenueLogo
          alt={venueName}
          width={96}
          height={96}
          className="h-24 w-24 rounded-full object-cover ring-2 ring-brass/40"
          priority
        />
        <h1 className="mt-4 text-center font-display text-3xl font-semibold text-ink">
          {venueName}
        </h1>
        <p className="mt-1 text-center text-sm text-ink-soft/55">
          {t("callWaiter")}
        </p>
      </div>

      <div className="guest-panel animate-rise mx-auto w-full max-w-md rounded-3xl p-5">
        {state === "sent" ? (
          <div className="py-4 text-center">
            <p className="font-display text-2xl font-semibold text-ready">
              {t("callWaiterSent")}
            </p>
            <p className="mt-2 text-sm text-ink-soft/70">{t("callWaiterSeen")}</p>
          </div>
        ) : (
          <>
            <h2 className="font-display text-2xl font-semibold text-ink">
              {t("callWaiter")}
            </h2>
            <p className="mt-2 text-sm text-ink-soft/70">{t("callWaiterFormHint")}</p>

            <form onSubmit={onSubmit} className="mt-6 space-y-3">
              <label className="block">
                <span className="text-xs font-semibold text-ink-soft">
                  {t("name")} <span className="text-alert">*</span>
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-ink outline-none focus:border-brass/40"
                  autoComplete="name"
                  autoFocus
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-ink-soft">
                  {t("callWaiterComment")}{" "}
                  <span className="font-normal text-ink-soft/50">
                    {t("callWaiterCommentOptional")}
                  </span>
                </span>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  maxLength={280}
                  className="mt-1.5 w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-ink outline-none focus:border-brass/40"
                  placeholder={t("callWaiterCommentHint")}
                />
              </label>

              {error && (
                <div className="rounded-xl border border-alert/30 bg-alert/10 px-3 py-2 text-sm text-alert">
                  <p>
                    {error}
                    {outside && venuePhone ? (
                      <>
                        {" "}
                        <a
                          href={`tel:${venuePhone.replace(/\s+/g, "")}`}
                          className="font-semibold underline"
                        >
                          {venuePhone}
                        </a>
                      </>
                    ) : null}
                  </p>
                  {outside && networks.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setWifiSheet(true);
                        if (onlyNetwork) {
                          joinWifiNetwork(onlyNetwork.ssid, onlyNetwork.password);
                        }
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#c4a35a] px-3 py-2 text-sm font-semibold text-[#0c100e]"
                    >
                      <WifiIcon />
                      {tWifi("connect")}
                    </button>
                  ) : null}
                </div>
              )}

              <button
                type="submit"
                disabled={state !== "idle"}
                className="btn-primary w-full disabled:opacity-55"
              >
                {state === "sending"
                  ? t("loading")
                  : state === "cooldown"
                    ? t("callWaiterCooldown")
                    : t("callWaiterSubmit")}
              </button>
            </form>
          </>
        )}
      </div>

      <WifiJoinSheet
        networks={networks}
        open={wifiSheet}
        onClose={() => setWifiSheet(false)}
      />
    </main>
  );
}
