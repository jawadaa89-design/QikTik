/**
 * Seed the Pandalina menu from the restaurant's printed menu (sushi, kitchen,
 * and the build-your-own noodles: noodles, toppings, sauce).
 * Replaces only the Pandalina venue's categories and items.
 *
 *   npx tsx prisma/seed-pandalina-menu.ts
 */
import { PrismaClient, StationRoute } from "@prisma/client";

const prisma = new PrismaClient();
const VENUE_SLUG = "pandalina";

type Text = { en: string; ar: string; he: string; ru: string };

type ItemSeed = {
  sku: string;
  price: string;
  names: Text;
  descriptions?: Partial<Text>;
};

type CatSeed = {
  key: string;
  parentKey?: string;
  sortOrder: number;
  names: Text;
  items: ItemSeed[];
};

const NOODLE_NOTE: Text = {
  en: "Noodles are served with fresh vegetables (cabbage, green onion, carrot).",
  ar: "النودلز مُقدَّم مع الخضراوات الطازجة (ملفوف، بصل اخضر، جزر)",
  he: "הנודלס מוקפץ עם ירקות טריים (כרוב, בצל ירוק, גזר)",
  ru: "Лапша подаётся со свежими овощами (капуста, зелёный лук, морковь).",
};

const SAUCE_NOTE: Text = {
  en: "Step 3: choose the sauce for the noodles.",
  ar: "الخطوة الثالثة تختار الصلصة",
  he: "צעד שלישי בוחרים את הרוטב",
  ru: "Шаг 3: выберите соус для лапши.",
};

function roll(
  sku: string,
  name: string,
  style: Text | null,
  desc: Text,
  insideOut = false
): ItemSeed {
  const label = insideOut ? `${name} (i/o)` : name;
  const io: Text = {
    en: "Inside out.",
    ar: "إنسايد أوت.",
    he: "אינסייד אאוט.",
    ru: "Инсайд-аут.",
  };
  const prefix = (locale: keyof Text) => {
    const parts: string[] = [];
    if (insideOut) parts.push(io[locale]);
    if (style) parts.push(`${style[locale]}.`);
    return parts.length ? `${parts.join(" ")} ` : "";
  };
  return {
    sku,
    price: "45.00",
    names: { en: label, ar: label, he: label, ru: label },
    descriptions: {
      en: `${prefix("en")}${desc.en}`,
      ar: `${prefix("ar")}${desc.ar}`,
      he: `${prefix("he")}${desc.he}`,
      ru: `${prefix("ru")}${desc.ru}`,
    },
  };
}

const PANKO: Text = {
  en: "Panko fried",
  ar: "مقلي بانديو",
  he: "מטוגן פאנקו",
  ru: "Обжарен в панко",
};
const TEMPURA: Text = {
  en: "Tempura fried",
  ar: "مقلي طمبورا",
  he: "מטוגן טמפורה",
  ru: "Обжарен в темпуре",
};

const sushi: ItemSeed[] = [
  roll("pd-crunchy-roll", "Crunchy Roll", PANKO, {
    en: "Tempura shrimp, sprouts, Chinese cabbage, carrot, green onion.",
    ar: "فريدس طامبورا، براعم، ملفوف صيني، جزر، بصل اخضر",
    he: "שרימפס טמפורה, נבטים, כרוב סיני, גזר, בצל ירוק",
    ru: "Креветки в темпуре, ростки, китайская капуста, морковь, зелёный лук.",
  }),
  roll("pd-sumo-roll", "Sumo Roll", TEMPURA, {
    en: "Smoked goose breast, mozzarella, broccoli, sweet potato, green onion, Japanese mayonnaise, hoisin.",
    ar: "صدر اوز مدخن، موتساريلا، بروكلي، بطاطا حلوه، بصل اخضر، ميونيز ياباني، هويسين",
    he: "חזה אווז מעושן, מוצרלה, ברוקולי, בטטה, בצל ירוק, מיונז יפני, הויסין",
    ru: "Копчёная гусиная грудка, моцарелла, брокколи, батат, зелёный лук, японский майонез, хойсин.",
  }),
  roll("pd-hulk-roll", "Hulk Roll", PANKO, {
    en: "Asparagus, basil, broccoli, green onion, avocado, mozzarella, basil mayonnaise.",
    ar: "هليون، حبق، بروكلي، بصل اخضر، ابوكادو، موتساريلا، ميونيز حبق",
    he: "אספרגוס, בזיליקום, ברוקולי, בצל ירוק, אבוקדו, מוצרלה, מיונז בזיליקום",
    ru: "Спаржа, базилик, брокколи, зелёный лук, авокадо, моцарелла, майонез с базиликом.",
  }),
  roll("pd-volcano-roll", "Volcano Roll", TEMPURA, {
    en: "Spicy crab, sweet potato, mushrooms, green onion, avocado, spicy mayonnaise, oyster sauce.",
    ar: "سلاطمين حارة، بطاطا حلوة، فقع، بصل أخضر، ابوكادو، ميونيز حار، صلصة الصدف",
    he: "ספייסי סרטנים, בטטה, פטריות, בצל ירוק, אבוקדו, ספייסי מיונז, רוטב צדפות",
    ru: "Острый краб, батат, грибы, зелёный лук, авокадо, острый майонез, устричный соус.",
  }),
  roll("pd-king-kong-roll", "King Kong Roll", PANKO, {
    en: "Salmon, green onion, mozzarella, broccoli, sweet potato, carrot.",
    ar: "سلمون، بصل اخضر، موتساريلا، بروكلي، بطاطا حلوه، جزر",
    he: "סלמון, בצל ירוק, מוצרלה, ברוקולי, בטטה, גזר",
    ru: "Лосось, зелёный лук, моцарелла, брокколи, батат, морковь.",
  }),
  roll("pd-kung-fu-panda", "Kung Fu Panda", TEMPURA, {
    en: "Sea bream, cream cheese, green onion, mushrooms, avocado, sweet potato.",
    ar: "سمك اجاج، جبنة القشطة، بصل اخضر، فقع، ابوكادو، بطاطا حلوه",
    he: "דג דניס, גבינת שמנת, בצל ירוק, פטריות, אבוקדו, בטטה",
    ru: "Дорадо, сливочный сыр, зелёный лук, грибы, авокадо, батат.",
  }),
  roll(
    "pd-ninja-roll",
    "Ninja Roll",
    null,
    {
      en: "Salmon skin, green onion, avocado, cucumber, grilled salmon in teriyaki.",
      ar: "سلمون سكين، بصل أخضر، أبوكادو، خيار، سلمون مشوي بالترياكي",
      he: "סלמון סקין, בצל ירוק, אבוקדו, מלפפון, סלמון צלוי ברוטב טריאקי",
      ru: "Кожа лосося, зелёный лук, авокадо, огурец, лосось на гриле в терияки.",
    },
    true
  ),
  roll(
    "pd-godzilla-roll",
    "Godzilla Roll",
    null,
    {
      en: "Spicy crab, cucumber, avocado, green onion, lettuce, spicy seared salmon.",
      ar: "سلاطمين حارة، خيار، ابوكادو، بصل اخضر، خس، سلمون مشوي حار",
      he: "ספייסי סרטנים, מלפפון, אבוקדו, בצל ירוק, חסה, ספייסי סלמון צרוב",
      ru: "Острый краб, огурец, авокадо, зелёный лук, салат, острый обжаренный лосось.",
    },
    true
  ),
  roll(
    "pd-louis-vuitton",
    "Louis Vuitton",
    null,
    {
      en: "Salmon tartare, tuna, cucumber, avocado, chives, Chinese cabbage, mushrooms, sweet potato, pickled gourd.",
      ar: "تارتارسلمون، طونا، خيار، ابوكادو، بصل معمر، ملفوف صيني، فقع، بطاطا حلوه، قرع مكبوس",
      he: "טרטר סלמון, טונה, מלפפון, אבוקדו, עירית, כרוב סיני, פטריות, בטטה, קנפיו",
      ru: "Тартар из лосося, тунец, огурец, авокадо, шнитт-лук, китайская капуста, грибы, батат, маринованная тыква канпё.",
    },
    true
  ),
  roll(
    "pd-dragon-roll",
    "Dragon Roll",
    null,
    {
      en: "Spicy tuna, mushrooms, cream cheese, cucumber, sweet potato, beetroot, chives.",
      ar: "طونا حارة، فقع، جبنة قشطة، خيار، بطاطا حلوه، شمندر، بصل معمر",
      he: "ספייסי טונה, פטריות, גבינת שמנת, מלפפון, בטטה, סלק, עירית",
      ru: "Острый тунец, грибы, сливочный сыр, огурец, батат, свёкла, шнитт-лук.",
    },
    true
  ),
  roll(
    "pd-double-salmon-roll",
    "Double Salmon Roll",
    null,
    {
      en: "Double salmon, cucumber, carrot, avocado, green onion.",
      ar: "مرتين سلمون: خيار، جزر، ابوكادو، بصل اخضر",
      he: "פעמיים סלמון, מלפפון, גזר, אבוקדו, בצל ירוק",
      ru: "Двойной лосось, огурец, морковь, авокадо, зелёный лук.",
    },
    true
  ),
  roll(
    "pd-spider-roll",
    "Spider Roll",
    null,
    {
      en: "Tempura shrimp, crab, Chinese cabbage, cucumber, green onion, avocado, spicy mayonnaise.",
      ar: "فرييس بالطامبورا، سلاطمين، ملفوف صيني، خيار، بصل اخضر، ابوكادو، ميونيز حار",
      he: "שרימפס טמפורה, סרטנים, כרוב סיני, מלפפון, בצל ירוק, אבוקדו, ספייסי מיונז",
      ru: "Креветки в темпуре, краб, китайская капуста, огурец, зелёный лук, авокадо, острый майонез.",
    },
    true
  ),
  roll("pd-buddha-roll", "Buddha Roll", null, {
    en: "Tuna, avocado, cucumber, carrot, chives.",
    ar: "طونا، ابوكادو، خيار، جزر، بصل معمر",
    he: "טונה, אבוקדו, מלפפון, גזר, עירית",
    ru: "Тунец, авокадо, огурец, морковь, шнитт-лук.",
  }),
  roll(
    "pd-mr-orange-roll",
    "Mr. Orange Roll",
    null,
    {
      en: "Spicy tempura salmon, sweet potato chips, carrot, coriander, basil mayonnaise.",
      ar: "سلمون طامبورا حار، تشيبس بطاطا حلوه، جزر، كزبره، ميونيز حبق",
      he: "ספייסי סלמון בטמפורה, צ'יפס בטטה, גזר, כוסברה, מיונז בזיליקום",
      ru: "Острый лосось в темпуре, чипсы из батата, морковь, кинза, майонез с базиликом.",
    },
    true
  ),
  roll(
    "pd-tony",
    "Tony",
    null,
    {
      en: "Salmon skin, green onion, avocado, shrimp, sweet potato, salmon.",
      ar: "سلمون سكين، بصل اخضر، ابوكادو، فرييس، بطاطا حلوه، سلمون",
      he: "סלמון סקין, בצל ירוק, אבוקדו, שרימפס, בטטה, סלמון",
      ru: "Кожа лосося, зелёный лук, авокадо, креветки, батат, лосось.",
    },
    true
  ),
  roll(
    "pd-tony-s",
    "Tony-S",
    null,
    {
      en: "Spicy salmon, green onion, avocado, crab, cucumber, lettuce, sea bream grilled in soy sauce.",
      ar: "سلمون حار، بصل اخضر، ابوكادو، سلاطمين، خيار، خس، اجاج مشوي بالصويا",
      he: "ספייסי סלמון, בצל ירוק, אבוקדו, סרטנים, מלפפון, חסה, דניס צלוי ברוטב סויה",
      ru: "Острый лосось, зелёный лук, авокадо, краб, огурец, салат, дорадо на гриле в соевом соусе.",
    },
    true
  ),
];

const kitchen: ItemSeed[] = [
  {
    sku: "pd-asadoki",
    price: "25.00",
    names: { en: "Asadoki", ar: "اسادوكي", he: "אסאדוקי", ru: "Асадоки" },
    descriptions: {
      en: "Cabbage, carrot, cucumber and grapes, pickled in the traditional Japanese way.",
      ar: "ملفوف، جزر، خيار، عنب، مكبوس حسب الطريقة اليابانية التقليدية",
      he: "כרוב, גזר, מלפפון, ענבים, כבושים לפי המסורת היפנית",
      ru: "Капуста, морковь, огурец и виноград, маринованные традиционным японским способом.",
    },
  },
  {
    sku: "pd-caesar-salad",
    price: "65.00",
    names: {
      en: "Caesar Salad",
      ar: "سلطة القيصر",
      he: "סלט הקיסר",
      ru: "Салат Цезарь",
    },
    descriptions: {
      en: "Lettuce, carrot, cucumber, green onion, cornichon, green beans, and tempura shrimp with garlic cream sauce and spicy mayonnaise.",
      ar: "خس، جزر، خيار، بصل أخضر، كورنيشون، فاصوليا خضراء، فريدس طامبورا بصلصة كريمة الثوم وسبايسي ميونيز",
      he: "חסה, גזר, מלפפון, בצל ירוק, קורנישון, שעועית ירוקה, שרימפס טמפורה ברוטב קרם שום וספייסי מיונז",
      ru: "Салат, морковь, огурец, зелёный лук, корнишоны, зелёная фасоль и креветки в темпуре с чесночным сливочным соусом и острым майонезом.",
    },
  },
  {
    sku: "pd-avocado-salad",
    price: "65.00",
    names: {
      en: "Avocado Salad",
      ar: "سلطة الأفوكادو",
      he: "סלט אבוקדו",
      ru: "Салат с авокадо",
    },
    descriptions: {
      en: "Cabbage, carrot, cucumber, sweet pepper, tomato, green onion, avocado, olive oil, yuzu, Osaka salt.",
      ar: "ملفوف، جزر، خيار، فلفل حلو، بندورة، بصل أخضر، أبوكادو، زيت زيتون، يوزو، ملح أوساكا",
      he: "כרוב, גזר, מלפפון, פלפל גמבה, עגבניה, בצל ירוק, אבוקדו, שמן זית, יוזו, מלח אוסאקא",
      ru: "Капуста, морковь, огурец, сладкий перец, помидор, зелёный лук, авокадо, оливковое масло, юдзу, соль Осака.",
    },
  },
  {
    sku: "pd-beef-broccoli",
    price: "79.00",
    names: {
      en: "Beef Broccoli",
      ar: "بيف بروكلي",
      he: "בייף ברוקולי",
      ru: "Говядина с брокколи",
    },
    descriptions: {
      en: "Entrecôte strips, broccoli, peanuts, sesame, teriyaki sauce, rice.",
      ar: "شرائح انتريكوت، بروكلي، فستق، سمسم، صلصة ترياكي، أرز",
      he: "רצועות אנטריקוט, ברוקולי, בוטנים, שומשום, רוטב טריאקי, אורז",
      ru: "Полоски антрекота, брокколи, арахис, кунжут, соус терияки, рис.",
    },
  },
  {
    sku: "pd-egg-roll",
    price: "30.00",
    names: { en: "Egg Roll", ar: "إيجرول", he: "איגרול", ru: "Яичные роллы" },
    descriptions: {
      en: "2 fried rolls filled with vegetables, served with sweet and sour sauce.",
      ar: "2 لفات محشية خضار مقلية مقدمة بصلصة الحامض والحلو",
      he: "2 סיגר ממולאות ירקות ומטוגנות מוגשות ברוטב חמוץ מתוק",
      ru: "2 жареных ролла с овощной начинкой, подаются с кисло-сладким соусом.",
    },
  },
  {
    sku: "pd-fried-tempura",
    price: "79.00",
    names: {
      en: "Fried Tempura",
      ar: "فريدس طامبورا",
      he: "שרימפס טמפורה",
      ru: "Креветки в темпуре",
    },
    descriptions: {
      en: "Shrimp in tempura batter, sweet potato chips and broccoli, served with house sauces.",
      ar: "فريدس ملتوت بعجين الطامبورا، تشيبس بطاطا حلوه وبروكلي مقدم بصلصات البيت",
      he: "שרימפס בבלילת טמפורה, צ'יפס בטטה וברוקולי מוגש ברטבי הבית",
      ru: "Креветки в кляре темпура, чипсы из батата и брокколи, подаются с фирменными соусами.",
    },
  },
  {
    sku: "pd-popcorn-chicken",
    price: "69.00",
    names: {
      en: "Popcorn Chicken",
      ar: "دجاج بوبكورن",
      he: "עוף פופקורן",
      ru: "Курица попкорн",
    },
    descriptions: {
      en: "Chicken breast in beer batter, fried and served with house sauces.",
      ar: "صدر دجاج ملتوت بعجينة البيرة مقلية ومقدمة بصلصات البيت",
      he: "חזה עוף בבלילת בירה מטוגנות ומוגשות ברטבי הבית",
      ru: "Куриная грудка в пивном кляре, обжаренная и поданная с фирменными соусами.",
    },
  },
  {
    sku: "pd-zig-zag",
    price: "49.00",
    names: { en: "Zig Zag", ar: "زيج زاج", he: "זיג זאג", ru: "Зигзаг" },
    descriptions: {
      en: "Sweet potato chips, served with house sauces.",
      ar: "تشيبس بطاطا حلوه، مقدم بصلصات البيت",
      he: "צ'יפס בטטה, מוגש ברטבי הבית",
      ru: "Чипсы из батата, подаются с фирменными соусами.",
    },
  },
  {
    sku: "pd-bonai-chicken",
    price: "69.00",
    names: {
      en: "Bonai Chicken",
      ar: "دجاج بوناي",
      he: "עוף פופאי",
      ru: "Курица Бонай",
    },
    descriptions: {
      en: "Fried chicken strips in panko crumbs, served with potato chips and house sauces.",
      ar: "شرائح دجاج بفتات البانكو، مقلي، مقدم مع تشيبس بطاطا وصلصات البيت",
      he: "שניצלונים בפנקו מטוגנים ומוגשים ליד צ'יפס ורטבי הבית",
      ru: "Жареные куриные полоски в панировке панко, подаются с картофелем фри и фирменными соусами.",
    },
  },
  {
    sku: "pd-china-dog",
    price: "79.00",
    names: {
      en: "China Dog",
      ar: "تشاينا دوغ",
      he: "צ'איינה דוג",
      ru: "Чайна-дог",
    },
    descriptions: {
      en: "Veal sausages stuffed with cheese, spicy potato chips, Chinese coleslaw.",
      ar: "نقانق عجل محشية بالجبن، تشيبس بطاطا حار، كولسلو صيني",
      he: "נקניקיות עגל ממולאות גבינה, ספייסי צ'יפס, קולסלו סיני",
      ru: "Телячьи сосиски с сырной начинкой, острый картофель фри, китайский коулслоу.",
    },
  },
  {
    sku: "pd-salmon-kamikaze",
    price: "89.00",
    names: {
      en: "Salmon Kamikaze",
      ar: "سلمون كاميكازه",
      he: "סלמון קמיקזה",
      ru: "Лосось камикадзе",
    },
    descriptions: {
      en: "Grilled salmon with honey and wasabi sauce, served with cucumber, cashew and mustard salad.",
      ar: "سلمون مشوي بصلصة العسل والواسابي مقدم مع سلطة خيار وكاشيو بالخردل",
      he: "סלמון צלוי ברוטב דבש ווסאבי, מוגש ליד סלט מלפפונים, קאשיו וחרדל",
      ru: "Лосось на гриле с соусом из мёда и васаби, подаётся с салатом из огурцов, кешью и горчицы.",
    },
  },
  {
    sku: "pd-chicken-wings",
    price: "49.00",
    names: {
      en: "Chicken Wings",
      ar: "جوانح دجاج",
      he: "כנפי עוף",
      ru: "Куриные крылышки",
    },
    descriptions: {
      en: "Fried chicken wings, served with ginger, garlic and sweet chili sauce.",
      ar: "جوانح دجاج مقلية، مقدمة بصلصة الزنجبيل، الثوم والتشيلي الحلو",
      he: "כנפי עוף מטוגנים, מוגשים ברוטב ג'ינג'ר, שום וצ'ילי מתוק",
      ru: "Жареные куриные крылышки, подаются в соусе из имбиря, чеснока и сладкого чили.",
    },
  },
  {
    sku: "pd-hiroshima",
    price: "49.00",
    names: {
      en: "Hiroshima",
      ar: "هيروشيما",
      he: "הירושימא",
      ru: "Хиросима",
    },
    descriptions: {
      en: "Spicy sliced potato chips, Gouda cheese and house sauces.",
      ar: "شرائح تشيبس بطاطا بتتبيلة حارة، جبنة جاودا وصلصات البيت",
      he: "ספייסי צ'יפס תפו\"א פרוס, גבינת גאודה ורטבי הבית",
      ru: "Острые нарезанные картофельные чипсы, сыр гауда и фирменные соусы.",
    },
  },
];

function noodle(
  sku: string,
  names: Text,
  descriptions?: Partial<Text>
): ItemSeed {
  const withNote: Partial<Text> = {};
  for (const locale of ["en", "ar", "he", "ru"] as const) {
    const extra = descriptions?.[locale];
    withNote[locale] = extra ? `${extra} ${NOODLE_NOTE[locale]}` : NOODLE_NOTE[locale];
  }
  return { sku, price: "30.00", names, descriptions: withNote };
}

const noodles: ItemSeed[] = [
  noodle("pd-egg-noodles", {
    en: "Egg Noodles",
    ar: "نودلز البيض",
    he: "אטריות ביצים",
    ru: "Яичная лапша",
  }),
  noodle("pd-rice-noodles", {
    en: "Rice Noodles",
    ar: "نودلز الأرز",
    he: "אטריות אורז",
    ru: "Рисовая лапша",
  }),
  noodle(
    "pd-udon-noodles",
    {
      en: "Udon Noodles",
      ar: "نودلز الأودون",
      he: "אטריות אודון",
      ru: "Лапша удон",
    },
    {
      en: "Thick noodles made from wheat.",
      ar: "نودلز سميكة من القمح الخالص",
      he: "אטריות עבות מחיטה מלאה",
      ru: "Толстая лапша из пшеницы.",
    }
  ),
  noodle(
    "pd-soba-noodles",
    {
      en: "Soba Noodles",
      ar: "نودلز الصوبا",
      he: "אטריות סובה",
      ru: "Лапша соба",
    },
    {
      en: "Japanese noodles made from buckwheat and wheat.",
      ar: "نودلز يابانية مصنوعة من القمح الأسود والقمح الخالص",
      he: "אטריות יפניות עשויות מכוסמת וחיטה מלאה",
      ru: "Японская лапша из гречки и пшеницы.",
    }
  ),
  noodle("pd-white-rice", {
    en: "White Rice",
    ar: "أرز ابيض",
    he: "אורז לבן",
    ru: "Белый рис",
  }),
];

function topping(sku: string, price: string, names: Text): ItemSeed {
  return { sku, price, names };
}

const toppings: ItemSeed[] = [
  topping("pd-top-shrimp", "15.00", {
    en: "Shrimp",
    ar: "شريمپس",
    he: "שרימפס",
    ru: "Креветки",
  }),
  topping("pd-top-chicken", "12.00", {
    en: "Chicken",
    ar: "دجاج",
    he: "עוף",
    ru: "Курица",
  }),
  topping("pd-top-veal", "15.00", {
    en: "Veal",
    ar: "عجل",
    he: "עגל",
    ru: "Телятина",
  }),
  topping("pd-top-salmon", "12.00", {
    en: "Salmon",
    ar: "سلمون",
    he: "סלמון",
    ru: "Лосось",
  }),
  topping("pd-top-smoked-goose", "15.00", {
    en: "Smoked Goose Breast",
    ar: "صدر أوز مدخن",
    he: "חזה אווז מעושן",
    ru: "Копчёная гусиная грудка",
  }),
  topping("pd-top-salmon-fillet", "40.00", {
    en: "Salmon Fillet Steak",
    ar: "ستيك فيليه سلمون",
    he: "סטייק פילה סלמון",
    ru: "Стейк из филе лосося",
  }),
  topping("pd-top-tempura-shrimp", "40.00", {
    en: "Tempura Shrimp (150 g)",
    ar: "فرييس طامبورا (150 غ)",
    he: "שרימפס טמפורה (150 גר')",
    ru: "Креветки в темпуре (150 г)",
  }),
  topping("pd-top-broccoli", "7.00", {
    en: "Broccoli",
    ar: "بروكلي",
    he: "ברוקולי",
    ru: "Брокколи",
  }),
  topping("pd-top-egg", "4.00", {
    en: "Egg",
    ar: "بيضة",
    he: "ביצה",
    ru: "Яйцо",
  }),
  topping("pd-top-sprouts", "6.00", {
    en: "Sprouts",
    ar: "براعم",
    he: "נבטים",
    ru: "Ростки",
  }),
  topping("pd-top-sweet-pepper", "6.00", {
    en: "Sweet Pepper",
    ar: "فلفل حلو",
    he: "פלפל גמבה",
    ru: "Сладкий перец",
  }),
  topping("pd-top-mushrooms", "7.00", {
    en: "Mushrooms",
    ar: "فطر",
    he: "פטריות",
    ru: "Грибы",
  }),
  topping("pd-top-corn", "5.00", {
    en: "Corn",
    ar: "ذرة",
    he: "תירס",
    ru: "Кукуруза",
  }),
  topping("pd-top-green-beans", "6.00", {
    en: "Green Beans",
    ar: "فاصوليا خضراء",
    he: "שעועית ירוקה",
    ru: "Зелёная фасоль",
  }),
  topping("pd-top-pineapple", "5.00", {
    en: "Pineapple",
    ar: "أناناس",
    he: "אננס",
    ru: "Ананас",
  }),
  topping("pd-top-seaweed", "3.00", {
    en: "Seaweed",
    ar: "طحالب",
    he: "אצות ים",
    ru: "Морские водоросли",
  }),
  topping("pd-top-sesame", "3.00", {
    en: "Sesame",
    ar: "سمسم",
    he: "שומשום",
    ru: "Кунжут",
  }),
  topping("pd-top-peanuts", "3.00", {
    en: "Peanuts",
    ar: "فستق",
    he: "בוטנים",
    ru: "Арахис",
  }),
  topping("pd-top-cashew", "3.00", {
    en: "Cashew",
    ar: "كاشيو",
    he: "קשיו",
    ru: "Кешью",
  }),
];

function sauce(sku: string, name: string, desc: Text): ItemSeed {
  return {
    sku,
    price: "0.00",
    names: { en: name, ar: name, he: name, ru: name },
    descriptions: {
      en: `${desc.en} ${SAUCE_NOTE.en}`,
      ar: `${desc.ar} ${SAUCE_NOTE.ar}`,
      he: `${desc.he} ${SAUCE_NOTE.he}`,
      ru: `${desc.ru} ${SAUCE_NOTE.ru}`,
    },
  };
}

const sauces: ItemSeed[] = [
  sauce("pd-sauce-pandalina", "Pandalina", {
    en: "Pandalina — spicy teriyaki and oyster sauce.",
    ar: "باندالينا-صلصة الترياكي والصدف اللاذعة",
    he: "פאנדאלינא-רוטב טריאקי וצדפות פיקנטי",
    ru: "Пандалина — острый соус терияки и устричный соус.",
  }),
  sauce("pd-sauce-tokyo", "Tokyo", {
    en: "Tokyo — teriyaki sauce.",
    ar: "طوكيو - صلصة التيرياكي",
    he: "טוקיו - רוטב טריאקי",
    ru: "Токио — соус терияки.",
  }),
  sauce("pd-sauce-shanghai", "Shanghai", {
    en: "Shanghai — aged and seasoned soy sauce.",
    ar: "شانغهاي - صلصة الصويا المعتقة والمتبلة",
    he: "שאנגחאי - רוטב סויה מיושן ומתובל",
    ru: "Шанхай — выдержанный пряный соевый соус.",
  }),
  sauce("pd-sauce-bangkok", "Bangkok", {
    en: "Bangkok — chili and tamarind sauce.",
    ar: "بانكوك - صلصة التشيلي وتمر الهند",
    he: "באנקוק - רוטב צ'ילי ותמרינד",
    ru: "Бангкок — соус из чили и тамаринда.",
  }),
  sauce("pd-sauce-jakarata", "Jakarata", {
    en: "Jakatar — salty oyster sauce.",
    ar: "جاكارتا - صلصة الصدف المالحة",
    he: "ג'אקארטה - רוטב צדפות מלוח",
    ru: "Джакарта — солёный устричный соус.",
  }),
  sauce("pd-sauce-hanoi", "Hanoi", {
    en: "Hanoi — coconut and green curry sauce.",
    ar: "هانوي - صلصة جوز الهند والكاري الأخضر",
    he: "האנוי - רוטב קוקוס וקארי ירוק",
    ru: "Ханой — соус из кокоса и зелёного карри.",
  }),
  sauce("pd-sauce-hong-kong", "Hong Kong", {
    en: "Hong Kong — hoisin sauce (Chinese barbecue). Very spicy.",
    ar: "هونج كونج - صلصة الهويسين (باربكيو صيني). حار جداً",
    he: "הונג קונג - רוטב הויסין. חריף אש",
    ru: "Гонконг — соус хойсин (китайское барбекю). Очень острый.",
  }),
  sauce("pd-sauce-manila", "Manila", {
    en: "Manila — sweet and sour sauce.",
    ar: "مانيلا - صلصة الحامض والحلو",
    he: "מנילה - רוטב חמוץ מתוק",
    ru: "Манила — кисло-сладкий соус.",
  }),
];

const categories: CatSeed[] = [
  {
    key: "sushi",
    sortOrder: 1,
    names: { en: "Sushi", ar: "سوشي", he: "סושי", ru: "Суши" },
    items: sushi,
  },
  {
    key: "kitchen",
    sortOrder: 2,
    names: { en: "Kitchen", ar: "المطبخ", he: "המטבח", ru: "Кухня" },
    items: kitchen,
  },
  {
    key: "noodles",
    sortOrder: 3,
    names: {
      en: "Noodles",
      ar: "النودلز",
      he: "נודלס",
      ru: "Лапша",
    },
    items: [],
  },
  {
    key: "noodle-base",
    parentKey: "noodles",
    sortOrder: 1,
    names: {
      en: "1. Noodles — choose the noodles",
      ar: "1. النودلز — الخطوة الأولى تختار النودلز",
      he: "1. נודלס — צעד ראשון בוחרים את הנודלס",
      ru: "1. Лапша — шаг первый: выберите лапшу",
    },
    items: noodles,
  },
  {
    key: "toppings",
    parentKey: "noodles",
    sortOrder: 2,
    names: {
      en: "2. Toppings — choose the toppings",
      ar: "2. الإضافات — الخطوة الثانية تختار الإضافات",
      he: "2. תוספות — צעד שני בוחרים את התוספות",
      ru: "2. Добавки — шаг второй: выберите добавки",
    },
    items: toppings,
  },
  {
    key: "sauce",
    parentKey: "noodles",
    sortOrder: 3,
    names: {
      en: "3. Sauce — choose the sauce",
      ar: "3. الصلصة — الخطوة الثالثة تختار الصلصة",
      he: "3. רוטב — צעד שלישי בוחרים את הרוטב",
      ru: "3. Соус — шаг третий: выберите соус",
    },
    items: sauces,
  },
];

async function main() {
  const venue = await prisma.venue.findUnique({ where: { slug: VENUE_SLUG } });
  if (!venue) throw new Error(`Venue "${VENUE_SLUG}" not found`);

  const ids = new Map<string, string>();
  let itemCount = 0;

  await prisma.$transaction(
    async (tx) => {
      await tx.menuCategory.deleteMany({ where: { venueId: venue.id } });

      for (const cat of categories) {
        const created = await tx.menuCategory.create({
          data: {
            venueId: venue.id,
            parentId: cat.parentKey ? ids.get(cat.parentKey) : null,
            sortOrder: cat.sortOrder,
            active: true,
            translations: {
              create: Object.entries(cat.names).map(([locale, name]) => ({
                locale,
                name,
              })),
            },
          },
        });
        ids.set(cat.key, created.id);

        for (const [index, item] of cat.items.entries()) {
          await tx.menuItem.create({
            data: {
              categoryId: created.id,
              sku: item.sku,
              price: item.price,
              route: StationRoute.MAIN_KITCHEN,
              allergens: [],
              available: true,
              hidden: false,
              sortOrder: index + 1,
              translations: {
                create: (["en", "ar", "he", "ru"] as const).map((locale) => ({
                  locale,
                  name: item.names[locale],
                  description: item.descriptions?.[locale] ?? null,
                })),
              },
            },
          });
          itemCount += 1;
        }
      }
    },
    { timeout: 60000 }
  );

  console.log(`Pandalina menu seeded for ${venue.name} (${venue.id})`);
  console.log(`Categories: ${categories.length}`);
  console.log(`Items: ${itemCount}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
