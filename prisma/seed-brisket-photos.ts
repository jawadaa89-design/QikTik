/**
 * Attach the Brisket menu photos cropped from the restaurant screenshots.
 *
 *   npx tsx prisma/seed-brisket-photos.ts
 */
import { readFileSync } from "fs";
import { resolve } from "path";
import { PrismaClient } from "@prisma/client";
import { put } from "@vercel/blob";

function loadEnvFile(file: string) {
  let text = "";
  try {
    text = readFileSync(resolve(process.cwd(), file), "utf8");
  } catch {
    return;
  }
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile(".env");
loadEnvFile(".env.local");

const prisma = new PrismaClient();
const VENUE_SLUG = "brisket";

async function main() {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) {
    throw new Error("BLOB_READ_WRITE_TOKEN is required to store durable photos");
  }

  const venue = await prisma.venue.findUnique({ where: { slug: VENUE_SLUG } });
  if (!venue) throw new Error(`Venue "${VENUE_SLUG}" not found`);

  const items = await prisma.menuItem.findMany({
    where: { category: { venueId: venue.id } },
    select: { id: true, sku: true },
  });

  let updated = 0;
  let failed = 0;
  for (const item of items) {
    const sku = item.sku || "";
    const file = resolve(process.cwd(), "prisma", "brisket-photos", `${sku}.jpg`);
    process.stdout.write(`  ${sku}… `);
    try {
      const buffer = readFileSync(file);
      const blob = await put(`venues/${venue.id}/menu/${sku}-${Date.now()}.jpg`, buffer, {
        access: "public",
        contentType: "image/jpeg",
        token,
      });
      await prisma.menuItem.update({
        where: { id: item.id },
        data: { imageUrl: blob.url },
      });
      console.log("ok");
      updated += 1;
    } catch (err) {
      failed += 1;
      console.log("FAIL");
      console.error(err);
    }
  }

  console.log(`\nBrisket photos: ${updated} ok, ${failed} failed`);
  if (failed) process.exitCode = 1;
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
