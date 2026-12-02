import { PrismaClient } from "@prisma/client";
const p = new PrismaClient();

// Parallel to scripts/import-layalina-menu.mjs: same category/item order.
const T = [
  { cat: { en: "Starters", ar: "مقبلات", ru: "Закуски" }, items: [
    { en: "Fresh Veal Fillet Carpaccio", ar: "كارباتشو فيليه عجل طازج", ru: "Карпаччо из свежей телятины" },
    { en: "Veal Fillet Tartare", ar: "تارتار فيليه عجل", ru: "Тартар из телятины" },
    { en: "Kubbeh & Horsa", ar: "كبة وحورسا", ru: "Куббе и хорса" },
    { en: "Layalina Arayes Kebab", ar: "عرايس كباب ليالينا", ru: "Арайес из кебаба «Лиялина»" },
    { en: "Spicy Fiery Bites", ar: "حارّات بنكهة النار", ru: "Острые на огне" },
    { en: "Veal Chorizo with Gouda", ar: "تشوريسو عجل مع غودا", ru: "Чоризо из телятины с гаудой" },
  ] },
  { cat: { en: "Butcher Cuts", ar: "قطع الجزارة", ru: "Нарезки мясной лавки" }, items: [
    { en: "Layalina Kebab", ar: "كباب ليالينا", ru: "Кебаб «Лиялина»" },
    { en: "Veal Sirloin Steak (300 g)", ar: "ستيك سينتا عجل (300 غرام)", ru: "Стейк сирлойн из телятины (300 г)" },
    { en: "Entrecôte Steak (330 g)", ar: "ستيك أنتريكوت (330 غرام)", ru: "Стейк антрикот (330 г)" },
    { en: "Fresh Veal Fillet (250 g)", ar: "فيليه عجل طازج (250 غرام)", ru: "Филе телятины (250 г)" },
    { en: "Lamb Skewers", ar: "مشاوي ضأن", ru: "Шашлык из баранины" },
    { en: "Lamb T-Bone", ar: "تي بون ضأن", ru: "Т-боун из баранины" },
    { en: "Boneless Lamb T-Bone", ar: "تي بون ضأن بدون عظم", ru: "Т-боун из баранины без кости" },
    { en: "Crown of Lamb Ribs", ar: "تاج أضلاع الضأن", ru: "Корона ребрышек ягнёнка" },
    { en: "Veal T-Bone", ar: "تي بون عجل", ru: "Т-боун из телятины",
      enD: "Price per 100 g, minimum 500 g per dish", arD: "السعر لكل 100 غرام، الحد الأدنى 500 غرام للطبق", ruD: "Цена за 100 г, минимум 500 г на порцию" },
    { en: "Foie Gras (100 g)", ar: "كبد إوز (100 غرام)", ru: "Фуа-гра (100 г)" },
    { en: "Layalina Burger (220 g)", ar: "برغر ليالينا (220 غرام)", ru: "Бургер «Лиялина» (220 г)",
      enD: "Lettuce, tomato, onion, pickles and house spreads. Add cheddar 10₪",
      arD: "خس، طماطم، بصل، مخلل وصوصات البيت. إضافة جبن شيدر 10₪",
      ruD: "Салат, помидор, лук, маринованный огурец и соусы дома. Добавка чеддера 10₪" },
  ] },
  { cat: { en: "Chef's Specials", ar: "أطباق الشيف المميزة", ru: "Фирменные блюда шефа" }, items: [
    { en: "Fillet Dijon", ar: "فيليه ديجون", ru: "Филе с дижонской горчицей",
      enD: "Fresh veal fillet in a rich cream sauce with gentle Dijon mustard and chef's extras",
      arD: "فيليه عجل طازج في صلصة كريمة غنية مع خردل ديجون لطيف وإضافات الشيف",
      ruD: "Филе телятины в сливочном соусе с дижонской горчицей и добавками шефа" },
    { en: "Sirloin Steak", ar: "ستيك سيرلوين", ru: "Стейк сирлойн",
      enD: "Prime sirloin, sauce of your choice (tart-spicy berry / salted caramel) and chef's extras",
      arD: "سينتا فاخرة بصلصة من اختيارك (توت حامض حار / كراميل مالح) وإضافات الشيف",
      ruD: "Стейк сирлойн с соусом на выбор (кисло-острый ягодный / солёная карамель) и добавками шефа" },
    { en: "Fillet \"Tournedos Rossini\"", ar: "فيليه \"تورنيدو روسيني\"", ru: "Филе «Турнедо Россини»",
      enD: "Fresh veal fillet (200 g) with seared foie gras (100 g) in a rich red wine sauce and chef's extras",
      arD: "فيليه عجل طازج (200 غرام) مع كبد إوز مشوي (100 غرام) في صلصة نبيذ أحمر غنية وإضافات الشيف",
      ruD: "Филе телятины (200 г) с обжаренной фуа-грой (100 г) в насыщенном соусе из красного вина и добавками шефа" },
  ] },
  { cat: { en: "Layalina Salads", ar: "سلطات ليالينا", ru: "Салаты «Лиялина»" }, items: [
    { en: "Layalina Salad Selection (12 kinds)", ar: "تشكيلة سلطات ليالينا (12 نوع)", ru: "Ассорти салатов (12 видов)",
      enD: "With a main dish 50₪ per diner / 25₪ per child", arD: "مع طبق رئيسي 50₪ للشخص / 25₪ للطفل", ruD: "С основным блюдом 50₪ с гостя / 25₪ с ребёнка" },
    { en: "House Hummus", ar: "حمص البيت", ru: "Домашний хумус" },
    { en: "Tehina", ar: "طحينة", ru: "Тхина" },
    { en: "Turkish Salad", ar: "سلطة تركية", ru: "Турецкий салат" },
    { en: "Tuna Salad with Mayo", ar: "سلطة تونة مع مايونيز", ru: "Салат с тунцом и майонезом" },
    { en: "Eggplant Salad", ar: "سلطة باذنجان", ru: "Салат из баклажанов" },
    { en: "Layalina Labneh", ar: "لبنة ليالينا", ru: "Лабне «Лиялина»" },
    { en: "Small Fattoush Salad", ar: "سلطة فتوش صغيرة", ru: "Малый салат фаттуш" },
    { en: "Small Tabbouleh", ar: "تبولة صغيرة", ru: "Маленькая табуле" },
    { en: "Lettuce Salad", ar: "سلطة خس", ru: "Салат из латука" },
    { en: "Green Leaves Salad", ar: "سلطة أوراق خضراء", ru: "Салат из зелени" },
    { en: "Eggplant with Tehina", ar: "باذنجان بالطحينة", ru: "Баклажаны с тхиной" },
    { en: "Spicy Carrot Salad", ar: "سلطة جزر حارة", ru: "Острый салат из моркови" },
    { en: "Hummus with Meat", ar: "حمص مع لحم", ru: "Хумус с мясом" },
  ] },
  { cat: { en: "Breakfast", ar: "إفطار", ru: "Завтрак" }, items: [
    { en: "Layalina Breakfast for One", ar: "إفطار ليالينا للفرد", ru: "Завтрак «Лиялина» на одного",
      enD: "Eggs of your choice, chopped vegetable salad and a lavish set. Served with house bread, cold and hot drinks. Until 13:00",
      arD: "بيض من اختيارك، سلطة خضار مقطعة مع تشكيلة فاخرة. يقدم مع خبز البيت ومشروب بارد وساخن. حتى 13:00",
      ruD: "Яйца на выбор, овощной салат и шикарный сет. Подаётся с домашним хлебом и холодным и горячим напитками. До 13:00" },
    { en: "Layalina Breakfast for Two", ar: "إفطار ليالينا لشخصين", ru: "Завтрак «Лиялина» на двоих",
      enD: "Eggs of your choice, chopped vegetable salad and a lavish set. Served with house bread, cold and hot drinks. Until 13:00",
      arD: "بيض من اختيارك، سلطة خضار مقطعة مع تشكيلة فاخرة. يقدم مع خبز البيت ومشروب بارد وساخن. حتى 13:00",
      ruD: "Яйца на выбор, овощной салат и шикарный сет. Подаётся с домашним хлебом и холодным и горячим напитками. До 13:00" },
  ] },
  { cat: { en: "Special Salads", ar: "سلطات خاصة", ru: "Фирменные салаты" }, items: [
    { en: "Tabbouleh", ar: "تبولة", ru: "Табуле" },
    { en: "Fattoush Salad", ar: "سلطة فتوش", ru: "Салат фаттуш" },
    { en: "Greek Salad", ar: "سلطة يونانية", ru: "Греческий салат",
      enD: "Lettuce, tomatoes, cucumber, peppers, black olives, Bulgarian cheese, za'atar",
      arD: "خس، طماطم، خيار، فلفل، زيتون أسود، جبنة بلغارية، زعتر",
      ruD: "Салат-латук, помидоры, огурец, перец, чёрные оливки, болгарский сыр, заатар" },
    { en: "Layalina Salad", ar: "سلطة ليالينا", ru: "Салат «Лиялина»",
      enD: "Fried calamari, fried onion rings, lettuce, cherry tomatoes, carrots and mushrooms",
      arD: "كالاماري مقلي، حلقات بصل مقلية، خس، طماطم كرزية، جزر وفطر",
      ruD: "Жареные кольца кальмара и лука, салат-латук, томаты черри, морковь и грибы" },
    { en: "Halloumi Salad", ar: "سلطة الحلوم", ru: "Салат с халлуми",
      enD: "Fried halloumi, mushrooms and peppers sautéed in Asian sauce over green leaves, tomatoes, cucumbers and nuts",
      arD: "حلوم مقلي، فطر وفلفل مقلّى بصلصة آسيوية على أوراق خضراء وطماطم وخيار ومكسرات",
      ruD: "Жареный халлуми, грибы и перец в азиатском соусе на зелени с томатами, огурцами и орехами" },
    { en: "Sirloin Salad", ar: "سلطة سينتا", ru: "Салат с сирлойном",
      enD: "Sirloin strips, greens, red onion, carrots, cherry tomatoes, parmesan",
      arD: "قطع سينتا، أوراق خضراء، بصل أحمر، جزر، طماطم كرزية، برمزان",
      ruD: "Кусочки сирлойна, зелень, красный лук, морковь, томаты черри, пармезан" },
    { en: "Goat Cheese Salad", ar: "سلطة الماعز", ru: "Салат с козьим сыром",
      enD: "Crumbed goat cheese rings, greens, mushrooms, walnuts and pecans in pomegranate vinaigrette",
      arD: "حلقات جبن ماعز مقرمشة، أوراق خضراء، فطر، جوز وبيكان بصلصة خل الرمان",
      ruD: "Кольца козьего сыра в панировке, зелень, грибы, грецкий орех и пекан, гранатовый винегрет" },
    { en: "Caesar Salad", ar: "سلطة سيزر", ru: "Цезарь",
      enD: "Grilled chicken strips over lettuce, sweet potato cubes, red onion, croutons and parmesan",
      arD: "قطع دجاج مشوية على خس، مكعبات بطاطا حلوة، بصل أحمر، كروتون وبرمزان",
      ruD: "Кусочки курицы гриль на салате-латуке, кубики батата, красный лук, сухарики и пармезан" },
    { en: "Shanklish Salad", ar: "سلطة الشنكليش", ru: "Салат со шанклишем",
      enD: "Traditional shanklish cheese with fresh tomatoes, onion, za'atar, sumac, quality olive oil and toasted pine nuts",
      arD: "جبن شنكليش تقليدي مع طماطم طازجة، بصل، زعتر، سماق، زيت زيتون فاخر وصنوبر محمّص",
      ruD: "Традиционный шанклиш с томатами, луком, заатаром, сумаком, оливковым маслом и кедровыми орехами" },
  ] },
  { cat: { en: "Mid-Course Dishes", ar: "أطباق وسطية", ru: "Промежуточные блюда" }, items: [
    { en: "Layalina Spicy Bites", ar: "حارّات على طريقة ليالينا", ru: "Острые закуски по-линалински",
      enD: "Served with stir-fried vegetables in a special sauce", arD: "تقدم مع خضار مقلّى بصلصة خاصة", ruD: "Подаётся с овощами вок в специальном соусе" },
    { en: "Breaded Schnitzel Bites", ar: "قطع شنشل مقرمشة", ru: "Кусочки шницеля в панировке",
      enD: "Served with fries", arD: "تقدم مع بطاطس", ruD: "Подаётся с картофельными чипсами" },
    { en: "Beer-Batter Schnitzel Bites", ar: "قطع شنشل بخليط البيرة", ru: "Кусочки шницеля в пивном кляре",
      enD: "Served with fries", arD: "تقدم مع بطاطس", ruD: "Подаётся с картофельными чипсами" },
    { en: "Stuffed Portobello Mushrooms", ar: "فطر بورتوبيلو محشي", ru: "Фаршированные грибы портобелло",
      enD: "Cooked in cream-pesto cheese sauces", arD: "مطهو بصلصة كريمة وبيستو جبنة", ruD: "Запечены в сливочно-песто сырном соусе" },
    { en: "Baked Mushrooms / Baked Potato", ar: "فطر / بطاطس مخبوزة بالجبنة", ru: "Запечённые грибы / запечённый картофель" },
    { en: "Asfor Head (Sizzling Meat Skillet)", ar: "رأس عصفور (مقلاة لحم ساخنة)", ru: "Голова «афор» (раскалённая сковорода)" },
    { en: "Fried Fish Fillet Strips in Garlic-Lemon Sauce", ar: "قطع فيليه سمك مقلي بصلصة ثوم وليمون", ru: "Жареные полоски рыбного филе в чесночно-лимонном соусе" },
    { en: "Cheese Platter", ar: "طبق أجبان", ru: "Сырная тарелка",
      enD: "Assorted cheeses served with vegetables", arD: "تشكيلة أجبان تقدم مع خضار", ruD: "Ассорти сыров с овощами" },
    { en: "Pan-Fried Beef Tongue", ar: "لسان عجل مقلي", ru: "Жареный говяжий язык" },
    { en: "Calamari over Labneh", ar: "كالاماري على لبنة", ru: "Кальмар на лабне" },
  ] },
  { cat: { en: "Meats", ar: "لحوم", ru: "Мясо" }, items: [
    { en: "Layalina Kebab", ar: "كباب ليالينا", ru: "Кебаб «Лиялина»",
      enD: "Served with fries and antipasti", arD: "تقدم مع بطاطس ومقبلات", ruD: "Подаётся с чипсами и антипасти" },
    { en: "Spicy Mexican Kebab", ar: "كباب مكسيكي حار", ru: "Острый мексиканский кебаб",
      enD: "Served with rice", arD: "تقدم مع أرز", ruD: "Подаётся с рисом" },
    { en: "Lamb Skewers", ar: "مشاوي ضأن", ru: "Шашлык из баранины",
      enD: "Served with fries and antipasti", arD: "تقدم مع بطاطس ومقبلات", ruD: "Подаётся с чипсами и антипасти" },
    { en: "T-Bone (Lamb Ribs)", ar: "تي بون (أضلاع ضأن)", ru: "Т-боун (рёбрышки ягнёнка)",
      enD: "Served with fries and antipasti", arD: "تقدم مع بطاطس ومقبلات", ruD: "Подаётся с чипсами и антипасти" },
    { en: "Meat Platter for Two", ar: "طبق لحوم لشخصين", ru: "Мясная тарелка на двоих",
      enD: "Lamb skewers, kebab skewers, ribs and spicy. Option to swap the spicy for chicken pargith +30₪",
      arD: "مشاوي ضأن، مشاوي كباب، أضلاع وحارّات. إمكانية استبدال الحار بالفرغية +30₪",
      ruD: "Шашлык из баранины, кебаб, рёбрышки и острое. Можно заменить острое на куриную паргит +30₪" },
  ] },
  { cat: { en: "Entrecôte", ar: "أنتريكوت", ru: "Антрикот" }, items: [
    { en: "Entrecôte Steak, Grilled", ar: "ستيك أنتريكوت مشوي", ru: "Стейк антрикот гриль",
      enD: "(330 g). Served with fries and antipasti", arD: "(330 غرام). تقدم مع بطاطس ومقبلات", ruD: "(330 г). Подаётся с чипсами и антипасти" },
    { en: "Entrecôte Steak, Cream & Mushroom", ar: "ستيك أنتريكوت بالكريمة والفطر", ru: "Стейк антрикот в сливках с грибами",
      enD: "Served with potato", arD: "تقدم مع بطاطس", ruD: "Подаётся с картофелем" },
    { en: "Entrecôte Steak, Wine", ar: "ستيك أنتريكوت بالخمر", ru: "Стейк антрикот в вине",
      enD: "Served with rice", arD: "تقدم مع أرز", ruD: "Подаётся с рисом" },
    { en: "Entrecôte Steak, Spicy Mexican", ar: "ستيك أنتريكوت مكسيكي حار", ru: "Стейк антрикот острый мексиканский",
      enD: "Served with rice", arD: "تقدم مع أرز", ruD: "Подаётся с рисом" },
    { en: "Layalina Entrecôte", ar: "أنتريكوت ليالينا", ru: "Антрикот «Лиялина»",
      enD: "Served in cream-mushroom sauce with penne pasta and goose breast strips",
      arD: "تقدم بصلصة كريمة وفطر مع باستا بيني وشرائح صدر إوز",
      ruD: "Подаётся в сливочно-грибном соусе с пастой пенне и полосками утиной грудки" },
  ] },
  { cat: { en: "Fillet", ar: "فيليه", ru: "Филе" }, items: [
    { en: "Fillet, Grilled", ar: "فيليه مشوي", ru: "Филе гриль",
      enD: "(250 g). Served with fries and antipasti", arD: "(250 غرام). تقدم مع بطاطس ومقبلات", ruD: "(250 г). Подаётся с чипсами и антипасти" },
    { en: "Fillet, Cream & Mushroom", ar: "فيليه بالكريمة والفطر", ru: "Филе в сливках с грибами",
      enD: "Served with potato", arD: "تقدم مع بطاطس", ruD: "Подаётся с картофелем" },
    { en: "Fillet, Wine", ar: "فيليه بالخمر", ru: "Филе в вине",
      enD: "Served with rice", arD: "تقدم مع أرز", ruD: "Подаётся с рисом" },
    { en: "Layalina Fillet", ar: "فيليه ليالينا", ru: "Филе «Лиялина»",
      enD: "Served in cream-mushroom sauce with penne pasta and goose breast strips",
      arD: "تقدم بصلصة كريمة وفطر مع باستا بيني وشرائح صدر إوز",
      ruD: "Подаётся в сливочно-грибном соусе с пастой пенне и полосками утиной грудки" },
  ] },
  { cat: { en: "Chicken", ar: "دجاج", ru: "Курица" }, items: [
    { en: "Grilled Chicken Breast", ar: "صدر دجاج مشوي", ru: "Куриная грудка гриль",
      enD: "Served with fries and antipasti", arD: "تقدم مع بطاطس ومقبلات", ruD: "Подаётся с чипсами и антипасти" },
    { en: "Chicken Breast, Cream & Mushroom", ar: "صدر دجاج بالكريمة والفطر", ru: "Куриная грудка в сливках с грибами",
      enD: "Served with potato, add cream & mushrooms 8₪", arD: "تقدم مع بطاطس، إضافة كريمة وفطر 8₪", ruD: "Подаётся с картофелем, добавка сливок и грибов 8₪" },
    { en: "Chicken, Garlic & Lemon", ar: "دجاج بثوم وليمون", ru: "Курица в чесноке и лимоне",
      enD: "Served with rice", arD: "تقدم مع أرز", ruD: "Подаётся с рисом" },
    { en: "Chicken, Cream & Curry", ar: "دجاج بالكريمة والكاري", ru: "Курица в сливках карри",
      enD: "Served with rice", arD: "تقدم مع أرز", ruD: "Подаётся с рисом" },
    { en: "Chicken Pargith (Thigh)", ar: "فرغية (وَرَك)", ru: "Куриное бедро (паргит)",
      enD: "Served with fries and antipasti", arD: "تقدم مع بطاطس ومقبلات", ruD: "Подаётся с чипсами и антипасти" },
    { en: "Cordon Bleu", ar: "كوردون بلو", ru: "Кордон блю",
      enD: "In rosé sauce, served with potato", arD: "بصلصة روسية، تقدم مع بطاطس", ruD: "В соусе розе, подаётся с картофелем" },
    { en: "Schnitzel", ar: "شنشل", ru: "Шницель",
      enD: "Served with fries", arD: "تقدم مع بطاطس", ruD: "Подаётся с чипсами" },
  ] },
  { cat: { en: "Pastas", ar: "باستا", ru: "Паста" }, items: [
    { en: "Penne in Cream-Mushroom / Tomato / Rosé Sauce", ar: "بيني بصلصة فطر كريمة / طماطم / روسية", ru: "Пенне в сливочно-грибном / томатном / розе соусе",
      enD: "Add chicken strips 15₪, add cream 8₪", arD: "إضافة قطع دجاج 15₪، إضافة كريمة 8₪", ruD: "Добавка кусочков курицы 15₪, добавка сливок 8₪" },
    { en: "Ravioli, Cheese / Sweet Potato", ar: "رافيولي جبن / بطاطا حلوة", ru: "Равиоли с сыром / бататом" },
    { en: "Classic Bolognese Spaghetti", ar: "سباغيتي بولونيز كلاسيك", ru: "Классическая спагетти болоньезе" },
    { en: "Mediterranean Spaghetti (Special)", ar: "سباغيتي متوسطية (خاص)", ru: "Средиземноморская спагетти (специальная)",
      enD: "Served with a seafood mix in cream and herb sauce", arD: "تقدم مع خليط مأكولات بحرية بصلصة كريمة وأعشاب", ruD: "Подаётся с миксом морепродуктов в сливочном соусе с травами" },
  ] },
  { cat: { en: "Kids' Meals", ar: "وجبات الأطفال", ru: "Детские блюда" }, items: [
    { en: "Kids' Schnitzel / Penne / Pargith", ar: "شنشل أطفال / بيني / فرغية", ru: "Детский шницель / пенне / паргит" },
  ] },
  { cat: { en: "Fish & Seafood", ar: "أسماك ومأكولات بحرية", ru: "Рыба и морепродукты" }, items: [
    { en: "Grilled / Steamed Mussels in Garlic-Lemon Sauce", ar: "محار مشوي / مطهو بصلصة ثوم وليمون", ru: "Мидии гриль / в чесночно-лимонном соусе" },
    { en: "Salmon Steak, Garlic-Lemon / Pesto Cream", ar: "ستيك سلمون بثوم وليمون / كريمة بيستو", ru: "Стейк лосося в чесноке и лимоне / песто со сливками",
      enD: "Served with rice", arD: "تقدم مع أرز", ruD: "Подаётся с рисом" },
    { en: "Salmon & Shrimp Duet", ar: "دويتو سلمون وروبيان", ru: "Дуэт лосося и креветок",
      enD: "In orange-cream sauce, served with potato", arD: "بصلصة برتقال كريمية، تقدم مع بطاطس", ruD: "В апельсиново-сливочном соусе, подаётся с картофелем" },
    { en: "Seafood Platter for Two", ar: "طبق مأكولات بحرية لشخصين", ru: "Тарелка морепродуктов на двоих",
      enD: "Shrimp, calamari, mussels and calamari heads", arD: "روبيان، كالاماري، محار ورؤوس كالاماري", ruD: "Креветки, кальмары, мидии и головы кальмаров" },
    { en: "Grilled / Fried Shrimp", ar: "روبيان مشوي / مقلي", ru: "Креветки гриль / жареные",
      enD: "Garlic-lemon sauce", arD: "صلصة ثوم وليمون", ruD: "Чесночно-лимонный соус" },
    { en: "Pan-Fried Shrimp, Garlic-Lemon", ar: "روبيان مقلي بثوم وليمون", ru: "Креветки на сковороде в чесноке и лимоне",
      enD: "Served with rice", arD: "تقدم مع أرز", ruD: "Подаётся с рисом" },
    { en: "Fried Calamari", ar: "كالاماري مقلي", ru: "Жареные кальмары",
      enD: "Garlic-lemon sauce", arD: "صلصة ثوم وليمون", ruD: "Чесночно-лимонный соус" },
    { en: "Fried Calamari Heads", ar: "رؤوس كالاماري مقلية", ru: "Жареные головы кальмаров" },
    { en: "Grilled / Fried Sea Bream", ar: "دنيس مشوي / مقلي", ru: "Дорадо гриль / жареное" },
    { en: "Grilled / Fried Sea Bass", ar: "لبراك مشوي / مقلي", ru: "Сибас гриль / жареный" },
    { en: "Sea Bass / Sea Bream Fillet", ar: "فيليه لبراك / دنيس", ru: "Филе сибаса / дорады" },
  ] },
  { cat: { en: "Wok", ar: "أطباق الووك", ru: "Вок" }, items: [
    { en: "Noodle Wok", ar: "ووك نودلز", ru: "Лапша вок",
      enD: "Noodles, broccoli, bell peppers, mushrooms, cabbage, nuts and Thai sauces",
      arD: "نودلز، بروكلي، فلفل ملون، فطر، كرنب، مكسرات وصلصات تايلندية",
      ruD: "Лапша, брокколи, перец, грибы, капуста, орехи и тайские соусы" },
    { en: "Chinese Wok", ar: "ووك صيني", ru: "Китайский вок",
      enD: "Chicken strips, broccoli, bell peppers, mushrooms, cabbage, nuts and Thai sauces. Add noodles 6₪",
      arD: "قطع دجاج، بروكلي، فلفل ملون، فطر، كرنب، مكسرات وصلصات تايلندية. إضافة نودلز 6₪",
      ruD: "Кусочки курицы, брокколи, перец, грибы, капуста, орехи и тайские соусы. Добавка лапши 6₪" },
    { en: "Veal Wok", ar: "ووك عجل", ru: "Вок с телятиной",
      enD: "Veal strips, broccoli, bell peppers, mushrooms, cabbage, nuts and Thai sauces",
      arD: "قطع عجل، بروكلي، فلفل ملون، فطر، كرنب، مكسرات وصلصات تايلندية",
      ruD: "Кусочки телятины, брокколи, перец, грибы, капуста, орехи и тайские соусы" },
  ] },
  { cat: { en: "Sandwiches", ar: "سندويشات", ru: "Сэндвичи" }, items: [
    { en: "Layalina Burger (220 g)", ar: "برغر ليالينا (220 غرام)", ru: "Бургер «Лиялина» (220 г)",
      enD: "Lettuce, onion rings, tomatoes, pickles, thousand island. Add cheddar 10₪. Served with fries",
      arD: "خس، حلقات بصل، طماطم، مخلل، ثاوزند آيلاند. إضافة شيدر 10₪. تقدم مع بطاطس",
      ruD: "Салат, кольца лука, помидоры, маринованные огурцы, соус тысяча островов. Добавка чеддера 10₪. Подаётся с чипсами" },
  ] },
  { cat: { en: "Soft Drinks", ar: "مشروبات خفيفة", ru: "Безалкогольные напитки" }, items: [
    { en: "Coca-Cola Classic", ar: "كوكا كولا كلاسيك", ru: "Кока-Кола Классик" },
    { en: "Coca-Cola Zero", ar: "كوكا كولا زيرو", ru: "Кока-Кола Зеро" },
    { en: "Fanta", ar: "فانتا", ru: "Фанта" },
    { en: "Sprite / Zero", ar: "سبرايت / زيرو", ru: "Спрайт / Зеро" },
    { en: "Mineral Water", ar: "مياه معدنية", ru: "Минеральная вода" },
    { en: "Soda", ar: "صودا", ru: "Сода" },
    { en: "Tonic Water", ar: "تونيك", ru: "Тоник" },
    { en: "Grapefruit Prigat", ar: "غريب فروت بريغات", ru: "Грейпфрут «Пригат»" },
    { en: "Orange Prigat", ar: "برتقال بريغات", ru: "Апельсин «Пригат»" },
    { en: "Grapes Prigat", ar: "عنب بريغات", ru: "Виноград «Пригат»" },
    { en: "Strawberry-Banana", ar: "فراولة وموز", ru: "Клубника-банан" },
    { en: "Fuse Tea Peach", ar: "فيوز تي خوخ", ru: "Фьюз Ти Персик" },
    { en: "Malt Beer", ar: "بيرة مالت", ru: "Солодовое пиво" },
    { en: "Mint Lemonade", ar: "ليموناضة بالنعناع", ru: "Лимонад с мятой",
      enD: "Glass 20₪, jug 36₪", arD: "كأس 20₪، إبريق 36₪", ruD: "Стакан 20₪, кувшин 36₪" },
    { en: "Orange Juice", ar: "عصير برتقال", ru: "Апельсиновый сок",
      enD: "Glass 20₪, jug 36₪", arD: "كأس 20₪، إبريق 36₪", ruD: "Стакан 20₪, кувшин 36₪" },
  ] },
  { cat: { en: "Hookah", ar: "شيشة", ru: "Кальян" }, items: [
    { en: "Hookah", ar: "شيشة", ru: "Кальян" },
    { en: "Fresh Hookah", ar: "شيشة فريش", ru: "Фреш-кальян" },
  ] },
  { cat: { en: "Hot Drinks", ar: "مشروبات ساخنة", ru: "Горячие напитки" }, items: [
    { en: "Espresso Short / Long", ar: "إسبريسو قصير / طويل", ru: "Эспрессо короткий / длинный" },
    { en: "Espresso Macchiato", ar: "إسبريسو ماكياتو", ru: "Эспрессо макиато" },
    { en: "Double Espresso", ar: "إسبريسو مزدوج", ru: "Двойной эспрессо" },
    { en: "Double Espresso Macchiato", ar: "إسبريسو ماكياتو مزدوج", ru: "Двойное макиато" },
    { en: "Cappuccino", ar: "كابتشينو", ru: "Капучино" },
    { en: "Cappuccino with Whipped Cream", ar: "كابتشينو مع كريمة", ru: "Капучино со сливками" },
    { en: "Instant Coffee", ar: "نس كافيه", ru: "Нес-кафе" },
    { en: "Hot / Cold Cocoa", ar: "شوكو ساخن / بارد", ru: "Какао горячее / холодное" },
    { en: "Mint Tea", ar: "شاي نعناع", ru: "Мятный чай" },
    { en: "Layalina Tea", ar: "شاي ليالينا", ru: "Чай «Лиялина»" },
    { en: "Layalina Tea (Large)", ar: "شاي ليالينا (كبير)", ru: "Чай «Лиялина» (большой)" },
  ] },
  { cat: { en: "Homemade Desserts", ar: "حلويات منزلية", ru: "Домашние десерты" }, items: [
    { en: "Liali Beer", ar: "ليالي بيرة", ru: "Ляли бир" },
    { en: "Knafeh", ar: "كنافة", ru: "Кнафе" },
    { en: "Soufflé with Ice Cream & Whipped Cream", ar: "سوفليه مع آيس كريم وكريمة", ru: "Суфле с мороженым и сливками" },
    { en: "Crème Brûlée", ar: "كريم بروليه", ru: "Крем брюле" },
    { en: "Layalina Mascarpone", ar: "ماسكاربوني ليالينا", ru: "Маскарпоне «Лиялина»" },
    { en: "Vanilla Ice Cream Scoops with Whipped Cream", ar: "كرات آيس كريم فانيليا مع كريمة", ru: "Шарики ванильного мороженого со сливками" },
  ] },
  { cat: { en: "Cocktails", ar: "كوكتيلات", ru: "Коктейли" }, items: [
    { en: "Mojito", ar: "موهيتو", ru: "Мохито",
      enD: "Rum, lime, mint, brown sugar, topped with soda", arD: "روم، ليمون، نعناع، سكر بني، يعلو بالصودا", ruD: "Ром, лайм, мята, коричневый сахар, содовая" },
    { en: "Sex on the Beach", ar: "سكس أون ذا بيتش", ru: "Секс на пляже",
      enD: "Vodka, peach schnapps, orange, cranberry juice", arD: "فودكا، شنابس خوخ، برتقال، عصير توت بري", ruD: "Водка, персиковый шнапс, апельсин, клюквенный сок" },
    { en: "Frozen Strawberry Margarita", ar: "مارغريتا فراولة مجمدة", ru: "Замороженная маргарита с клубникой",
      enD: "Tequila, triple sec, strawberry liqueur", arD: "تكيليا، تريبل سك، ليكور فراولة", ruD: "Текила, трипл сек, клубничный ликёр" },
    { en: "Pink & Tonic", ar: "بينك أند تونيك", ru: "Пинк-энд-тоник",
      enD: "Pink Gordon's, berries, mint, topped with tonic", arD: "جوردونز بينك، توت، نعناع، يعلو بالتونيك", ruD: "Розовый Gordon's, ягоды, мята, тоник" },
    { en: "Shabbat Morning", ar: "صباح السبت", ru: "Утро субботы",
      enD: "Vodka, lemon juice, pineapple juice, florella, ginger ale", arD: "فودكا، عصير ليمون، عصير أناناس، فلورلا، جنجر إيل", ruD: "Водка, лимонный сок, ананасовый сок, флорелла, имбирный эль" },
    { en: "Tropi", ar: "تروبي", ru: "Тропи",
      enD: "Captain Morgan Spiced, Aperol, passion fruit, lemon juice", arD: "كابتن مورغان سبايسد، أبيرول، باشن فروت، عصير ليمون", ruD: "Captain Morgan Spiced, Aperol, маракуйя, лимонный сок" },
  ] },
];

const venue = await p.venue.findUnique({ where: { slug: "layalina" } });
if (!venue) throw new Error("Layalina venue not found");

const cats = await p.menuCategory.findMany({
  where: { venueId: venue.id },
  orderBy: { sortOrder: "asc" },
  include: { items: { orderBy: { sortOrder: "asc" } } },
});

if (cats.length !== T.length) {
  throw new Error(`Category count mismatch: db=${cats.length} script=${T.length} (re-run the import first)`);
}

const LOCALES = ["en", "ar", "ru"];
let catCount = 0, itemCount = 0, descCount = 0;

for (let ci = 0; ci < T.length; ci++) {
  const cat = cats[ci];
  const t = T[ci];
  if (cat.items.length !== t.items.length) {
    throw new Error(`Item count mismatch in category ${ci}: db=${cat.items.length} script=${t.items.length}`);
  }
  for (const loc of LOCALES) {
    await p.menuCategoryTranslation.upsert({
      where: { categoryId_locale: { categoryId: cat.id, locale: loc } },
      update: { name: t.cat[loc] },
      create: { categoryId: cat.id, locale: loc, name: t.cat[loc] },
    });
  }
  catCount++;
  for (let ii = 0; ii < t.items.length; ii++) {
    const item = cat.items[ii];
    const it = t.items[ii];
    for (const loc of LOCALES) {
      const name = it[loc];
      const description = it[loc === "en" ? "enD" : loc === "ar" ? "arD" : "ruD"] ?? null;
      await p.menuItemTranslation.upsert({
        where: { itemId_locale: { itemId: item.id, locale: loc } },
        update: { name, description },
        create: { itemId: item.id, locale: loc, name, description },
      });
      if (description) descCount++;
    }
    itemCount++;
  }
}

console.log(`Layalina translations written: ${catCount} categories, ${itemCount} items (${descCount} descriptions) in en/ar/ru`);
await p.$disconnect();
