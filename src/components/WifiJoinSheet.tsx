"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";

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
  ssid: string;
  password: string;
  open: boolean;
  onClose: () => void;
};

/**
 * Join Wi-Fi sheet: tries the system join prompt on Android, and shows the
 * network name + password (with copy) for iPhones, which can't join from a
 * browser. On `open`, the system prompt fires immediately on Android.
 */
export function WifiJoinSheet({ ssid, password, open, onClose }: Props) {
  const t = useTranslations("wifi");
  const [copied, setCopied] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    setIos(isIosDevice());
  }, []);

  function copyPassword() {
    if (!password || !navigator.clipboard) return;
    void navigator.clipboard.writeText(password).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      },
      () => {}
    );
  }

  if (!open) return null;

  const canPrompt = Boolean(ssid && password && !ios);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center bg-black/55 p-4 sm:items-center"
      data-portal
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-labelledby="guest-wifi-title"
        className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#141a17] p-5 text-[#f2efe8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="guest-wifi-title" className="text-lg font-semibold">
          {t("title")}
        </h2>
        {ssid ? (
          <p className="mt-3 text-sm text-white/70">
            {t("network")}
            <span className="mt-0.5 block font-semibold text-white">{ssid}</span>
          </p>
        ) : null}
        <p className="mt-3 text-sm text-white/70">
          {t("password")}
          <span className="mt-0.5 block break-all font-semibold text-[#c4a35a]">
            {password}
          </span>
        </p>
        <p className="mt-3 text-xs leading-relaxed text-white/55">
          {ios ? t("iosHint") : t("hint")}
        </p>
        <div className="mt-4 flex gap-2">
          {canPrompt ? (
            <button
              type="button"
              onClick={() => joinWifiNetwork(ssid, password)}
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
      </div>
    </div>,
    document.body
  );
}
