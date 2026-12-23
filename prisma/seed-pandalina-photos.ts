/**
 * Attach starter stock photos to Pandalina menu items (Unsplash → Vercel Blob).
 * Photos are matched to each item name and description.
 *
 *   npx tsx prisma/seed-pandalina-photos.ts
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
const VENUE_SLUG = "pandalina";

function photo(id: string) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
}

/** Curated Unsplash stills — one starter photo per menu SKU. */
const PHOTO_BY_SKU: Record<string, string> = {
  "pd-crunchy-roll": photo("photo-1797331894921-c7bba71dead9"),
  "pd-sumo-roll": photo("photo-1774635812959-bd5cbaa9e496"),
  "pd-hulk-roll": photo("photo-1761315413078-1fd73894fe0e"),
  "pd-volcano-roll": photo("photo-1781720408979-b9a1cf818d34"),
  "pd-king-kong-roll": photo("photo-1617196034183-421b4917c92d"),
  "pd-kung-fu-panda": photo("photo-1765100023015-941b763b78c3"),
  "pd-ninja-roll": photo("photo-1579584425555-c3ce17fd4351"),
  "pd-godzilla-roll": photo("photo-1728691192936-096ed468762c"),
  "pd-louis-vuitton": photo("photo-1580822184713-fc5400e7fe10"),
  "pd-dragon-roll": photo("photo-1768326119762-20c2a9f5c1f2"),
  "pd-double-salmon-roll": photo("photo-1579871494447-9811cf80d66c"),
  "pd-spider-roll": photo("photo-1554502078-ef0fc409efce"),
  "pd-buddha-roll": photo("photo-1730900737605-250ce7d6039d"),
  "pd-mr-orange-roll": photo("photo-1774635800472-41eaa93c1453"),
  "pd-tony": photo("photo-1653122024993-31e02aedb1ac"),
  "pd-tony-s": photo("photo-1676323067689-3d39bc813350"),
  "pd-egg-noodles": photo("photo-1585032226651-759b368d7246"),
  "pd-rice-noodles": photo("photo-1788240146169-02acc1e6a0a0"),
  "pd-udon-noodles": photo("photo-1618841557871-b4664fbf0cb3"),
  "pd-soba-noodles": photo("photo-1692934938643-326c3970825f"),
  "pd-white-rice": photo("photo-1536304993881-ff6e9eefa2a6"),
  "pd-asadoki": photo("photo-1571561904950-60a64d0c7624"),
  "pd-caesar-salad": photo("photo-1550304943-4f24f54ddde9"),
  "pd-avocado-salad": photo("photo-1512621776951-a57141f2eefd"),
  "pd-beef-broccoli": photo("photo-1783375175952-705a0600e05c"),
  "pd-egg-roll": photo("photo-1515022376298-7333f33e704b"),
  "pd-fried-tempura": photo("photo-1579887829114-282b4fa31072"),
  "pd-popcorn-chicken": photo("photo-1767469576675-0c02a8d66f4c"),
  "pd-zig-zag": photo("photo-1745792714512-77cffdb16020"),
  "pd-bonai-chicken": photo("photo-1562967916-eb82221dfb92"),
  "pd-china-dog": photo("photo-1766589152317-2bafe6f2923c"),
  "pd-salmon-kamikaze": photo("photo-1467003909585-2f8a72700288"),
  "pd-chicken-wings": photo("photo-1527477396000-e27163b481c2"),
  "pd-hiroshima": photo("photo-1585109649139-366815a0d713"),
  "pd-top-shrimp": photo("photo-1559737558-2f5a35f4523b"),
  "pd-top-chicken": photo("photo-1532550907401-a500c9a57435"),
  "pd-top-veal": photo("photo-1628497622880-896ed64d6034"),
  "pd-top-salmon": photo("photo-1519708227418-c8fd9a32b7a2"),
  "pd-top-smoked-goose": photo("photo-1678089610444-0b980d92403c"),
  "pd-top-salmon-fillet": photo("photo-1762098457195-aa2185a2330e"),
  "pd-top-tempura-shrimp": photo("photo-1579887829114-282b4fa31072"),
  "pd-top-broccoli": photo("photo-1459411621453-7b03977f4bfc"),
  "pd-top-egg": photo("photo-1610328466269-1f36faad83c1"),
  "pd-top-sprouts": photo("photo-1785052288223-ea229ba8c2b0"),
  "pd-top-sweet-pepper": photo("photo-1563565375-f3fdfdbefa83"),
  "pd-top-mushrooms": photo("photo-1504545102780-26774c1bb073"),
  "pd-top-corn": photo("photo-1551754655-cd27e38d2076"),
  "pd-top-green-beans": photo("photo-1567375698348-5d9d5ae99de0"),
  "pd-top-pineapple": photo("photo-1550258987-190a2d41a8ba"),
  "pd-top-seaweed": photo("photo-1561466273-c13f88329aa0"),
  "pd-top-sesame": photo("photo-1547390318-1f1a4f5ed89c"),
  "pd-top-peanuts": photo("photo-1546545584-c03ac781caaf"),
  "pd-top-cashew": photo("photo-1573555657105-47a0bb37c3ea"),
  "pd-sauce-pandalina": photo("photo-1682482003050-49c10c481a44"),
  "pd-sauce-tokyo": photo("photo-1676124880241-90901711316a"),
  "pd-sauce-shanghai": photo("photo-1711915528610-8699564923e8"),
  "pd-sauce-bangkok": photo("photo-1553798411-c1022f992f28"),
  "pd-sauce-jakarata": photo("photo-1737199391604-f0098d42ba7a"),
  "pd-sauce-hanoi": photo("photo-1722239312465-df0603bc70a4"),
  "pd-sauce-hong-kong": photo("photo-1682482003091-d7d6427041fa"),
  "pd-sauce-manila": photo("photo-1779939855596-8506096e2ebe"),
};

async function download(url: string): Promise<Buffer> {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  if (!res.ok) throw new Error(`Download failed ${res.status}: ${url}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length < 1000) {
    throw new Error(`Download too small (${buffer.length} bytes): ${url}`);
  }
  return buffer;
}

async function main() {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) {
    throw new Error("BLOB_READ_WRITE_TOKEN is required to store durable photos");
  }

  const venue = await prisma.venue.findUnique({ where: { slug: VENUE_SLUG } });
  if (!venue) throw new Error(`Venue "${VENUE_SLUG}" not found`);

  const items = await prisma.menuItem.findMany({
    where: { category: { venueId: venue.id } },
    select: { id: true, sku: true, imageUrl: true },
  });

  const mapped = Object.keys(PHOTO_BY_SKU).length;
  if (mapped !== 61) {
    throw new Error(`Expected 61 photo mappings, found ${mapped}`);
  }

  let updated = 0;
  let failed = 0;
  for (const item of items) {
    const sku = item.sku || "";
    const source = PHOTO_BY_SKU[sku];
    if (!source) {
      console.warn(`  skip ${sku || item.id}: no stock photo mapped`);
      failed += 1;
      continue;
    }

    if (
      item.imageUrl?.includes("blob.vercel-storage.com") ||
      item.imageUrl?.includes("public.blob.vercel-storage.com")
    ) {
      console.log(`  ${sku}… already set`);
      updated += 1;
      continue;
    }

    process.stdout.write(`  ${sku}… `);
    try {
      const buffer = await download(source);
      const blob = await put(
        `venues/${venue.id}/menu/${sku}-${Date.now()}.jpg`,
        buffer,
        {
          access: "public",
          contentType: "image/jpeg",
          token,
        }
      );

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

  console.log(`\n✓ Pandalina photos: ${updated} ok, ${failed} failed`);
  if (failed) process.exitCode = 1;
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
