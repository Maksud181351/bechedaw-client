"use client";
import { LayoutDashboard, Users, Store, Package, Tags, ShoppingBag, CreditCard, Star } from "lucide-react";
import { Shell } from "@/components/dash";
const nav = [["Overview", "/dashboard/admin", LayoutDashboard], ["Users", "/dashboard/admin/users", Users], ["Sellers", "/dashboard/admin/sellers", Store], ["Listings", "/dashboard/admin/listings", Package], ["Categories", "/dashboard/admin/categories", Tags], ["Orders", "/dashboard/admin/orders", ShoppingBag], ["Transactions", "/dashboard/admin/transactions", CreditCard], ["Reviews", "/dashboard/admin/reviews", Star]];
export default function Layout({ children }) { return <Shell role="admin" nav={nav}>{children}</Shell>; }
