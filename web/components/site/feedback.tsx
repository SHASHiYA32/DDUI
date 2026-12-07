"use client";
import * as React from "react";
import index from "@/lib/generated/index.json";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { RadioGroup } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { CONTACT } from "./email";

const FEEDBACK_EMAIL = CONTACT;
// FormSubmit forwards the form to the inbox, so the static site needs no server.
const ENDPOINT = `https://formsubmit.co/ajax/${FEEDBACK_EMAIL}`;

const kinds = [
  {
    value: "Suggestion",
    label: "Suggestion",
    description: "Something that could be better.",
  },
  {
    value: "Bug report",
    label: "Bug report",
    description: "Something is broken or looks wrong.",
  },
  {
    value: "Component request",
    label: "Component request",
    description: "A component you wish existed.",
  },
];

export function FeedbackForm() {
  const [kind, setKind] = React.useState("Suggestion");
  const [component, setComponent] = React.useState("General");
  const [title, setTitle] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [steps, setSteps] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [trap, setTrap] = React.useState("");
  const [browser, setBrowser] = React.useState(true);
  const [tried, setTried] = React.useState(false);
  const [state, setState] = React.useState<
    "idle" | "sending" | "sent" | "failed"
  >("idle");
  const [problem, setProblem] = React.useState("");
  const bug = kind === "Bug report";

  // Component pages link here with their name already chosen.
  React.useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const found = index.components.find(
      (c) => c.name === query.get("component"),
    );
    if (found) setComponent(found.title);
  }, []);

  const badEmail = email !== "" && !/^\S+@\S+\.\S+$/.test(email);
  const errors = {
    title: tried && !title.trim() ? "Add a short title." : undefined,
    details:
      tried && details.trim().length < 10
        ? "Describe it in at least 10 characters."
        : undefined,
    email:
      tried && badEmail
        ? "Enter a full email address, or leave it empty."
        : undefined,
  };
  const valid = title.trim() && details.trim().length >= 10 && !badEmail;

  const report = () => ({
    type: kind,
    component,
    title: title.trim(),
    details: details.trim(),
    ...(bug && steps.trim() ? { steps: steps.trim() } : {}),
    ...(email ? { email } : {}),
    ...(bug && browser && typeof navigator !== "undefined"
      ? {
          browser: navigator.userAgent,
          screen: `${window.innerWidth}x${window.innerHeight}`,
        }
      : {}),
  });
  const subject = () => `[DD/UI] ${kind}: ${title.trim() || component}`;
  const body = () =>
    Object.entries(report())
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n\n");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!valid || state === "sending") return;
    if (trap) return setState("sent");
    setState("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...report(),
          _subject: subject(),
          _template: "table",
          _captcha: "false",
        }),
      });
      const answer = await response.json().catch(() => ({}));
      if (!response.ok || String(answer.success) !== "true") {
        throw new Error(
          answer.message || "The form service did not accept the message.",
        );
      }
      setState("sent");
      toast.success("Thank you. Your message was sent.");
    } catch (error) {
      setProblem(
        error instanceof Error && error.message !== "Failed to fetch"
          ? error.message
          : "Could not reach the form service.",
      );
      setState("failed");
    }
  }

  function again() {
    setTitle("");
    setDetails("");
    setSteps("");
    setTried(false);
    setState("idle");
  }

  const mail = () => {
    window.location.href = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`;
  };

  if (state === "sent") {
    return (
      <div
        role="status"
        className="grid w-full max-w-2xl justify-items-center gap-4 rounded-2xl p-6 text-center shadow-dd-raised sm:rounded-3xl sm:p-10"
      >
        <span
          aria-hidden="true"
          className="grid size-14 animate-dd-pop place-items-center rounded-full text-2xl text-dd-success shadow-dd-inset sm:size-16 sm:text-3xl"
        >
          ✓
        </span>
        <h2 className="m-0 text-xl sm:text-2xl">Message sent</h2>
        <p className="m-0 text-sm text-dd-muted sm:text-base">
          Thanks for helping make DD/UI better.
        </p>
        <Button onClick={again} className="w-full sm:w-auto">
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={send}
      className="grid w-full max-w-2xl grid-cols-[minmax(0,1fr)] gap-5 rounded-2xl p-4 shadow-dd-raised sm:gap-6 sm:rounded-3xl sm:p-6 md:p-8"
    >
      {/* Make RadioGroup cards sit side-by-side on md+ screens if RadioGroup forwards className */}
      <RadioGroup
        label="What is it?"
        options={kinds}
        value={kind}
        onValueChange={setKind}
        className="[&_[role=radiogroup]]:grid [&_[role=radiogroup]]:grid-cols-1 [&_[role=radiogroup]]:gap-3 md:[&_[role=radiogroup]]:grid-cols-3"
      />

      {/* Pair 'About' and 'Title' side-by-side on sm+ screens to reduce vertical scrolling */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
        <Select
          label="About"
          value={component}
          onValueChange={setComponent}
          options={[
            "General",
            "Website or docs",
            "CLI",
            ...index.components.map((c) => c.title),
          ].map((v) => ({
            value: v,
            label: v,
          }))}
        />
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
          maxLength={120}
          placeholder={bug ? "Menu closes too early" : "Add a compact size"}
        />
      </div>

      <div className="grid gap-1.5">
        <Textarea
          label={bug ? "What happened?" : "Details"}
          value={details}
          onValueChange={setDetails}
          maxLength={2000}
          rows={4}
        />
        {errors.details && (
          <p role="alert" className="m-0 text-[13px] text-dd-danger">
            {errors.details}
          </p>
        )}
      </div>

      {bug && (
        <Textarea
          label="Steps to repeat it (optional)"
          value={steps}
          onValueChange={setSteps}
          maxLength={1000}
          rows={3}
        />
      )}

      <Input
        label="Your email (optional)"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        hint="Only needed if you want a reply."
      />

      {bug && (
        <Checkbox
          label="Include my browser and screen size"
          checked={browser}
          onCheckedChange={setBrowser}
        />
      )}

      <input
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        name="website"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        className="hidden"
      />

      {state === "failed" && (
        <p
          role="alert"
          className="m-0 rounded-2xl p-4 text-sm text-dd-danger shadow-dd-inset"
        >
          {problem} Your text is still here. Try again, or send it from your
          email app.
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <Button
          type="submit"
          variant="solid"
          loading={state === "sending"}
          className="w-full sm:w-auto"
        >
          Send {kind.toLowerCase()}
        </Button>
        <Button
          type="button"
          onClick={() => {
            setTried(true);
            if (valid) mail();
          }}
          className="w-full sm:w-auto"
        >
          Use my email app
        </Button>
      </div>

      <p className="m-0 break-words text-xs leading-relaxed text-dd-muted">
        The send button passes your message to{" "}
        <span className="break-all">{FEEDBACK_EMAIL}</span> through FormSubmit,
        a third party form service. Do not include passwords or keys.
      </p>
    </form>
  );
}
