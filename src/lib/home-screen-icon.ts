import { readFile } from "fs/promises";
import path from "path";
import sharp from "sharp";

const HOME_ICON_SIZE = 512;

/** Square PNG with the logo drawn on black so transparent corners stay black. */
export async function homeScreenIconPng(input: Buffer): Promise<Buffer> {
  return sharp(input, { animated: false })
    .rotate()
    .resize(HOME_ICON_SIZE, HOME_ICON_SIZE, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 1 },
    })
    .flatten({ background: "#000000" })
    .png()
    .toBuffer();
}

export async function loadLogoBytes(logoSrc: string): Promise<Buffer> {
  const src = logoSrc.trim();
  if (src.startsWith("https://") || src.startsWith("http://")) {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`Logo fetch failed (${res.status})`);
    return Buffer.from(await res.arrayBuffer());
  }

  const rel = src.replace(/^\//, "").split("?")[0] || "";
  if (!rel || rel.includes("..") || path.isAbsolute(rel)) {
    throw new Error("Invalid logo path");
  }
  return readFile(path.join(process.cwd(), "public", rel));
}
