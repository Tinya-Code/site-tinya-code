import type { PricingPlan } from "@/types";
import { webPricing } from "@/data/pricing";

export interface CatalogItem {
  plan: PricingPlan;
  number: string;
  category: string;
  categoryIcon: string;
  filterGroup: "web" | "business" | "nfc";
  image: string | null;
}

interface PresentationMap {
  number: string;
  category: string;
  categoryIcon: string;
  filterGroup: "web" | "business" | "nfc";
  image: string | null;
}

const presentation: Record<string, PresentationMap> = {
  "menu-digital": {
    number: "01",
    category: "Restaurantes",
    categoryIcon: "mdi:silverware-fork-knife",
    filterGroup: "web",
    image: "/images/stock2.png",
  },
  pos: {
    number: "02",
    category: "Negocios",
    categoryIcon: "mdi:monitor-dashboard",
    filterGroup: "business",
    image: "/images/stock2.png",
  },
  ecommerce: {
    number: "03",
    category: "Ventas Online",
    categoryIcon: "mdi:cart-outline",
    filterGroup: "web",
    image: "/images/stock2.png",
  },
  "resenas-nfc": {
    number: "05",
    category: "Reputación",
    categoryIcon: "mdi:star-outline",
    filterGroup: "nfc",
    image: "/images/stock2.png",
  },
  "album-nfc": {
    number: "06",
    category: "Recuerdos",
    categoryIcon: "mdi:image-multiple",
    filterGroup: "nfc",
    image: "/images/stock2.png",
  },
  landing: {
    number: "07",
    category: "Presencia Digital",
    categoryIcon: "mdi:web",
    filterGroup: "web",
    image: "/images/stock2.png",
  },
};

const HIDDEN_PLANS = new Set(["saas"]);

const planIds = new Set(webPricing.map((p) => p.id));
const missing = webPricing
  .filter((p) => !HIDDEN_PLANS.has(p.id) && !presentation[p.id])
  .map((p) => p.id);
const orphans = Object.keys(presentation).filter((id) => !planIds.has(id));

if (missing.length > 0) {
  throw new Error(`[catalog] Missing presentation for plan ids: ${missing.join(", ")}`);
}
if (orphans.length > 0) {
  throw new Error(`[catalog] Presentation without matching plan: ${orphans.join(", ")}`);
}

export const catalogItems: CatalogItem[] = webPricing
  .filter((plan) => !HIDDEN_PLANS.has(plan.id) && presentation[plan.id])
  .map((plan) => ({
    plan,
    ...presentation[plan.id],
  }));

export const filters = [
  { id: "all", label: "Todos", icon: "mdi:view-grid-outline" },
  { id: "web", label: "Desarrollo Web", icon: "mdi:web" },
  { id: "business", label: "Sistemas de Negocios", icon: "mdi:storefront-outline" },
  { id: "nfc", label: "Soluciones NFC", icon: "mdi:contactless-payment" },
];
