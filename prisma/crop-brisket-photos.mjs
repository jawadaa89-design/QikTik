import fs from "fs";
import path from "path";
import sharp from "sharp";

const assets = "C:/Users/USER/.cursor/projects/c-Users-USER-Desktop-QikTik/assets";
const outDir = path.join(process.cwd(), "prisma", "brisket-photos");
fs.mkdirSync(outDir, { recursive: true });

const food = [
  ["IMG_9576-df6a8ea9-3349-4ac3-8520-1ce33c541ec6.jpg", "bk-lamb-shank", 416, 82, 196, 145],
  ["IMG_9576-df6a8ea9-3349-4ac3-8520-1ce33c541ec6.jpg", "bk-asado-personal", 416, 273, 197, 143],
  ["IMG_9576-df6a8ea9-3349-4ac3-8520-1ce33c541ec6.jpg", "bk-asado-pair", 416, 491, 197, 144],
  ["IMG_9576-df6a8ea9-3349-4ac3-8520-1ce33c541ec6.jpg", "bk-shoulder-roast", 416, 682, 196, 144],
  ["IMG_9576-df6a8ea9-3349-4ac3-8520-1ce33c541ec6.jpg", "bk-brisket-pair", 416, 873, 196, 143],
  ["IMG_9577-66506fc1-9b15-4cc2-8cd5-65a6c447270e.jpg", "bk-lamb-neck", 484, 27, 228, 165],
  ["IMG_9577-66506fc1-9b15-4cc2-8cd5-65a6c447270e.jpg", "bk-lamb-shoulder-family", 483, 248, 229, 167],
  ["IMG_9577-66506fc1-9b15-4cc2-8cd5-65a6c447270e.jpg", "bk-chapita-asado", 483, 560, 229, 165],
  ["IMG_9577-66506fc1-9b15-4cc2-8cd5-65a6c447270e.jpg", "bk-chapita-roast", 484, 813, 228, 167],
  ["IMG_9578-67d9f763-4af2-48d2-a0b5-083093779dd8.jpg", "bk-fawaregh-fried-half", 419, 79, 200, 145],
  ["IMG_9578-67d9f763-4af2-48d2-a0b5-083093779dd8.jpg", "bk-fawaregh-grilled-half", 419, 300, 200, 145],
  ["IMG_9578-67d9f763-4af2-48d2-a0b5-083093779dd8.jpg", "bk-fawaregh-laban-half", 420, 492, 198, 145],
  ["IMG_9578-67d9f763-4af2-48d2-a0b5-083093779dd8.jpg", "bk-fawaregh-boiled-half", 420, 685, 198, 144],
  ["IMG_9578-67d9f763-4af2-48d2-a0b5-083093779dd8.jpg", "bk-fawaregh-fried-kilo", 419, 876, 200, 146],
  ["IMG_9579-139b452f-84f6-4b41-83f0-102441ccf99c.jpg", "bk-mansaf-personal", 442, 97, 211, 153],
  ["IMG_9579-139b452f-84f6-4b41-83f0-102441ccf99c.jpg", "bk-mansaf-pair", 442, 301, 211, 152],
  ["IMG_9579-139b452f-84f6-4b41-83f0-102441ccf99c.jpg", "bk-shrimp", 443, 584, 209, 153],
  ["IMG_9579-139b452f-84f6-4b41-83f0-102441ccf99c.jpg", "bk-ravioli-potato", 443, 870, 208, 151],
  ["IMG_9580-eeaa1b66-e50c-4165-a05f-dd794d3f2c1a.jpg", "bk-ravioli-cheese", 425, 19, 199, 145],
  ["IMG_9580-eeaa1b66-e50c-4165-a05f-dd794d3f2c1a.jpg", "bk-kubbeh", 425, 292, 199, 146],
  ["IMG_9580-eeaa1b66-e50c-4165-a05f-dd794d3f2c1a.jpg", "bk-fries", 425, 486, 200, 146],
  ["IMG_9580-eeaa1b66-e50c-4165-a05f-dd794d3f2c1a.jpg", "bk-stuffed-mushroom", 425, 681, 199, 145],
  ["IMG_9580-eeaa1b66-e50c-4165-a05f-dd794d3f2c1a.jpg", "bk-vine-zucchini", 425, 875, 199, 146],
  ["IMG_9581-bfb194ce-b90b-4c56-b7b0-603fbcdb4284.jpg", "bk-vine-leaves", 429, 12, 201, 146],
  ["IMG_9581-bfb194ce-b90b-4c56-b7b0-603fbcdb4284.jpg", "bk-cheese-fingers", 428, 208, 203, 147],
  ["IMG_9581-bfb194ce-b90b-4c56-b7b0-603fbcdb4284.jpg", "bk-carpaccio", 427, 405, 204, 147],
];

const drinks = [
  ["IMG_9581-bfb194ce-b90b-4c56-b7b0-603fbcdb4284.jpg", "bk-coke-350", 502, 690, 52, 126],
  ["IMG_9581-bfb194ce-b90b-4c56-b7b0-603fbcdb4284.jpg", "bk-coke-zero-350", 496, 889, 64, 126],
  ["IMG_9582-8fe956e3-c9e5-4efa-a8a2-775db4ddc01a.jpg", "bk-sprite-350", 449, 18, 38, 117],
  ["IMG_9582-8fe956e3-c9e5-4efa-a8a2-775db4ddc01a.jpg", "bk-sprite-zero-350", 452, 196, 35, 114],
  ["IMG_9582-8fe956e3-c9e5-4efa-a8a2-775db4ddc01a.jpg", "bk-fanta-350", 448, 366, 39, 115],
  ["IMG_9582-8fe956e3-c9e5-4efa-a8a2-775db4ddc01a.jpg", "bk-prigat-grape", 447, 539, 42, 117],
  ["IMG_9582-8fe956e3-c9e5-4efa-a8a2-775db4ddc01a.jpg", "bk-prigat-orange", 447, 712, 44, 117],
  ["IMG_9582-8fe956e3-c9e5-4efa-a8a2-775db4ddc01a.jpg", "bk-prigat-berry", 448, 886, 42, 115, 6],
  ["IMG_9583-40e58372-5e10-4452-a1a8-a7bab4efcfaa.jpg", "bk-prigat-lemon", 609, 38, 56, 154],
  ["IMG_9583-40e58372-5e10-4452-a1a8-a7bab4efcfaa.jpg", "bk-soda-250", 614, 272, 44, 157],
  ["IMG_9583-40e58372-5e10-4452-a1a8-a7bab4efcfaa.jpg", "bk-coke-15", 611, 599, 63, 169],
  ["IMG_9583-40e58372-5e10-4452-a1a8-a7bab4efcfaa.jpg", "bk-coke-zero-15", 610, 838, 54, 169],
];

for (const [file, sku, left, top, width, height] of food) {
  await sharp(path.join(assets, file))
    .extract({ left, top, width, height })
    .jpeg({ quality: 88 })
    .toFile(path.join(outDir, `${sku}.jpg`));
}

for (const [file, sku, left, top, width, height, rightPad] of drinks) {
  const padX = 18;
  const padY = 12;
  const padRight = rightPad ?? padX;
  const image = sharp(path.join(assets, file));
  const metaIn = await image.metadata();
  const cropLeft = Math.max(0, left - padX);
  const cropTop = Math.max(0, top - padY);
  const cropRight = Math.min(metaIn.width, left + width + padRight);
  const cropBottom = Math.min(metaIn.height, top + height + padY);
  const bottle = await image
    .extract({
      left: cropLeft,
      top: cropTop,
      width: cropRight - cropLeft,
      height: cropBottom - cropTop,
    })
    .toBuffer();
  const meta = await sharp(bottle).metadata();
  const side = Math.max(meta.width, meta.height) + 24;
  await sharp({
    create: {
      width: side,
      height: side,
      channels: 3,
      background: "#ffffff",
    },
  })
    .composite([
      {
        input: bottle,
        left: Math.round((side - meta.width) / 2),
        top: Math.round((side - meta.height) / 2),
      },
    ])
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, `${sku}.jpg`));
}

console.log("cropped", food.length + drinks.length);
