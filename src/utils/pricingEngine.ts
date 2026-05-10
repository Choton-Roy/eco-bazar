export type FreshnessLabel =
  | "Just Harvested 🌿"
  | "Very Fresh ✅"
  | "Fresh 👍"
  | "Good Deal 💛"
  | "Last Chance ⚠️"
  | "Expired ❌";

export interface PricingResult {
  currentPrice: number;
  basePrice: number;
  discountPercent: number;
  discountAmount: number;
  daysSinceHarvest: number;
  freshnessLabel: FreshnessLabel;
  freshnessColor: string;
  freshnessScore: number;
}

export function calculateDynamicPrice(
  basePrice: number,
  harvestDate: Date,
  discountFactor = 0.05
): number {
  const days = getDaysSinceHarvest(harvestDate);
  const discount = Math.min(days * discountFactor, 0.60);
  const price = basePrice * (1 - discount);
  return Math.max(round2(price), round2(basePrice * 0.40));
}

export function getPricingDetails(
  basePrice: number,
  harvestDate: Date,
  discountFactor = 0.05
): PricingResult {
  const days = getDaysSinceHarvest(harvestDate);
  const rawDiscount = Math.min(days * discountFactor, 0.60);
  const current = Math.max(
    round2(basePrice * (1 - rawDiscount)),
    round2(basePrice * 0.40)
  );
  const discountPercent = round2(((basePrice - current) / basePrice) * 100);
  const discountAmount = round2(basePrice - current);
  const freshnessScore = Math.max(0, Math.round(100 - days * 12));

  return {
    currentPrice: current,
    basePrice: round2(basePrice),
    discountPercent,
    discountAmount,
    daysSinceHarvest: days,
    freshnessLabel: getFreshnessLabel(days),
    freshnessColor: getFreshnessColor(days),
    freshnessScore,
  };
}

export function getDaysSinceHarvest(harvestDate: Date): number {
  const ms = Date.now() - new Date(harvestDate).getTime();
  return Math.max(0, Math.floor(ms / 86_400_000));
}

function getFreshnessLabel(days: number): FreshnessLabel {
  if (days <= 1) return "Just Harvested 🌿";
  if (days <= 2) return "Very Fresh ✅";
  if (days <= 3) return "Fresh 👍";
  if (days <= 5) return "Good Deal 💛";
  if (days <= 7) return "Last Chance ⚠️";
  return "Expired ❌";
}

function getFreshnessColor(days: number): string {
  if (days <= 1) return "bg-emerald-500";
  if (days <= 2) return "bg-green-500";
  if (days <= 3) return "bg-lime-500";
  if (days <= 5) return "bg-yellow-400";
  if (days <= 7) return "bg-orange-400";
  return "bg-red-500";
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}