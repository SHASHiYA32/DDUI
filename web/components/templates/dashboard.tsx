"use client";
import * as React from "react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { Tabs } from "@/components/ui/tabs";

const ranges = {
  week: {
    revenue: 12480,
    users: 1294,
    orders: 318,
    trend: [4, 7, 6, 9, 8, 12, 14],
  },
  month: {
    revenue: 48250,
    users: 5830,
    orders: 1462,
    trend: [12, 18, 15, 22, 21, 30, 39],
  },
};
type Order = {
  id: string;
  customer: string;
  status: "Paid" | "Pending" | "Refunded";
  total: number;
};
const orders: Order[] = [
  { id: "#1042", customer: "Amaya Perera", status: "Paid", total: 128 },
  { id: "#1043", customer: "Kasun Silva", status: "Pending", total: 64.5 },
  { id: "#1044", customer: "Nimal Fernando", status: "Paid", total: 310 },
  { id: "#1045", customer: "Dilini Jay", status: "Refunded", total: 42 },
  { id: "#1046", customer: "Ravi Kumar", status: "Paid", total: 89.9 },
  { id: "#1047", customer: "Sara Lee", status: "Pending", total: 215 },
];
const tone = {
  Paid: "success",
  Pending: "warning",
  Refunded: "neutral",
} as const;
const nav = ["Overview", "Orders", "Customers", "Reports", "Settings"];

export default function Dashboard() {
  const [range, setRange] = React.useState<keyof typeof ranges>("month");
  const d = ranges[range];
  return (
    <div className="grid min-h-screen bg-dd-bg text-dd-text lg:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="hidden gap-2 p-5 lg:grid lg:content-start">
        <strong className="mb-4 px-3 text-lg">Store</strong>
        {nav.map((n, i) => (
          <a
            key={n}
            href="#"
            aria-current={i === 0 ? "page" : undefined}
            className="rounded-xl px-3 py-2.5 text-sm font-semibold text-dd-muted aria-[current=page]:text-dd-accent-ink aria-[current=page]:shadow-dd-inset"
          >
            {n}
          </a>
        ))}
      </aside>
      <main className="grid min-w-0 content-start gap-6 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="m-0 text-2xl font-extrabold">Overview</h1>
            <p className="m-0 text-sm text-dd-muted">
              Sample data for this template.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Tabs
              label="Time range"
              value={range}
              onValueChange={(v) => setRange(v as keyof typeof ranges)}
              items={[
                { value: "week", label: "Week" },
                { value: "month", label: "Month" },
              ]}
            />
            <Avatar name="Amaya Perera" size={40} status="online" />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <StatCard
            label="Revenue"
            value={d.revenue}
            format={(v) => `$${Math.round(v).toLocaleString("en-US")}`}
            change={12.4}
            trend={d.trend}
          />
          <StatCard
            label="Active users"
            value={d.users}
            change={9.7}
            trend={d.trend.map((v, i) => v + (i % 2) * 4)}
          />
          <StatCard
            label="Orders"
            value={d.orders}
            change={-1.4}
            trend={[9, 12, 8, 14, 11, 13, 12]}
          />
        </div>
        <h2 className="sr-only">Orders and goals</h2>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <DataTable<Order>
            caption="Recent orders"
            rowKey={(r) => r.id}
            pageSize={5}
            searchable
            columns={[
              { key: "id", header: "Order" },
              { key: "customer", header: "Customer", sortable: true },
              {
                key: "status",
                header: "Status",
                render: (r) => <Badge tone={tone[r.status]}>{r.status}</Badge>,
              },
              {
                key: "total",
                header: "Total",
                sortable: true,
                align: "right",
                render: (r) => `$${r.total.toFixed(2)}`,
              },
            ]}
            rows={orders}
          />
          <Card>
            <CardHeader>
              <CardTitle>Goals</CardTitle>
              <CardDescription>This month.</CardDescription>
            </CardHeader>
            <Progress label="Sales target" value={72} />
            <Progress label="New customers" value={48} />
            <Button size="sm">View report</Button>
          </Card>
        </div>
      </main>
    </div>
  );
}
