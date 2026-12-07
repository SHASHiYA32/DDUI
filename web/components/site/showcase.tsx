"use client";
import * as React from "react";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Progress, ProgressRing } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { StatCard } from "@/components/ui/stat-card";
import { Switch } from "@/components/ui/switch";
import { Tabs } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { people, SaveButton } from "./demos";

const ranges = {
  week: {
    revenue: 12480,
    users: 1294,
    orders: 318,
    t: [4, 7, 6, 9, 8, 12, 14],
    c: [8.2, 3.1, -1.4],
  },
  month: {
    revenue: 48250,
    users: 5830,
    orders: 1462,
    t: [12, 18, 15, 22, 21, 30, 39],
    c: [12.4, 9.7, 4.2],
  },
  year: {
    revenue: 596400,
    users: 41200,
    orders: 17890,
    t: [20, 24, 35, 33, 48, 57, 72],
    c: [31.8, 22.5, 18.9],
  },
};

/** A working product screen assembled only from DD/UI components. */
export function Showcase() {
  const [range, setRange] = React.useState<keyof typeof ranges>("month");
  const [goal, setGoal] = React.useState(72);
  const d = ranges[range];
  return (
    <div className="showcase">
      <div className="showcase-bar">
        <div>
          <h2>Store overview</h2>
          <p>Sample data. Everything here works.</p>
        </div>
        <Tabs
          className="w-auto"
          label="Time range"
          value={range}
          onValueChange={(v) => setRange(v as keyof typeof ranges)}
          items={[
            { value: "week", label: "Week" },
            { value: "month", label: "Month" },
            { value: "year", label: "Year" },
          ]}
        />
        <DropdownMenu
          align="end"
          label="Export ▾"
          items={[
            {
              label: "CSV file",
              onSelect: () => toast({ title: "CSV export started" }),
            },
            {
              label: "PDF report",
              onSelect: () => toast({ title: "PDF export started" }),
            },
          ]}
        />
      </div>
      <div className="showcase-stats">
        <StatCard
          label="Revenue"
          value={d.revenue}
          format={(v) => `$${Math.round(v).toLocaleString("en-US")}`}
          change={d.c[0]}
          trend={d.t}
        />
        <StatCard
          label="Active users"
          value={d.users}
          change={d.c[1]}
          trend={[...d.t].map((v, i) => v + (i % 2) * 5)}
        />
        <StatCard
          label="Orders"
          value={d.orders}
          change={d.c[2]}
          trend={[9, 12, 8, 14, 11, 13, 12]}
        />
      </div>
      <div className="showcase-grid">
        <Card>
          <CardHeader>
            <CardTitle>Sales goal</CardTitle>
            <CardDescription>
              Drag to set this month's progress.
            </CardDescription>
          </CardHeader>
          <div className="row center">
            <ProgressRing label="Sales goal" value={goal} size={140} />
          </div>
          <Slider
            label="Reached"
            value={goal}
            onValueChange={setGoal}
            format={(v) => `${v}%`}
          />
          <Progress label="Stock sync" />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Invite a teammate</CardTitle>
            <CardDescription>They get access to this store.</CardDescription>
          </CardHeader>
          <Input label="Email" type="email" placeholder="name@company.com" />
          <Select
            label="Role"
            defaultValue="editor"
            options={[
              { value: "admin", label: "Admin" },
              { value: "editor", label: "Editor" },
              { value: "viewer", label: "Viewer" },
            ]}
          />
          <SaveButton label="Send invite" message="Invite sent" />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Team</CardTitle>
            <CardDescription>Who is working right now.</CardDescription>
          </CardHeader>
          <div className="row between">
            <AvatarGroup people={people} />
            <Badge tone="success" live>
              Live
            </Badge>
          </div>
          <div className="member">
            <Avatar name="Amaya Perera" status="online" />
            <div>
              <strong>Amaya Perera</strong>
              <span>Reviewing orders</span>
            </div>
            <Button
              size="sm"
              onClick={() =>
                toast({ title: "Message sent to Amaya", tone: "success" })
              }
            >
              Ping
            </Button>
          </div>
          <Switch label="Order notifications" defaultChecked />
          <Switch label="Weekly email summary" />
        </Card>
      </div>
    </div>
  );
}
