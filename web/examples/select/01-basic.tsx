// title: Single choice
// description: One value. Type a letter to jump to an option.
import { Select } from "@/components/ui/select";

export default function Example() {
  return (
    <Select label="Role" name="role" placeholder="Choose a role"
      options={["Designer", "Developer", "Product manager", "Marketer"].map((l) => ({ value: l, label: l }))} />
  );
}
