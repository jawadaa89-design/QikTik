"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import type { GuestWifiNetwork } from "@/lib/venue-brand";

export function isIosDevice() {
  if (typeof navigator === "undefined") return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

export function wifiJoinUri(ssid: string, password: string) {
  const esc = (value: string) => value.replace(/([\\;,:"])/g, "\\$1");
  return `WIFI:T:WPA;S:${esc(ssid)};P:${esc(password)};;`;
}

/**
 * Ask the phone to join the network (Android prompt). On iOS Safari this
 * can't trigger a join — the caller shows manual instructions instead.
 * The password is copied to the clipboard first, so joining is one paste.
 */
export function joinWifiNetwork(ssid: string, password: string) {
  if (password && !isIosDevice() && navigator.clipboard) {
    void navigator.clipboard.writeText(password).then(
      () => {},
      () => {}
    );
  }
  if (!ssid || !password || isIosDevice()) return;
  const anchor = document.createElement("a");
  anchor.href = wifiJoinUri(ssid, password);
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export function WifiIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12.5a10 10 0 0 1 14 0"
        stroke="#E4C57A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8.2 15.4a5.5 5.5 0 0 1 7.6 0"
        stroke="#E4C57A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="18.5" r="1.4" fill="#E4C57A" />
    </svg>
  );
}

type Props = {
  ssid?: string;
  password?: string;
  networks?: GuestWifiNetwork[];
  open: boolean;
  onClose: () => void;
};

/**
 * Join Wi-Fi sheet: tries the system join prompt on Android, and shows the
 * network name + password (with copy) for iPhones, which can't join from a
 * browser. On `open`, the system prompt fires immediately on Android.
 * Several networks are listed by area so the guest can pick theirs.
 */
export function WifiJoinSheet({
  ssid = "",
  password = "",
  networks,
  open,
  onClose,
}: Props) {
  const t = useTranslations("wifi");
  const [copied, setCopied] = useState(false);
  const [ios, setIos] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);

  const list: GuestWifiNetwork[] =
    networks && networks.length > 0
      ? networks
      : password
        ? [{ area: "", ssid, password }]
        : [];
  const many = list.length > 1;
  const current = picked != null ? list[picked] : many ? null : list[0] ?? null;

  useEffect(() => {
    setIos(isIosDevice());
  }, []);

  useEffect(() => {
    if (!open) {
      setPicked(null);
      setCopied(false);
    }
  }, [open]);

  function copyPassword() {
    if (!current?.password || !navigator.clipboard) return;
    void navigator.clipboard.writeText(current.password).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      },
      () => {}
    );
  }

  if (!open) return null;

  const canPrompt = Boolean(current?.ssid && current.password && !ios);
  const groups: { area: string; items: { net: GuestWifiNetwork; index: number }[] }[] =
    [];
  list.forEach((net, index) => {
    const area = net.area || "";
    const last = groups[groups.length - 1];
    if (last && last.area === area) last.items.push({ net, index });
    else groups.push({ area, items: [{ net, index }] });
  });

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center bg-black/55 p-4 sm:items-center"
      data-portal
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-labelledby="guest-wifi-title"
        className="max-h-[min(32rem,85vh)] w-full max-w-sm overflow-y-auto rounded-2xl border border-white/15 bg-[#141a17] p-5 text-[#f2efe8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="guest-wifi-title" className="text-lg font-semibold">
          {t("title")}
        </h2>
        {many && !current ? (
          <>
            <p className="mt-2 text-sm text-white/70">{t("choose")}</p>
            <div className="mt-3 space-y-3">
              {groups.map((group, gi) => (
                <div key={`${group.area}-${gi}`}>
                  {group.area ? (
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-white/50">
                      {group.area}
                    </p>
                  ) : null}
                  <div className="space-y-1.5">
                    {group.items.map(({ net, index }) => (
                      <button
                        key={`${net.ssid}-${index}`}
                        type="button"
                        onClick={() => {
                          setPicked(index);
                          setCopied(false);
                          joinWifiNetwork(net.ssid, net.password);
                        }}
                        className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-start text-sm font-semibold"
                      >
                        <span>{net.ssid || t("network")}</span>
                        <span className="text-xs font-medium text-[#c4a35a]">
                          {t("connect")}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : current ? (
          <>
            {many ? (
              <button
                type="button"
                onClick={() => {
                  setPicked(null);
                  setCopied(false);
                }}
                className="mt-2 text-xs font-semibold text-[#c4a35a]"
              >
                {t("allNetworks")}
              </button>
            ) : null}
            {current.area ? (
              <p className="mt-3 text-sm text-white/70">
                {t("area")}
                <span className="mt-0.5 block font-semibold text-white">
                  {current.area}
                </span>
              </p>
            ) : null}
            {current.ssid ? (
              <p className="mt-3 text-sm text-white/70">
                {t("network")}
                <span className="mt-0.5 block font-semibold text-white">
                  {current.ssid}
                </span>
              </p>
            ) : null}
            <p className="mt-3 text-sm text-white/70">
              {t("password")}
              <span className="mt-0.5 block break-all font-semibold text-[#c4a35a]">
                {current.password}
              </span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              {ios ? t("iosHint") : t("hint")}
            </p>
            <div className="mt-4 flex gap-2">
              {canPrompt ? (
                <button
                  type="button"
                  onClick={() => joinWifiNetwork(current.ssid, current.password)}
                  className="flex-1 rounded-xl bg-[#c4a35a] px-3 py-2.5 text-sm font-semibold text-[#0c100e]"
                >
                  {t("connect")}
                </button>
              ) : null}
              <button
                type="button"
                onClick={copyPassword}
                className="flex-1 rounded-xl border border-white/15 px-3 py-2.5 text-sm font-semibold"
              >
                {copied ? t("copied") : t("copy")}
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>,
    document.body
  );
}
