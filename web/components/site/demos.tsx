"use client";
import * as React from "react";
import { Accordion } from "@/components/dd/accordion";
import { Avatar, AvatarGroup } from "@/components/dd/avatar";
import { Badge } from "@/components/dd/badge";
import { Button } from "@/components/dd/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/dd/card";
import { Checkbox } from "@/components/dd/checkbox";
import { Dialog } from "@/components/dd/dialog";
import { DropdownMenu } from "@/components/dd/dropdown-menu";
import { Input } from "@/components/dd/input";
import { OtpInput } from "@/components/dd/otp-input";
import { Progress, ProgressRing } from "@/components/dd/progress";
import { RadioGroup } from "@/components/dd/radio-group";
import { Select } from "@/components/dd/select";
import { Skeleton } from "@/components/dd/skeleton";
import { Slider } from "@/components/dd/slider";
import { StatCard } from "@/components/dd/stat-card";
import { Switch } from "@/components/dd/switch";
import { Tabs } from "@/components/dd/tabs";
import { Textarea } from "@/components/dd/textarea";
import { toast } from "@/components/dd/toast";
import { Tooltip } from "@/components/dd/tooltip";

export const people = [{ name: "Amaya Perera", status: "online" as const }, { name: "Kasun Silva", status: "away" as const }, { name: "Nimal Fernando" }, { name: "Dilini Jay" }, { name: "Ravi Kumar" }, { name: "Sara Lee" }];

/** Button that walks through idle, loading and success. */
export function SaveButton({ label = "Save changes", message = "Changes saved" }) {
  const [state, setState] = React.useState<"idle" | "loading" | "done">("idle");
  const timers = React.useRef<number[]>([]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return (
    <Button variant="solid" loading={state === "loading"} success={state === "done"} onClick={() => {
      if (state !== "idle") return;
      setState("loading");
      timers.current = [window.setTimeout(() => { setState("done"); toast({ title: message, tone: "success" }); }, 1200), window.setTimeout(() => setState("idle"), 2800)];
    }}>{label}</Button>
  );
}

function DialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (<>
    <Button onClick={() => setOpen(true)}>Delete project</Button>
    <Dialog open={open} onOpenChange={setOpen} title="Delete this project?" description="This removes the project and its files for everyone on the team."
      footer={<><Button onClick={() => setOpen(false)}>Keep it</Button><Button variant="danger" onClick={() => { setOpen(false); toast({ title: "Project deleted", tone: "danger" }); }}>Delete project</Button></>} />
  </>);
}

function InputDemo() {
  const [email, setEmail] = React.useState("amaya@");
  const bad = email !== "" && !/^\S+@\S+\.\S+$/.test(email);
  return (<div className="stack">
    <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={bad ? "Enter a full email address." : undefined} />
    <Input label="Password" type="password" placeholder="At least 8 characters" hint="Use 8 or more characters." />
  </div>);
}

function OtpDemo() {
  return <OtpInput label="Verification code" onComplete={(v) => toast({ title: "Code entered", description: v, tone: "success" })} />;
}

function StatDemo() {
  const [value, setValue] = React.useState(48250);
  return (<div className="stack">
    <StatCard label="Monthly revenue" value={value} format={(v) => `$${Math.round(v).toLocaleString("en-US")}`} change={12.4} trend={[12, 18, 15, 22, 21, 30, 28, 39]} />
    <Button size="sm" onClick={() => setValue((v) => v + 3125)}>Add a sale</Button>
  </div>);
}

function ProgressDemo() {
  const [v, setV] = React.useState(64);
  return (<div className="stack">
    <Progress label="Upload" value={v} />
    <Progress label="Syncing" />
    <div className="row"><ProgressRing label="Storage used" value={v} /><Button size="sm" onClick={() => setV((n) => (n >= 100 ? 10 : n + 18))}>Advance</Button></div>
  </div>);
}

type Row = [string, string, string];
export interface Doc { demo: React.ComponentType; code: string; props: Row[] }
const doc = (demo: React.ComponentType, code: string, props: Row[]): Doc => ({ demo, code, props });

export const docs: Record<string, Doc> = {
  button: doc(() => (<div className="row"><SaveButton /><Button>Soft</Button><Button variant="ghost">Ghost</Button><Button variant="danger">Remove</Button><Button disabled>Disabled</Button></div>),
`<Button variant="solid">Save changes</Button>
<Button loading={saving} success={saved}>Save</Button>`,
    [["variant", "soft | solid | ghost | danger", "Visual style"], ["size", "sm | md | lg | icon", "Height and padding"], ["loading", "boolean", "Spinner, blocks clicks"], ["success", "boolean", "Animated check mark"]]),
  "dropdown-menu": doc(() => <DropdownMenu label="Actions ▾" items={[{ label: "Rename", shortcut: "R", onSelect: () => toast({ title: "Rename chosen" }) }, { label: "Duplicate", shortcut: "D", onSelect: () => toast({ title: "Duplicated", tone: "success" }) }, { label: "Delete", danger: true, onSelect: () => toast({ title: "Deleted", tone: "danger" }) }]} />,
`<DropdownMenu label="Actions" items={[
  { label: "Rename", onSelect: rename },
  { label: "Delete", danger: true, onSelect: remove },
]} />`, [["label", "ReactNode", "Trigger content"], ["items", "MenuItem[]", "label, onSelect, shortcut, danger"], ["align", "start | end", "Menu edge"]]),
  input: doc(InputDemo, `<Input label="Email" type="email" error={errors.email} />`, [["label", "string", "Field name"], ["hint", "string", "Help text"], ["error", "string", "Message and invalid state"], ["icon", "ReactNode", "Leading icon"]]),
  textarea: doc(() => <Textarea label="Project notes" placeholder="Type a few lines" maxLength={240} />, `<Textarea label="Notes" maxLength={240} onValueChange={setNotes} />`, [["label", "string", "Field name"], ["maxLength", "number", "Limit and counter"], ["onValueChange", "(value) => void", "Text changes"]]),
  select: doc(() => <Select label="Role" name="role" options={["Designer", "Developer", "Product manager", "Marketer"].map((l) => ({ value: l, label: l }))} />, `<Select label="Role" options={[{ value: "dev", label: "Developer" }]} onValueChange={setRole} />`, [["label", "string", "Field name"], ["options", "SelectOption[]", "value and label"], ["value / defaultValue", "string", "Selection"], ["name", "string", "Submits with a form"]]),
  checkbox: doc(() => (<div className="stack"><Checkbox label="Email me weekly reports" defaultChecked /><Checkbox label="Share usage data" /><Checkbox label="Locked option" disabled /></div>), `<Checkbox label="Email me weekly reports" onCheckedChange={setWeekly} />`, [["label", "ReactNode", "Text beside the box"], ["onCheckedChange", "(checked) => void", "State changes"]]),
  "radio-group": doc(() => <RadioGroup label="Billing" defaultValue="year" options={[{ value: "month", label: "Monthly", description: "Pay as you go" }, { value: "year", label: "Yearly", description: "Two months free" }]} />, `<RadioGroup label="Billing" defaultValue="year" options={plans} />`, [["label", "string", "Group name"], ["options", "RadioOption[]", "value, label, description"], ["onValueChange", "(value) => void", "Selection changes"]]),
  switch: doc(() => (<div className="stack"><Switch label="Notifications" defaultChecked /><Switch label="Auto deploy" /><Switch label="Unavailable" disabled /></div>), `<Switch label="Notifications" onCheckedChange={setOn} />`, [["label", "ReactNode", "Text beside the switch"], ["onCheckedChange", "(checked) => void", "State changes"]]),
  slider: doc(() => (<div className="stack"><Slider label="Volume" defaultValue={60} format={(v) => `${v}%`} /><Slider label="Seats" min={1} max={50} defaultValue={12} /></div>), `<Slider label="Volume" defaultValue={60} format={(v) => \`\${v}%\`} />`, [["label", "string", "Control name"], ["min / max / step", "number", "Range"], ["format", "(value) => string", "Readout text"]]),
  "otp-input": doc(OtpDemo, `<OtpInput label="Verification code" onComplete={verify} />`, [["length", "number", "Digits, default 6"], ["onComplete", "(code) => void", "All digits entered"]]),
  card: doc(() => (<Card interactive><CardHeader><CardTitle>Pro plan</CardTitle><CardDescription>Unlimited projects and priority support.</CardDescription></CardHeader><CardContent><strong className="price">$24</strong> per seat monthly</CardContent><CardFooter><Button size="sm">Compare</Button><Button size="sm" variant="solid">Upgrade</Button></CardFooter></Card>), `<Card interactive>
  <CardHeader>
    <CardTitle>Pro plan</CardTitle>
    <CardDescription>Unlimited projects.</CardDescription>
  </CardHeader>
  <CardFooter><Button variant="solid">Upgrade</Button></CardFooter>
</Card>`, [["interactive", "boolean", "Lifts on hover"], ["inset", "boolean", "Pressed-in surface"]]),
  tabs: doc(() => <Tabs items={[{ value: "a", label: "Overview", content: "A summary of your project." }, { value: "b", label: "Activity", content: "Recent changes from your team." }, { value: "c", label: "Settings", content: "Names, access and billing." }]} />, `<Tabs items={[
  { value: "overview", label: "Overview", content: <Overview /> },
  { value: "activity", label: "Activity", content: <Activity /> },
]} />`, [["items", "TabItem[]", "value, label, content"], ["value / defaultValue", "string", "Active tab"], ["label", "string", "Name for screen readers"]]),
  accordion: doc(() => <Accordion defaultOpen={["a"]} items={[{ value: "a", title: "Can I change plans later?", content: "Yes. Changes apply from your next billing date." }, { value: "b", title: "Is there a free trial?", content: "Every plan starts with 14 days free." }, { value: "c", title: "Who owns the code?", content: "You do. Components are copied into your project." }]} />, `<Accordion items={faqs} multiple defaultOpen={["a"]} />`, [["items", "AccordionItem[]", "value, title, content"], ["multiple", "boolean", "Allow several open"], ["defaultOpen", "string[]", "Open at start"]]),
  dialog: doc(DialogDemo, `<Dialog open={open} onOpenChange={setOpen} title="Delete this project?"
  footer={<Button variant="danger" onClick={remove}>Delete project</Button>} />`, [["open", "boolean", "Visibility"], ["onOpenChange", "(open) => void", "Close requests"], ["title / description", "string", "Heading and text"], ["footer", "ReactNode", "Actions"]]),
  tooltip: doc(() => (<div className="row"><Tooltip content="Copies a share link"><Button>Share</Button></Tooltip><Tooltip side="bottom" content="Shown below"><Button>Bottom</Button></Tooltip></div>), `<Tooltip content="Copies a share link"><Button>Share</Button></Tooltip>`, [["content", "string", "Hint text"], ["side", "top | bottom", "Placement"]]),
  toast: doc(() => (<div className="row"><Button onClick={() => toast({ title: "Invite sent", description: "Kasun will get an email.", tone: "success" })}>Success</Button><Button onClick={() => toast({ title: "Storage almost full", tone: "warning" })}>Warning</Button><Button onClick={() => toast({ title: "Payment failed", description: "Check your card details.", tone: "danger" })}>Error</Button></div>), `// once, in your root layout
<Toaster />

// anywhere on the client
toast({ title: "Invite sent", tone: "success" });`, [["title", "string", "Main line"], ["description", "string", "Detail"], ["tone", "info | success | warning | danger", "Color"], ["duration", "number", "Milliseconds"]]),
  progress: doc(ProgressDemo, `<Progress label="Upload" value={64} />
<Progress label="Syncing" />
<ProgressRing label="Storage used" value={64} />`, [["label", "string", "Name"], ["value", "number 0 to 100", "Omit on Progress for busy"], ["size", "number", "Ring diameter"]]),
  skeleton: doc(() => (<div className="stack"><div className="row nowrap"><Skeleton circle height={48} /><div className="stack tight"><Skeleton width="70%" /><Skeleton width="45%" height={12} /></div></div><Skeleton height={110} /></div>), `<Skeleton circle height={48} />
<Skeleton width="70%" />`, [["width / height", "number | string", "Dimensions"], ["circle", "boolean", "Round shape"]]),
  badge: doc(() => (<div className="row"><Badge>New</Badge><Badge tone="success" live>Online</Badge><Badge tone="warning">Pending</Badge><Badge tone="danger">Failed</Badge><Badge tone="neutral">Draft</Badge></div>), `<Badge tone="success" live>Online</Badge>`, [["tone", "accent | success | warning | danger | neutral", "Color"], ["live", "boolean", "Pulsing dot"]]),
  avatar: doc(() => (<div className="stack center"><Avatar name="Amaya Perera" size={64} status="online" /><AvatarGroup people={people} /></div>), `<Avatar name="Amaya Perera" status="online" />
<AvatarGroup people={team} max={4} />`, [["name", "string", "Used for initials and label"], ["src", "string", "Photo"], ["status", "online | away | offline", "Dot"], ["max", "number", "Group limit"]]),
  "stat-card": doc(StatDemo, `<StatCard label="Monthly revenue" value={48250} change={12.4} trend={[12, 18, 15, 30, 39]} />`, [["value", "number", "Counts up to this"], ["format", "(value) => string", "Display"], ["change", "number", "Percent"], ["trend", "number[]", "Sparkline"]]),
};
