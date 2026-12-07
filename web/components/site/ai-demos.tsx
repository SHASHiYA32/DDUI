"use client";
import { examples } from "@/lib/generated/examples";
import type { Doc } from "./demos";

type Row = [string, string, string];

const MissingDemo = () => null;

// The first example doubles as the preview; its code is the usage sample.
const ai = (name: string, props: Row[], preview = 0): Doc => {
  const list = examples?.[name] ?? [];
  const item = list[preview] ?? list[0];

  if (!item) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[aiDocs] Missing generated example for "${name}" (preview index ${preview}). Check "@/lib/generated/examples".`,
      );
    }

    return {
      demo: MissingDemo,
      code: "",
      examples: list,
      props,
    };
  }

  return {
    demo: item.demo ?? MissingDemo,
    code: item.code,
    examples: list,
    props,
  };
};

export const aiDocs: Record<string, Doc> = {
  toast: ai("toast", [
    [
      "toast(options)",
      "title, description, tone, duration",
      "duration: Infinity keeps it open.",
    ],
    [
      "position",
      "ToastPosition",
      "Any corner, top or bottom center, or center.",
    ],
    ["action, cancel", "{ label, onClick? }", "Buttons inside the toast."],
    [
      "loading, variant, icon, progress",
      'boolean, "soft" | "solid", ReactNode, boolean',
      "Appearance.",
    ],
    [
      "id, onDismiss, dismissible, content",
      "",
      "Replace by id, react to closing, custom body.",
    ],
    [
      "toast.success / error / warning / info / loading",
      "(title, options?) => id",
      "Shortcuts.",
    ],
    [
      "toast.update / dismiss / promise / confirm",
      "",
      "Change, close, follow a promise, ask.",
    ],
    [
      "Toaster",
      "position, max, duration, closeButton",
      "Defaults. Render once.",
    ],
  ]),
  "hold-button": ai("hold-button", [
    ["onConfirm", "() => void", "Runs after a full hold."],
    ["holdMs", "number", "Hold time. Default 1200."],
    ["tone", '"accent" | "danger"', "Color."],
    ["confirmedLabel", "ReactNode", "Shown after confirming."],
  ]),
  "autonomy-dial": ai("autonomy-dial", [
    [
      "levels",
      "{ id, label, description?, allows?, asks?, risk? }[]",
      "From least to most freedom.",
    ],
    [
      "value, defaultValue, onValueChange",
      "string",
      "Controlled or uncontrolled.",
    ],
    ["compact", "boolean", "Hides the permission list."],
    [
      "Security",
      "",
      "This is a control only. Enforce permissions on your server.",
    ],
  ]),
  "change-review": ai("change-review", [
    [
      "parts",
      "(string | { id, before, after, reason? })[]",
      "Text and proposed edits.",
    ],
    ["onChange", "(text, decisions) => void", "Called after each decision."],
    ["title", "string", "Heading."],
  ]),
  "checkpoint-rail": ai("checkpoint-rail", [
    ["steps", "{ id, title, detail?, time?, permanent? }[]", "Oldest first."],
    ["value, defaultValue, onValueChange", "string", "The current step."],
    [
      "onRewind",
      "(target, undone) => boolean | void | Promise",
      "Do the undo here. Return false to cancel.",
    ],
  ]),
  "confidence-text": ai("confidence-text", [
    [
      "parts",
      "(string | { text, confidence, note? })[]",
      "confidence is 0 to 1, supplied by you.",
    ],
    ["threshold", "number", "Below this is marked. Default 0.7."],
    ["onVerify", "(claim) => void", "Adds a Verify button."],
    ["summary", "boolean", "Count and highlight toggle."],
  ]),
  freshness: ai("freshness", [
    ["updatedAt", "Date | number", "When the data was fetched."],
    ["maxAge", "number", "Seconds until stale."],
    ["onRefresh", "() => void | Promise", "Adds a refresh button."],
    ["label", "string", "Prefix text."],
  ]),
  chat: ai(
    "chat",
    [
      ["Chat label", "string", "Accessible name of the message log."],
      ["from", '"user" | "assistant" | "system"', "Who wrote the ChatMessage."],
      ["name, time", "string", "Shown above the message."],
      ["avatar", "ReactNode", "Replaces the default initials."],
      ["footer", "ReactNode", "Actions or sources under a message."],
    ],
    1,
  ),
  "prompt-input": ai(
    "prompt-input",
    [
      [
        "onSubmit",
        "(text, files) => void",
        "Called on Enter or the send button.",
      ],
      [
        "loading, onStop",
        "boolean, () => void",
        "Shows a stop button while generating.",
      ],
      [
        "value, defaultValue, onValueChange",
        "string",
        "Controlled or uncontrolled text.",
      ],
      ["allowFiles, accept", "boolean, string", "Adds an attach button."],
      ["toolbar", "ReactNode", "Extra controls beside the send button."],
      [
        "maxLength, disabled, placeholder, label",
        "number, boolean, string",
        "Standard field options.",
      ],
    ],
    2,
  ),
  "streaming-text": ai("streaming-text", [
    ["text", "string", "The text received so far."],
    ["streaming", "boolean", "Keeps the caret while more is coming."],
    ["smooth", "boolean", "Types steadily. Default true."],
    [
      "speed",
      "number",
      "Characters per second. Default 90. Live streams speed up to keep pace.",
    ],
    ["onDone", "() => void", "Called when everything is shown."],
  ]),
  "ai-loader": ai("ai-loader", [
    ["variant", '"dots" | "orb" | "bars"', "Visual style."],
    ["label", "string", "Status text, also read aloud."],
    ["showLabel", "boolean", "Hides the text visually when false."],
  ]),
  reasoning: ai(
    "reasoning",
    [
      ["active", "boolean", "Opens the panel and times the thinking."],
      ["duration", "number", "Seconds, if you already know them."],
      ["defaultOpen", "boolean", "Start expanded."],
    ],
    1,
  ),
  "tool-call": ai("tool-call", [
    ["name", "string", "Tool or function name."],
    [
      "status",
      "ToolStatus",
      "pending, approval, running, success, error or denied.",
    ],
    ["input, output", "unknown", "Strings or JSON values."],
    ["error", "string", "Message for a failed call."],
    ["onApprove, onDeny", "() => void", "Buttons shown in the approval state."],
    ["defaultOpen", "boolean", "Start expanded."],
  ]),
  "code-block": ai(
    "code-block",
    [
      ["code", "string", "The source to show. There is no syntax colouring."],
      ["language, filename", "string", "Title of the block."],
      ["lineNumbers", "boolean", "Numbers each line."],
      ["highlight", "number[]", "Lines to emphasise, starting at 1."],
      ["streaming", "boolean", "Hides Copy until complete."],
    ],
    1,
  ),
  "message-actions": ai("message-actions", [
    ["copyText", "string", "Enables the copy button."],
    ["onRegenerate", "() => void", "Enables regenerate."],
    ["onRate", '(rating: "up" | "down" | null) => void', "Enables thumbs."],
    [
      "versions",
      "{ index, count, onChange }",
      "Pager for alternative answers.",
    ],
  ]),
  sources: ai("sources", [
    ["items", "{ title, url, snippet? }[]", "The pages used."],
    ["defaultOpen", "boolean", "Start expanded."],
    ["Citation index, source", "number, Source", "Inline numbered link."],
  ]),
  "prompt-suggestions": ai(
    "prompt-suggestions",
    [
      [
        "items",
        "{ title, description?, prompt?, icon? }[]",
        "The suggestions.",
      ],
      [
        "onSelect",
        "(prompt: string) => void",
        "Gets prompt, or title without one.",
      ],
      ["layout", '"chips" | "cards"', "Cards also show descriptions."],
      ["label", "string", "Accessible name of the list."],
    ],
    1,
  ),
  "model-selector": ai("model-selector", [
    [
      "models",
      "{ id, name, description?, badge?, disabled? }[]",
      "The choices.",
    ],
    [
      "value, defaultValue, onValueChange",
      "string",
      "Controlled or uncontrolled.",
    ],
    ["side", '"top" | "bottom"', "Which way the list opens."],
    ["label", "string", "Accessible name."],
  ]),
  "context-meter": ai("context-meter", [
    ["used, limit", "number", "Token counts."],
    ["variant", '"ring" | "bar"', "Compact or detailed."],
    ["label", "string", "What is being measured."],
    ["cost", "string", "Optional price text."],
  ]),
};
