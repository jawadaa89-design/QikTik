import { locales, localeNames, isRtl, type Locale } from "@/i18n/config";

export { locales, localeNames, isRtl, type Locale };

export const STAFF_LOCALE_KEY = "qiktik-staff-locale";

export type WaiterMessages = {
  title: string;
  floor: string;
  language: string;
  sections: Record<"INSIDE" | "OUTSIDE" | "TERRACE" | "ALL", string>;
  legendTitle: string;
  legendFree: string;
  legendActive: string;
  legendReady: string;
  legendCall: string;
  legendBill: string;
  table: string;
  billTag: string;
  tabUnpaid: string;
  paid: string;
  printBill: string;
  addOrder: string;
  payCash: string;
  payCard: string;
  closeTable: string;
  confirmCloseTitle: string;
  confirmCloseBody: string;
  confirmCloseUnpaid: string;
  confirmCloseYes: string;
  confirmCloseNo: string;
  partySize: string;
  partySizeHint: string;
  partySizeAlert: string;
  partySizeRequired: string;
  partySizeSave: string;
  partySizeSaved: string;
  pickupName: string;
  pickupNameHint: string;
  pickupNamePlaceholder: string;
  pickupNameSave: string;
  pickupNameSaved: string;
  legendParty: string;
  takeaway: string;
  noSession: string;
  startSession: string;
  orderLabel: string;
  served: string;
  back: string;
  cashPayment: string;
  due: string;
  amountReceived: string;
  tip: string;
  guestTip: string;
  guestTipHint: string;
  askTipHint: string;
  totalWithTip: string;
  tipPercent: string;
  tipFixed: string;
  tipPercentPlaceholder: string;
  tipAmountPlaceholder: string;
  tipNone: string;
  change: string;
  confirmCash: string;
  cardPayment: string;
  cardHint: string;
  cardRef: string;
  confirmCard: string;
  kitchenNote: string;
  sendKitchen: string;
  menuSearch: string;
  menuAll: string;
  itemFree: string;
  itemCustomPrice: string;
  adminPasswordTitle: string;
  adminPasswordHint: string;
  adminPassword: string;
  adminPasswordWrong: string;
  confirmWithPassword: string;
  toastPrinted: string;
  toastPrintedEdge: string;
  toastPrintFail: string;
  toastCash: string;
  toastCard: string;
  toastClosed: string;
  toastOrderSent: string;
  billHistory: string;
  noBillHistory: string;
  closedAt: string;
  tipTotal: string;
  methodCash: string;
  methodCard: string;
  viewBill: string;
  resetPassword: string;
  resetPasswordHint: string;
  toastPasswordReset: string;
  linkPickup: string;
  pickupCallWaiterBadge: string;
  pickupCallWaiterTitle: string;
  pickupCallWaiterName: string;
  pickupCallWaiterOrderRef: string;
  pickupCallWaiterComment: string;
  pickupCallWaiterDismiss: string;
  pickupAskBillBadge: string;
  pickupAskBillTitle: string;
  featureDisabledTitle: string;
  featureDisabledBody: string;
};

const en: WaiterMessages = {
  title: "Waiter",
  floor: "My Restaurant · Floor",
  language: "Language",
  sections: {
    INSIDE: "Inside",
    OUTSIDE: "Outside",
    TERRACE: "Terrace",
    ALL: "All",
  },
  legendTitle: "Table status",
  legendFree: "Free — empty table",
  legendActive: "Active — guests ordering",
  legendReady: "Ready — food to serve",
  legendCall: "Call — waiter requested",
  legendBill: "Bill — check requested",
  legendParty: "Guests? — count missing",
  table: "Table",
  billTag: "BILL",
  tabUnpaid: "Tab unpaid",
  paid: "Paid",
  printBill: "Print bill",
  addOrder: "Add order",
  payCash: "Pay cash",
  payCard: "Pay card",
  closeTable: "Close table",
  confirmCloseTitle: "Close this table?",
  confirmCloseBody: "This ends the guest visit. Make sure the bill is settled.",
  confirmCloseUnpaid: "There is still an unpaid balance of {amount}.",
  confirmCloseYes: "Yes, close table",
  confirmCloseNo: "Cancel",
  partySize: "Guests at table",
  partySizeHint: "Enter how many people are seated.",
  partySizeAlert: "Set guest count",
  partySizeRequired: "Set the number of guests before closing or taking final payment.",
  partySizeSave: "Save guest count",
  partySizeSaved: "Guest count saved",
  pickupName: "Pickup name",
  pickupNameHint: "Register the guest name for ready-to-pick-up alerts.",
  pickupNamePlaceholder: "Guest name",
  pickupNameSave: "Save name",
  pickupNameSaved: "Pickup name saved",
  takeaway: "Takeaway",
  noSession: "No open session",
  startSession: "Add order (start session)",
  orderLabel: "Order",
  served: "Served",
  back: "Back",
  cashPayment: "Cash payment",
  due: "Due",
  amountReceived: "Amount received",
  tip: "Tip (optional)",
  guestTip: "Guest tip",
  guestTipHint: "Guest already chose this tip — adjust if needed",
  askTipHint: "Ask the guest for a tip, then enter it here",
  totalWithTip: "Total",
  tipPercent: "Percentage",
  tipFixed: "Amount ₪",
  tipPercentPlaceholder: "e.g. 10",
  tipAmountPlaceholder: "0.00",
  tipNone: "No tip",
  change: "Change",
  confirmCash: "Confirm cash & close",
  cardPayment: "Card payment",
  cardHint: "Charge on the terminal, then confirm.",
  cardRef: "Terminal ref / last 4 (optional)",
  confirmCard: "Confirm card paid & close",
  kitchenNote: "Kitchen note for this order (optional)",
  sendKitchen: "Send to kitchen",
  menuSearch: "Search menu…",
  menuAll: "All",
  itemFree: "Free",
  itemCustomPrice: "Custom price",
  adminPasswordTitle: "Admin approval",
  adminPasswordHint: "Free or custom-price items need the admin password.",
  adminPassword: "Admin password",
  adminPasswordWrong: "Wrong admin password",
  confirmWithPassword: "Confirm & send",
  toastPrinted: "Bill ready to print",
  toastPrintedEdge: "Bill sent to printer",
  toastPrintFail: "Could not print bill",
  toastCash: "Paid by cash — table closed",
  toastCard: "Paid by card — table closed",
  toastClosed: "Table closed",
  toastOrderSent: "Order sent to kitchen",
  billHistory: "Bill history",
  noBillHistory: "No past bills for this table",
  closedAt: "Closed",
  tipTotal: "Tips",
  methodCash: "Cash",
  methodCard: "Card",
  viewBill: "View",
  resetPassword: "Reset guest password",
  resetPasswordHint: "Guest can refresh and set a new password. Orders stay open.",
  toastPasswordReset: "Password cleared — guest can set a new one",
  linkPickup: "Pickup queue",
  pickupCallWaiterBadge: "Pickup guest needs help",
  pickupCallWaiterTitle: "Call a waiter",
  pickupCallWaiterName: "Guest",
  pickupCallWaiterOrderRef: "Order / table",
  pickupCallWaiterComment: "Comment",
  pickupCallWaiterDismiss: "Got it",
  pickupAskBillBadge: "Guest asked for the bill",
  pickupAskBillTitle: "Ask for the bill",
  featureDisabledTitle: "Ordering not in your package",
  featureDisabledBody:
    "Table ordering is turned off. Request it under Admin → Package (email QikTik).",
};

const ar: WaiterMessages = {
  title: "النادل",
  floor: "مطعمي · الصالة",
  language: "اللغة",
  sections: {
    INSIDE: "داخلي",
    OUTSIDE: "خارجي",
    TERRACE: "تراس",
    ALL: "الكل",
  },
  legendTitle: "حالة الطاولة",
  legendFree: "فارغة",
  legendActive: "نشطة — يطلبون",
  legendReady: "جاهز — للتقديم",
  legendCall: "نداء — طلب نادل",
  legendBill: "فاتورة — طلب الحساب",
  legendParty: "الضيوف؟ — العدد ناقص",
  table: "طاولة",
  billTag: "فاتورة",
  tabUnpaid: "المتبقي",
  paid: "مدفوع",
  printBill: "طباعة الفاتورة",
  addOrder: "إضافة طلب",
  payCash: "دفع نقدي",
  payCard: "دفع بالبطاقة",
  closeTable: "إغلاق الطاولة",
  confirmCloseTitle: "إغلاق هذه الطاولة؟",
  confirmCloseBody: "سينتهي جلوس الضيف. تأكد أن الفاتورة مُسدّدة.",
  confirmCloseUnpaid: "ما زال هناك مبلغ غير مدفوع: {amount}.",
  confirmCloseYes: "نعم، أغلق الطاولة",
  confirmCloseNo: "إلغاء",
  partySize: "عدد الضيوف",
  partySizeHint: "أدخل عدد الأشخاص على الطاولة.",
  partySizeAlert: "حدد عدد الضيوف",
  partySizeRequired: "يجب تحديد عدد الضيوف قبل الإغلاق أو الدفع النهائي.",
  partySizeSave: "حفظ عدد الضيوف",
  partySizeSaved: "تم حفظ عدد الضيوف",
  pickupName: "اسم الاستلام",
  pickupNameHint: "سجّل اسم الضيف لإشعارات جاهزية الطلب.",
  pickupNamePlaceholder: "اسم الضيف",
  pickupNameSave: "حفظ الاسم",
  pickupNameSaved: "تم حفظ اسم الاستلام",
  takeaway: "سفري",
  noSession: "لا توجد جلسة مفتوحة",
  startSession: "إضافة طلب (بدء جلسة)",
  orderLabel: "طلب",
  served: "تم التقديم",
  back: "رجوع",
  cashPayment: "دفع نقدي",
  due: "المستحق",
  amountReceived: "المبلغ المستلم",
  tip: "بقشيش (اختياري)",
  guestTip: "بقشيش الضيف",
  guestTipHint: "الضيف اختار هذا البقشيش — يمكن تعديله",
  askTipHint: "اسأل الضيف عن البقشيش ثم أدخله هنا",
  totalWithTip: "الإجمالي",
  tipPercent: "نسبة مئوية",
  tipFixed: "مبلغ ₪",
  tipPercentPlaceholder: "مثال: 10",
  tipAmountPlaceholder: "0.00",
  tipNone: "بدون بقشيش",
  change: "الباقي",
  confirmCash: "تأكيد النقدي وإغلاق",
  cardPayment: "دفع بالبطاقة",
  cardHint: "اشحن على الجهاز ثم أكّد.",
  cardRef: "مرجع الجهاز / آخر 4 (اختياري)",
  confirmCard: "تأكيد الدفع بالبطاقة وإغلاق",
  kitchenNote: "ملاحظة للمطبخ (اختياري)",
  sendKitchen: "إرسال للمطبخ",
  menuSearch: "ابحث في القائمة…",
  menuAll: "الكل",
  itemFree: "مجاني",
  itemCustomPrice: "سعر مخصص",
  adminPasswordTitle: "موافقة المدير",
  adminPasswordHint: "الأصناف المجانية أو ذات السعر المخصص تحتاج كلمة مرور المدير.",
  adminPassword: "كلمة مرور المدير",
  adminPasswordWrong: "كلمة مرور المدير غير صحيحة",
  confirmWithPassword: "تأكيد وإرسال",
  toastPrinted: "الفاتورة جاهزة للطباعة",
  toastPrintedEdge: "تم إرسال الفاتورة للطابعة",
  toastPrintFail: "تعذّرت طباعة الفاتورة",
  toastCash: "تم الدفع نقداً — أُغلقت الطاولة",
  toastCard: "تم الدفع بالبطاقة — أُغلقت الطاولة",
  toastClosed: "أُغلقت الطاولة",
  toastOrderSent: "أُرسل الطلب للمطبخ",
  billHistory: "سجل الفواتير",
  noBillHistory: "لا توجد فواتير سابقة لهذه الطاولة",
  closedAt: "أُغلقت",
  tipTotal: "بقشيش",
  methodCash: "نقدي",
  methodCard: "بطاقة",
  viewBill: "عرض",
  resetPassword: "إعادة تعيين كلمة مرور الضيف",
  resetPasswordHint: "يمكن للضيف التحديث واختيار كلمة مرور جديدة. الطلبات تبقى.",
  toastPasswordReset: "تم مسح كلمة المرور — يمكن للضيف تعيين واحدة جديدة",
  linkPickup: "طابور الاستلام",
  pickupCallWaiterBadge: "ضيف الاستلام يحتاج مساعدة",
  pickupCallWaiterTitle: "استدعاء نادل",
  pickupCallWaiterName: "الضيف",
  pickupCallWaiterOrderRef: "طلب / طاولة",
  pickupCallWaiterComment: "ملاحظة",
  pickupCallWaiterDismiss: "تم",
  pickupAskBillBadge: "الضيف طلب الفاتورة",
  pickupAskBillTitle: "طلب الفاتورة",
  featureDisabledTitle: "الطلب غير مفعّل في باقتك",
  featureDisabledBody: "طلب الطاولات متوقف. فعّله من الإدارة ← الباقة.",
};

const he: WaiterMessages = {
  title: "מלצר",
  floor: "המסעדה שלי · רצפה",
  language: "שפה",
  sections: {
    INSIDE: "פנים",
    OUTSIDE: "חוץ",
    TERRACE: "מרפסת",
    ALL: "הכל",
  },
  legendTitle: "סטטוס שולחן",
  legendFree: "פנוי",
  legendActive: "פעיל — מזמינים",
  legendReady: "מוכן — להגשה",
  legendCall: "קריאה — מלצר",
  legendBill: "חשבון — התבקש",
  legendParty: "אורחים? — חסר מספר",
  table: "שולחן",
  billTag: "חשבון",
  tabUnpaid: "יתרה לתשלום",
  paid: "שולם",
  printBill: "הדפס חשבון",
  addOrder: "הוסף הזמנה",
  payCash: "תשלום מזומן",
  payCard: "תשלום בכרטיס",
  closeTable: "סגור שולחן",
  confirmCloseTitle: "לסגור את השולחן?",
  confirmCloseBody: "הביקור של האורח יסתיים. ודאו שהחשבון שולם.",
  confirmCloseUnpaid: "עדיין יש יתרה לתשלום של {amount}.",
  confirmCloseYes: "כן, סגור שולחן",
  confirmCloseNo: "ביטול",
  partySize: "מספר אורחים",
  partySizeHint: "הזינו כמה אנשים יושבים בשולחן.",
  partySizeAlert: "הגדירו מספר אורחים",
  partySizeRequired: "יש להגדיר את מספר האורחים לפני סגירה או תשלום סופי.",
  partySizeSave: "שמירת מספר אורחים",
  partySizeSaved: "מספר האורחים נשמר",
  pickupName: "שם לאיסוף",
  pickupNameHint: "רשמו את שם האורח להתראות מוכן לאיסוף.",
  pickupNamePlaceholder: "שם האורח",
  pickupNameSave: "שמירת שם",
  pickupNameSaved: "שם האיסוף נשמר",
  takeaway: "לקחת",
  noSession: "אין הפעלה פתוחה",
  startSession: "הוסף הזמנה (התחל הפעלה)",
  orderLabel: "הזמנה",
  served: "הוגש",
  back: "חזרה",
  cashPayment: "תשלום מזומן",
  due: "לתשלום",
  amountReceived: "סכום שהתקבל",
  tip: "טיפ (אופציונלי)",
  guestTip: "טיפ האורח",
  guestTipHint: "האורח בחר טיפ זה — ניתן לעדכן",
  askTipHint: "שאלו את האורח על טיפ והזינו כאן",
  totalWithTip: "סה״כ",
  tipPercent: "אחוז",
  tipFixed: "סכום ₪",
  tipPercentPlaceholder: "לדוגמה 10",
  tipAmountPlaceholder: "0.00",
  tipNone: "בלי טיפ",
  change: "עודף",
  confirmCash: "אשר מזומן וסגור",
  cardPayment: "תשלום בכרטיס",
  cardHint: "חייב במסוף ואז אשר.",
  cardRef: "אסמכתא / 4 ספרות (אופציונלי)",
  confirmCard: "אשר כרטיס וסגור",
  kitchenNote: "הערה למטבח (אופציונלי)",
  sendKitchen: "שלח למטבח",
  menuSearch: "חיפוש בתפריט…",
  menuAll: "הכל",
  itemFree: "חינם",
  itemCustomPrice: "מחיר מותאם",
  adminPasswordTitle: "אישור מנהל",
  adminPasswordHint: "פריטים חינם או במחיר מותאם דורשים סיסמת מנהל.",
  adminPassword: "סיסמת מנהל",
  adminPasswordWrong: "סיסמת מנהל שגויה",
  confirmWithPassword: "אשר ושלח",
  toastPrinted: "החשבון מוכן להדפסה",
  toastPrintedEdge: "החשבון נשלח למדפסת",
  toastPrintFail: "לא ניתן להדפיס",
  toastCash: "שולם במזומן — השולחן נסגר",
  toastCard: "שולם בכרטיס — השולחן נסגר",
  toastClosed: "השולחן נסגר",
  toastOrderSent: "ההזמנה נשלחה למטבח",
  billHistory: "היסטוריית חשבונות",
  noBillHistory: "אין חשבונות קודמים לשולחן זה",
  closedAt: "נסגר",
  tipTotal: "טיפים",
  methodCash: "מזומן",
  methodCard: "כרטיס",
  viewBill: "הצג",
  resetPassword: "איפוס סיסמת אורח",
  resetPasswordHint: "האורח יכול לרענן ולבחור סיסמה חדשה. ההזמנות נשארות.",
  toastPasswordReset: "הסיסמה אופסה — האורח יכול לבחור חדשה",
  linkPickup: "תור איסוף",
  pickupCallWaiterBadge: "אורח איסוף צריך עזרה",
  pickupCallWaiterTitle: "קריאה למלצר",
  pickupCallWaiterName: "אורח",
  pickupCallWaiterOrderRef: "הזמנה / שולחן",
  pickupCallWaiterComment: "הערה",
  pickupCallWaiterDismiss: "הבנתי",
  pickupAskBillBadge: "האורח ביקש חשבון",
  pickupAskBillTitle: "בקשת חשבון",
  featureDisabledTitle: "הזמנות אינן כלולות בחבילה",
  featureDisabledBody: "הזמנות שולחן כבויות. הפעילו תחת ניהול ← חבילה.",
};

const ru: WaiterMessages = {
  title: "Официант",
  floor: "Мой ресторан · Зал",
  language: "Язык",
  sections: {
    INSIDE: "Внутри",
    OUTSIDE: "Снаружи",
    TERRACE: "Терраса",
    ALL: "Все",
  },
  legendTitle: "Статус стола",
  legendFree: "Свободен",
  legendActive: "Активен — заказ",
  legendReady: "Готово — подать",
  legendCall: "Вызов — официант",
  legendBill: "Счёт — запрошен",
  legendParty: "Гости? — нет числа",
  table: "Стол",
  billTag: "СЧЁТ",
  tabUnpaid: "К оплате",
  paid: "Оплачено",
  printBill: "Печать счёта",
  addOrder: "Добавить заказ",
  payCash: "Наличные",
  payCard: "Карта",
  closeTable: "Закрыть стол",
  confirmCloseTitle: "Закрыть этот стол?",
  confirmCloseBody: "Визит гостя завершится. Убедитесь, что счёт оплачен.",
  confirmCloseUnpaid: "Есть неоплаченный остаток {amount}.",
  confirmCloseYes: "Да, закрыть стол",
  confirmCloseNo: "Отмена",
  partySize: "Гостей за столом",
  partySizeHint: "Укажите, сколько человек сидит.",
  partySizeAlert: "Укажите число гостей",
  partySizeRequired: "Укажите число гостей перед закрытием или финальной оплатой.",
  partySizeSave: "Сохранить число гостей",
  partySizeSaved: "Число гостей сохранено",
  pickupName: "Имя для выдачи",
  pickupNameHint: "Зарегистрируйте имя гостя для уведомлений «готово к выдаче».",
  pickupNamePlaceholder: "Имя гостя",
  pickupNameSave: "Сохранить имя",
  pickupNameSaved: "Имя для выдачи сохранено",
  takeaway: "С собой",
  noSession: "Нет открытой сессии",
  startSession: "Добавить заказ (начать)",
  orderLabel: "Заказ",
  served: "Подано",
  back: "Назад",
  cashPayment: "Оплата наличными",
  due: "К оплате",
  amountReceived: "Получено",
  tip: "Чаевые (необяз.)",
  guestTip: "Чаевые гостя",
  guestTipHint: "Гость уже указал чаевые — можно изменить",
  askTipHint: "Спросите гостя о чаевых и введите здесь",
  totalWithTip: "Итого",
  tipPercent: "Процент",
  tipFixed: "Сумма ₪",
  tipPercentPlaceholder: "напр. 10",
  tipAmountPlaceholder: "0.00",
  tipNone: "Без чаевых",
  change: "Сдача",
  confirmCash: "Подтвердить наличные и закрыть",
  cardPayment: "Оплата картой",
  cardHint: "Проведите на терминале, затем подтвердите.",
  cardRef: "Ссылка / последние 4 (необяз.)",
  confirmCard: "Подтвердить карту и закрыть",
  kitchenNote: "Заметка на кухню (необяз.)",
  sendKitchen: "Отправить на кухню",
  menuSearch: "Поиск в меню…",
  menuAll: "Все",
  itemFree: "Бесплатно",
  itemCustomPrice: "Своя цена",
  adminPasswordTitle: "Подтверждение админа",
  adminPasswordHint: "Бесплатные позиции или своя цена требуют пароль администратора.",
  adminPassword: "Пароль администратора",
  adminPasswordWrong: "Неверный пароль администратора",
  confirmWithPassword: "Подтвердить и отправить",
  toastPrinted: "Счёт готов к печати",
  toastPrintedEdge: "Счёт отправлен на принтер",
  toastPrintFail: "Не удалось напечатать",
  toastCash: "Оплачено наличными — стол закрыт",
  toastCard: "Оплачено картой — стол закрыт",
  toastClosed: "Стол закрыт",
  toastOrderSent: "Заказ отправлен на кухню",
  billHistory: "История счетов",
  noBillHistory: "Нет прошлых счетов для этого стола",
  closedAt: "Закрыт",
  tipTotal: "Чаевые",
  methodCash: "Наличные",
  methodCard: "Карта",
  viewBill: "Открыть",
  resetPassword: "Сбросить пароль гостя",
  resetPasswordHint: "Гость может обновить страницу и задать новый пароль. Заказы сохраняются.",
  toastPasswordReset: "Пароль сброшен — гость может задать новый",
  linkPickup: "Очередь самовывоза",
  pickupCallWaiterBadge: "Гостю самовывоза нужна помощь",
  pickupCallWaiterTitle: "Вызов официанта",
  pickupCallWaiterName: "Гость",
  pickupCallWaiterOrderRef: "Заказ / стол",
  pickupCallWaiterComment: "Комментарий",
  pickupCallWaiterDismiss: "Понятно",
  pickupAskBillBadge: "Гость попросил счёт",
  pickupAskBillTitle: "Запрос счёта",
  featureDisabledTitle: "Заказы не входят в пакет",
  featureDisabledBody: "Заказы со стола выключены. Включите в Админ → Пакет.",
};

export const waiterMessages: Record<Locale, WaiterMessages> = { en, ar, he, ru };

export type KitchenMessages = {
  title: string;
  floor: string;
  language: string;
  loading: string;
  empty: string;
  tapNext: string;
  done: string;
  dragHint: string;
  takeaway: string;
  groupSimilar: string;
  tables: string;
  linkPickup: string;
  stations: Record<"MAIN_KITCHEN" | "MEAT_KITCHEN" | "BAR" | "ALL", string>;
  columns: Record<"RECEIVED" | "PREPARING" | "READY", string>;
  featureDisabledTitle: string;
  featureDisabledBody: string;
};

const kitchenEn: KitchenMessages = {
  title: "Kitchen Display System",
  floor: "My Restaurant · Kitchen Display System",
  language: "Language",
  loading: "Loading…",
  empty: "Empty",
  tapNext: "Tap →",
  done: "served / clear",
  dragHint: "Drag cards between columns · tap to advance",
  takeaway: "TAKEAWAY",
  groupSimilar: "Group similar items",
  tables: "Tables",
  linkPickup: "Pickup queue",
  stations: {
    MAIN_KITCHEN: "Main kitchen",
    MEAT_KITCHEN: "Meat kitchen",
    BAR: "Bar",
    ALL: "All stations",
  },
  columns: {
    RECEIVED: "New",
    PREPARING: "Preparing",
    READY: "Ready",
  },
  featureDisabledTitle: "Ordering not in your package",
  featureDisabledBody:
    "Kitchen display needs table ordering. Request it under Admin → Package (email QikTik).",
};

const kitchenAr: KitchenMessages = {
  title: "نظام عرض المطبخ",
  floor: "مطعمي · نظام عرض المطبخ",
  language: "اللغة",
  loading: "جاري التحميل…",
  empty: "فارغ",
  tapNext: "اضغط ←",
  done: "تقديم / إزالة",
  dragHint: "اسحب البطاقات بين الأعمدة · اضغط للتقدّم",
  takeaway: "سفري",
  groupSimilar: "تجميع الأصناف المتشابهة",
  tables: "طاولات",
  linkPickup: "طابور الاستلام",
  stations: {
    MAIN_KITCHEN: "المطبخ الرئيسي",
    MEAT_KITCHEN: "مطبخ اللحوم",
    BAR: "البار",
    ALL: "كل المحطات",
  },
  columns: {
    RECEIVED: "جديد",
    PREPARING: "قيد التحضير",
    READY: "جاهز",
  },
  featureDisabledTitle: "الطلب غير مفعّل في باقتك",
  featureDisabledBody: "شاشة المطبخ تحتاج طلب الطاولات. فعّله من الإدارة ← الباقة.",
};

const kitchenHe: KitchenMessages = {
  title: "מערכת תצוגת מטבח",
  floor: "המסעדה שלי · מערכת תצוגת מטבח",
  language: "שפה",
  loading: "טוען…",
  empty: "ריק",
  tapNext: "הקש ←",
  done: "הוגש / נקה",
  dragHint: "גררו כרטיסים בין העמודות · הקשה להתקדמות",
  takeaway: "לקחת",
  groupSimilar: "קיבוץ פריטים דומים",
  tables: "שולחנות",
  linkPickup: "תור איסוף",
  stations: {
    MAIN_KITCHEN: "מטבח ראשי",
    MEAT_KITCHEN: "מטבח בשר",
    BAR: "בר",
    ALL: "כל התחנות",
  },
  columns: {
    RECEIVED: "חדש",
    PREPARING: "בהכנה",
    READY: "מוכן",
  },
  featureDisabledTitle: "הזמנות אינן כלולות בחבילה",
  featureDisabledBody: "תצוגת מטבח דורשת הזמנות שולחן. הפעילו תחת ניהול ← חבילה.",
};

const kitchenRu: KitchenMessages = {
  title: "Кухонный дисплей",
  floor: "Мой ресторан · Кухонный дисплей",
  language: "Язык",
  loading: "Загрузка…",
  empty: "Пусто",
  tapNext: "Нажми →",
  done: "подано / убрать",
  dragHint: "Перетаскивайте карточки между колонками · нажатие — дальше",
  takeaway: "С СОБОЙ",
  groupSimilar: "Группировать похожие",
  tables: "Столы",
  linkPickup: "Очередь самовывоза",
  stations: {
    MAIN_KITCHEN: "Основная кухня",
    MEAT_KITCHEN: "Мясная кухня",
    BAR: "Бар",
    ALL: "Все станции",
  },
  columns: {
    RECEIVED: "Новые",
    PREPARING: "Готовится",
    READY: "Готово",
  },
  featureDisabledTitle: "Заказы не входят в пакет",
  featureDisabledBody: "Кухонный дисплей нужен для заказов со стола. Включите в Админ → Пакет.",
};

export const kitchenMessages: Record<Locale, KitchenMessages> = {
  en: kitchenEn,
  ar: kitchenAr,
  he: kitchenHe,
  ru: kitchenRu,
};

export type AdminMessages = {
  title: string;
  language: string;
  navDashboard: string;
  navMenu: string;
  navTables: string;
  navLinks: string;
  navPackage: string;
  navBranding: string;
  brandingTitle: string;
  brandingHint: string;
  brandingTagline: string;
  brandingTaglineHint: string;
  brandingTaglinePlaceholder: string;
  brandingLogo: string;
  brandingHero: string;
  brandingHeroHint: string;
  brandingHeroClear: string;
  brandingHeroUploadError: string;
  brandingHomeSplit: string;
  brandingHomeSplitHint: string;
  brandingHomeSplitUpper: string;
  brandingHomeSplitLower: string;
  brandingAccent: string;
  brandingBackground: string;
  brandingLowerBackground: string;
  brandingLowerBackgroundHint: string;
  brandingLowerPhoto: string;
  brandingLowerPhotoHint: string;
  brandingLowerPhotoUploadError: string;
  brandingSurface: string;
  brandingText: string;
  brandingGuestLinks: string;
  brandingGuestLinksHint: string;
  brandingBillEstimate: string;
  brandingBillEstimateHint: string;
  brandingOpenPositions: string;
  brandingOpenPositionsHint: string;
  brandingOpenPositionsPhoto: string;
  brandingOpenPositionsPhotoHint: string;
  brandingOpenPositionsUploadError: string;
  brandingPhone: string;
  brandingPhonePlaceholder: string;
  brandingWorkingHours: string;
  brandingWorkingHoursHint: string;
  brandingDaySunday: string;
  brandingDayMonday: string;
  brandingDayTuesday: string;
  brandingDayWednesday: string;
  brandingDayThursday: string;
  brandingDayFriday: string;
  brandingDaySaturday: string;
  brandingHoursFrom: string;
  brandingHoursTo: string;
  brandingWaze: string;
  brandingWazePlaceholder: string;
  brandingInstagram: string;
  brandingInstagramPlaceholder: string;
  brandingFacebook: string;
  brandingFacebookPlaceholder: string;
  brandingTiktok: string;
  brandingTiktokPlaceholder: string;
  brandingGoogle: string;
  brandingGooglePlaceholder: string;
  brandingMembersClub: string;
  brandingMembersClubPlaceholder: string;
  brandingWifiSsid: string;
  brandingWifiSsidPlaceholder: string;
  brandingWifiPassword: string;
  brandingWifiPasswordPlaceholder: string;
  brandingWifiHint: string;
  brandingWifiAreasHint: string;
  brandingWifiArea: string;
  brandingWifiAreaPlaceholder: string;
  brandingWifiAddArea: string;
  brandingWifiAddNetwork: string;
  brandingWifiRemoveArea: string;
  brandingWifiRemoveNetwork: string;
  brandingGeofence: string;
  brandingGeofenceHint: string;
  brandingLatitude: string;
  brandingLongitude: string;
  brandingRadius: string;
  brandingWifiIps: string;
  brandingWifiIpsPlaceholder: string;
  brandingWifiIpsHint: string;
  brandingGoogleRating: string;
  brandingGooglePlaceId: string;
  brandingGooglePlaceIdPlaceholder: string;
  brandingGoogleRatingValue: string;
  brandingGoogleReviewCount: string;
  brandingGoogleFetch: string;
  brandingGoogleFetching: string;
  brandingGoogleFetched: string;
  brandingGoogleFetchError: string;
  brandingGoogleHint: string;
  brandingSave: string;
  brandingSaved: string;
  brandingSaveError: string;
  brandingUploadError: string;
  brandingPreview: string;
  linkKitchen: string;
  linkWaiter: string;
  linkPickup: string;
  linkAlerts: string;
  linkAlertsPickup: string;
  venueFallback: string;
  revenueToday: string;
  ordersToday: string;
  openTables: string;
  avgCheck: string;
  menuItemsLive: string;
  menuVisitorsToday: string;
  menuVisitorsWeekTitle: string;
  menuVisitorsWeekHint: string;
  menuVisitorsWeekTotal: string;
  menuVisitorsWeekUnique: string;
  menuVisitorsWeekToday: string;
  menuVisitorsWeekAverage: string;
  menuVisitorsWeekPeak: string;
  menuVisitorsWeekPeakNone: string;
  pickupWaiting: string;
  pickupReady: string;
  liveFeed: string;
  pickupFeed: string;
  noOrders: string;
  noPickupTickets: string;
  menuOnlyDashHint: string;
  manageMenuCta: string;
  openPackageCta: string;
  menuTitle: string;
  editLocale: string;
  nameLabel: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  priceLabel: string;
  availableOnMenu: string;
  imageLabel: string;
  imageHint: string;
  imageChoose: string;
  imageRemove: string;
  imageUploading: string;
  save: string;
  cancel: string;
  on: string;
  off: string;
  edit: string;
  hideItem: string;
  showItem: string;
  hideAll: string;
  showAll: string;
  hiddenBadge: string;
  addCategory: string;
  addCategoryTitle: string;
  createCategory: string;
  categoryNamePlaceholder: string;
  categoryLabel: string;
  editCategory: string;
  moveCategoryUp: string;
  moveCategoryDown: string;
  translateCategory: string;
  addSubcategory: string;
  addSubcategoryTitle: string;
  deleteCategory: string;
  deleteCategoryConfirm: string;
  deleteCategoryBlocked: string;
  subcategoryBadge: string;
  addItem: string;
  addItemTitle: string;
  createItem: string;
  routeLabel: string;
  routes: Record<"MAIN_KITCHEN" | "MEAT_KITCHEN" | "BAR" | "HOOKAH", string>;
  removeItem: string;
  removeItemConfirm: string;
  removeItemBlocked: string;
  extrasTitle: string;
  extrasHint: string;
  addExtra: string;
  extraNamePlaceholder: string;
  extraPricePlaceholder: string;
  removeExtra: string;
  tablesTitle: string;
  tablesHint: string;
  orderingRequiredTitle: string;
  orderingRequiredBody: string;
  menuGuestTitle: string;
  menuGuestHint: string;
  menuGuestHintPickup: string;
  menuGuestHintOrdering: string;
  alertsBoardTitle: string;
  alertsBoardHint: string;
  alertsPickupBoardTitle: string;
  alertsPickupBoardHint: string;
  copyLink: string;
  linkCopied: string;
  exportSummary: string;
  exportSummaryBusy: string;
  exportSummaryError: string;
  exportSummaryDownload: string;
  exportSummaryClose: string;
  summaryLinkAdmin: string;
  colNumber: string;
  colSection: string;
  colStatus: string;
  colGuestUrl: string;
  sections: Record<"INSIDE" | "OUTSIDE" | "TERRACE", string>;
  statuses: Record<"FREE" | "ACTIVE" | "BILL_REQUESTED" | "DISABLED", string>;
  packageTitle: string;
  packageHint: string;
  packageContactLine: string;
  packageActiveBadge: string;
  packageRequestBadge: string;
  packageAlreadyActive: string;
  packageContactOpened: string;
  packageContactError: string;
  packageMenuOnly: string;
  packageMenuAlerts: string;
  packageMenuPickup: string;
  packageMenuAlertsPickup: string;
  packageMenuOrdering: string;
  packageMenuOnlyDesc: string;
  packageMenuAlertsDesc: string;
  packageMenuPickupDesc: string;
  packageMenuAlertsPickupDesc: string;
  packageMenuOrderingDesc: string;
  packageMenuWhatsapp: string;
  packageMenuWhatsappDesc: string;
  featureWhatsappOrdering: string;
  featureDigitalMenu: string;
  featureAlerts: string;
  featureOrdering: string;
  featurePickup: string;
  featureAlwaysOn: string;
  packageSaved: string;
  packageSaveError: string;
};

const adminEn: AdminMessages = {
  title: "Admin",
  language: "Language",
  navDashboard: "Dashboard",
  navMenu: "Menu",
  navTables: "Tables",
  navLinks: "Venue links",
  navPackage: "Package",
  navBranding: "Branding",
  brandingTitle: "Branding",
  brandingHint: "Logo and colors for the guest and staff experience.",
  brandingTagline: "Title under restaurant name",
  brandingTaglineHint: "Shown on the guest home under the restaurant name. Leave blank for the default.",
  brandingTaglinePlaceholder: "Cafe & Coffee House",
  brandingLogo: "Logo",
  brandingHero: "Top background photo",
  brandingHeroHint:
    "Full-bleed cafe / venue photo at the top of the guest main page. Wide landscape works best.",
  brandingHeroClear: "Remove photo",
  brandingHeroUploadError: "Could not upload the guest home photo.",
  brandingHomeSplit: "Home page split",
  brandingHomeSplitHint:
    "How much of the guest main page is the upper photo. The lower section uses the rest.",
  brandingHomeSplitUpper: "Upper",
  brandingHomeSplitLower: "Lower",
  brandingAccent: "Accent",
  brandingBackground: "Background",
  brandingLowerBackground: "Lower background",
  brandingLowerBackgroundHint:
    "Color behind the menu button and the other home boxes. The lower photo shows there at low brightness.",
  brandingLowerPhoto: "Lower background photo",
  brandingLowerPhotoHint:
    "Separate photo behind the menu button and the other home boxes. Leave empty to use the top background photo.",
  brandingLowerPhotoUploadError: "Could not upload the lower background photo.",
  brandingSurface: "Surface",
  brandingText: "Text",
  brandingGuestLinks: "Guest menu icons",
  brandingGuestLinksHint:
    "Each filled field shows an icon on the guest menu. Leave blank to hide.",
  brandingBillEstimate: "Add to bill (estimate)",
  brandingBillEstimateHint:
    "Let guests tap items to build an estimated total on the menu (not an order).",
  brandingOpenPositions: "Open positions",
  brandingOpenPositionsHint:
    "Show an Open positions button as the last button on the guest home page.",
  brandingOpenPositionsPhoto: "Open positions photo",
  brandingOpenPositionsPhotoHint:
    "Guests see this photo when they tap Open positions.",
  brandingOpenPositionsUploadError: "Could not upload the open positions photo.",
  brandingPhone: "Venue phone number",
  brandingPhonePlaceholder: "+972 …",
  brandingWorkingHours: "Working hours",
  brandingWorkingHoursHint:
    "Check each day the venue is open, then set the hours for that day. Guests see a clock icon that opens these hours.",
  brandingDaySunday: "Sunday",
  brandingDayMonday: "Monday",
  brandingDayTuesday: "Tuesday",
  brandingDayWednesday: "Wednesday",
  brandingDayThursday: "Thursday",
  brandingDayFriday: "Friday",
  brandingDaySaturday: "Saturday",
  brandingHoursFrom: "From",
  brandingHoursTo: "To",
  brandingWaze: "Waze location",
  brandingWazePlaceholder: "https://waze.com/ul/…",
  brandingInstagram: "Instagram page",
  brandingInstagramPlaceholder: "https://instagram.com/… or @handle",
  brandingFacebook: "Facebook page",
  brandingFacebookPlaceholder: "https://facebook.com/…",
  brandingTiktok: "TikTok page",
  brandingTiktokPlaceholder: "https://tiktok.com/@… or @handle",
  brandingGoogle: "Google Maps / Business",
  brandingGooglePlaceholder: "https://maps.google.com/… or https://g.page/…",
  brandingMembersClub: "Members club link",
  brandingMembersClubPlaceholder: "https://…",
  brandingWifiSsid: "Wi‑Fi network name",
  brandingWifiSsidPlaceholder: "Guest network",
  brandingWifiPassword: "Wi‑Fi password",
  brandingWifiPasswordPlaceholder: "Shown as an icon on the guest menu",
  brandingWifiHint: "When a password is set, guests get a Wi‑Fi icon. Tapping it asks the phone to join that network.",
  brandingWifiAreasHint: "Add an area for each part of the venue, then add every guest network used in that area.",
  brandingWifiArea: "Area",
  brandingWifiAreaPlaceholder: "Inside, terrace, bar…",
  brandingWifiAddArea: "Add area",
  brandingWifiAddNetwork: "Add network",
  brandingWifiRemoveArea: "Remove area",
  brandingWifiRemoveNetwork: "Remove",
  brandingGeofence: "Presence protection for waiter calls",
  brandingGeofenceHint: "Only guests inside the radius, or on the venue Wi‑Fi, can call a waiter.",
  brandingLatitude: "Latitude",
  brandingLongitude: "Longitude",
  brandingRadius: "Radius (meters)",
  brandingWifiIps: "Wi‑Fi IP allowlist",
  brandingWifiIpsPlaceholder: "203.0.113.8",
  brandingWifiIpsHint: "Public IP of the venue router (comma-separated). Leave empty to rely on GPS only.",
  brandingGoogleRating: "Google rating",
  brandingGooglePlaceId: "Google Place ID",
  brandingGooglePlaceIdPlaceholder: "Auto-filled when you tap Fetch",
  brandingGoogleRatingValue: "Rating (0–5)",
  brandingGoogleReviewCount: "Review count",
  brandingGoogleFetch: "Fetch from Google",
  brandingGoogleFetching: "Fetching…",
  brandingGoogleFetched: "Rating updated",
  brandingGoogleFetchError: "Could not fetch the rating. Check the Place ID, or enter it manually.",
  brandingGoogleHint: "The rating shows on the guest home only when the Google link is set — and it is taken from that link (refreshes daily). You can also type it in manually.",
  brandingSave: "Save branding",
  brandingSaved: "Branding saved",
  brandingSaveError: "Could not save branding",
  brandingUploadError: "Could not upload logo",
  brandingPreview: "Guest header preview",
  linkKitchen: "Kitchen",
  linkWaiter: "Waiter",
  linkPickup: "Pickup queue",
  linkAlerts: "Alerts board",
  linkAlertsPickup: "Alerts + pickup board",
  venueFallback: "Venue",
  revenueToday: "Revenue today",
  ordersToday: "Orders today",
  openTables: "Open tables",
  avgCheck: "Avg check",
  menuItemsLive: "Menu items",
  menuVisitorsToday: "Menu visitors today",
  menuVisitorsWeekTitle: "Menu visitors this week",
  menuVisitorsWeekHint: "Unique menu visitors for each of the last 7 days.",
  menuVisitorsWeekTotal: "Visits this week",
  menuVisitorsWeekUnique: "Unique visitors",
  menuVisitorsWeekToday: "Today",
  menuVisitorsWeekAverage: "Daily average",
  menuVisitorsWeekPeak: "Busiest day",
  menuVisitorsWeekPeakNone: "No visits yet",
  pickupWaiting: "Pickup waiting",
  pickupReady: "Pickup ready",
  liveFeed: "Live feed",
  pickupFeed: "Recent pickup",
  noOrders: "No orders yet today",
  noPickupTickets: "No pickup tickets yet",
  menuOnlyDashHint: "This venue is on Menu only — manage the digital menu below. Alerts, ordering, and pickup need a package upgrade.",
  manageMenuCta: "Open menu",
  openPackageCta: "View packages",
  menuTitle: "Menu",
  editLocale: "Edit language",
  nameLabel: "Name",
  descriptionLabel: "Description",
  descriptionPlaceholder: "Item description…",
  priceLabel: "Price (₪)",
  availableOnMenu: "Available on menu",
  imageLabel: "Item photo",
  imageHint: "JPEG, PNG, WebP or GIF · max 4MB",
  imageChoose: "Choose photo",
  imageRemove: "Remove photo",
  imageUploading: "Uploading…",
  save: "Save",
  cancel: "Cancel",
  on: "On",
  off: "Off",
  edit: "Edit",
  hideItem: "Hide",
  showItem: "Show",
  hideAll: "Hide all",
  showAll: "Show all",
  hiddenBadge: "Hidden",
  addCategory: "Add category",
  addCategoryTitle: "New category",
  createCategory: "Create category",
  categoryNamePlaceholder: "e.g. Desserts",
  categoryLabel: "Category",
  editCategory: "Rename",
  moveCategoryUp: "Move up",
  moveCategoryDown: "Move down",
  translateCategory: "Translate",
  addSubcategory: "Add subcategory",
  addSubcategoryTitle: "New subcategory",
  deleteCategory: "Delete category",
  deleteCategoryConfirm: "Delete this category and its empty items/subcategories?",
  deleteCategoryBlocked:
    "This category has items that were ordered before and cannot be deleted. Hide them instead.",
  subcategoryBadge: "Sub",
  addItem: "Add item",
  addItemTitle: "New item",
  createItem: "Create",
  routeLabel: "Kitchen route",
  routes: {
    MAIN_KITCHEN: "Main kitchen",
    MEAT_KITCHEN: "Meat kitchen",
    BAR: "Bar",
    HOOKAH: "Hookah",
  },
  removeItem: "Remove",
  removeItemConfirm: "Remove this item from the menu?",
  removeItemBlocked: "This item was ordered before and cannot be deleted. Turn it Off instead.",
  extrasTitle: "Add-ons",
  extrasHint: "Optional extras guests can tick (name + price).",
  addExtra: "Add extra",
  extraNamePlaceholder: "e.g. Extra cheese",
  extraPricePlaceholder: "Price",
  removeExtra: "Remove",
  tablesTitle: "Tables & QR",
  tablesHint: "Program NTAG215 with the guest URL. Print the same URL as QR.",
  orderingRequiredTitle: "Table ordering not in this package",
  orderingRequiredBody:
    "Table sessions, floor status, and per-table guest URLs need the Ordering package. Request it under Package (email QikTik).",
  menuGuestTitle: "Guest home link",
  menuGuestHint:
    "Main guest link for this restaurant — share or print this home URL / QR.",
  menuGuestHintPickup:
    "Main guest link — home page with menu and pickup registration when guests order at the counter.",
  menuGuestHintOrdering:
    "Main guest link — guests open home, enter their table number, register, and order (table QR still works).",
  alertsBoardTitle: "Alerts board",
  alertsBoardHint: "Staff screen for waiter call alerts.",
  alertsPickupBoardTitle: "Alerts + pickup board",
  alertsPickupBoardHint:
    "One staff screen for waiter calls and the pickup queue.",
  copyLink: "Copy link",
  linkCopied: "Copied",
  exportSummary: "View venue summary image",
  exportSummaryBusy: "Preparing image…",
  exportSummaryError: "Could not create the summary image. Try again.",
  exportSummaryDownload: "Download image",
  exportSummaryClose: "Close",
  summaryLinkAdmin: "Admin",
  colNumber: "#",
  colSection: "Section",
  colStatus: "Status",
  colGuestUrl: "Guest URL",
  sections: {
    INSIDE: "Inside",
    OUTSIDE: "Outside",
    TERRACE: "Terrace",
  },
  statuses: {
    FREE: "Free",
    ACTIVE: "Active",
    BILL_REQUESTED: "Bill requested",
    DISABLED: "Disabled",
  },
  packageTitle: "Customer package",
  packageHint:
    "Digital Menu is always included. Tap another package to email QikTik and request activation — we turn it on from the platform.",
  packageContactLine: "Questions or upgrades:",
  packageActiveBadge: "Active",
  packageRequestBadge: "Request",
  packageAlreadyActive: "This package is already active",
  packageContactOpened: "Opening your email to contact QikTik…",
  packageContactError: "Could not open email — write to jawadaa@qiktik.tech",
  packageMenuOnly: "Menu only",
  packageMenuAlerts: "Menu + alerts system",
  packageMenuPickup: "Menu + pickup",
  packageMenuAlertsPickup: "Menu + alerts + pickup",
  packageMenuOrdering: "Menu + ordering + alerts + pickup",
  packageMenuOnlyDesc: "Public menu link for guests",
  packageMenuAlertsDesc: "Public menu link + waiter call alerts (no table QR)",
  packageMenuPickupDesc:
    "Guest menu home with pickup registration (no waiter alerts)",
  packageMenuAlertsPickupDesc:
    "Guest menu home with pickup registration + waiter alerts",
  packageMenuOrderingDesc:
    "Table ordering, pickup, one alerts + pickup board, kitchen and waiter",
  packageMenuWhatsapp: "Menu + WhatsApp ordering",
  packageMenuWhatsappDesc:
    "Guests select items from the menu and send the delivery order to the restaurant on WhatsApp",
  featureWhatsappOrdering: "WhatsApp delivery ordering",
  featureDigitalMenu: "Digital Menu",
  featureAlerts: "Waiter alerts / call waiter",
  featureOrdering: "Table ordering",
  featurePickup: "Pickup system",
  featureAlwaysOn: "Always on",
  packageSaved: "Package saved",
  packageSaveError: "Could not save package",
};

const adminAr: AdminMessages = {
  title: "الإدارة",
  language: "اللغة",
  navDashboard: "لوحة التحكم",
  navMenu: "القائمة",
  navTables: "الطاولات",
  navLinks: "روابط المطعم",
  navPackage: "الباقة",
  navBranding: "الهوية",
  brandingTitle: "الهوية البصرية",
  brandingHint: "الشعار والألوان لواجهة الضيوف والطاقم.",
  brandingTagline: "العنوان تحت اسم المطعم",
  brandingTaglineHint: "يظهر في الصفحة الرئيسية للضيوف تحت اسم المطعم. اتركه فارغًا للافتراضي.",
  brandingTaglinePlaceholder: "مقهى وبيت قهوة",
  brandingLogo: "الشعار",
  brandingHero: "صورة الخلفية العلوية",
  brandingHeroHint:
    "صورة واسعة للمطعم تظهر أعلى الصفحة الرئيسية للضيوف. يُفضّل منظر أفقي.",
  brandingHeroClear: "إزالة الصورة",
  brandingHeroUploadError: "تعذر رفع صورة الصفحة الرئيسية.",
  brandingHomeSplit: "تقسيم الصفحة الرئيسية",
  brandingHomeSplitHint:
    "حصة صورة الخلفية العلوية من الصفحة الرئيسية للضيوف. الجزء السفلي يأخذ الباقي.",
  brandingHomeSplitUpper: "علوي",
  brandingHomeSplitLower: "سفلي",
  brandingAccent: "لون التمييز",
  brandingBackground: "الخلفية",
  brandingLowerBackground: "خلفية الجزء السفلي",
  brandingLowerBackgroundHint:
    "اللون خلف زر القائمة وباقي مربعات الصفحة الرئيسية. تظهر صورة الجزء السفلي هناك بإضاءة منخفضة.",
  brandingLowerPhoto: "صورة الخلفية السفلية",
  brandingLowerPhotoHint:
    "صورة مستقلة خلف زر القائمة وباقي مربعات الصفحة الرئيسية. اتركها فارغة لاستخدام صورة الخلفية العلوية.",
  brandingLowerPhotoUploadError: "تعذر رفع صورة الخلفية السفلية.",
  brandingSurface: "السطح",
  brandingText: "النص",
  brandingGuestLinks: "أيقونات قائمة الضيوف",
  brandingGuestLinksHint:
    "كل حقل مملوء يظهر كأيقونة في قائمة الضيوف. اتركه فارغًا للإخفاء.",
  brandingBillEstimate: "أضف للحساب (تقدير)",
  brandingBillEstimateHint:
    "يسمح للضيوف باختيار أصناف لرؤية مجموع تقديري في القائمة (ليس طلباً).",
  brandingOpenPositions: "الوظائف المتاحة",
  brandingOpenPositionsHint:
    "إظهار زر الوظائف المتاحة كآخر زر في الصفحة الرئيسية للضيوف.",
  brandingOpenPositionsPhoto: "صورة الوظائف المتاحة",
  brandingOpenPositionsPhotoHint:
    "يرى الضيوف هذه الصورة عند الضغط على الوظائف المتاحة.",
  brandingOpenPositionsUploadError: "تعذر رفع صورة الوظائف المتاحة.",
  brandingPhone: "رقم هاتف المطعم",
  brandingPhonePlaceholder: "+972 …",
  brandingWorkingHours: "ساعات العمل",
  brandingWorkingHoursHint:
    "حدّد كل يوم يكون فيه المطعم مفتوحًا، ثم عيّن ساعات ذلك اليوم. يرى الضيوف أيقونة ساعة تفتح هذه الساعات.",
  brandingDaySunday: "الأحد",
  brandingDayMonday: "الإثنين",
  brandingDayTuesday: "الثلاثاء",
  brandingDayWednesday: "الأربعاء",
  brandingDayThursday: "الخميس",
  brandingDayFriday: "الجمعة",
  brandingDaySaturday: "السبت",
  brandingHoursFrom: "من",
  brandingHoursTo: "إلى",
  brandingWaze: "موقع Waze",
  brandingWazePlaceholder: "https://waze.com/ul/…",
  brandingInstagram: "صفحة إنستغرام",
  brandingInstagramPlaceholder: "https://instagram.com/… أو @handle",
  brandingFacebook: "صفحة فيسبوك",
  brandingFacebookPlaceholder: "https://facebook.com/…",
  brandingTiktok: "صفحة تيك توك",
  brandingTiktokPlaceholder: "https://tiktok.com/@… أو @handle",
  brandingGoogle: "خرائط Google / نشاط تجاري",
  brandingGooglePlaceholder: "https://maps.google.com/… أو https://g.page/…",
  brandingMembersClub: "رابط نادي الأعضاء",
  brandingMembersClubPlaceholder: "https://…",
  brandingWifiSsid: "اسم شبكة الواي فاي",
  brandingWifiSsidPlaceholder: "شبكة الضيوف",
  brandingWifiPassword: "كلمة مرور الواي فاي",
  brandingWifiPasswordPlaceholder: "تظهر أيقونة في قائمة الضيوف",
  brandingWifiHint: "عند إدخال كلمة المرور تظهر أيقونة واي فاي. الضغط عليها يطلب من الهاتف الاتصال بتلك الشبكة.",
  brandingWifiAreasHint: "أضف منطقة لكل جزء من المطعم، ثم أضف كل شبكة ضيوف مستخدمة في تلك المنطقة.",
  brandingWifiArea: "المنطقة",
  brandingWifiAreaPlaceholder: "الداخل، التراس، البار…",
  brandingWifiAddArea: "إضافة منطقة",
  brandingWifiAddNetwork: "إضافة شبكة",
  brandingWifiRemoveArea: "حذف المنطقة",
  brandingWifiRemoveNetwork: "حذف",
  brandingGeofence: "حماية الحضور للنداءات النادل",
  brandingGeofenceHint: "فقط الضيوف داخل النطاق، أو على واي فاي المطعم، يمكنهم استدعاء النادل.",
  brandingLatitude: "خط العرض",
  brandingLongitude: "خط الطول",
  brandingRadius: "النطاق (متر)",
  brandingWifiIps: "قائمة IP للواي فاي",
  brandingWifiIpsPlaceholder: "203.0.113.8",
  brandingWifiIpsHint: "عنوان IP العام لراوتر المطعم (مفصولة بفواصل). اتركها فارغة للاعتماد على GPS فقط.",
  brandingGoogleRating: "تقييم Google",
  brandingGooglePlaceId: "معرّف المكان في Google",
  brandingGooglePlaceIdPlaceholder: "يُملأ تلقائيًا عند الجلب",
  brandingGoogleRatingValue: "التقييم (0–5)",
  brandingGoogleReviewCount: "عدد التقييمات",
  brandingGoogleFetch: "جلب من Google",
  brandingGoogleFetching: "جارٍ الجلب…",
  brandingGoogleFetched: "تم تحديث التقييم",
  brandingGoogleFetchError: "تعذّر جلب التقييم. تحقق من معرّف المكان أو أدخله يدويًا.",
  brandingGoogleHint: "التقييم يظهر في الرئيسية فقط عند وجود رابط Google — ويُؤخذ من هذا الرابط (يتجدد يوميًا). يمكنك إدخاله يدويًا أيضًا.",
  brandingSave: "حفظ الهوية",
  brandingSaved: "تم حفظ الهوية",
  brandingSaveError: "تعذر حفظ الهوية",
  brandingUploadError: "تعذر رفع الشعار",
  brandingPreview: "معاينة ترويسة الضيف",
  linkKitchen: "المطبخ",
  linkWaiter: "النادل",
  linkPickup: "طابور الاستلام",
  linkAlerts: "لوحة التنبيهات",
  linkAlertsPickup: "لوحة التنبيهات والاستلام",
  venueFallback: "المطعم",
  revenueToday: "إيراد اليوم",
  ordersToday: "طلبات اليوم",
  openTables: "طاولات مفتوحة",
  avgCheck: "متوسط الفاتورة",
  menuItemsLive: "أصناف القائمة",
  menuVisitorsToday: "زوار القائمة اليوم",
  menuVisitorsWeekTitle: "زوار القائمة هذا الأسبوع",
  menuVisitorsWeekHint: "زوار القائمة الفريدون لكل يوم من آخر 7 أيام.",
  menuVisitorsWeekTotal: "زيارات هذا الأسبوع",
  menuVisitorsWeekUnique: "زوار فريدون",
  menuVisitorsWeekToday: "اليوم",
  menuVisitorsWeekAverage: "المتوسط اليومي",
  menuVisitorsWeekPeak: "أكثر يوم ازدحامًا",
  menuVisitorsWeekPeakNone: "لا زيارات بعد",
  pickupWaiting: "استلام بالانتظار",
  pickupReady: "استلام جاهز",
  liveFeed: "البث المباشر",
  pickupFeed: "استلام حديث",
  noOrders: "لا طلبات اليوم بعد",
  noPickupTickets: "لا تذاكر استلام بعد",
  menuOnlyDashHint:
    "هذا المطعم على باقة القائمة فقط — أدِر القائمة الرقمية أدناه. طلب الطاولات والاستلام يحتاجان ترقية الباقة.",
  manageMenuCta: "فتح القائمة",
  openPackageCta: "عرض الباقات",
  menuTitle: "القائمة",
  editLocale: "لغة التعديل",
  nameLabel: "الاسم",
  descriptionLabel: "الوصف",
  descriptionPlaceholder: "وصف الصنف…",
  priceLabel: "السعر (₪)",
  availableOnMenu: "متوفر في القائمة",
  imageLabel: "صورة الصنف",
  imageHint: "JPEG أو PNG أو WebP أو GIF · حتى 4MB",
  imageChoose: "اختر صورة",
  imageRemove: "إزالة الصورة",
  imageUploading: "جاري الرفع…",
  save: "حفظ",
  cancel: "إلغاء",
  on: "مفعّل",
  off: "متوقف",
  edit: "تعديل",
  hideItem: "إخفاء",
  showItem: "إظهار",
  hideAll: "إخفاء الكل",
  showAll: "إظهار الكل",
  hiddenBadge: "مخفي",
  addCategory: "إضافة فئة",
  addCategoryTitle: "فئة جديدة",
  createCategory: "إنشاء الفئة",
  categoryNamePlaceholder: "مثال: حلويات",
  categoryLabel: "الفئة",
  editCategory: "إعادة تسمية",
  moveCategoryUp: "تحريك لأعلى",
  moveCategoryDown: "تحريك لأسفل",
  translateCategory: "ترجمة",
  addSubcategory: "إضافة فئة فرعية",
  addSubcategoryTitle: "فئة فرعية جديدة",
  deleteCategory: "حذف الفئة",
  deleteCategoryConfirm: "حذف هذه الفئة وعناصرها/فئاتها الفرعية الفارغة؟",
  deleteCategoryBlocked:
    "هذه الفئة تحتوي أصنافاً طُلبت سابقاً ولا يمكن حذفها. أخفِها بدلاً من ذلك.",
  subcategoryBadge: "فرعي",
  addItem: "إضافة صنف",
  addItemTitle: "صنف جديد",
  createItem: "إنشاء",
  routeLabel: "مسار المطبخ",
  routes: {
    MAIN_KITCHEN: "المطبخ الرئيسي",
    MEAT_KITCHEN: "مطبخ اللحوم",
    BAR: "البار",
    HOOKAH: "الشيشة",
  },
  removeItem: "حذف",
  removeItemConfirm: "هل تريد حذف هذا الصنف من القائمة؟",
  removeItemBlocked: "تم طلب هذا الصنف سابقاً ولا يمكن حذفه. أوقفه بدلاً من ذلك.",
  extrasTitle: "إضافات",
  extrasHint: "إضافات اختيارية يضع عليها الضيف علامة (اسم + سعر).",
  addExtra: "إضافة خيار",
  extraNamePlaceholder: "مثال: جبنة إضافية",
  extraPricePlaceholder: "السعر",
  removeExtra: "حذف",
  tablesTitle: "الطاولات وQR",
  tablesHint: "برمج NTAG215 برابط الضيف. اطبع نفس الرابط كـ QR.",
  orderingRequiredTitle: "طلب الطاولات غير مشمول في هذه الباقة",
  orderingRequiredBody:
    "جلسات الطاولات وحالة القاعة وروابط الضيوف لكل طاولة تحتاج باقة الطلب. غيّر الباقة لتفعيلها.",
  menuGuestTitle: "رابط الصفحة الرئيسية للضيوف",
  menuGuestHint:
    "الرابط الرئيسي للضيوف — شارك أو اطبع رابط / رمز الصفحة الرئيسية.",
  menuGuestHintPickup:
    "الرابط الرئيسي — الصفحة الرئيسية مع القائمة وتسجيل الاستلام عند الطلب من الكاونتر.",
  menuGuestHintOrdering:
    "الرابط الرئيسي — يفتح الضيوف الصفحة الرئيسية ويدخلون رقم الطاولة ويسجّلون ويطلبون (رمز الطاولة ما زال يعمل).",
  alertsBoardTitle: "لوحة التنبيهات",
  alertsBoardHint: "شاشة الموظفين لتنبيهات استدعاء النادل.",
  alertsPickupBoardTitle: "لوحة التنبيهات والاستلام",
  alertsPickupBoardHint: "شاشة واحدة لاستدعاءات النادل وطابور الاستلام.",
  copyLink: "نسخ الرابط",
  linkCopied: "تم النسخ",
  exportSummary: "عرض صورة ملخص المطعم",
  exportSummaryBusy: "جارٍ تجهيز الصورة…",
  exportSummaryError: "تعذر إنشاء صورة الملخص. حاول مرة أخرى.",
  exportSummaryDownload: "تنزيل الصورة",
  exportSummaryClose: "إغلاق",
  summaryLinkAdmin: "الإدارة",
  colNumber: "#",
  colSection: "القسم",
  colStatus: "الحالة",
  colGuestUrl: "رابط الضيف",
  sections: {
    INSIDE: "داخلي",
    OUTSIDE: "خارجي",
    TERRACE: "تراس",
  },
  statuses: {
    FREE: "فارغة",
    ACTIVE: "نشطة",
    BILL_REQUESTED: "طلب فاتورة",
    DISABLED: "معطّلة",
  },
  packageTitle: "باقة العميل",
  packageHint:
    "القائمة الرقمية دائماً مشمولة. اضغط باقة أخرى لمراسلة QikTik وطلب التفعيل — نفعّلها من المنصة.",
  packageContactLine: "أسئلة أو ترقية:",
  packageActiveBadge: "مفعّلة",
  packageRequestBadge: "طلب",
  packageAlreadyActive: "هذه الباقة مفعّلة حالياً",
  packageContactOpened: "جارٍ فتح البريد لمراسلة QikTik…",
  packageContactError: "تعذر فتح البريد — راسل jawadaa@qiktik.tech",
  packageMenuOnly: "القائمة فقط",
  packageMenuAlerts: "القائمة + نظام التنبيهات",
  packageMenuPickup: "القائمة + الاستلام",
  packageMenuAlertsPickup: "القائمة + التنبيهات + الاستلام",
  packageMenuOrdering: "القائمة + الطلب + التنبيهات + الاستلام",
  packageMenuOnlyDesc: "رابط القائمة العامة للضيوف",
  packageMenuAlertsDesc: "رابط القائمة العامة + تنبيهات استدعاء النادل (بدون QR للطاولة)",
  packageMenuPickupDesc:
    "الصفحة الرئيسية للقائمة مع تسجيل الاستلام (بدون تنبيهات النادل)",
  packageMenuAlertsPickupDesc:
    "الصفحة الرئيسية للقائمة مع تسجيل الاستلام + تنبيهات النادل",
  packageMenuOrderingDesc:
    "طلب الطاولات، الاستلام، لوحة تنبيهات واستلام واحدة، مطبخ ونادل",
  packageMenuWhatsapp: "القائمة + الطلب عبر واتساب",
  packageMenuWhatsappDesc:
    "يختار الضيوف أصنافًا من القائمة ويرسلون طلب التوصيل إلى المطعم عبر واتساب",
  featureWhatsappOrdering: "طلب التوصيل عبر واتساب",
  featureDigitalMenu: "القائمة الرقمية",
  featureAlerts: "تنبيهات النادل / استدعاء النادل",
  featureOrdering: "طلب الطاولات",
  featurePickup: "نظام الاستلام",
  featureAlwaysOn: "دائماً مفعّل",
  packageSaved: "تم حفظ الباقة",
  packageSaveError: "تعذّر حفظ الباقة",
};

const adminHe: AdminMessages = {
  title: "ניהול",
  language: "שפה",
  navDashboard: "לוח בקרה",
  navMenu: "תפריט",
  navTables: "שולחנות",
  navLinks: "קישורי המקום",
  navPackage: "חבילה",
  navBranding: "מיתוג",
  brandingTitle: "מיתוג",
  brandingHint: "לוגו וצבעים לחוויית האורחים והצוות.",
  brandingTagline: "כותרת מתחת לשם",
  brandingTaglineHint: "מוצג בדף הבית לאורחים מתחת לשם המסעדה. השאירו ריק לברירת המחדל.",
  brandingTaglinePlaceholder: "בית קפה",
  brandingLogo: "לוגו",
  brandingHero: "תמונת הרקע העליון",
  brandingHeroHint:
    "תמונת אווירה רחבה של המקום בראש דף הבית לאורחים. לרוחב עובד הכי טוב.",
  brandingHeroClear: "הסרת תמונה",
  brandingHeroUploadError: "לא ניתן להעלות את תמונת דף הבית.",
  brandingHomeSplit: "חלוקת דף הבית",
  brandingHomeSplitHint:
    "חלק תמונת הרקע העליון מדף הבית לאורחים. החלק התחתון מקבל את היתרה.",
  brandingHomeSplitUpper: "עליון",
  brandingHomeSplitLower: "תחתון",
  brandingAccent: "הדגשה",
  brandingBackground: "רקע",
  brandingLowerBackground: "רקע החלק התחתון",
  brandingLowerBackgroundHint:
    "הצבע מאחורי כפתור התפריט ושאר התיבות בדף הבית. תמונת החלק התחתון מוצגת שם בבהירות נמוכה.",
  brandingLowerPhoto: "תמונת הרקע התחתון",
  brandingLowerPhotoHint:
    "תמונה נפרדת מאחורי כפתור התפריט ושאר התיבות בדף הבית. השאירו ריק כדי להשתמש בתמונת הרקע העליון.",
  brandingLowerPhotoUploadError: "לא ניתן להעלות את תמונת הרקע התחתון.",
  brandingSurface: "משטח",
  brandingText: "טקסט",
  brandingGuestLinks: "אייקונים בתפריט האורחים",
  brandingGuestLinksHint:
    "כל שדה שמולא מוצג כאייקון בתפריט האורחים. השאירו ריק להסתרה.",
  brandingBillEstimate: "הוסף לחשבון (הערכה)",
  brandingBillEstimateHint:
    "מאפשר לאורחים לבחור פריטים ולראות סכום משוער בתפריט (לא הזמנה).",
  brandingOpenPositions: "משרות פנויות",
  brandingOpenPositionsHint:
    "הצגת כפתור משרות פנויות ככפתור האחרון בדף הבית של האורחים.",
  brandingOpenPositionsPhoto: "תמונת משרות פנויות",
  brandingOpenPositionsPhotoHint:
    "האורחים רואים את התמונה הזו כשהם לוחצים על משרות פנויות.",
  brandingOpenPositionsUploadError: "לא ניתן להעלות את תמונת המשרות הפנויות.",
  brandingPhone: "טלפון המקום",
  brandingPhonePlaceholder: "+972 …",
  brandingWorkingHours: "שעות פעילות",
  brandingWorkingHoursHint:
    "סמנו כל יום שבו המקום פתוח, ואז הגדירו את השעות של אותו יום. האורחים רואים אייקון שעון שפותח את השעות האלה.",
  brandingDaySunday: "ראשון",
  brandingDayMonday: "שני",
  brandingDayTuesday: "שלישי",
  brandingDayWednesday: "רביעי",
  brandingDayThursday: "חמישי",
  brandingDayFriday: "שישי",
  brandingDaySaturday: "שבת",
  brandingHoursFrom: "מ־",
  brandingHoursTo: "עד",
  brandingWaze: "מיקום Waze",
  brandingWazePlaceholder: "https://waze.com/ul/…",
  brandingInstagram: "עמוד אינסטגרם",
  brandingInstagramPlaceholder: "https://instagram.com/… או @handle",
  brandingFacebook: "עמוד פייסבוק",
  brandingFacebookPlaceholder: "https://facebook.com/…",
  brandingTiktok: "עמוד טיקטוק",
  brandingTiktokPlaceholder: "https://tiktok.com/@… או @handle",
  brandingGoogle: "Google Maps / עסק",
  brandingGooglePlaceholder: "https://maps.google.com/… או https://g.page/…",
  brandingMembersClub: "קישור למועדון חברים",
  brandingMembersClubPlaceholder: "https://…",
  brandingWifiSsid: "שם רשת ה‑Wi‑Fi",
  brandingWifiSsidPlaceholder: "רשת אורחים",
  brandingWifiPassword: "סיסמת Wi‑Fi",
  brandingWifiPasswordPlaceholder: "מוצג כאייקון בתפריט האורחים",
  brandingWifiHint: "כשיש סיסמה מופיע אייקון Wi‑Fi. לחיצה מבקשת מהטלפון להתחבר לרשת.",
  brandingWifiAreasHint: "הוסיפו אזור לכל חלק במקום, ואז כל רשת אורחים שמשמשת באותו אזור.",
  brandingWifiArea: "אזור",
  brandingWifiAreaPlaceholder: "פנים, מרפסת, בר…",
  brandingWifiAddArea: "הוספת אזור",
  brandingWifiAddNetwork: "הוספת רשת",
  brandingWifiRemoveArea: "הסרת אזור",
  brandingWifiRemoveNetwork: "הסרה",
  brandingGeofence: "הגנת נוכחות לקריאת מלצר",
  brandingGeofenceHint: "רק אורחים בתוך הרדיוס, או על ה‑Wi‑Fi של המקום, יכולים לקרוא למלצר.",
  brandingLatitude: "קו רוחב",
  brandingLongitude: "קו אורך",
  brandingRadius: "רדיוס (מטרים)",
  brandingWifiIps: "רשימת IP ל‑Wi‑Fi",
  brandingWifiIpsPlaceholder: "203.0.113.8",
  brandingWifiIpsHint: "ה‑IP הציבורי של הראוטר (מופרד בפסיקים). השאירו ריק ל‑GPS בלבד.",
  brandingGoogleRating: "דירוג Google",
  brandingGooglePlaceId: "מזהה מקום ב‑Google",
  brandingGooglePlaceIdPlaceholder: "יתמלא אוטומטית בלחיצה על משיכה",
  brandingGoogleRatingValue: "דירוג (0–5)",
  brandingGoogleReviewCount: "מספר ביקורות",
  brandingGoogleFetch: "משיכה מ‑Google",
  brandingGoogleFetching: "מושך…",
  brandingGoogleFetched: "הדירוג עודכן",
  brandingGoogleFetchError: "לא ניתן למשוך את הדירוג. בדקו את מזהה המקום או הזינו ידנית.",
  brandingGoogleHint: "הדירוג מוצג בדף הבית רק כשיש קישור Google — והוא נלקח מהקישור (מתעדכן מדי יום). אפשר גם להזין ידנית.",
  brandingSave: "שמירת מיתוג",
  brandingSaved: "המיתוג נשמר",
  brandingSaveError: "לא ניתן לשמור מיתוג",
  brandingUploadError: "לא ניתן להעלות לוגו",
  brandingPreview: "תצוגה מקדימה של כותרת אורח",
  linkKitchen: "מטבח",
  linkWaiter: "מלצר",
  linkPickup: "תור איסוף",
  linkAlerts: "לוח התראות",
  linkAlertsPickup: "לוח התראות + איסוף",
  venueFallback: "מקום",
  revenueToday: "הכנסות היום",
  ordersToday: "הזמנות היום",
  openTables: "שולחנות פתוחים",
  avgCheck: "ממוצע חשבון",
  menuItemsLive: "פריטי תפריט",
  menuVisitorsToday: "מבקרים בתפריט היום",
  menuVisitorsWeekTitle: "מבקרים בתפריט השבוע",
  menuVisitorsWeekHint: "מבקרי תפריט ייחודיים בכל אחד מ-7 הימים האחרונים.",
  menuVisitorsWeekTotal: "ביקורים השבוע",
  menuVisitorsWeekUnique: "מבקרים ייחודיים",
  menuVisitorsWeekToday: "היום",
  menuVisitorsWeekAverage: "ממוצע יומי",
  menuVisitorsWeekPeak: "היום העמוס ביותר",
  menuVisitorsWeekPeakNone: "אין ביקורים עדיין",
  pickupWaiting: "איסוף ממתין",
  pickupReady: "איסוף מוכן",
  liveFeed: "פיד חי",
  pickupFeed: "איסוף אחרון",
  noOrders: "אין הזמנות היום עדיין",
  noPickupTickets: "אין כרטיסי איסוף עדיין",
  menuOnlyDashHint:
    "המקום בחבילת תפריט בלבד — נהלו את התפריט הדיגיטלי למטה. הזמנות שולחן ואיסוף דורשים שדרוג חבילה.",
  manageMenuCta: "פתחו תפריט",
  openPackageCta: "צפייה בחבילות",
  menuTitle: "תפריט",
  editLocale: "שפת עריכה",
  nameLabel: "שם",
  descriptionLabel: "תיאור",
  descriptionPlaceholder: "תיאור הפריט…",
  priceLabel: "מחיר (₪)",
  availableOnMenu: "זמין בתפריט",
  imageLabel: "תמונת המנה",
  imageHint: "JPEG, PNG, WebP או GIF · עד 4MB",
  imageChoose: "בחרו תמונה",
  imageRemove: "הסרת תמונה",
  imageUploading: "מעלה…",
  save: "שמור",
  cancel: "ביטול",
  on: "פעיל",
  off: "כבוי",
  edit: "ערוך",
  hideItem: "הסתרה",
  showItem: "הצגה",
  hideAll: "הסתרת הכל",
  showAll: "הצגת הכל",
  hiddenBadge: "מוסתר",
  addCategory: "הוספת קטגוריה",
  addCategoryTitle: "קטגוריה חדשה",
  createCategory: "יצירת קטגוריה",
  categoryNamePlaceholder: "לדוגמה: קינוחים",
  categoryLabel: "קטגוריה",
  editCategory: "שינוי שם",
  moveCategoryUp: "העברה למעלה",
  moveCategoryDown: "העברה למטה",
  translateCategory: "תרגום",
  addSubcategory: "הוספת תת־קטגוריה",
  addSubcategoryTitle: "תת־קטגוריה חדשה",
  deleteCategory: "מחיקת קטגוריה",
  deleteCategoryConfirm: "למחוק את הקטגוריה ואת הפריטים/תתי־הקטגוריות הריקים שלה?",
  deleteCategoryBlocked:
    "בקטגוריה יש פריטים שהוזמנו בעבר ולא ניתן למחוק. הסתירו אותם במקום.",
  subcategoryBadge: "תת",
  addItem: "הוספת פריט",
  addItemTitle: "פריט חדש",
  createItem: "יצירה",
  routeLabel: "מסלול מטבח",
  routes: {
    MAIN_KITCHEN: "מטבח ראשי",
    MEAT_KITCHEN: "מטבח בשר",
    BAR: "בר",
    HOOKAH: "נרגילה",
  },
  removeItem: "הסרה",
  removeItemConfirm: "להסיר את הפריט מהתפריט?",
  removeItemBlocked: "הפריט הוזמן בעבר ולא ניתן למחוק אותו. כבו אותו במקום.",
  extrasTitle: "תוספות",
  extrasHint: "תוספות אופציונליות שהאורח יכול לסמן (שם + מחיר).",
  addExtra: "הוספת תוספת",
  extraNamePlaceholder: "לדוגמה: גבינה נוספת",
  extraPricePlaceholder: "מחיר",
  removeExtra: "הסרה",
  tablesTitle: "שולחנות ו-QR",
  tablesHint: "תכנתו NTAG215 עם כתובת האורח. הדפיסו את אותה כתובת כ-QR.",
  orderingRequiredTitle: "הזמנות שולחן לא כלולות בחבילה",
  orderingRequiredBody:
    "סשנים של שולחנות, סטטוס רצפה וכתובות אורח לכל שולחן דורשים את חבילת ההזמנות. החליפו חבילה כדי להפעיל.",
  menuGuestTitle: "קישור דף הבית לאורחים",
  menuGuestHint:
    "קישור האורחים הראשי — שתפו או הדפיסו את כתובת / QR דף הבית.",
  menuGuestHintPickup:
    "קישור ראשי — דף בית עם תפריט והרשמה לאיסוף כשמזמינים בדלפק.",
  menuGuestHintOrdering:
    "קישור ראשי — אורחים פותחים את דף הבית, מזינים מספר שולחן, נרשמים ומזמינים (QR לשולחן עדיין עובד).",
  alertsBoardTitle: "לוח התראות",
  alertsBoardHint: "מסך צוות להתראות קריאת מלצר.",
  alertsPickupBoardTitle: "לוח התראות + איסוף",
  alertsPickupBoardHint: "מסך אחד לקריאות מלצר ותור האיסוף.",
  copyLink: "העתקת קישור",
  linkCopied: "הועתק",
  exportSummary: "הצגת תמונת סיכום למקום",
  exportSummaryBusy: "מכין תמונה…",
  exportSummaryError: "לא ניתן ליצור את תמונת הסיכום. נסו שוב.",
  exportSummaryDownload: "הורדת התמונה",
  exportSummaryClose: "סגירה",
  summaryLinkAdmin: "ניהול",
  colNumber: "#",
  colSection: "אזור",
  colStatus: "סטטוס",
  colGuestUrl: "כתובת אורח",
  sections: {
    INSIDE: "פנים",
    OUTSIDE: "חוץ",
    TERRACE: "מרפסת",
  },
  statuses: {
    FREE: "פנוי",
    ACTIVE: "פעיל",
    BILL_REQUESTED: "חשבון התבקש",
    DISABLED: "מושבת",
  },
  packageTitle: "חבילת לקוח",
  packageHint:
    "תפריט דיגיטלי תמיד כלול. לחצו על חבילה אחרת כדי לשלוח מייל ל-QikTik ולבקש הפעלה — אנחנו מפעילים מהפלטפורמה.",
  packageContactLine: "שאלות או שדרוג:",
  packageActiveBadge: "פעיל",
  packageRequestBadge: "בקשה",
  packageAlreadyActive: "החבילה הזו כבר פעילה",
  packageContactOpened: "פותחים את המייל ליצירת קשר עם QikTik…",
  packageContactError: "לא ניתן לפתוח מייל — כתבו ל-jawadaa@qiktik.tech",
  packageMenuOnly: "תפריט בלבד",
  packageMenuAlerts: "תפריט + מערכת התראות",
  packageMenuPickup: "תפריט + איסוף",
  packageMenuAlertsPickup: "תפריט + התראות + איסוף",
  packageMenuOrdering: "תפריט + הזמנות + התראות + איסוף",
  packageMenuOnlyDesc: "קישור תפריט ציבורי לאורחים",
  packageMenuAlertsDesc: "קישור תפריט ציבורי + התראות קריאת מלצר (בלי QR לשולחן)",
  packageMenuPickupDesc:
    "דף בית התפריט עם הרשמה לאיסוף (בלי התראות מלצר)",
  packageMenuAlertsPickupDesc:
    "דף בית התפריט עם הרשמה לאיסוף + התראות מלצר",
  packageMenuOrderingDesc:
    "הזמנות שולחן, איסוף, לוח התראות+איסוף אחד, מטבח ומלצר",
  packageMenuWhatsapp: "תפריט + הזמנה בוואטסאפ",
  packageMenuWhatsappDesc:
    "האורחים בוחרים פריטים מהתפריט ושולחים את הזמנת המשלוח למסעדה בוואטסאפ",
  featureWhatsappOrdering: "הזמנת משלוח בוואטסאפ",
  featureDigitalMenu: "תפריט דיגיטלי",
  featureAlerts: "התראות מלצר / קריאה למלצר",
  featureOrdering: "הזמנות משולחן",
  featurePickup: "מערכת איסוף",
  featureAlwaysOn: "תמיד פעיל",
  packageSaved: "החבילה נשמרה",
  packageSaveError: "לא ניתן לשמור את החבילה",
};

const adminRu: AdminMessages = {
  title: "Админ",
  language: "Язык",
  navDashboard: "Панель",
  navMenu: "Меню",
  navTables: "Столы",
  navLinks: "Ссылки заведения",
  navPackage: "Пакет",
  navBranding: "Брендинг",
  brandingTitle: "Брендинг",
  brandingHint: "Логотип и цвета для гостевого и staff-интерфейса.",
  brandingTagline: "Подпись под названием",
  brandingTaglineHint: "Показывается на главной для гостей под названием. Оставьте пустым для значения по умолчанию.",
  brandingTaglinePlaceholder: "Кафе",
  brandingLogo: "Логотип",
  brandingHero: "Фото верхнего фона",
  brandingHeroHint:
    "Широкое атмосферное фото заведения в верхней части главной страницы гостей. Лучше горизонтальный кадр.",
  brandingHeroClear: "Удалить фото",
  brandingHeroUploadError: "Не удалось загрузить фото главной.",
  brandingHomeSplit: "Разделение главной страницы",
  brandingHomeSplitHint:
    "Доля верхнего фото на главной странице гостей. Нижняя часть занимает остальное.",
  brandingHomeSplitUpper: "Верх",
  brandingHomeSplitLower: "Низ",
  brandingAccent: "Акцент",
  brandingBackground: "Фон",
  brandingLowerBackground: "Нижний фон",
  brandingLowerBackgroundHint:
    "Цвет за кнопкой меню и другими блоками на главной. Нижнее фото показывается там с низкой яркостью.",
  brandingLowerPhoto: "Фото нижнего фона",
  brandingLowerPhotoHint:
    "Отдельное фото за кнопкой меню и другими блоками на главной. Оставьте пустым, чтобы использовать фото верхнего фона.",
  brandingLowerPhotoUploadError: "Не удалось загрузить фото нижнего фона.",
  brandingSurface: "Поверхность",
  brandingText: "Текст",
  brandingGuestLinks: "Иконки гостевого меню",
  brandingGuestLinksHint:
    "Каждое заполненное поле показывается иконкой в гостевом меню. Оставьте пустым, чтобы скрыть.",
  brandingBillEstimate: "В расчёт (оценка)",
  brandingBillEstimateHint:
    "Гости могут отмечать позиции и видеть ориентировочную сумму в меню (это не заказ).",
  brandingOpenPositions: "Открытые вакансии",
  brandingOpenPositionsHint:
    "Показывать кнопку «Открытые вакансии» последней на главной странице гостей.",
  brandingOpenPositionsPhoto: "Фото открытых вакансий",
  brandingOpenPositionsPhotoHint:
    "Гости видят это фото, когда нажимают «Открытые вакансии».",
  brandingOpenPositionsUploadError: "Не удалось загрузить фото открытых вакансий.",
  brandingPhone: "Телефон заведения",
  brandingPhonePlaceholder: "+972 …",
  brandingWorkingHours: "Часы работы",
  brandingWorkingHoursHint:
    "Отметьте каждый день, когда заведение открыто, и укажите часы этого дня. Гости видят значок часов, который открывает эти часы.",
  brandingDaySunday: "Воскресенье",
  brandingDayMonday: "Понедельник",
  brandingDayTuesday: "Вторник",
  brandingDayWednesday: "Среда",
  brandingDayThursday: "Четверг",
  brandingDayFriday: "Пятница",
  brandingDaySaturday: "Суббота",
  brandingHoursFrom: "С",
  brandingHoursTo: "До",
  brandingWaze: "Локация Waze",
  brandingWazePlaceholder: "https://waze.com/ul/…",
  brandingInstagram: "Страница Instagram",
  brandingInstagramPlaceholder: "https://instagram.com/… или @handle",
  brandingFacebook: "Страница Facebook",
  brandingFacebookPlaceholder: "https://facebook.com/…",
  brandingTiktok: "Страница TikTok",
  brandingTiktokPlaceholder: "https://tiktok.com/@… или @handle",
  brandingGoogle: "Google Maps / бизнес",
  brandingGooglePlaceholder: "https://maps.google.com/… или https://g.page/…",
  brandingMembersClub: "Ссылка клуба участников",
  brandingMembersClubPlaceholder: "https://…",
  brandingWifiSsid: "Имя сети Wi‑Fi",
  brandingWifiSsidPlaceholder: "Гостевая сеть",
  brandingWifiPassword: "Пароль Wi‑Fi",
  brandingWifiPasswordPlaceholder: "Иконка в гостевом меню",
  brandingWifiHint: "Если пароль задан, гости видят иконку Wi‑Fi. Нажатие просит телефон подключиться к этой сети.",
  brandingWifiAreasHint: "Добавьте зону для каждой части заведения и все гостевые сети этой зоны.",
  brandingWifiArea: "Зона",
  brandingWifiAreaPlaceholder: "Зал, терраса, бар…",
  brandingWifiAddArea: "Добавить зону",
  brandingWifiAddNetwork: "Добавить сеть",
  brandingWifiRemoveArea: "Удалить зону",
  brandingWifiRemoveNetwork: "Удалить",
  brandingGeofence: "Защита вызова официанта",
  brandingGeofenceHint: "Вызвать официанта могут только гости внутри радиуса или в Wi‑Fi заведения.",
  brandingLatitude: "Широта",
  brandingLongitude: "Долгота",
  brandingRadius: "Радиус (метры)",
  brandingWifiIps: "Список IP для Wi‑Fi",
  brandingWifiIpsPlaceholder: "203.0.113.8",
  brandingWifiIpsHint: "Публичный IP роутера заведения (через запятую). Оставьте пустым, чтобы работал только GPS.",
  brandingGoogleRating: "Рейтинг Google",
  brandingGooglePlaceId: "Place ID в Google",
  brandingGooglePlaceIdPlaceholder: "Заполнится автоматически при загрузке",
  brandingGoogleRatingValue: "Рейтинг (0–5)",
  brandingGoogleReviewCount: "Число отзывов",
  brandingGoogleFetch: "Загрузить из Google",
  brandingGoogleFetching: "Загрузка…",
  brandingGoogleFetched: "Рейтинг обновлён",
  brandingGoogleFetchError: "Не удалось загрузить рейтинг. Проверьте Place ID или введите вручную.",
  brandingGoogleHint: "Рейтинг показывается на главной, только когда задана Google-ссылка, и берётся из этой ссылки (обновляется ежедневно). Можно ввести вручную.",
  brandingSave: "Сохранить брендинг",
  brandingSaved: "Брендинг сохранён",
  brandingSaveError: "Не удалось сохранить брендинг",
  brandingUploadError: "Не удалось загрузить логотип",
  brandingPreview: "Превью шапки гостя",
  linkKitchen: "Кухня",
  linkWaiter: "Официант",
  linkPickup: "Очередь самовывоза",
  linkAlerts: "Доска оповещений",
  linkAlertsPickup: "Оповещения + самовывоз",
  venueFallback: "Заведение",
  revenueToday: "Выручка сегодня",
  ordersToday: "Заказы сегодня",
  openTables: "Открытые столы",
  avgCheck: "Средний чек",
  menuItemsLive: "Позиции меню",
  menuVisitorsToday: "Посетители меню сегодня",
  menuVisitorsWeekTitle: "Посетители меню за неделю",
  menuVisitorsWeekHint: "Уникальные посетители меню за каждый из последних 7 дней.",
  menuVisitorsWeekTotal: "Визиты за неделю",
  menuVisitorsWeekUnique: "Уникальные посетители",
  menuVisitorsWeekToday: "Сегодня",
  menuVisitorsWeekAverage: "Среднее за день",
  menuVisitorsWeekPeak: "Самый загруженный день",
  menuVisitorsWeekPeakNone: "Пока нет визитов",
  pickupWaiting: "Самовывоз ожидает",
  pickupReady: "Самовывоз готов",
  liveFeed: "Лента",
  pickupFeed: "Недавний самовывоз",
  noOrders: "Пока нет заказов сегодня",
  noPickupTickets: "Пока нет билетов самовывоза",
  menuOnlyDashHint:
    "Заведение на пакете «Только меню» — управляйте цифровым меню ниже. Заказы со столов и самовывоз требуют апгрейда пакета.",
  manageMenuCta: "Открыть меню",
  openPackageCta: "Смотреть пакеты",
  menuTitle: "Меню",
  editLocale: "Язык правки",
  nameLabel: "Название",
  descriptionLabel: "Описание",
  descriptionPlaceholder: "Описание блюда…",
  priceLabel: "Цена (₪)",
  availableOnMenu: "Доступно в меню",
  imageLabel: "Фото блюда",
  imageHint: "JPEG, PNG, WebP или GIF · до 4MB",
  imageChoose: "Выбрать фото",
  imageRemove: "Удалить фото",
  imageUploading: "Загрузка…",
  save: "Сохранить",
  cancel: "Отмена",
  on: "Вкл",
  off: "Выкл",
  edit: "Изменить",
  hideItem: "Скрыть",
  showItem: "Показать",
  hideAll: "Скрыть все",
  showAll: "Показать все",
  hiddenBadge: "Скрыто",
  addCategory: "Добавить категорию",
  addCategoryTitle: "Новая категория",
  createCategory: "Создать категорию",
  categoryNamePlaceholder: "напр. Десерты",
  categoryLabel: "Категория",
  editCategory: "Переименовать",
  moveCategoryUp: "Выше",
  moveCategoryDown: "Ниже",
  translateCategory: "Перевести",
  addSubcategory: "Добавить подкатегорию",
  addSubcategoryTitle: "Новая подкатегория",
  deleteCategory: "Удалить категорию",
  deleteCategoryConfirm: "Удалить категорию и пустые блюда/подкатегории?",
  deleteCategoryBlocked:
    "В категории есть блюда, которые уже заказывали — удалить нельзя. Скройте их.",
  subcategoryBadge: "Под",
  addItem: "Добавить блюдо",
  addItemTitle: "Новое блюдо",
  createItem: "Создать",
  routeLabel: "Кухонный маршрут",
  routes: {
    MAIN_KITCHEN: "Основная кухня",
    MEAT_KITCHEN: "Мясная кухня",
    BAR: "Бар",
    HOOKAH: "Кальян",
  },
  removeItem: "Удалить",
  removeItemConfirm: "Удалить это блюдо из меню?",
  removeItemBlocked: "Блюдо уже заказывали — удалить нельзя. Выключите его.",
  extrasTitle: "Добавки",
  extrasHint: "Опции, которые гость может отметить (название + цена).",
  addExtra: "Добавить опцию",
  extraNamePlaceholder: "напр. сыр",
  extraPricePlaceholder: "Цена",
  removeExtra: "Удалить",
  tablesTitle: "Столы и QR",
  tablesHint: "Прошейте NTAG215 гостевым URL. Распечатайте тот же URL как QR.",
  orderingRequiredTitle: "Заказы со столов не в этом пакете",
  orderingRequiredBody:
    "Сессии столов, статус зала и гостевые URL по столам требуют пакета Ordering. Смените пакет, чтобы включить.",
  menuGuestTitle: "Ссылка на главную для гостей",
  menuGuestHint:
    "Главная гостевая ссылка — поделитесь или распечатайте URL / QR домашней страницы.",
  menuGuestHintPickup:
    "Главная ссылка — домашняя страница с меню и регистрацией на самовывоз у стойки.",
  menuGuestHintOrdering:
    "Главная ссылка — гости открывают home, вводят номер стола, регистрируются и заказывают (QR стола по-прежнему работает).",
  alertsBoardTitle: "Доска оповещений",
  alertsBoardHint: "Экран персонала для вызова официанта.",
  alertsPickupBoardTitle: "Оповещения + самовывоз",
  alertsPickupBoardHint:
    "Один экран для вызова официанта и очереди самовывоза.",
  copyLink: "Копировать",
  linkCopied: "Скопировано",
  exportSummary: "Просмотр сводного изображения",
  exportSummaryBusy: "Готовим изображение…",
  exportSummaryError: "Не удалось создать сводное изображение. Попробуйте ещё раз.",
  exportSummaryDownload: "Скачать изображение",
  exportSummaryClose: "Закрыть",
  summaryLinkAdmin: "Админ",
  colNumber: "#",
  colSection: "Зона",
  colStatus: "Статус",
  colGuestUrl: "Гостевой URL",
  sections: {
    INSIDE: "Внутри",
    OUTSIDE: "Снаружи",
    TERRACE: "Терраса",
  },
  statuses: {
    FREE: "Свободен",
    ACTIVE: "Активен",
    BILL_REQUESTED: "Счёт запрошен",
    DISABLED: "Отключён",
  },
  packageTitle: "Пакет клиента",
  packageHint:
    "Цифровое меню всегда включено. Нажмите другой пакет, чтобы написать QikTik и запросить активацию — мы включим его с платформы.",
  packageContactLine: "Вопросы или апгрейд:",
  packageActiveBadge: "Активен",
  packageRequestBadge: "Запрос",
  packageAlreadyActive: "Этот пакет уже активен",
  packageContactOpened: "Открываем почту для связи с QikTik…",
  packageContactError: "Не удалось открыть почту — напишите на jawadaa@qiktik.tech",
  packageMenuOnly: "Только меню",
  packageMenuAlerts: "Меню + система оповещений",
  packageMenuPickup: "Меню + самовывоз",
  packageMenuAlertsPickup: "Меню + оповещения + самовывоз",
  packageMenuOrdering: "Меню + заказы + оповещения + самовывоз",
  packageMenuOnlyDesc: "Публичная ссылка на меню для гостей",
  packageMenuAlertsDesc: "Публичное меню + вызов официанта (без QR стола)",
  packageMenuPickupDesc:
    "Главная страница меню с регистрацией на самовывоз (без оповещений)",
  packageMenuAlertsPickupDesc:
    "Главная страница меню с регистрацией на самовывоз + оповещения",
  packageMenuOrderingDesc:
    "Заказы со стола, самовывоз, одна доска оповещений+самовывоза, кухня и официант",
  packageMenuWhatsapp: "Меню + заказ в WhatsApp",
  packageMenuWhatsappDesc:
    "Гости выбирают блюда из меню и отправляют заказ на доставку ресторану в WhatsApp",
  featureWhatsappOrdering: "Заказ доставки в WhatsApp",
  featureDigitalMenu: "Цифровое меню",
  featureAlerts: "Оповещения / вызов официанта",
  featureOrdering: "Заказ со стола",
  featurePickup: "Система самовывоза",
  featureAlwaysOn: "Всегда вкл.",
  packageSaved: "Пакет сохранён",
  packageSaveError: "Не удалось сохранить пакет",
};

export const adminMessages: Record<Locale, AdminMessages> = {
  en: adminEn,
  ar: adminAr,
  he: adminHe,
  ru: adminRu,
};

export type PickupMessages = {
  title: string;
  floor: string;
  language: string;
  hint: string;
  loading: string;
  assistanceSection: string;
  emptyAssistance: string;
  assistanceAcknowledge: string;
  assistanceDone: string;
  assistanceAcknowledged: string;
  waitingSection: string;
  readySection: string;
  emptyWaiting: string;
  emptyReady: string;
  markReady: string;
  markPickedUp: string;
  cancel: string;
  ping: string;
  pingSent: string;
  readyBadge: string;
  callWaiterBadge: string;
  callWaiterTitle: string;
  callWaiterName: string;
  callWaiterOrderRef: string;
  callWaiterComment: string;
  callWaiterDismiss: string;
  askBillBadge: string;
  askBillTitle: string;
  soundEnable: string;
  tapDismiss: string;
  refresh: string;
  lock: string;
  liveSuffix: string;
  linkKitchen: string;
  linkWaiter: string;
  linkAdmin: string;
  featureDisabledTitle: string;
  featureDisabledBody: string;
};

const pickupEn: PickupMessages = {
  title: "Pickup queue",
  floor: "Pickup",
  language: "Language",
  hint: "Mark guest orders ready when the counter can hand them off.",
  loading: "Loading…",
  assistanceSection: "Waiter calls",
  emptyAssistance: "No waiter calls",
  assistanceAcknowledge: "Acknowledge",
  assistanceDone: "Done",
  assistanceAcknowledged: "Acknowledged",
  waitingSection: "Waiting orders",
  readySection: "Ready For Pickup Orders",
  emptyWaiting: "No guests waiting",
  emptyReady: "Nothing ready yet",
  markReady: "Mark ready",
  markPickedUp: "Picked up",
  cancel: "Cancel",
  ping: "Ping",
  pingSent: "Pinged",
  readyBadge: "Ready",
  callWaiterBadge: "Guest needs help",
  callWaiterTitle: "Call a waiter",
  callWaiterName: "Guest",
  callWaiterOrderRef: "Order / table",
  callWaiterComment: "Comment",
  callWaiterDismiss: "Got it",
  askBillBadge: "Guest asked for the bill",
  askBillTitle: "Ask for the bill",
  soundEnable: "Tap here to enable call-waiter sound + alerts",
  tapDismiss: "Tap to dismiss",
  refresh: "Refresh now",
  lock: "Lock",
  liveSuffix: "live alerts + auto-refresh",
  linkKitchen: "Kitchen",
  linkWaiter: "Waiter",
  linkAdmin: "Admin",
  featureDisabledTitle: "Pickup not in your package",
  featureDisabledBody:
    "Pickup is turned off. Request it under Admin → Package (email QikTik).",
};

const pickupAr: PickupMessages = {
  title: "طابور الاستلام",
  floor: "الاستلام",
  language: "اللغة",
  hint: "علّم الطلبات جاهزة عندما يمكن تسليمها من الكاونتر.",
  loading: "جاري التحميل…",
  assistanceSection: "استدعاءات النادل",
  emptyAssistance: "لا توجد استدعاءات",
  assistanceAcknowledge: "تم الاستلام",
  assistanceDone: "تم",
  assistanceAcknowledged: "مُستلم",
  waitingSection: "طلبات بالانتظار",
  readySection: "طلبات جاهزة للاستلام",
  emptyWaiting: "لا يوجد ضيوف بالانتظار",
  emptyReady: "لا شيء جاهز بعد",
  markReady: "جاهز",
  markPickedUp: "تم الاستلام",
  cancel: "إلغاء",
  ping: "تنبيه",
  pingSent: "تم التنبيه",
  readyBadge: "جاهز",
  callWaiterBadge: "الضيف يحتاج مساعدة",
  callWaiterTitle: "استدعاء نادل",
  callWaiterName: "الضيف",
  callWaiterOrderRef: "طلب / طاولة",
  callWaiterComment: "ملاحظة",
  callWaiterDismiss: "تم",
  askBillBadge: "الضيف طلب الفاتورة",
  askBillTitle: "طلب الفاتورة",
  soundEnable: "اضغط هنا لتفعيل صوت استدعاء النادل والتنبيهات",
  tapDismiss: "اضغط للإغلاق",
  refresh: "تحديث الآن",
  lock: "قفل",
  liveSuffix: "تنبيهات مباشرة وتحديث تلقائي",
  linkKitchen: "المطبخ",
  linkWaiter: "النادل",
  linkAdmin: "الإدارة",
  featureDisabledTitle: "الاستلام غير مفعّل في باقتك",
  featureDisabledBody: "نظام الاستلام متوقف. فعّله من الإدارة ← الباقة.",
};

const pickupHe: PickupMessages = {
  title: "תור איסוף",
  floor: "איסוף",
  language: "שפה",
  hint: "סמנו הזמנות כמוכנות כשאפשר למסור בדלפק.",
  loading: "טוען…",
  assistanceSection: "קריאות למלצר",
  emptyAssistance: "אין קריאות",
  assistanceAcknowledge: "אישור",
  assistanceDone: "בוצע",
  assistanceAcknowledged: "אושר",
  waitingSection: "הזמנות ממתינות",
  readySection: "הזמנות מוכנות לאיסוף",
  emptyWaiting: "אין אורחים ממתינים",
  emptyReady: "עדיין אין מוכנים",
  markReady: "סמן כמוכן",
  markPickedUp: "נאסף",
  cancel: "ביטול",
  ping: "פינג",
  pingSent: "נשלח",
  readyBadge: "מוכן",
  callWaiterBadge: "האורח צריך עזרה",
  callWaiterTitle: "קריאה למלצר",
  callWaiterName: "אורח",
  callWaiterOrderRef: "הזמנה / שולחן",
  callWaiterComment: "הערה",
  callWaiterDismiss: "הבנתי",
  askBillBadge: "האורח ביקש חשבון",
  askBillTitle: "בקשת חשבון",
  soundEnable: "לחצו כאן להפעלת צליל קריאת מלצר והתראות",
  tapDismiss: "לחצו לסגירה",
  refresh: "רענון עכשיו",
  lock: "נעילה",
  liveSuffix: "התראות חיות ורענון אוטומטי",
  linkKitchen: "מטבח",
  linkWaiter: "מלצר",
  linkAdmin: "ניהול",
  featureDisabledTitle: "איסוף אינו כלול בחבילה",
  featureDisabledBody: "איסוף כבוי. הפעילו תחת ניהול ← חבילה.",
};

const pickupRu: PickupMessages = {
  title: "Очередь самовывоза",
  floor: "Самовывоз",
  language: "Язык",
  hint: "Отметьте заказ готовым, когда его можно выдать на стойке.",
  loading: "Загрузка…",
  assistanceSection: "Вызовы официанта",
  emptyAssistance: "Нет вызовов",
  assistanceAcknowledge: "Принято",
  assistanceDone: "Готово",
  assistanceAcknowledged: "Принято",
  waitingSection: "Ожидающие заказы",
  readySection: "Заказы готовые к выдаче",
  emptyWaiting: "Нет ожидающих гостей",
  emptyReady: "Пока ничего не готово",
  markReady: "Готово",
  markPickedUp: "Забрали",
  cancel: "Отмена",
  ping: "Пинг",
  pingSent: "Отправлено",
  readyBadge: "Готово",
  callWaiterBadge: "Гостю нужна помощь",
  callWaiterTitle: "Вызов официанта",
  callWaiterName: "Гость",
  callWaiterOrderRef: "Заказ / стол",
  callWaiterComment: "Комментарий",
  callWaiterDismiss: "Понятно",
  askBillBadge: "Гость попросил счёт",
  askBillTitle: "Запрос счёта",
  soundEnable: "Нажмите, чтобы включить звук вызова официанта и оповещения",
  tapDismiss: "Нажмите, чтобы закрыть",
  refresh: "Обновить",
  lock: "Заблокировать",
  liveSuffix: "живые оповещения и автообновление",
  linkKitchen: "Кухня",
  linkWaiter: "Официант",
  linkAdmin: "Админ",
  featureDisabledTitle: "Самовывоз не входит в пакет",
  featureDisabledBody: "Самовывоз выключен. Включите в Админ → Пакет.",
};

export const pickupMessages: Record<Locale, PickupMessages> = {
  en: pickupEn,
  ar: pickupAr,
  he: pickupHe,
  ru: pickupRu,
};

export type StaffGateMessages = {
  badge: string;
  title: string;
  hint: string;
  password: string;
  unlock: string;
  wrongPassword: string;
  dbError: string;
  sessionExpired: string;
  guestEscape: string;
  language: string;
};

export const staffGateMessages: Record<Locale, StaffGateMessages> = {
  en: {
    badge: "Staff",
    title: "Staff login",
    hint: "Enter the staff password to open this board.",
    password: "Staff password",
    unlock: "Unlock",
    wrongPassword: "Wrong staff password",
    dbError: "Database error — try unlock again",
    sessionExpired: "Session expired",
    guestEscape: "Guest? Open menu — no password",
    language: "Language",
  },
  ar: {
    badge: "الموظفون",
    title: "دخول الموظفين",
    hint: "أدخل كلمة مرور الموظفين لفتح هذه الشاشة.",
    password: "كلمة مرور الموظفين",
    unlock: "فتح",
    wrongPassword: "كلمة مرور الموظفين غير صحيحة",
    dbError: "خطأ في قاعدة البيانات — حاول الفتح مرة أخرى",
    sessionExpired: "انتهت الجلسة",
    guestEscape: "ضيف؟ افتح القائمة بدون كلمة مرور",
    language: "اللغة",
  },
  he: {
    badge: "צוות",
    title: "כניסת צוות",
    hint: "הזינו את סיסמת הצוות כדי לפתוח את המסך.",
    password: "סיסמת צוות",
    unlock: "פתיחה",
    wrongPassword: "סיסמת צוות שגויה",
    dbError: "שגיאת מסד נתונים — נסו לפתוח שוב",
    sessionExpired: "פג תוקף ההפעלה",
    guestEscape: "אורח? לפתיחת התפריט בלי סיסמה",
    language: "שפה",
  },
  ru: {
    badge: "Персонал",
    title: "Вход для персонала",
    hint: "Введите пароль персонала, чтобы открыть этот экран.",
    password: "Пароль персонала",
    unlock: "Открыть",
    wrongPassword: "Неверный пароль персонала",
    dbError: "Ошибка базы данных — попробуйте снова",
    sessionExpired: "Сессия истекла",
    guestEscape: "Гость? Открыть меню без пароля",
    language: "Язык",
  },
};

export function getStoredStaffLocale(): Locale {
  try {
    const v = localStorage.getItem(STAFF_LOCALE_KEY);
    if (v && locales.includes(v as Locale)) return v as Locale;
  } catch {
    /* ignore */
  }
  return "ar";
}

export function setStoredStaffLocale(locale: Locale) {
  try {
    localStorage.setItem(STAFF_LOCALE_KEY, locale);
  } catch {
    /* ignore */
  }
}
