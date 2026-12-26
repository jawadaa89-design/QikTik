/**
 * Seed the Brisket menu from the restaurant's Arabic menu screenshots.
 * Replaces only the Brisket venue's categories and items.
 *
 *   npx tsx prisma/seed-brisket-menu.ts
 */
import { PrismaClient, StationRoute } from "@prisma/client";

const prisma = new PrismaClient();
const VENUE_SLUG = "brisket";

type Text = { en: string; ar: string; he: string; ru: string };

type ItemSeed = {
  sku: string;
  price: string;
  route?: StationRoute;
  names: Text;
  descriptions?: Text;
};

type CatSeed = {
  sortOrder: number;
  names: Text;
  items: ItemSeed[];
};

const PERSONAL_SIDES: Text = {
  ar: "يشمل رز، لبن، سلطة ورقية وتشكيلة 3 انواع سلطات صغيرة",
  en: "Includes rice, laban, a green salad, and a selection of 3 small salads.",
  he: "כולל אורז, לבן, סלט ירוק ומבחר של 3 סלטים קטנים.",
  ru: "Включает рис, лабан, зелёный салат и набор из 3 небольших салатов.",
};

const PAIR_SIDES: Text = {
  ar: "يشمل رز، لبن، سلطة تبولة، سلطة فتوش، سلطة جرجير وتشكيلة 5 انواع سلطات صغيرة",
  en: "Includes rice, laban, tabbouleh, fattoush, arugula salad, and a selection of 5 small salads.",
  he: "כולל אורז, לבן, סלט טאבולה, סלט פתוש, סלט רוקט ומבחר של 5 סלטים קטנים.",
  ru: "Включает рис, лабан, табуле, фаттуш, салат из рукколы и набор из 5 небольших салатов.",
};

const FAWAREGH_HALF: Text = {
  ar: "يشمل لبن، سلطة ورقية وتشكيلة 3 انواع سلطات صغيرة",
  en: "Includes laban, a green salad, and a selection of 3 small salads.",
  he: "כולל לבן, סלט ירוק ומבחר של 3 סלטים קטנים.",
  ru: "Включает лабан, зелёный салат и набор из 3 небольших салатов.",
};

const FAWAREGH_KILO: Text = {
  ar: "يشمل لبن، سلطة تبولة، سلطة فتوش، سلطة جرجير وتشكيلة 5 انواع سلطات صغيرة",
  en: "Includes laban, tabbouleh, fattoush, arugula salad, and a selection of 5 small salads.",
  he: "כולל לבן, סלט טאבולה, סלט פתוש, סלט רוקט ומבחר של 5 סלטים קטנים.",
  ru: "Включает лабан, табуле, фаттуш, салат из рукколы и набор из 5 небольших салатов.",
};

const CHAPITA: Text = {
  ar: "يشمل شيبس، صلصة تشيميتشوري، صلصة ديمي-جلاس، وعسل",
  en: "Includes chips, chimichurri sauce, demi-glace sauce, and honey.",
  he: "כולל צ'יפס, רוטב צ'ימיצ'ורי, רוטב דמי-גלאס ודבש.",
  ru: "Включает чипсы, соус чимичурри, соус демиглас и мёд.",
};

const SAUCE_CHOICE: Text = {
  ar: "اختيار الصلصة",
  en: "Choice of sauce.",
  he: "בחירת רוטב.",
  ru: "Соус на выбор.",
};

const categories: CatSeed[] = [
  {
    sortOrder: 1,
    names: {
      ar: "لحوم مدخنة",
      en: "Smoked meats",
      he: "בשרים מעושנים",
      ru: "Копчёное мясо",
    },
    items: [
      {
        sku: "bk-lamb-shank",
        price: "177.00",
        names: {
          ar: "موز خروف مدخن شخصي",
          en: "Smoked lamb shank, personal",
          he: "שוק טלה מעושן, אישי",
          ru: "Копчёная баранья голяшка, порция",
        },
        descriptions: PERSONAL_SIDES,
      },
      {
        sku: "bk-asado-personal",
        price: "177.00",
        names: {
          ar: "اسادو شخصي مدخن",
          en: "Smoked asado, personal",
          he: "אסאדו מעושן, אישי",
          ru: "Копчёный асадо, порция",
        },
        descriptions: PERSONAL_SIDES,
      },
      {
        sku: "bk-asado-pair",
        price: "354.00",
        names: {
          ar: "اسادو مدخن زوجية",
          en: "Smoked asado for two",
          he: "אסאדו מעושן זוגי",
          ru: "Копчёный асадо на двоих",
        },
        descriptions: PAIR_SIDES,
      },
      {
        sku: "bk-shoulder-roast",
        price: "354.00",
        names: {
          ar: "روستو كتيف مدخن زوجي (צלי כתף)",
          en: "Smoked shoulder roast for two",
          he: "צלי כתף מעושן זוגי",
          ru: "Копчёное жаркое из лопатки на двоих",
        },
        descriptions: PAIR_SIDES,
      },
      {
        sku: "bk-brisket-pair",
        price: "354.00",
        names: {
          ar: "بريسكيت مدخن لشخصين",
          en: "Smoked brisket for two",
          he: "בריסקט מעושן לשניים",
          ru: "Копчёный брискет на двоих",
        },
        descriptions: PAIR_SIDES,
      },
      {
        sku: "bk-lamb-neck",
        price: "354.00",
        names: {
          ar: "رقبة خروف مدخنة لشخصين",
          en: "Smoked lamb neck for two",
          he: "צוואר טלה מעושן לשניים",
          ru: "Копчёная баранья шея на двоих",
        },
        descriptions: PAIR_SIDES,
      },
      {
        sku: "bk-lamb-shoulder-family",
        price: "590.00",
        names: {
          ar: "كتف خروف مدخن عائلية - 4 اشخاص",
          en: "Smoked lamb shoulder, family, serves 4",
          he: "כתף טלה מעושנת, משפחתית ל-4",
          ru: "Копчёная баранья лопатка, семейная, на 4",
        },
        descriptions: PAIR_SIDES,
      },
    ],
  },
  {
    sortOrder: 2,
    names: {
      ar: "جابيتا",
      en: "Chapita",
      he: "ג'פיטה",
      ru: "Чапита",
    },
    items: [
      {
        sku: "bk-chapita-asado",
        price: "77.00",
        names: {
          ar: "جابيتا بريسكيت اسادو مدخن",
          en: "Chapita with smoked brisket asado",
          he: "ג'פיטה בריסקט אסאדו מעושן",
          ru: "Чапита с копчёным брискет-асадо",
        },
        descriptions: CHAPITA,
      },
      {
        sku: "bk-chapita-roast",
        price: "77.00",
        names: {
          ar: "جابيتا بريسكيت روستو مدخن (צלי כתף)",
          en: "Chapita with smoked brisket shoulder roast",
          he: "ג'פיטה בריסקט צלי כתף מעושן",
          ru: "Чапита с копчёным брискет-жарким из лопатки",
        },
        descriptions: CHAPITA,
      },
    ],
  },
  {
    sortOrder: 3,
    names: {
      ar: "فوارغ",
      en: "Fawaregh",
      he: "פוארג",
      ru: "Фаварег",
    },
    items: [
      {
        sku: "bk-fawaregh-fried-half",
        price: "118.00",
        names: {
          ar: "فوارغ محمر 1/2 كيلو",
          en: "Fried fawaregh, 1/2 kg",
          he: "פוארג מטוגן, חצי קילו",
          ru: "Жареный фаварег, 1/2 кг",
        },
        descriptions: FAWAREGH_HALF,
      },
      {
        sku: "bk-fawaregh-grilled-half",
        price: "118.00",
        names: {
          ar: "فوارغ مشوي 1/2 كيلو",
          en: "Grilled fawaregh, 1/2 kg",
          he: "פוארג על האש, חצי קילו",
          ru: "Фаварег на гриле, 1/2 кг",
        },
        descriptions: FAWAREGH_HALF,
      },
      {
        sku: "bk-fawaregh-laban-half",
        price: "118.00",
        names: {
          ar: "فوارغ مطبوخة باللبن 1/2 كيلو",
          en: "Fawaregh cooked in laban, 1/2 kg",
          he: "פוארג בלבן, חצי קילו",
          ru: "Фаварег в лабане, 1/2 кг",
        },
        descriptions: FAWAREGH_HALF,
      },
      {
        sku: "bk-fawaregh-boiled-half",
        price: "118.00",
        names: {
          ar: "فوارغ مسلوقة 1/2 كيلو",
          en: "Boiled fawaregh, 1/2 kg",
          he: "פוארג מבושל, חצי קילו",
          ru: "Варёный фаварег, 1/2 кг",
        },
        descriptions: FAWAREGH_HALF,
      },
      {
        sku: "bk-fawaregh-fried-kilo",
        price: "236.00",
        names: {
          ar: "فوارغ محمر 1 كيلو",
          en: "Fried fawaregh, 1 kg",
          he: "פוארג מטוגן, קילו",
          ru: "Жареный фаварег, 1 кг",
        },
        descriptions: FAWAREGH_KILO,
      },
    ],
  },
  {
    sortOrder: 4,
    names: {
      ar: "منسف",
      en: "Mansaf",
      he: "מנסף",
      ru: "Мансаф",
    },
    items: [
      {
        sku: "bk-mansaf-personal",
        price: "165.00",
        names: {
          ar: "منسف شخصي",
          en: "Personal mansaf",
          he: "מנסף אישי",
          ru: "Мансаф, порция",
        },
        descriptions: {
          ar: "يشمل سلطة ورقية وتشكيلة 3 انواع سلطات صغيرة",
          en: "Includes a green salad and a selection of 3 small salads.",
          he: "כולל סלט ירוק ומבחר של 3 סלטים קטנים.",
          ru: "Включает зелёный салат и набор из 3 небольших салатов.",
        },
      },
      {
        sku: "bk-mansaf-pair",
        price: "295.00",
        names: {
          ar: "منسف زوجي",
          en: "Mansaf for two",
          he: "מנסף זוגי",
          ru: "Мансаф на двоих",
        },
        descriptions: {
          ar: "يشمل سلطة تبولة، سلطة فتوش، سلطة جرجير وتشكيلة 5 انواع سلطات صغيرة",
          en: "Includes tabbouleh, fattoush, arugula salad, and a selection of 5 small salads.",
          he: "כולל סלט טאבולה, סלט פתוש, סלט רוקט ומבחר של 5 סלטים קטנים.",
          ru: "Включает табуле, фаттуш, салат из рукколы и набор из 5 небольших салатов.",
        },
      },
    ],
  },
  {
    sortOrder: 5,
    names: {
      ar: "وجبات بحرية",
      en: "Seafood",
      he: "מנות ים",
      ru: "Морепродукты",
    },
    items: [
      {
        sku: "bk-shrimp",
        price: "90.00",
        names: {
          ar: "شريمبس مقلي مع فتات الخبز",
          en: "Breaded fried shrimp",
          he: "שרימפס מטוגן בפירורי לחם",
          ru: "Жареные креветки в панировке",
        },
        descriptions: {
          ar: "يشمل صلصة ثوم وليمون",
          en: "Includes garlic and lemon sauce.",
          he: "כולל רוטב שום ולימון.",
          ru: "Включает чесночно-лимонный соус.",
        },
      },
    ],
  },
  {
    sortOrder: 6,
    names: {
      ar: "وجبات اطفال",
      en: "Kids meals",
      he: "מנות ילדים",
      ru: "Детские блюда",
    },
    items: [
      {
        sku: "bk-ravioli-potato",
        price: "60.00",
        names: {
          ar: "رافيولي بطاطا",
          en: "Potato ravioli",
          he: "רביולי תפוחי אדמה",
          ru: "Равиоли с картофелем",
        },
        descriptions: SAUCE_CHOICE,
      },
      {
        sku: "bk-ravioli-cheese",
        price: "60.00",
        names: {
          ar: "رافيولي جبنة",
          en: "Cheese ravioli",
          he: "רביולי גבינה",
          ru: "Равиоли с сыром",
        },
        descriptions: SAUCE_CHOICE,
      },
    ],
  },
  {
    sortOrder: 7,
    names: {
      ar: "اضافات جانبية",
      en: "Sides",
      he: "תוספות",
      ru: "Гарниры",
    },
    items: [
      {
        sku: "bk-kubbeh",
        price: "8.00",
        names: {
          ar: "كبة - قطعة",
          en: "Kubbeh, one piece",
          he: "קובה, יחידה",
          ru: "Куббе, 1 штука",
        },
      },
      {
        sku: "bk-fries",
        price: "24.00",
        names: {
          ar: "شيبس",
          en: "Fries",
          he: "צ'יפס",
          ru: "Картофель фри",
        },
      },
      {
        sku: "bk-stuffed-mushroom",
        price: "53.00",
        names: {
          ar: "فطر محشي بالجبن والخضار",
          en: "Mushrooms stuffed with cheese and vegetables",
          he: "פטריות ממולאות בגבינה וירקות",
          ru: "Грибы, фаршированные сыром и овощами",
        },
      },
      {
        sku: "bk-vine-zucchini",
        price: "59.00",
        names: {
          ar: "ورق عنب وكوسا",
          en: "Vine leaves and zucchini",
          he: "עלי גפן וקישואים",
          ru: "Долма и кабачки",
        },
      },
    ],
  },
  {
    sortOrder: 8,
    names: {
      ar: "مقبلات",
      en: "Starters",
      he: "מנות פתיחה",
      ru: "Закуски",
    },
    items: [
      {
        sku: "bk-vine-leaves",
        price: "59.00",
        names: {
          ar: "ورق عنب",
          en: "Vine leaves",
          he: "עלי גפן",
          ru: "Долма",
        },
      },
      {
        sku: "bk-cheese-fingers",
        price: "41.00",
        names: {
          ar: "اصابع جبنة",
          en: "Cheese fingers",
          he: "אצבעות גבינה",
          ru: "Сырные палочки",
        },
      },
      {
        sku: "bk-carpaccio",
        price: "89.00",
        names: {
          ar: "كرباتشو",
          en: "Carpaccio",
          he: "קרפצ'ו",
          ru: "Карпаччо",
        },
      },
    ],
  },
  {
    sortOrder: 9,
    names: {
      ar: "مشروبات صغيرة",
      en: "Small drinks",
      he: "שתייה קטנה",
      ru: "Малые напитки",
    },
    items: [
      drink("bk-coke-350", "13.00", "كوكا-كولا 350 مل", "Coca-Cola 350 ml", "קוקה-קולה 350 מ״ל", "Кока-Кола 350 мл"),
      drink("bk-coke-zero-350", "13.00", "كوكا-كولا زيرو 350 مل", "Coca-Cola Zero 350 ml", "קוקה-קולה זירו 350 מ״ל", "Кока-Кола Зеро 350 мл"),
      drink("bk-sprite-350", "13.00", "سبرايت 350 مل", "Sprite 350 ml", "ספרייט 350 מ״ל", "Спрайт 350 мл"),
      drink("bk-sprite-zero-350", "13.00", "سبرايت زيرو 350 مل", "Sprite Zero 350 ml", "ספרייט זירו 350 מ״ל", "Спрайт Зеро 350 мл"),
      drink("bk-fanta-350", "13.00", "فانتا 350 مل", "Fanta 350 ml", "פאנטה 350 מ״ל", "Фанта 350 мл"),
      drink("bk-prigat-grape", "13.00", "عصير عنب بريجات 330 مل", "Prigat grape juice 330 ml", "מיץ ענבים פריגת 330 מ״ל", "Сок Пригат виноград 330 мл"),
      drink("bk-prigat-orange", "13.00", "عصير برتقال بريجات 330 مل", "Prigat orange juice 330 ml", "מיץ תפוזים פריגת 330 מ״ל", "Сок Пригат апельсин 330 мл"),
      drink("bk-prigat-berry", "13.00", "عصير توت موز بريجات 330 مل", "Prigat berry banana juice 330 ml", "מיץ תות בננה פריגת 330 מ״ל", "Сок Пригат ягоды-банан 330 мл"),
      drink("bk-prigat-lemon", "13.00", "عصير ليمون نعناع بريجات 330 مل", "Prigat lemon mint juice 330 ml", "מיץ לימון נענע פריגת 330 מ״ל", "Сок Пригат лимон-мята 330 мл"),
      drink("bk-soda-250", "15.00", "صودا 250 مل", "Soda 250 ml", "סודה 250 מ״ל", "Содовая 250 мл"),
    ],
  },
  {
    sortOrder: 10,
    names: {
      ar: "مشروبات كبيرة",
      en: "Large drinks",
      he: "שתייה גדולה",
      ru: "Большие напитки",
    },
    items: [
      drink("bk-coke-15", "20.00", "كوكا-كولا 1.5 لتر", "Coca-Cola 1.5 L", "קוקה-קולה 1.5 ליטר", "Кока-Кола 1,5 л"),
      drink("bk-coke-zero-15", "20.00", "كوكا-كولا زيرو 1.5 لتر", "Coca-Cola Zero 1.5 L", "קוקה-קולה זירו 1.5 ליטר", "Кока-Кола Зеро 1,5 л"),
    ],
  },
];

function drink(
  sku: string,
  price: string,
  ar: string,
  en: string,
  he: string,
  ru: string
): ItemSeed {
  return {
    sku,
    price,
    route: StationRoute.BAR,
    names: { ar, en, he, ru },
  };
}

async function main() {
  const venue = await prisma.venue.findUnique({ where: { slug: VENUE_SLUG } });
  if (!venue) throw new Error(`Venue "${VENUE_SLUG}" not found`);

  let itemCount = 0;
  await prisma.$transaction(
    async (tx) => {
      await tx.menuCategory.deleteMany({ where: { venueId: venue.id } });

      for (const cat of categories) {
        const created = await tx.menuCategory.create({
          data: {
            venueId: venue.id,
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

        for (const [index, item] of cat.items.entries()) {
          await tx.menuItem.create({
            data: {
              categoryId: created.id,
              sku: item.sku,
              price: item.price,
              route: item.route ?? StationRoute.MAIN_KITCHEN,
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

  console.log(`Brisket menu seeded for ${venue.name} (${venue.slug})`);
  console.log(`Categories: ${categories.length}`);
  console.log(`Items: ${itemCount}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
