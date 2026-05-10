export { MOCK_USERS }    from "@/models/User.model";
export { MOCK_VENDORS }  from "@/models/Vendor.model";
export { MOCK_PRODUCTS } from "@/models/Product.model";

import { MOCK_PRODUCTS } from "@/models/Product.model";
import { MOCK_VENDORS }  from "@/models/Vendor.model";

export const getProductById = (id: string) =>
  MOCK_PRODUCTS.find((p) => p._id === id);

export const getProductsByVendor = (vendorId: string) =>
  MOCK_PRODUCTS.filter((p) => p.vendorId === vendorId);

export const getVendorById = (id: string) =>
  MOCK_VENDORS.find((v) => v._id === id);

export const getProductsByArea = (area: string) =>
  MOCK_PRODUCTS.filter(
    (p) => p.groupBuy.area.toLowerCase() === area.toLowerCase()
  );