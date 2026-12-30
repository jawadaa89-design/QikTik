"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { BillEstimateBar } from "@/components/BillEstimateBar";
import { CallWaiterBellIcon } from "@/components/CallWaiterBellIcon";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MenuItemDetailSheet } from "@/components/MenuItemDetailSheet";
import { OpenPositionsDialog } from "@/components/OpenPositionsDialog";
import {
  NoodleBuilder,
  isNoodleBuilderCategory,
} from "@/components/NoodleBuilder";
import { QikTikLogo } from "@/components/QikTikLogo";
import { LogoSparkles } from "@/components/LogoSparkles";
import { VenueLogo } from "@/components/VenueLogo";
import { VenueContactIcons } from "@/components/VenueContactIcons";
import { GoogleRatingBadge } from "@/components/GoogleRatingBadge";
import {
  GuestLowerBackdrop,
  guestLowerPageClass,
} from "@/components/GuestLowerBackdrop";
import { useBillEstimate } from "@/hooks/useBillEstimate";
import { usePinnedMenuCategory } from "@/hooks/usePinnedMenuCategory";
import { formatPrice } from "@/lib/utils";
import { useVenueSlug } from "@/components/VenueProvider";
import {
  useVenueBrand,
  useVenueHeroSrc,
} from "@/components/VenueThemeProvider";
import {
  DEFAULT_HOME_HERO_PERCENT,
  normalizeHomeHeroPercent,
} from "@/lib/venue-brand";
import { externalHref } from "@/lib/venue-brand";
import {
  buildWhatsAppOrderMessage,
  whatsappOrderHref,
} from "@/lib/whatsapp-order";
import {
  venueAskBillPath,
  venueCallWaiterPath,
  venueOrderTablePath,
  venuePickupPath,
} from "@/lib/venue-paths";
import type { MenuCategory, MenuItem } from "@/lib/demo-data";
import type { Locale } from "@/i18n/config";

const VISITOR_KEY = "qiktik_visitor_id";

function getOrCreateVisitorId(): string | null {
  try {
    let id = localStorage.getItem(VISITOR_KEY)?.trim() || "";
    if (!id || id.length < 8) {
      id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

type Props = {
  venueName: string;
  categories: MenuCategory[];
  /** Menu+alerts: call waiter from the public menu (no table token). */
  enableCallWaiter?: boolean;
  /** Menu+ordering: enter table number → register & order. */
  enableOrderAtTable?: boolean;
  /** Menu+pickup: register for pickup notifications from the menu. */
  enablePickup?: boolean;
  /** Menu + WhatsApp ordering: select items and send a delivery order on WhatsApp. */
  enableWhatsAppOrder?: boolean;
  /** Hide items and show a coming-soon placeholder. */
  comingSoon?: boolean;
};

/** Public digital menu — restaurant home; optional pickup / call-waiter / order-at-table. */
export function BrowseMenuClient({
  venueName,
  categories,
  enableCallWaiter = false,
  enableOrderAtTable = false,
  enablePickup = false,
  enableWhatsAppOrder = false,
  comingSoon = false,
}: Props) {
  const t = useTranslations("common");
  const tMenu = useTranslations("menu");
  const tPickup = useTranslations("pickup");
  const tClub = useTranslations("membersClub");
  const locale = useLocale() as Locale;
  const venueSlug = useVenueSlug();
  const heroSrc = useVenueHeroSrc();
  const {
    billEstimateEnabled,
    tagline,
    lowerBackgroundColor,
    membersClubUrl,
    phone,
    openPositionsEnabled,
    openPositionsImageUrl,
    homeHeroPercent,
  } = useVenueBrand();
  const upperPercent = normalizeHomeHeroPercent(homeHeroPercent);
  const lowerPercent = 100 - upperPercent;
  const customHomeSplit = upperPercent !== DEFAULT_HOME_HERO_PERCENT;
  const [openPositionsOpen, setOpenPositionsOpen] = useState(false);
  const membersClubHref = externalHref(membersClubUrl);
  const lowerColor = lowerBackgroundColor || "#141414";
  const estimateOn = enableWhatsAppOrder || billEstimateEnabled !== false;
  const {
    lines: estimateLines,
    total: estimateTotal,
    count: estimateCount,
    isSelected: isEstimateSelected,
    toggle: toggleEstimate,
    add: addEstimate,
    setQuantity: setEstimateQuantity,
    clear: clearEstimate,
  } = useBillEstimate(venueSlug);
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? "");
  const [activeSubId, setActiveSubId] = useState<string | "all">("all");
  const [search, setSearch] = useState("");
  /** Landing first — menu items expand below Call waiter after guest taps Menu. */
  const [menuOpen, setMenuOpen] = useState(false);
  const [detailItem, setDetailItem] = useState<MenuItem | null>(null);
  const [orderFullName, setOrderFullName] = useState("");
  const [orderAddress, setOrderAddress] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [orderDetailsOpen, setOrderDetailsOpen] = useState(false);
  const [orderMinimized, setOrderMinimized] = useState(false);
  const menuSectionRef = useRef<HTMLDivElement | null>(null);
  const { barRef: categoryBarRef, listRef: menuListRef, keepBarPinned } =
    usePinnedMenuCategory(
      menuOpen,
      `${activeCategory}:${activeSubId}:${search}:${menuOpen ? "1" : "0"}`
    );
  const homeHeaderRef = useRef<HTMLElement | null>(null);
  const [homeBottomInset, setHomeBottomInset] = useState(0);
  const [orderPanelMaxHeight, setOrderPanelMaxHeight] = useState<number | null>(null);

  const whatsappHref = useMemo(() => {
    if (!enableWhatsAppOrder || estimateCount <= 0) return null;
    const message = buildWhatsAppOrderMessage({
      lines: estimateLines,
      total: estimateTotal,
      intro: tMenu("whatsappOrderIntro", { venue: venueName }),
      totalLabel: tMenu("whatsappTotal"),
      deliveryLabel: tMenu("whatsappDelivery"),
      fullName: orderFullName,
      phoneNumber: orderPhone,
      address: orderAddress,
      fullNameLabel: tMenu("whatsappFullName"),
      phoneNumberLabel: tMenu("whatsappPhone"),
      addressLabel: tMenu("whatsappAddress"),
    });
    return whatsappOrderHref(phone, message);
  }, [
    enableWhatsAppOrder,
    estimateCount,
    estimateLines,
    estimateTotal,
    orderAddress,
    orderFullName,
    orderPhone,
    phone,
    tMenu,
    venueName,
  ]);

  function toggleMenu() {
    setMenuOpen((open) => {
      const next = !open;
      if (next) {
        // Wait for menu DOM, then scroll it into view under the buttons
        window.setTimeout(() => {
          menuSectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 80);
      } else {
        if (enableWhatsAppOrder) setOrderMinimized(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        document
          .querySelector(".venue-theme")
          ?.scrollTo({ top: 0, behavior: "smooth" });
        document
          .querySelector("[data-qiktik-scroll]")
          ?.scrollTo({ top: 0, behavior: "smooth" });
      }
      return next;
    });
  }

  // While the menu is closed, keep the home actions fully above the fixed order summary.
  useEffect(() => {
    if (menuOpen || !estimateOn || estimateCount <= 0) {
      setHomeBottomInset(0);
      setOrderPanelMaxHeight(null);
      return;
    }

    let frame = 0;
    const adjust = () => {
      const panel = document.querySelector<HTMLElement>("[data-bill-estimate]");
      const header = homeHeaderRef.current;
      const scroller =
        document.querySelector<HTMLElement>("[data-qiktik-scroll]") ??
        document.querySelector<HTMLElement>(".venue-theme");
      if (!panel || !header || !scroller) return;

      const panelRect = panel.getBoundingClientRect();
      const scrollerBottom = scroller.getBoundingClientRect().bottom;
      const inset = Math.max(0, Math.ceil(scrollerBottom - panelRect.top + 8));
      setHomeBottomInset((current) => (Math.abs(current - inset) > 1 ? inset : current));

      const menuButton = header.querySelector<HTMLElement>("button[aria-expanded]");
      const actions = menuButton?.parentElement;
      if (!actions) return;

      // A tall order panel, such as open delivery details, cannot fit under the
      // home actions. Keep it shorter and let its contents scroll inside.
      const actionsBottom = Math.max(
        actions.getBoundingClientRect().bottom,
        ...[...actions.querySelectorAll("button, a")].map(
          (el) => el.getBoundingClientRect().bottom
        )
      );
      const overlap = actionsBottom + 8 - panelRect.top;
      const viewportHeight = window.innerHeight;
      const naturalTooTall = panel.scrollHeight > viewportHeight * 0.36;
      if (overlap > 1 || (naturalTooTall && orderPanelMaxHeight != null)) {
        const limit = naturalTooTall
          ? Math.floor(viewportHeight * 0.34)
          : Math.floor(panelRect.height - Math.max(overlap, 0));
        const nextMax = Math.max(120, limit);
        setOrderPanelMaxHeight((current) =>
          current != null && Math.abs(current - nextMax) <= 1 ? current : nextMax
        );
      } else if (!naturalTooTall && orderPanelMaxHeight != null && overlap <= 1) {
        setOrderPanelMaxHeight(null);
      }
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(adjust);
    };

    schedule();
    const observer = new ResizeObserver(schedule);
    const observePanel = () => {
      const panel = document.querySelector<HTMLElement>("[data-bill-estimate]");
      if (panel) observer.observe(panel);
    };
    observePanel();
    if (homeHeaderRef.current) observer.observe(homeHeaderRef.current);
    const mutations = new MutationObserver(() => {
      observePanel();
      schedule();
    });
    mutations.observe(document.body, { childList: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [
    menuOpen,
    estimateOn,
    estimateCount,
    orderMinimized,
    orderDetailsOpen,
    homeBottomInset,
    orderPanelMaxHeight,
  ]);

  // Count unique guest visits to the restaurant home / digital menu (once per browser per day).
  useEffect(() => {
    const visitorId = getOrCreateVisitorId();
    if (!visitorId || !venueSlug) return;
    void fetch("/api/v1/menu/access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId, venueSlug }),
      keepalive: true,
    }).catch(() => {
      /* ignore analytics failures */
    });
  }, [venueSlug]);

  const current = categories.find((c) => c.id === activeCategory) ?? categories[0];
  const noodleBuilder = isNoodleBuilderCategory(venueSlug, current);
  const children = noodleBuilder ? [] : (current?.children ?? []);

  const sections = useMemo(() => {
    if (!current) return [] as { id: string; name: string; items: MenuItem[] }[];

    const match = (item: MenuItem) =>
      !search ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    if (children.length === 0) {
      return [
        {
          id: current.id,
          name: current.name,
          items: current.items.filter(match),
        },
      ];
    }

    const parentSection =
      current.items.length > 0
        ? [{ id: current.id, name: current.name, items: current.items.filter(match) }]
        : [];

    const childSections = children.map((c) => ({
      id: c.id,
      name: c.name,
      items: c.items.filter(match),
    }));

    const all = [...parentSection, ...childSections];
    if (activeSubId === "all") return all.filter((s) => s.items.length > 0);
    return all.filter((s) => s.id === activeSubId);
  }, [current, children, search, activeSubId]);

  const detailSiblings = useMemo(() => {
    if (!detailItem) return [] as MenuItem[];
    for (const section of sections) {
      if (section.items.some((entry) => entry.id === detailItem.id)) {
        return section.items;
      }
    }
    return [detailItem];
  }, [detailItem, sections]);

  function selectCategory(id: string) {
    keepBarPinned();
    setActiveCategory(id);
    setActiveSubId("all");
  }

  function selectSubCategory(id: string | "all") {
    keepBarPinned();
    setActiveSubId(id);
  }

  const stageBtn =
    "inline-flex w-full min-h-[2.35rem] min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden rounded-2xl px-3 text-[0.95rem] font-semibold transition disabled:opacity-55 md:min-h-[3.25rem] md:gap-2.5 md:px-4 md:py-3.5 md:text-base";
  const stageOutlineBtn = `${stageBtn} border border-white/20 bg-transparent text-ink hover:bg-white/[0.04]`;

  // Menu only and Menu + WhatsApp ordering have no other package actions,
  // so the menu button stays compact and centered in the button area.
  const compactMenuButton =
    !enableOrderAtTable && !enablePickup && !enableCallWaiter;

  function guestActions(variant: "stage" | "compact") {
    const stage = variant === "stage";
    const compactStageMenu = stage && compactMenuButton;
    return (
      <div
        className={
          stage
            ? compactMenuButton
              ? "flex h-full min-h-0 w-full min-w-0 flex-1 flex-col items-center justify-center gap-1 md:h-auto md:flex-none md:gap-2.5"
              : "flex h-full min-h-0 w-full min-w-0 flex-1 flex-col gap-1 md:h-auto md:flex-none md:gap-2.5"
            : "space-y-2.5"
        }
      >
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          className={
            compactStageMenu
              ? "inline-flex min-h-[3.75rem] w-auto min-w-[15rem] max-w-full shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-brass px-8 py-3 text-base font-bold text-[#0c100e] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition hover:brightness-105 md:min-h-[3.25rem] md:min-w-[13rem] md:gap-2.5 md:px-8 md:py-2.5 md:text-base"
              : stage
              ? `${stageBtn} bg-brass font-bold text-[#0c100e] shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:brightness-105`
              : `guest-panel inline-flex w-full items-center justify-center rounded-2xl px-4 py-3.5 text-center transition ${
                  menuOpen ? "border-brass/45 bg-brass/15" : "hover:border-brass/35"
                }`
          }
        >
          {stage ? (
            <svg className="shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 4.5h9.5a2 2 0 0 1 2 2V20l-4.25-2.2L9 20V6.5a2 2 0 0 1 2-2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 4.5h-3A1.5 1.5 0 0 0 4.5 6v14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : null}
          <span className="min-w-0 leading-tight">
            {menuOpen ? t("closeMenu") : t("viewMenu")}
          </span>
        </button>

        {membersClubHref ? (
          <a
            href={membersClubHref}
            target="_blank"
            rel="noopener noreferrer"
            className={
              stage
                ? `${stageOutlineBtn} border-brass/55 font-bold text-brass hover:bg-brass/10`
                : "inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-brass/55 bg-brass/10 px-4 py-3.5 text-center text-base font-bold text-brass transition hover:bg-brass/18"
            }
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
              className="shrink-0 text-brass"
            >
              <rect
                x="3"
                y="6"
                width="18"
                height="12"
                rx="2.2"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="8.2" cy="12" r="1.7" fill="currentColor" />
              <path
                d="M12 10.2h6M12 13.8h4.2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="min-w-0 leading-tight">{tClub("label")}</span>
          </a>
        ) : null}

        {enableOrderAtTable && enablePickup ? (
          <div
            className={
              stage
                ? "flex min-h-[2.35rem] w-full min-w-0 flex-1 gap-1.5 md:min-h-0 md:flex-none md:gap-2.5"
                : "flex w-full gap-2.5"
            }
          >
            <Link
              href={venueOrderTablePath(venueSlug, locale)}
              className={
                stage
                  ? `${stageOutlineBtn} px-2`
                  : "btn-primary inline-flex min-w-0 flex-1 items-center justify-center gap-2 px-3 py-3 text-sm font-bold"
              }
            >
              {stage ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-brass">
                  <path
                    d="M4.5 7.5h15"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 7.5V18a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 18V7.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 7.5V6a3 3 0 0 1 6 0v1.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              ) : null}
              <span className="min-w-0 leading-tight">
                {stage ? tMenu("orderShort") : tMenu("orderAtTable")}
              </span>
            </Link>
            <Link
              href={`${venuePickupPath(venueSlug, locale)}/register`}
              className={
                stage
                  ? `${stageOutlineBtn} px-2`
                  : "btn-primary inline-flex min-w-0 flex-1 items-center justify-center gap-2 px-3 py-3 text-sm font-bold"
              }
            >
              {stage ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-brass">
                  <path
                    d="M7.5 9V7.2A4.5 4.5 0 0 1 12 2.7 4.5 4.5 0 0 1 16.5 7.2V9"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M5.5 9h13l-.7 10.2a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5.5 9Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}
              <span className="min-w-0 leading-tight">{tPickup("pickupShort")}</span>
            </Link>
          </div>
        ) : enablePickup ? (
          <Link
            href={`${venuePickupPath(venueSlug, locale)}/register`}
            className={
              stage
                ? stageOutlineBtn
                : "btn-primary inline-flex w-full flex-col items-center justify-center gap-0.5 px-4 py-3.5 text-center"
            }
          >
            {stage ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-brass">
                <path
                  d="M7.5 9V7.2A4.5 4.5 0 0 1 12 2.7 4.5 4.5 0 0 1 16.5 7.2V9"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M5.5 9h13l-.7 10.2a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5.5 9Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
            <span className="min-w-0 leading-tight">
              {stage ? tPickup("pickupShort") : tPickup("registerCta")}
            </span>
            {!stage ? (
              <span className="text-xs font-medium leading-snug text-[#0c100e]/75">
                {tPickup("subtitle")}
              </span>
            ) : null}
          </Link>
        ) : enableOrderAtTable ? (
          <Link
            href={venueOrderTablePath(venueSlug, locale)}
            className={
              stage
                ? stageOutlineBtn
                : "btn-primary inline-flex w-full items-center justify-center px-4 py-3 text-sm font-bold"
            }
          >
            {tMenu("orderAtTable")}
          </Link>
        ) : null}

        {enableCallWaiter ? (
          <div
            className={
              stage
                ? "flex min-h-[2.35rem] w-full min-w-0 flex-1 gap-1.5 md:min-h-0 md:flex-none md:gap-2.5"
                : "flex w-full flex-col gap-2.5"
            }
          >
            <Link
              href={venueCallWaiterPath(venueSlug, locale)}
              className={
                stage
                  ? `${stageOutlineBtn} px-2`
                  : "inline-flex w-full items-center justify-center gap-2 rounded-xl border border-alert/40 bg-alert/15 px-4 py-3 text-sm font-bold text-alert transition hover:bg-alert/25"
              }
            >
              <CallWaiterBellIcon
                size={22}
                className={stage ? "shrink-0 text-brass" : undefined}
              />
              <span className="min-w-0 leading-tight">{tPickup("callWaiter")}</span>
            </Link>
            <Link
              href={venueAskBillPath(venueSlug, locale)}
              className={
                stage
                  ? `${stageOutlineBtn} px-2`
                  : "inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brass/35 bg-brass/10 px-4 py-3 text-sm font-bold text-brass transition hover:bg-brass/20"
              }
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className={stage ? "shrink-0 text-brass" : undefined}
              >
                <path
                  d="M7 3.5h10a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M8.5 8h7M8.5 12h7M8.5 16h4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
              <span className="min-w-0 leading-tight">{tPickup("askBill")}</span>
            </Link>
          </div>
        ) : null}

        {openPositionsEnabled ? (
          <button
            type="button"
            onClick={() => setOpenPositionsOpen(true)}
            className={
              compactStageMenu
                ? "inline-flex min-h-[3.25rem] w-auto min-w-[15rem] max-w-full shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-2xl border border-brass/55 bg-brass/10 px-8 py-2.5 text-base font-bold text-brass transition hover:bg-brass/18 md:min-w-[13rem]"
                : stage
                ? `${stageOutlineBtn} border-brass/55 font-bold text-brass hover:bg-brass/10`
                : "inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-brass/55 bg-brass/10 px-4 py-3.5 text-center text-base font-bold text-brass transition hover:bg-brass/18"
            }
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
              className="shrink-0 text-brass"
            >
              <rect
                x="3"
                y="7"
                width="18"
                height="13"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M3 12h18"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
            <span className="min-w-0 leading-tight">{t("openPositions")}</span>
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={`guest-shell ${
        menuOpen
          ? "pb-4"
          : `flex min-h-0 w-full min-w-0 flex-1 flex-col pb-0 ${
              customHomeSplit ? "" : "md:min-h-0 md:flex-none"
            }`
      }`}
    >
      {/* Stage landing always stays; menu opens below Call waiter.
          Closed stage is locked to the viewport height so CTAs stay on-screen
          without page scroll; branding/logo scale down on short phones. */}
      <header
        ref={homeHeaderRef}
        className={`relative isolate w-full min-w-0 animate-rise ${
          menuOpen
            ? "min-h-[var(--app-height,100svh)] overflow-hidden md:min-h-0"
            : `flex h-full min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden ${
                customHomeSplit ? "" : "md:h-auto md:flex-none md:overflow-visible"
              }`
        }`}
        style={{
          backgroundColor: lowerColor,
          ...(!menuOpen && homeBottomInset > 0
            ? { paddingBottom: homeBottomInset }
            : {}),
        }}
      >
        <div
          className={`relative z-10 flex w-full min-w-0 flex-col ${
            menuOpen
              ? "min-h-[var(--app-height,100svh)] md:min-h-0"
              : `h-full min-h-0 w-full min-w-0 flex-1 ${
                  customHomeSplit ? "" : "md:h-auto md:min-h-0 md:flex-none"
                }`
          }`}
        >
          {/* Cafe photo. Branding sets the upper share; 30 keeps the previous home split. */}
          <div
            className={`relative flex min-h-0 w-full min-w-0 basis-0 flex-col overflow-hidden ${
              customHomeSplit
                ? ""
                : "flex-[3] md:h-[min(32vh,260px)] md:flex-none md:basis-auto"
            }`}
            style={
              customHomeSplit
                ? { flexGrow: upperPercent, flexBasis: 0 }
                : undefined
            }
          >
            <Image
              src={heroSrc}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/40" />
            <div className="relative z-10 flex w-full min-w-0 shrink-0 items-center justify-between gap-3 px-4 pt-2">
              <LanguageSwitcher className="shrink-0 [&_select]:h-8 [&_select]:border-white/20 [&_select]:bg-black/40 [&_select]:py-0 [&_select]:backdrop-blur-sm" />
              <QikTikLogo className="!h-6 !w-auto !rounded-md !bg-black/30 !p-1 !backdrop-blur-sm" />
            </div>
          </div>

          {/* Dark sheet; logo half overlaps the photo. */}
          <div
            className={`relative z-10 -mt-4 flex min-h-0 w-full min-w-0 basis-0 flex-col rounded-t-[1.75rem] px-3 pb-1.5 pt-0 shadow-[0_-20px_40px_rgba(0,0,0,0.45)] md:px-5 md:pb-4 ${
              customHomeSplit
                ? ""
                : "flex-[7] md:flex-none md:basis-auto"
            } ${guestLowerPageClass}`}
            style={{
              backgroundColor: lowerColor,
              ...(customHomeSplit
                ? { flexGrow: lowerPercent, flexBasis: 0 }
                : {}),
            }}
          >
            <GuestLowerBackdrop className="rounded-t-[1.75rem]" />
            <div className="relative z-10 mx-auto mt-1.5 h-1 w-10 shrink-0 rounded-full bg-white/25" />

            <div
              className={`relative z-10 flex min-h-0 w-full min-w-0 flex-1 flex-col ${
                customHomeSplit ? "" : "md:flex-none"
              }`}
            >
              <div className="guest-home-brand flex shrink-0 flex-col items-center px-2 text-center">
                <span className="guest-home-logo-wrap">
                  <LogoSparkles />
                  <VenueLogo
                    alt={venueName}
                    width={176}
                    height={176}
                    className="guest-home-logo relative z-20 rounded-full object-cover shadow-[0_16px_40px_rgba(0,0,0,0.55)] ring-[3px] ring-brass/85 ring-offset-2"
                    style={{ ["--tw-ring-offset-color" as string]: lowerColor }}
                    priority
                  />
                </span>
                <h1 className="mt-1.5 font-display text-[1.5rem] font-semibold leading-tight tracking-tight text-ink md:mt-2 md:text-[1.6rem]">
                  {venueName}
                </h1>
                <p className="guest-home-tagline mt-0.5 text-sm font-medium text-ink-soft/70">
                  {tagline?.trim() || t("homeTagline")}
                </p>
                <GoogleRatingBadge className="mt-1" />
                <VenueContactIcons className="mt-1.5 max-w-full" />
              </div>

              <div className="mx-auto mb-1 mt-1 h-px w-full max-w-[11rem] shrink-0 bg-white/12" />

              {/* Full-bleed CTAs on mobile — less side inset than the branding block */}
              <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col pb-1 md:flex-none">
                {guestActions("stage")}
              </div>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          ref={menuSectionRef}
          className={`relative isolate overflow-x-clip border-t border-white/10 ${guestLowerPageClass}`}
          style={{ backgroundColor: lowerColor }}
        >
          <GuestLowerBackdrop />
          {comingSoon ? (
            <section className="flex flex-col items-center px-5 py-16 text-center">
              <p className="font-display text-2xl font-semibold text-ink animate-rise">
                {tMenu("comingSoon")}
              </p>
              <p className="mt-3 max-w-sm text-sm text-ink-soft/65 animate-rise">
                {tMenu("comingSoonBody")}
              </p>
            </section>
          ) : (
            <>
              <div className="px-4 pt-4">
                <input
                  type="search"
                  placeholder={t("search")}
                  value={search}
                  onChange={(e) => {
                    keepBarPinned();
                    setSearch(e.target.value);
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 outline-none focus:border-brass/40"
                />
              </div>

              {categories.length > 0 ? (
                <div
                  ref={categoryBarRef}
                  className="sticky top-0 z-30 border-b border-white/5 px-4 py-3 backdrop-blur-md"
                  style={{ backgroundColor: `${lowerColor}f2` }}
                >
                  <div className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {categories.map((cat) => {
                      const on = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => selectCategory(cat.id)}
                          className={`shrink-0 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                            on
                              ? "bg-brass text-[#0c100e]"
                              : "bg-white/[0.05] text-ink-soft hover:bg-white/[0.08]"
                          }`}
                        >
                          {cat.name}
                        </button>
                      );
                    })}
                  </div>
                  {children.length > 0 && (
                    <div className="mt-2 flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      <button
                        type="button"
                        onClick={() => selectSubCategory("all")}
                        className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          activeSubId === "all"
                            ? "bg-white/15 text-ink"
                            : "text-ink-soft/70 hover:text-ink"
                        }`}
                      >
                        {t("all")}
                      </button>
                      {current && current.items.length > 0 && (
                        <button
                          type="button"
                          onClick={() => selectSubCategory(current.id)}
                          className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                            activeSubId === current.id
                              ? "bg-white/15 text-ink"
                              : "text-ink-soft/70 hover:text-ink"
                          }`}
                        >
                          {current.name}
                        </button>
                      )}
                      {children.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => selectSubCategory(sub.id)}
                          className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                            activeSubId === sub.id
                              ? "bg-white/15 text-ink"
                              : "text-ink-soft/70 hover:text-ink"
                          }`}
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : null}

              <section ref={menuListRef} className="flex flex-col gap-2.5 px-4 py-5">
                {noodleBuilder && current ? (
                  <NoodleBuilder
                    category={current}
                    canOrder={estimateOn}
                    onAdd={addEstimate}
                    search={search}
                  />
                ) : (
                sections.map((section) => (
                  <div key={section.id} className="space-y-2.5">
                    <h2 className="pt-1 font-display text-xl font-semibold text-ink animate-rise">
                      {section.name}
                    </h2>
                    {section.items.map((item) => {
                      const extrasCount = item.additionals?.length ?? 0;
                      const selected =
                        estimateOn && isEstimateSelected(item.id);
                      return (
                        <article
                          key={item.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setDetailItem(item)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setDetailItem(item);
                            }
                          }}
                          className={`guest-panel flex w-full cursor-pointer gap-3 rounded-2xl p-3 text-start transition hover:border-brass/30 ${
                            selected ? "border-brass/35 bg-brass/[0.06]" : ""
                          }`}
                        >
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white/5">
                            {item.imageUrl ? (
                              <Image
                                src={item.imageUrl}
                                alt=""
                                fill
                                sizes="80px"
                                className={`object-cover ${
                                  item.available ? "" : "grayscale"
                                }`}
                              />
                            ) : null}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-ink">{item.name}</h3>
                            {item.description ? (
                              <p className="mt-0.5 line-clamp-2 text-xs text-ink-soft/65">
                                {item.description}
                              </p>
                            ) : null}
                            {extrasCount > 0 ? (
                              <p className="mt-1 text-[11px] text-ink-soft/45">
                                {tMenu("extrasAvailable", { count: extrasCount })}
                              </p>
                            ) : null}
                            <div className="mt-2 flex items-center justify-between gap-2">
                              <span
                                className={`font-display text-lg font-semibold ${
                                  item.available
                                    ? "text-brass"
                                    : "text-ink-soft/40"
                                }`}
                              >
                                {formatPrice(item.price)}
                              </span>
                              {!item.available ? (
                                <span className="rounded-lg border border-alert/25 bg-alert/10 px-2.5 py-1.5 text-[11px] font-semibold text-alert">
                                  {tMenu("soldOut")}
                                </span>
                              ) : estimateOn ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleEstimate(item);
                                  }}
                                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                    selected
                                      ? "border border-white/20 bg-white/[0.06] text-ink-soft"
                                      : "border border-brass/40 bg-brass/10 text-brass hover:bg-brass hover:text-[#0c100e]"
                                  }`}
                                >
                                  {selected
                                    ? tMenu("removeFromCalculation")
                                    : enableWhatsAppOrder
                                      ? tMenu("addToOrder")
                                      : tMenu("addToCalculation")}
                                </button>
                              ) : null}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ))
                )}
                {!noodleBuilder && (categories.length === 0 ||
                  sections.every((s) => s.items.length === 0)) && (
                  <p className="py-10 text-center text-sm text-ink-soft/50">—</p>
                )}
              </section>
              {estimateOn && estimateCount > 0 ? (
                <div
                  className={
                    enableWhatsAppOrder
                      ? orderMinimized
                        ? "h-28"
                        : orderDetailsOpen
                          ? "h-[35rem]"
                          : "h-80"
                      : "h-64"
                  }
                  aria-hidden
                />
              ) : null}
            </>
          )}
        </div>
      ) : null}

      {estimateOn ? (
        <BillEstimateBar
          lines={estimateLines}
          total={estimateTotal}
          count={estimateCount}
          onClear={clearEstimate}
          onSetQuantity={setEstimateQuantity}
          maxHeightPx={menuOpen ? null : orderPanelMaxHeight}
          whatsappOrder={
            enableWhatsAppOrder
              ? {
                  minimized: orderMinimized,
                  href: whatsappHref,
                  fullName: orderFullName,
                  phoneNumber: orderPhone,
                  address: orderAddress,
                  onFullNameChange: setOrderFullName,
                  onPhoneNumberChange: setOrderPhone,
                  onAddressChange: setOrderAddress,
                  onDetailsOpenChange: setOrderDetailsOpen,
                  onMinimizedChange: setOrderMinimized,
                }
              : undefined
          }
        />
      ) : null}

      {openPositionsOpen && openPositionsEnabled ? (
        <OpenPositionsDialog
          imageUrl={openPositionsImageUrl}
          onClose={() => setOpenPositionsOpen(false)}
        />
      ) : null}

      {detailItem ? (
        <MenuItemDetailSheet
          item={detailItem}
          siblings={detailSiblings}
          onItemChange={setDetailItem}
          onClose={() => setDetailItem(null)}
          calculationSelected={
            estimateOn ? isEstimateSelected(detailItem.id) : false
          }
          isCalculationSelected={
            estimateOn ? (entry) => isEstimateSelected(entry.id) : undefined
          }
          onToggleCalculation={estimateOn ? toggleEstimate : undefined}
          orderMode={enableWhatsAppOrder}
        />
      ) : null}
    </div>
  );
}
