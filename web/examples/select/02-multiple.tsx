// title: Multiple choice
// description: Add multiple. The list stays open so people can tick several options. Space or Enter toggles.
import { Select } from "@/components/ui/select";

const skills = ["React", "TypeScript", "Node.js", "Design", "Testing", "DevOps"].map((l) => ({ value: l, label: l }));

export default function Example() {
  return <Select multiple label="Skills" name="skills" placeholder="Pick your skills" options={skills} defaultValues={["React", "Design"]} />;
}
