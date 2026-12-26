"use client";
import { LayoutDashboard, ShoppingBag, Star, Store, UserCircle, Heart } from "lucide-react";
import { Shell } from "@/components/dash";
const nav = [["Overview", "/dashboard/user", LayoutDashboard], ["My Orders", "/dashboard/user/orders", ShoppingBag], ["My Reviews", "/dashboard/user/reviews", Star], ["Wishlist", "/dashboard/user/wishlist", Heart], ["Become a Seller", "/dashboard/user/become-seller", Store], ["Profile", "/dashboard/user/profile", UserCircle]];
export default function Layout({ children }) { return <Shell role="user" nav={nav}>{children}</Shell>; }
