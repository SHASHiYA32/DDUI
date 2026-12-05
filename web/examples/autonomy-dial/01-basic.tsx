// title: Permission levels
// description: Each level lists what the agent does alone and what it asks about.
"use client";
import { AutonomyDial } from "@/components/ui/autonomy-dial";

const levels = [
  { id: "suggest", label: "Suggest", risk: "low" as const, description: "The agent only proposes.", asks: ["Every change"] },
  { id: "assist", label: "Assist", risk: "low" as const, description: "Safe reading is automatic.", allows: ["Read files", "Search"], asks: ["Edits", "Commands"] },
  { id: "act", label: "Act", risk: "medium" as const, description: "Works on its own inside the project.", allows: ["Read and edit files", "Run tests"], asks: ["Sending or publishing"] },
  { id: "auto", label: "Auto", risk: "high" as const, description: "No questions until the task ends.", allows: ["Everything it has access to"] },
];

export default function Example() {
  return <AutonomyDial levels={levels} defaultValue="assist" />;
}
