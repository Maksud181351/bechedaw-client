"use client";
import { LayoutDashboard, Package, PlusCircle, ReceiptText, ShoppingBag, UserCircle } from "lucide-react";
import { Shell } from "@/components/dash";
const nav = [["Overview", "/dashboard/seller", LayoutDashboard], ["My Listings", "/dashboard/seller/listings", Package], ["Create Listing", "/dashboard/seller/listings/create", PlusCircle], ["My Sales", "/dashboard/seller/sales", ReceiptText], ["My Purchases", "/dashboard/seller/purchases", ShoppingBag], ["Profile", "/dashboard/seller/profile", UserCircle]];
export default function Layout({ children }) { return <Shell role="seller" nav={nav}>{children}</Shell>; }
