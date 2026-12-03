"use client";

/** Best-effort guest GPS for venue presence protection.
 *
 * Resolves with the phone's position, or null when geolocation is
 * unavailable/denied — the server then falls back to the Wi-Fi IP check,
 * so a denied prompt never blocks a guest who is on the venue network.
 */
export type GuestPosition = { lat: number; lng: number };

export function getGuestPosition(timeoutMs = 6000): Promise<GuestPosition | null> {
  return new Promise((resolve) => {
    try {
      if (!("geolocation" in navigator)) return resolve(null);
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          resolve({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          }),
        () => resolve(null),
        {
          enableHighAccuracy: true,
          timeout: timeoutMs,
          maximumAge: 60_000,
        }
      );
    } catch {
      resolve(null);
    }
  });
}
