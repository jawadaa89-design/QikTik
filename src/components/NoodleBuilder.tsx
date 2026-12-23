"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { formatPrice } from "@/lib/utils";
import type { MenuCategory, MenuItem } from "@/lib/demo-data";

type Copy = {
  steps: string;
  next: string;
  back: string;
  add: string;
  chooseNoodles: string;
  chooseSauce: string;
  optionalToppings: string;
  noToppings: string;
  total: string;
  added: string;
  summary: string;
};

const COPY: Record<string, Copy> = {
  en: {
    steps: "Build your noodles in three steps",
    next: "Next",
    back: "Back",
    add: "Add to order",
    chooseNoodles: "Choose the noodles to continue.",
    chooseSauce: "Choose a sauce to add this dish.",
    optionalToppings: "Choose any toppings you want, or continue without toppings.",
    noToppings: "No toppings",
    total: "Total",
    added: "Added to your order.",
    summary: "Your noodles",
  },
  ar: {
    steps: "كوّن النودلز على ثلاث خطوات",
    next: "التالي",
    back: "السابق",
    add: "أضف للطلب",
    chooseNoodles: "اختر النودلز للمتابعة.",
    chooseSauce: "اختر الصلصة لإضافة هذا الطبق.",
    optionalToppings: "اختر الإضافات التي تريدها، أو تابع بدون إضافات.",
    noToppings: "بدون إضافات",
    total: "المجموع",
    added: "تمت الإضافة إلى طلبك.",
    summary: "النودلز الخاصة بك",
  },
  he: {
    steps: "הרכיבו את הנודלס בשלושה צעדים",
    next: "הבא",
    back: "הקודם",
    add: "הוסף להזמנה",
    chooseNoodles: "בחרו את הנודלס כדי להמשיך.",
    chooseSauce: "בחרו רוטב כדי להוסיף את המנה.",
    optionalToppings: "בחרו את התוספות שתרצו, או המשיכו בלי תוספות.",
    noToppings: "בלי תוספות",
    total: "סה״כ",
    added: "נוסף להזמנה.",
    summary: "הנודלס שלכם",
  },
  ru: {
    steps: "Соберите лапшу за три шага",
    next: "Далее",
    back: "Назад",
    add: "Добавить в заказ",
    chooseNoodles: "Выберите лапшу, чтобы продолжить.",
    chooseSauce: "Выберите соус, чтобы добавить блюдо.",
    optionalToppings: "Выберите добавки или продолжите без добавок.",
    noToppings: "Без добавок",
    total: "Итого",
    added: "Добавлено в заказ.",
    summary: "Ваша лапша",
  },
};

export function isNoodleBuilderCategory(
  venueSlug: string,
  category: MenuCategory | undefined
) {
  if (venueSlug !== "pandalina" || !category?.children) return false;
  const names = category.children.map((child) => child.name.trim());
  return (
    names.length === 3 &&
    names.some((name) => name.startsWith("1.")) &&
    names.some((name) => name.startsWith("2.")) &&
    names.some((name) => name.startsWith("3."))
  );
}

function priceOf(item: MenuItem) {
  const value = parseFloat(item.price || "0");
  return Number.isFinite(value) ? value : 0;
}

export function NoodleBuilder({
  category,
  canOrder,
  onAdd,
  search,
}: {
  category: MenuCategory;
  canOrder: boolean;
  onAdd: (item: MenuItem) => void;
  search: string;
}) {
  const locale = useLocale();
  const copy = COPY[locale] ?? COPY.en;
  const steps = useMemo(
    () =>
      [...(category.children ?? [])].sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { numeric: true })
      ),
    [category.children]
  );
  const [step, setStep] = useState(0);
  const [baseId, setBaseId] = useState<string | null>(null);
  const [toppingIds, setToppingIds] = useState<string[]>([]);
  const [sauceId, setSauceId] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [furthestStep, setFurthestStep] = useState(0);

  const bases = steps[0]?.items.filter((item) => item.available) ?? [];
  const toppings = steps[1]?.items.filter((item) => item.available) ?? [];
  const sauces = steps[2]?.items.filter((item) => item.available) ?? [];

  const base = bases.find((item) => item.id === baseId) ?? null;
  const chosenToppings = toppings.filter((item) => toppingIds.includes(item.id));
  const sauce = sauces.find((item) => item.id === sauceId) ?? null;

  const total =
    (base ? priceOf(base) : 0) +
    chosenToppings.reduce((sum, item) => sum + priceOf(item), 0) +
    (sauce ? priceOf(sauce) : 0);

  const query = search.trim().toLowerCase();
  const visible = (items: MenuItem[]) =>
    query
      ? items.filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        )
      : items;

  const currentItems = visible(step === 0 ? bases : step === 1 ? toppings : sauces);

  function goTo(nextStep: number) {
    setStep(nextStep);
    setFurthestStep((current) => Math.max(current, nextStep));
    setAdded(false);
    window.setTimeout(() => {
      document
        .getElementById("noodle-builder")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  function choose(item: MenuItem) {
    setAdded(false);
    if (step === 0) {
      setBaseId(item.id);
      return;
    }
    if (step === 1) {
      setToppingIds((prev) =>
        prev.includes(item.id)
          ? prev.filter((id) => id !== item.id)
          : [...prev, item.id]
      );
      return;
    }
    setSauceId(item.id);
  }

  function isChosen(item: MenuItem) {
    if (step === 0) return item.id === baseId;
    if (step === 1) return toppingIds.includes(item.id);
    return item.id === sauceId;
  }

  function addDish() {
    if (!base || !sauce || !canOrder) return;
    const toppingKey = [...chosenToppings.map((item) => item.id)].sort().join(",");
    const toppingText =
      chosenToppings.length > 0
        ? chosenToppings.map((item) => item.name).join(", ")
        : copy.noToppings;
    const item: MenuItem = {
      id: `noodle-builder:${base.id}:${toppingKey}:${sauce.id}`,
      name: `${base.name} · ${toppingText} · ${sauce.name}`,
      description: `${steps[0]?.name ?? ""}: ${base.name}. ${steps[1]?.name ?? ""}: ${toppingText}. ${steps[2]?.name ?? ""}: ${sauce.name}.`,
      price: total.toFixed(2),
      allergens: [],
      route: "MAIN_KITCHEN",
      available: true,
    };
    onAdd(item);
    setBaseId(null);
    setToppingIds([]);
    setSauceId(null);
    setStep(0);
    setFurthestStep(0);
    setAdded(true);
  }

  const canContinue =
    step === 0 ? Boolean(base) : step === 2 ? Boolean(base && sauce) : true;

  return (
    <div id="noodle-builder" className="scroll-mt-28 space-y-4">
      <p className="text-sm text-ink-soft/75">{copy.steps}</p>

      <ol className="grid grid-cols-3 gap-2">
        {steps.map((child, index) => {
          const active = index === step;
          const done =
            (index === 0 && Boolean(base)) ||
            (index === 1 && step > 1) ||
            (index === 2 && Boolean(sauce));
          return (
            <li key={child.id}>
              <button
                type="button"
                onClick={() => {
                  if (index <= furthestStep && (index === 0 || base)) goTo(index);
                }}
                disabled={index > furthestStep || (index > 0 && !base)}
                aria-current={active ? "step" : undefined}
                className={`flex min-h-[3.25rem] w-full items-center justify-center rounded-xl border px-2 py-2 text-center text-xs font-semibold leading-snug transition disabled:opacity-40 ${
                  active
                    ? "border-brass bg-brass text-[#0c100e]"
                    : done
                      ? "border-brass/40 bg-brass/10 text-ink"
                      : "border-white/10 bg-white/[0.04] text-ink-soft"
                }`}
              >
                {child.name}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="guest-panel rounded-2xl px-3 py-3 text-sm">
        <p className="text-xs font-semibold text-ink-soft/70">{copy.summary}</p>
        <p className="mt-1 text-ink">
          {base ? base.name : "—"}
          {" · "}
          {chosenToppings.length > 0
            ? chosenToppings.map((item) => item.name).join(", ")
            : step > 1
              ? copy.noToppings
              : "—"}
          {" · "}
          {sauce ? sauce.name : "—"}
        </p>
        <p className="mt-1 font-semibold text-brass">
          {copy.total}: {formatPrice(total)}
        </p>
      </div>

      <h2 className="pt-1 font-display text-xl font-semibold text-ink">
        {steps[step]?.name}
      </h2>
      {step === 1 ? (
        <p className="text-xs text-ink-soft/65">{copy.optionalToppings}</p>
      ) : null}
      {step === 0 && !base ? (
        <p className="text-xs text-ink-soft/65">{copy.chooseNoodles}</p>
      ) : null}
      {step === 2 && !sauce ? (
        <p className="text-xs text-ink-soft/65">{copy.chooseSauce}</p>
      ) : null}

      <div className="flex flex-col gap-2.5">
        {currentItems.map((item) => {
          const chosen = isChosen(item);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => choose(item)}
              aria-pressed={chosen}
              className={`guest-panel flex w-full items-start gap-3 rounded-2xl p-3 text-start transition hover:border-brass/30 ${
                chosen ? "border-brass/60 bg-brass/[0.10]" : ""
              }`}
            >
              <span
                aria-hidden
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border text-xs font-bold ${
                  step === 1 ? "rounded-md" : "rounded-full"
                } ${
                  chosen
                    ? "border-brass bg-brass text-[#0c100e]"
                    : "border-white/25 text-transparent"
                }`}
              >
                ✓
              </span>
              {item.imageUrl ? (
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white/5">
                  <Image
                    src={item.imageUrl}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </span>
              ) : null}
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{item.name}</span>
                {item.description ? (
                  <span className="mt-0.5 block text-xs text-ink-soft/65">
                    {item.description}
                  </span>
                ) : null}
              </span>
              <span className="shrink-0 font-display text-base font-semibold text-brass">
                {step === 1 || step === 2 ? "+" : ""}
                {formatPrice(priceOf(item))}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex gap-2 pt-1">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="min-h-12 flex-1 rounded-2xl border border-white/15 px-4 text-sm font-semibold text-ink"
          >
            {copy.back}
          </button>
        ) : null}
        {step < 2 ? (
          <button
            type="button"
            disabled={!canContinue}
            onClick={() => goTo(step + 1)}
            className="min-h-12 flex-[2] rounded-2xl bg-brass px-4 text-sm font-bold text-[#0c100e] disabled:opacity-40"
          >
            {copy.next}
          </button>
        ) : canOrder ? (
          <button
            type="button"
            disabled={!canContinue}
            onClick={addDish}
            className="min-h-12 flex-[2] rounded-2xl bg-brass px-4 text-sm font-bold text-[#0c100e] disabled:opacity-40"
          >
            {copy.add} · {formatPrice(total)}
          </button>
        ) : null}
      </div>

      {added ? (
        <p role="status" className="text-center text-sm font-semibold text-brass">
          {copy.added}
        </p>
      ) : null}
    </div>
  );
}
