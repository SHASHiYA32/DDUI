// title: Limit and controlled
// description: max stops extra picks. values and onValuesChange let you control the selection.
import * as React from "react";
import { Select } from "@/components/ui/select";

const topics = ["Frontend", "Backend", "Mobile", "AI", "Security", "Data"].map((l) => ({ value: l, label: l }));

export default function Example() {
  const [values, setValues] = React.useState<string[]>(["AI"]);
  return (
    <div className="grid w-full gap-3">
      <Select multiple max={3} label="Topics (up to 3)" options={topics} values={values} onValuesChange={setValues} />
      <p role="status" className="m-0 text-sm text-dd-muted">{values.length ? `Selected: ${values.join(", ")}` : "Nothing selected yet."}</p>
    </div>
  );
}
