// title: Loader and promises
// description: toast.promise follows a request from loading to success or error in one toast.
"use client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

const fakeSave = (fail: boolean) => new Promise<number>((resolve, reject) => setTimeout(() => (fail ? reject(new Error("offline")) : resolve(3)), 1800));
const run = (fail: boolean) => toast.promise(fakeSave(fail), {
  loading: "Uploading files",
  success: (count) => `${count} files uploaded`,
  error: "Upload failed",
}).catch(() => {});

export default function Example() {
  function manual() {
    const id = toast.loading("Building report", { description: "Step 1 of 2" });
    setTimeout(() => toast.update(id, { description: "Step 2 of 2" }), 1200);
    setTimeout(() => toast.update(id, { title: "Report ready", description: undefined, loading: false, tone: "success" }), 2600);
  }
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <Button size="sm" variant="solid" onClick={() => run(false)}>Upload</Button>
      <Button size="sm" onClick={() => run(true)}>Upload and fail</Button>
      <Button size="sm" onClick={manual}>Update by hand</Button>
    </div>
  );
}
