"use client";
import * as React from "react";
import { aiDocs } from "./ai-demos";
import { extraDocs } from "./extra-demos";
import { Accordion } from "@/components/ui/accordion";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CommandPalette } from "@/components/ui/command-palette";
import { DataTable } from "@/components/ui/data-table";
import { DatePicker } from "@/components/ui/date-picker";
import { Drawer } from "@/components/ui/drawer";
import { FileUpload } from "@/components/ui/file-upload";
import { Pagination } from "@/components/ui/pagination";
import { Stepper } from "@/components/ui/stepper";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog } from "@/components/ui/dialog";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { OtpInput } from "@/components/ui/otp-input";
import { Progress, ProgressRing } from "@/components/ui/progress";
import { RadioGroup } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { StatCard } from "@/components/ui/stat-card";
import { Switch } from "@/components/ui/switch";
import { Tabs } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";

export const people = [
  { name: "Amaya Perera", status: "online" as const },
  { name: "Kasun Silva", status: "away" as const },
  { name: "Nimal Fernando" },
  { name: "Dilini Jay" },
  { name: "Ravi Kumar" },
  { name: "Sara Lee" },
];

/** Button that walks through idle, loading and success. */
export function SaveButton({
  label = "Save changes",
  message = "Changes saved",
}) {
  const [state, setState] = React.useState<"idle" | "loading" | "done">("idle");
  const timers = React.useRef<number[]>([]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return (
    <Button
      variant="solid"
      loading={state === "loading"}
      success={state === "done"}
      onClick={() => {
        if (state !== "idle") return;
        setState("loading");
        timers.current = [
          window.setTimeout(() => {
            setState("done");
            toast({ title: message, tone: "success" });
          }, 1200),
          window.setTimeout(() => setState("idle"), 2800),
        ];
      }}
    >
      {label}
    </Button>
  );
}

function DialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete project</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Delete this project?"
        description="This removes the project and its files for everyone on the team."
        footer={
          <>
            <Button onClick={() => setOpen(false)}>Keep it</Button>
            <Button
              variant="danger"
              onClick={() => {
                setOpen(false);
                toast({ title: "Project deleted", tone: "danger" });
              }}
            >
              Delete project
            </Button>
          </>
        }
      />
    </>
  );
}

function InputDemo() {
  const [email, setEmail] = React.useState("amaya@");
  const bad = email !== "" && !/^\S+@\S+\.\S+$/.test(email);
  return (
    <div className="stack">
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={bad ? "Enter a full email address." : undefined}
      />
      <Input
        label="Password"
        type="password"
        placeholder="At least 8 characters"
        hint="Use 8 or more characters."
      />
    </div>
  );
}

function OtpDemo() {
  return (
    <OtpInput
      label="Verification code"
      onComplete={(v) =>
        toast({ title: "Code entered", description: v, tone: "success" })
      }
    />
  );
}

function StatDemo() {
  const [value, setValue] = React.useState(48250);
  return (
    <div className="stack">
      <StatCard
        label="Monthly revenue"
        value={value}
        format={(v) => `$${Math.round(v).toLocaleString("en-US")}`}
        change={12.4}
        trend={[12, 18, 15, 22, 21, 30, 28, 39]}
      />
      <Button size="sm" onClick={() => setValue((v) => v + 3125)}>
        Add a sale
      </Button>
    </div>
  );
}

function ProgressDemo() {
  const [v, setV] = React.useState(64);
  return (
    <div className="stack">
      <Progress label="Upload" value={v} />
      <Progress label="Syncing" />
      <div className="row">
        <ProgressRing label="Storage used" value={v} />
        <Button size="sm" onClick={() => setV((n) => (n >= 100 ? 10 : n + 18))}>
          Advance
        </Button>
      </div>
    </div>
  );
}

const orders = [
  ["#1042", "Amaya Perera", "Paid", 240],
  ["#1043", "Kasun Silva", "Pending", 89],
  ["#1044", "Nimal Fernando", "Paid", 1120],
  ["#1045", "Dilini Jay", "Failed", 45],
  ["#1046", "Ravi Kumar", "Paid", 310],
  ["#1047", "Sara Lee", "Pending", 760],
  ["#1048", "Tharindu Bandara", "Paid", 132],
  ["#1049", "Ishani Weera", "Paid", 505],
].map(([id, customer, status, total]) => ({
  id: id as string,
  customer: customer as string,
  status: status as string,
  total: total as number,
}));
const tones = {
  Paid: "success",
  Pending: "warning",
  Failed: "danger",
} as const;

function TableDemo() {
  return (
    <DataTable
      caption="Orders"
      searchable
      selectable
      pageSize={4}
      rows={orders}
      rowKey={(o) => o.id}
      columns={[
        { key: "id", header: "Order" },
        { key: "customer", header: "Customer", sortable: true },
        {
          key: "status",
          header: "Status",
          sortable: true,
          render: (o) => (
            <Badge tone={tones[o.status as keyof typeof tones]}>
              {o.status}
            </Badge>
          ),
        },
        {
          key: "total",
          header: "Total",
          sortable: true,
          align: "right",
          render: (o) => `$${o.total.toLocaleString("en-US")}`,
        },
      ]}
    />
  );
}

function PaginationDemo() {
  const [page, setPage] = React.useState(5);
  return (
    <div className="stack center">
      <Pagination page={page} pageCount={12} onPageChange={setPage} />
      <span>Page {page} of 12</span>
    </div>
  );
}

function DateDemo() {
  return (
    <DatePicker
      label="Delivery date"
      name="delivery"
      onValueChange={(d) =>
        d && toast({ title: "Date picked", description: d.toDateString() })
      }
    />
  );
}

function PaletteDemo() {
  const [open, setOpen] = React.useState(false);
  const say = (title: string) => () => {
    toast({ title, tone: "success" });
  };
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open commands (Ctrl K)</Button>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        items={[
          {
            id: "new",
            group: "Create",
            label: "New project",
            shortcut: "N",
            onSelect: say("New project"),
          },
          {
            id: "invite",
            group: "Create",
            label: "Invite teammate",
            keywords: "member user",
            onSelect: say("Invite teammate"),
          },
          {
            id: "orders",
            group: "Go to",
            label: "Orders",
            onSelect: say("Opening orders"),
          },
          {
            id: "settings",
            group: "Go to",
            label: "Settings",
            keywords: "preferences",
            onSelect: say("Opening settings"),
          },
        ]}
      />
    </>
  );
}

function DrawerDemo() {
  const [side, setSide] = React.useState<"right" | "left" | "bottom">("right");
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <div className="row">
        {(["left", "right", "bottom"] as const).map((s) => (
          <Button
            key={s}
            onClick={() => {
              setSide(s);
              setOpen(true);
            }}
          >
            {s}
          </Button>
        ))}
      </div>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        side={side}
        title="Edit customer"
        description="Changes apply right away."
        footer={
          <>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button
              variant="solid"
              onClick={() => {
                setOpen(false);
                toast({ title: "Customer saved", tone: "success" });
              }}
            >
              Save
            </Button>
          </>
        }
      >
        <Input label="Name" defaultValue="Amaya Perera" />
        <Switch label="Send updates by email" defaultChecked />
      </Drawer>
    </>
  );
}

function StepperDemo() {
  const [step, setStep] = React.useState(1);
  const steps = [
    { title: "Account", description: "Your sign-in details" },
    { title: "Company", description: "Name and address" },
    { title: "Payment", description: "Card or bank" },
  ];
  return (
    <div className="stack">
      <Stepper steps={steps} current={step} onStepClick={setStep} />
      <Button
        size="sm"
        variant="solid"
        onClick={() => setStep((s) => (s >= steps.length ? 0 : s + 1))}
      >
        {step >= steps.length ? "Start again" : "Continue"}
      </Button>
    </div>
  );
}

type Row = [string, string, string];
export interface Example {
  title: string;
  description: string;
  demo: React.ComponentType;
  code: string;
  server?: { title: string; code: string };
}
export interface Doc {
  demo: React.ComponentType;
  code: string;
  props: Row[];
  examples?: Example[];
}
const doc = (demo: React.ComponentType, code: string, props: Row[]): Doc => ({
  demo,
  code,
  props,
});

export const docs: Record<string, Doc> = {
  ...aiDocs,
  ...extraDocs,
  button: doc(
    () => (
      <div className="row">
        <SaveButton />
        <Button>Soft</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Remove</Button>
        <Button disabled>Disabled</Button>
      </div>
    ),
    `<Button variant="solid">Save changes</Button>
<Button loading={saving} success={saved}>Save</Button>`,
    [
      ["variant", "soft | solid | ghost | danger", "Visual style"],
      ["size", "sm | md | lg | icon", "Height and padding"],
      ["loading", "boolean", "Spinner, blocks clicks"],
      ["success", "boolean", "Animated check mark"],
    ],
  ),
  "dropdown-menu": doc(
    () => (
      <DropdownMenu
        label="Actions ▾"
        items={[
          {
            label: "Rename",
            shortcut: "R",
            onSelect: () => toast({ title: "Rename chosen" }),
          },
          {
            label: "Duplicate",
            shortcut: "D",
            onSelect: () => toast({ title: "Duplicated", tone: "success" }),
          },
          {
            label: "Delete",
            danger: true,
            onSelect: () => toast({ title: "Deleted", tone: "danger" }),
          },
        ]}
      />
    ),
    `<DropdownMenu label="Actions" items={[
  { label: "Rename", onSelect: rename },
  { label: "Delete", danger: true, onSelect: remove },
]} />`,
    [
      ["label", "ReactNode", "Trigger content"],
      ["items", "MenuItem[]", "label, onSelect, shortcut, danger"],
      ["align", "start | end", "Menu edge"],
    ],
  ),
  input: doc(
    InputDemo,
    `<Input label="Email" type="email" error={errors.email} />`,
    [
      ["label", "string", "Field name"],
      ["hint", "string", "Help text"],
      ["error", "string", "Message and invalid state"],
      ["icon", "ReactNode", "Leading icon"],
    ],
  ),
  textarea: doc(
    () => (
      <Textarea
        label="Project notes"
        placeholder="Type a few lines"
        maxLength={240}
      />
    ),
    `<Textarea label="Notes" maxLength={240} onValueChange={setNotes} />`,
    [
      ["label", "string", "Field name"],
      ["maxLength", "number", "Limit and counter"],
      ["onValueChange", "(value) => void", "Text changes"],
    ],
  ),
  checkbox: doc(
    () => (
      <div className="stack">
        <Checkbox label="Email me weekly reports" defaultChecked />
        <Checkbox label="Share usage data" />
        <Checkbox label="Locked option" disabled />
      </div>
    ),
    `<Checkbox label="Email me weekly reports" onCheckedChange={setWeekly} />`,
    [
      ["label", "ReactNode", "Text beside the box"],
      ["onCheckedChange", "(checked) => void", "State changes"],
    ],
  ),
  "radio-group": doc(
    () => (
      <RadioGroup
        label="Billing"
        defaultValue="year"
        options={[
          { value: "month", label: "Monthly", description: "Pay as you go" },
          { value: "year", label: "Yearly", description: "Two months free" },
        ]}
      />
    ),
    `<RadioGroup label="Billing" defaultValue="year" options={plans} />`,
    [
      ["label", "string", "Group name"],
      ["options", "RadioOption[]", "value, label, description"],
      ["onValueChange", "(value) => void", "Selection changes"],
    ],
  ),
  switch: doc(
    () => (
      <div className="stack">
        <Switch label="Notifications" defaultChecked />
        <Switch label="Auto deploy" />
        <Switch label="Unavailable" disabled />
      </div>
    ),
    `<Switch label="Notifications" onCheckedChange={setOn} />`,
    [
      ["label", "ReactNode", "Text beside the switch"],
      ["onCheckedChange", "(checked) => void", "State changes"],
    ],
  ),
  slider: doc(
    () => (
      <div className="stack">
        <Slider label="Volume" defaultValue={60} format={(v) => `${v}%`} />
        <Slider label="Seats" min={1} max={50} defaultValue={12} />
      </div>
    ),
    `<Slider label="Volume" defaultValue={60} format={(v) => \`\${v}%\`} />`,
    [
      ["label", "string", "Control name"],
      ["min / max / step", "number", "Range"],
      ["format", "(value) => string", "Readout text"],
    ],
  ),
  "otp-input": doc(
    OtpDemo,
    `<OtpInput label="Verification code" onComplete={verify} />`,
    [
      ["length", "number", "Digits, default 6"],
      ["onComplete", "(code) => void", "All digits entered"],
    ],
  ),
  card: doc(
    () => (
      <Card interactive>
        <CardHeader>
          <CardTitle>Pro plan</CardTitle>
          <CardDescription>
            Unlimited projects and priority support.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <strong className="price">$24</strong> per seat monthly
        </CardContent>
        <CardFooter>
          <Button size="sm">Compare</Button>
          <Button size="sm" variant="solid">
            Upgrade
          </Button>
        </CardFooter>
      </Card>
    ),
    `<Card interactive>
  <CardHeader>
    <CardTitle>Pro plan</CardTitle>
    <CardDescription>Unlimited projects.</CardDescription>
  </CardHeader>
  <CardFooter><Button variant="solid">Upgrade</Button></CardFooter>
</Card>`,
    [
      ["interactive", "boolean", "Lifts on hover"],
      ["inset", "boolean", "Pressed-in surface"],
    ],
  ),
  tabs: doc(
    () => (
      <Tabs
        items={[
          {
            value: "a",
            label: "Overview",
            content: "A summary of your project.",
          },
          {
            value: "b",
            label: "Activity",
            content: "Recent changes from your team.",
          },
          {
            value: "c",
            label: "Settings",
            content: "Names, access and billing.",
          },
        ]}
      />
    ),
    `<Tabs items={[
  { value: "overview", label: "Overview", content: <Overview /> },
  { value: "activity", label: "Activity", content: <Activity /> },
]} />`,
    [
      ["items", "TabItem[]", "value, label, content"],
      ["value / defaultValue", "string", "Active tab"],
      ["label", "string", "Name for screen readers"],
    ],
  ),
  accordion: doc(
    () => (
      <Accordion
        defaultOpen={["a"]}
        items={[
          {
            value: "a",
            title: "Can I change plans later?",
            content: "Yes. Changes apply from your next billing date.",
          },
          {
            value: "b",
            title: "Is there a free trial?",
            content: "Every plan starts with 14 days free.",
          },
          {
            value: "c",
            title: "Who owns the code?",
            content: "You do. Components are copied into your project.",
          },
        ]}
      />
    ),
    `<Accordion items={faqs} multiple defaultOpen={["a"]} />`,
    [
      ["items", "AccordionItem[]", "value, title, content"],
      ["multiple", "boolean", "Allow several open"],
      ["defaultOpen", "string[]", "Open at start"],
    ],
  ),
  dialog: doc(
    DialogDemo,
    `<Dialog open={open} onOpenChange={setOpen} title="Delete this project?"
  footer={<Button variant="danger" onClick={remove}>Delete project</Button>} />`,
    [
      ["open", "boolean", "Visibility"],
      ["onOpenChange", "(open) => void", "Close requests"],
      ["title / description", "string", "Heading and text"],
      ["footer", "ReactNode", "Actions"],
    ],
  ),
  tooltip: doc(
    () => (
      <div className="row">
        <Tooltip content="Copies a share link">
          <Button>Share</Button>
        </Tooltip>
        <Tooltip side="bottom" content="Shown below">
          <Button>Bottom</Button>
        </Tooltip>
      </div>
    ),
    `<Tooltip content="Copies a share link"><Button>Share</Button></Tooltip>`,
    [
      ["content", "string", "Hint text"],
      ["side", "top | bottom", "Placement"],
    ],
  ),
  progress: doc(
    ProgressDemo,
    `<Progress label="Upload" value={64} />
<Progress label="Syncing" />
<ProgressRing label="Storage used" value={64} />`,
    [
      ["label", "string", "Name"],
      ["value", "number 0 to 100", "Omit on Progress for busy"],
      ["size", "number", "Ring diameter"],
    ],
  ),
  skeleton: doc(
    () => (
      <div className="stack">
        <div className="row nowrap">
          <Skeleton circle height={48} />
          <div className="stack tight">
            <Skeleton width="70%" />
            <Skeleton width="45%" height={12} />
          </div>
        </div>
        <Skeleton height={110} />
      </div>
    ),
    `<Skeleton circle height={48} />
<Skeleton width="70%" />`,
    [
      ["width / height", "number | string", "Dimensions"],
      ["circle", "boolean", "Round shape"],
    ],
  ),
  badge: doc(
    () => (
      <div className="row">
        <Badge>New</Badge>
        <Badge tone="success" live>
          Online
        </Badge>
        <Badge tone="warning">Pending</Badge>
        <Badge tone="danger">Failed</Badge>
        <Badge tone="neutral">Draft</Badge>
      </div>
    ),
    `<Badge tone="success" live>Online</Badge>`,
    [
      ["tone", "accent | success | warning | danger | neutral", "Color"],
      ["live", "boolean", "Pulsing dot"],
    ],
  ),
  avatar: doc(
    () => (
      <div className="stack center">
        <Avatar name="Amaya Perera" size={64} status="online" />
        <AvatarGroup people={people} />
      </div>
    ),
    `<Avatar name="Amaya Perera" status="online" />
<AvatarGroup people={team} max={4} />`,
    [
      ["name", "string", "Used for initials and label"],
      ["src", "string", "Photo"],
      ["status", "online | away | offline", "Dot"],
      ["max", "number", "Group limit"],
    ],
  ),
  "stat-card": doc(
    StatDemo,
    `<StatCard label="Monthly revenue" value={48250} change={12.4} trend={[12, 18, 15, 30, 39]} />`,
    [
      ["value", "number", "Counts up to this"],
      ["format", "(value) => string", "Display"],
      ["change", "number", "Percent"],
      ["trend", "number[]", "Sparkline"],
    ],
  ),
  "data-table": doc(
    TableDemo,
    `<DataTable caption="Orders" searchable selectable
  rows={orders} rowKey={(o) => o.id}
  columns={[
    { key: "customer", header: "Customer", sortable: true },
    { key: "total", header: "Total", sortable: true, align: "right" },
  ]} />`,
    [
      ["columns", "Column<T>[]", "key, header, sortable, align, render"],
      ["rows / rowKey", "T[] / (row) => string", "Data and unique id"],
      ["pageSize", "number", "Rows per page, default 5"],
      ["searchable / selectable", "boolean", "Search box and checkboxes"],
      ["onSelectionChange", "(keys) => void", "Selected rows"],
      ["loading", "boolean", "Shimmer rows"],
    ],
  ),
  "date-picker": doc(
    DateDemo,
    `<DatePicker label="Delivery date" min={new Date()} onValueChange={setDate} />`,
    [
      ["value / defaultValue", "Date | null", "Selection"],
      ["min / max", "Date", "Allowed range"],
      ["name", "string", "Submits YYYY-MM-DD"],
      ["locale", "string", "Date language"],
    ],
  ),
  "file-upload": doc(
    () => (
      <FileUpload
        label="Receipts"
        accept="image/*,.pdf"
        multiple
        maxSize={2 * 1024 * 1024}
      />
    ),
    `<FileUpload label="Receipts" accept="image/*,.pdf" multiple
  maxSize={2 * 1024 * 1024} onFilesChange={upload} />`,
    [
      ["accept", "string", "Allowed types"],
      ["maxSize", "number", "Bytes per file"],
      ["multiple", "boolean", "Several files"],
      ["onFilesChange", "(files) => void", "Send them with your own request"],
    ],
  ),
  breadcrumb: doc(
    () => (
      <Breadcrumb
        items={[
          { label: "Home", href: "#" },
          { label: "Store", href: "#" },
          { label: "Products", href: "#" },
          { label: "Shoes", href: "#" },
          { label: "Runner 2" },
        ]}
      />
    ),
    `<Breadcrumb linkAs={Link} items={[
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Runner 2" },
]} />`,
    [
      ["items", "Crumb[]", "label and href"],
      ["maxItems", "number", "Collapse beyond this"],
      ["linkAs", "component", "Router link"],
    ],
  ),
  pagination: doc(
    PaginationDemo,
    `<Pagination page={page} pageCount={12} onPageChange={setPage} />`,
    [
      ["page / pageCount", "number", "Position"],
      ["onPageChange", "(page) => void", "Page chosen"],
    ],
  ),
  stepper: doc(
    StepperDemo,
    `<Stepper steps={[{ title: "Account" }, { title: "Payment" }]} current={step} onStepClick={setStep} />`,
    [
      ["steps", "Step[]", "title, description"],
      ["current", "number", "Active index"],
      ["onStepClick", "(index) => void", "Revisit finished steps"],
    ],
  ),
  "command-palette": doc(
    PaletteDemo,
    `<CommandPalette open={open} onOpenChange={setOpen} items={[
  { id: "new", group: "Create", label: "New project", onSelect: create },
]} />`,
    [
      ["open / onOpenChange", "boolean", "Visibility"],
      ["items", "CommandItem[]", "id, label, group, keywords, onSelect"],
      ["hotkey", "string | false", "Default k"],
    ],
  ),
  drawer: doc(
    DrawerDemo,
    `<Drawer open={open} onOpenChange={setOpen} title="Edit customer" side="right">
  <Input label="Name" />
</Drawer>`,
    [
      ["side", "right | left | bottom", "Edge"],
      ["title / description", "string", "Heading and text"],
      ["footer", "ReactNode", "Actions"],
    ],
  ),
};
