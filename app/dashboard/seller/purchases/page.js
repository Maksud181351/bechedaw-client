"use client";
import { OrdersList, PageTitle } from "@/components/dash";
export default function Purchases() { return <><PageTitle title="My Purchases" sub="Items you bought as a buyer" /><OrdersList base="/dashboard/seller/purchases" /></>; }
