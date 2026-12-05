// title: Changing status text
// description: Update the label as your agent moves between steps.
"use client";
import * as React from "react";
import { AiLoader } from "@/components/ui/ai-loader";

const steps = ["Searching documents", "Reading results", "Writing answer"];

export default function Example() {
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    const timer = window.setInterval(() => setStep((s) => (s + 1) % steps.length), 1800);
    return () => window.clearInterval(timer);
  }, []);
  return <AiLoader variant="orb" label={steps[step]} />;
}
