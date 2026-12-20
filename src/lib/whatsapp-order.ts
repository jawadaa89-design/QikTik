import { formatPrice } from "@/lib/utils";
import type { BillEstimateLine } from "@/hooks/useBillEstimate";

/** Digits for wa.me. Local numbers starting with 0 are treated as Israeli (+972). */
export function whatsappDigits(phone: string | null | undefined): string | null {
  const raw = phone?.trim() || "";
  if (!raw) return null;
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `972${digits.slice(1)}`;
  if (digits.length < 8 || digits.length > 15) return null;
  return digits;
}

export function buildWhatsAppOrderMessage(input: {
  lines: BillEstimateLine[];
  total: number;
  intro: string;
  totalLabel: string;
  deliveryLabel: string;
  fullName?: string;
  phoneNumber?: string;
  address?: string;
  fullNameLabel?: string;
  phoneNumberLabel?: string;
  addressLabel?: string;
}): string {
  const itemLines = input.lines.map((line) => {
    const unit = parseFloat(line.item.price || "0");
    return `${line.quantity} × ${line.item.name} — ${formatPrice(unit * line.quantity)}`;
  });

  const fullName = input.fullName?.trim() || "";
  const phoneNumber = input.phoneNumber?.trim() || "";
  const address = input.address?.trim() || "";
  const customerLines =
    fullName || phoneNumber || address
      ? [
          "",
          ...(fullName ? [`${input.fullNameLabel || "Full name"}: ${fullName}`] : []),
          ...(phoneNumber
            ? [`${input.phoneNumberLabel || "Phone number"}: ${phoneNumber}`]
            : []),
          ...(address ? [`${input.addressLabel || "Address"}: ${address}`] : []),
        ]
      : [];

  return [
    input.intro,
    "",
    ...itemLines,
    "",
    `${input.totalLabel}: ${formatPrice(input.total)}`,
    input.deliveryLabel,
    ...customerLines,
  ].join("\n");
}

export function whatsappOrderHref(
  phone: string | null | undefined,
  message: string
): string | null {
  const digits = whatsappDigits(phone);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
