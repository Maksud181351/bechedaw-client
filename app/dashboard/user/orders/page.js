"use client";
import { OrdersList, PageTitle } from "@/components/dash";
export default function Orders() { return <><PageTitle title="My Orders" /><OrdersList base="/dashboard/user/orders" /></>; }
