// title: Mark doubtful claims
// description: Pass a score for each claim from your own checks. Select one to read why.
"use client";
import { ConfidenceText } from "@/components/ui/confidence-text";

export default function Example() {
  return (
    <ConfidenceText parts={[
      "The report covers ",
      { text: "twelve regions", confidence: 0.96, note: "Counted from the table." },
      ". Sales grew ",
      { text: "about 40 percent", confidence: 0.52, note: "Estimated from a chart." },
      ", mainly because of ",
      { text: "a new reseller", confidence: 0.2, note: "No source mentions this." },
      ".",
    ]} />
  );
}
