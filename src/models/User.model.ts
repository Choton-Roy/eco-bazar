import { IUser } from "@/types/vendor.types";

export const MOCK_USERS: IUser[] = [
  {
    _id: "user_admin_001",
    name: "Super Admin",
    email: "admin@ecobazar.com",
    passwordHash: "hashed",
    role: "admin",
    avatar: "/images/client1.png",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date(),
  },
  {
    _id: "user_vendor_001",
    name: "Rahim Organic Farm",
    email: "rahim@greenfarmer.com",
    passwordHash: "hashed",
    role: "vendor",
    avatar: "/images/client2.png",
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date(),
  },
  {
    _id: "user_vendor_002",
    name: "Fatema Fresh Picks",
    email: "fatema@freshpicks.com",
    passwordHash: "hashed",
    role: "vendor",
    avatar: "/images/client3.png",
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date(),
  },
  {
    _id: "user_customer_001",
    name: "Karim Hossain",
    email: "karim@gmail.com",
    passwordHash: "hashed",
    role: "customer",
    createdAt: new Date("2024-04-01"),
    updatedAt: new Date(),
  },
];