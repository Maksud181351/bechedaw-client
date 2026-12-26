"use client";
import { use } from "react";
import { OrderDetail } from "@/components/dash";
export default function Page({ params }) { const { id } = use(params); return <OrderDetail id={id} back="/dashboard/seller/purchases" />; }
