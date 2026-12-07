"use client";
import { examples } from "@/lib/generated/examples";
import type { Doc } from "./demos";

type Row = [string, string, string];
const fx = (name: string, props: Row[]): Doc => ({
  demo: examples[name][0].demo,
  code: examples[name][0].code,
  examples: examples[name],
  props,
});

export const extraDocs: Record<string, Doc> = {
  select: fx("select", [
    ["label", "string", "Field name."],
    ["options", "{ value, label }[]", "Choices."],
    ["value, defaultValue, onValueChange", "string", "Single choice."],
    [
      "multiple",
      "boolean",
      "Allow several. The list stays open while picking.",
    ],
    [
      "values, defaultValues, onValuesChange",
      "string[]",
      "Selection when multiple is on.",
    ],
    ["max", "number", "Most options allowed at once (multiple)."],
    [
      "name",
      "string",
      "Submits with a form. Multiple sends one value per pick.",
    ],
    ["placeholder, disabled", "", "Empty text and disabled state."],
  ]),
  "button-group": fx("button-group", [
    ["orientation", '"horizontal" | "vertical"', "Direction."],
    ["aria-label", "string", "Names the group for screen readers."],
    ["ButtonGroupText", "", "Static text inside the group."],
    ["ButtonGroupSeparator", "", "A thicker divider."],
    ["Any button", "", "Works with Button, in any variant."],
  ]),
  item: fx("item", [
    ["Item variant", '"default" | "outline" | "raised" | "inset"', "Look."],
    ["Item size", '"default" | "sm"', "Spacing."],
    ["Item href", "string", "Makes the whole item a link that lifts on hover."],
    ["ItemGroup", "", "Wraps items and gives them list roles."],
    [
      "ItemMedia variant",
      '"default" | "icon" | "image"',
      "Icon tile or cropped picture.",
    ],
    ["ItemContent, ItemTitle, ItemDescription", "", "Text."],
    [
      "ItemActions, ItemHeader, ItemFooter",
      "",
      "Buttons on the right, full width rows above and below.",
    ],
  ]),
  "image-card": fx("image-card", [
    ["src, alt", "string", "The picture and its description. alt is required."],
    ["title, description, badge", "ReactNode", "Text on the picture."],
    [
      "effect",
      '"zoom" | "reveal" | "blur" | "shine" | "lift" | "tilt"',
      "Hover animation.",
    ],
    ["aspect", "string", 'CSS ratio such as "4/3".'],
    ["href", "string", "Makes the card a link. Focus shows the hover state."],
    ["children", "ReactNode", "Extra content under the text."],
  ]),
  carousel: fx("carousel", [
    ["children", "ReactNode", "One child per slide."],
    ["label", "string", "Required. Names the carousel for screen readers."],
    [
      "effect",
      '"slide" | "fade" | "zoom" | "flip" | "coverflow" | "stack"',
      "Transition.",
    ],
    [
      "autoplay",
      "number",
      "Milliseconds. 0 is off. Pauses on hover and focus. Off for reduced motion.",
    ],
    ["loop, arrows, dots, pauseOnHover", "boolean", "Behavior and controls."],
    [
      "index, defaultIndex, onIndexChange",
      "number",
      "Controlled or uncontrolled.",
    ],
    [
      "aspect, slideWidth",
      "string, number",
      "Stage ratio, and slide width in percent for coverflow and stack.",
    ],
  ]),
  navbar: fx("navbar", [
    ["items", "NavItem[]", "label, href, or children for a menu."],
    ["brand, actions", "ReactNode", "Left and right content."],
    ["activeHref", "string", "Marks the current page."],
    ["floating, sticky", "boolean", "Rounded floating bar, stays at the top."],
    ["hideOnScroll", "boolean", "Slides away when scrolling down."],
    [
      "label, onNavigate",
      "string, (href) => void",
      "Navigation name and click callback.",
    ],
    [
      "Responsive",
      "",
      "Switches to a menu button below 768px of its own width.",
    ],
  ]),
  marquee: fx("marquee", [
    ["reverse, vertical", "boolean", "Direction."],
    ["pauseOnHover", "boolean", "Default true."],
    ["duration, gap", "number", "Seconds per loop, pixels between items."],
    ["fade", "boolean", "Fade the edges."],
    ["repeat", "number", "Copies to render. Default 2."],
  ]),
  "border-beam": fx("border-beam", [
    [
      "size, duration, delay",
      "number",
      "Length in px, seconds per lap, offset.",
    ],
    ["from, to", "string", "Gradient colors. Any CSS color."],
    [
      "Parent",
      "",
      "Give it position: relative and overflow-hidden so the beam never causes sideways scrolling.",
    ],
    [
      "width, radius",
      "number",
      "Border width, and the parent's corner radius.",
    ],
    ["reverse", "boolean", "Go the other way."],
  ]),
  aurora: fx("aurora", [
    ["intensity", "number", "Opacity from 0 to 1."],
    ["speed", "number", "Movement multiplier."],
  ]),
  "grid-pattern": fx("grid-pattern", [
    ["size", "number", "Cell size in px."],
    ["squares", "number", "How many glow at once."],
    ["duration", "number", "Seconds per glow."],
    ["fade", "boolean", "Fade toward the edges."],
  ]),
  meteors: fx("meteors", [["count", "number", "How many meteors."]]),
  ripple: fx("ripple", [
    ["rings", "number", "Number of rings."],
    ["size, gap", "number", "First ring and spacing, in px."],
  ]),
  "spotlight-card": fx("spotlight-card", [
    ["size", "number", "Light radius in px."],
    ["...div props", "", "Passed to the card."],
  ]),
  "tilt-card": fx("tilt-card", [
    ["max", "number", "Degrees of tilt."],
    ["glare", "boolean", "Moving shine."],
  ]),
  "shimmer-text": fx("shimmer-text", [
    ["variant", '"shimmer" | "gradient"', "Style."],
    ["duration", "number", "Seconds."],
  ]),
  "word-rotate": fx("word-rotate", [
    ["words", "string[]", "Words to cycle."],
    ["interval", "number", "Milliseconds between words."],
  ]),
  orbit: fx("orbit", [
    ["children", "ReactNode", "Items to circle."],
    ["center", "ReactNode", "Shown in the middle."],
    ["radius, itemSize", "number", "Pixels."],
    ["duration, reverse", "number, boolean", "Seconds per lap, direction."],
    ["ring", "boolean", "Dashed track."],
  ]),
  "number-ticker": fx("number-ticker", [
    ["value", "number", "Final number."],
    ["from", "number", "Start."],
    ["decimals, duration", "number", "Digits, milliseconds."],
    ["prefix, suffix", "string", "Text around the number."],
  ]),
  "blur-fade": fx("blur-fade", [
    ["delay", "number", "Seconds, for staggering."],
    ["direction", '"up" | "down" | "left" | "right"', "Where it comes from."],
    ["offset", "number", "Distance in px."],
    ["repeat", "boolean", "Replay on every entry."],
  ]),
};
