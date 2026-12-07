"use client";
import { examples } from "@/lib/generated/examples";
import type { Doc } from "./demos";

type Row = [string, string, string];
const fx = (name: string, props: Row[]): Doc => ({ demo: examples[name][0].demo, code: examples[name][0].code, examples: examples[name], props });

export const extraDocs: Record<string, Doc> = {
  "marquee": fx("marquee", [["reverse, vertical", "boolean", "Direction."], ["pauseOnHover", "boolean", "Default true."], ["duration, gap", "number", "Seconds per loop, pixels between items."], ["fade", "boolean", "Fade the edges."], ["repeat", "number", "Copies to render. Default 2."]]),
  "border-beam": fx("border-beam", [["size, duration, delay", "number", "Length in px, seconds per lap, offset."], ["from, to", "string", "Gradient colors. Any CSS color."], ["width, radius", "number", "Border width, and the parent's corner radius."], ["reverse", "boolean", "Go the other way."]]),
  "aurora": fx("aurora", [["intensity", "number", "Opacity from 0 to 1."], ["speed", "number", "Movement multiplier."]]),
  "grid-pattern": fx("grid-pattern", [["size", "number", "Cell size in px."], ["squares", "number", "How many glow at once."], ["duration", "number", "Seconds per glow."], ["fade", "boolean", "Fade toward the edges."]]),
  "meteors": fx("meteors", [["count", "number", "How many meteors."]]),
  "ripple": fx("ripple", [["rings", "number", "Number of rings."], ["size, gap", "number", "First ring and spacing, in px."]]),
  "spotlight-card": fx("spotlight-card", [["size", "number", "Light radius in px."], ["...div props", "", "Passed to the card."]]),
  "tilt-card": fx("tilt-card", [["max", "number", "Degrees of tilt."], ["glare", "boolean", "Moving shine."]]),
  "shimmer-text": fx("shimmer-text", [["variant", "\"shimmer\" | \"gradient\"", "Style."], ["duration", "number", "Seconds."]]),
  "word-rotate": fx("word-rotate", [["words", "string[]", "Words to cycle."], ["interval", "number", "Milliseconds between words."]]),
  "orbit": fx("orbit", [["children", "ReactNode", "Items to circle."], ["center", "ReactNode", "Shown in the middle."], ["radius, itemSize", "number", "Pixels."], ["duration, reverse", "number, boolean", "Seconds per lap, direction."], ["ring", "boolean", "Dashed track."]]),
  "number-ticker": fx("number-ticker", [["value", "number", "Final number."], ["from", "number", "Start."], ["decimals, duration", "number", "Digits, milliseconds."], ["prefix, suffix", "string", "Text around the number."]]),
  "blur-fade": fx("blur-fade", [["delay", "number", "Seconds, for staggering."], ["direction", "\"up\" | \"down\" | \"left\" | \"right\"", "Where it comes from."], ["offset", "number", "Distance in px."], ["repeat", "boolean", "Replay on every entry."]]),
};
