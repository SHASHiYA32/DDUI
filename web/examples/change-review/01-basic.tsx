// title: Review a rewrite
// description: Strings stay as they are. Objects are edits with an optional reason.
"use client";
import { ChangeReview } from "@/components/ui/change-review";

export default function Example() {
  return (
    <ChangeReview parts={[
      "Our app ",
      { id: "1", before: "is very unique and", after: "", reason: "Remove filler." },
      " helps teams ",
      { id: "2", before: "to do planning of", after: "plan", reason: "Use a direct verb." },
      " their week. ",
      { id: "3", before: "Its free.", after: "It's free.", reason: "Missing apostrophe." },
    ]} />
  );
}
