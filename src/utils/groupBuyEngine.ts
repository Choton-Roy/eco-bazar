import { IGroupBuy } from "@/types/product.types";

export interface GroupBuyStatus {
  isQualified: boolean;
  currentMembers: number;
  requiredMembers: number;
  remaining: number;
  discountPercent: number;
  freeDelivery: boolean;
  progressPercent: number;
  message: string;
  badgeColor: string;
}

export function evaluateGroupBuy(
  groupBuy: IGroupBuy,
  userArea?: string
): GroupBuyStatus {
  const areaMatch = !userArea ||
    userArea.toLowerCase() === groupBuy.area.toLowerCase();
  const isQualified =
    groupBuy.isActive &&
    areaMatch &&
    groupBuy.currentMembers >= groupBuy.requiredMembers;

  const remaining = Math.max(0, groupBuy.requiredMembers - groupBuy.currentMembers);
  const progressPercent = Math.min(
    100,
    Math.round((groupBuy.currentMembers / groupBuy.requiredMembers) * 100)
  );

  let message: string;
  let badgeColor: string;

  if (!groupBuy.isActive) {
    message = "Group Buy not available for this product.";
    badgeColor = "bg-gray-200 text-gray-600";
  } else if (isQualified) {
    message = `🎉 Group Buy Active! ${groupBuy.discountPercent}% OFF + Free Delivery unlocked for ${groupBuy.area}!`;
    badgeColor = "bg-green-100 text-green-800 border border-green-300";
  } else if (!areaMatch) {
    message = `Group Buy is active for ${groupBuy.area} only.`;
    badgeColor = "bg-yellow-100 text-yellow-800";
  } else {
    message = `Need ${remaining} more buyer${remaining !== 1 ? "s" : ""} from ${groupBuy.area} to unlock!`;
    badgeColor = "bg-blue-100 text-blue-800";
  }

  return {
    isQualified,
    currentMembers: groupBuy.currentMembers,
    requiredMembers: groupBuy.requiredMembers,
    remaining,
    discountPercent: isQualified ? groupBuy.discountPercent : 0,
    freeDelivery: isQualified ? groupBuy.freeDelivery : false,
    progressPercent,
    message,
    badgeColor,
  };
}

export function applyGroupBuyDiscount(
  subtotal: number,
  deliveryFee: number,
  groupBuyStatus: GroupBuyStatus
): { total: number; savings: number; newDeliveryFee: number } {
  const discount = groupBuyStatus.isQualified
    ? (subtotal * groupBuyStatus.discountPercent) / 100
    : 0;
  const newDeliveryFee = groupBuyStatus.freeDelivery ? 0 : deliveryFee;
  const total = Math.max(0, subtotal - discount + newDeliveryFee);
  const savings = discount + (deliveryFee - newDeliveryFee);

  return {
    total: Math.round(total * 100) / 100,
    savings: Math.round(savings * 100) / 100,
    newDeliveryFee,
  };
}