// title: Positions
// description: Set a position per toast, or a default with <Toaster position="top-right" />.
"use client";
import { Button } from "@/components/ui/button";
import { toast, type ToastPosition } from "@/components/ui/toast";

const positions: ToastPosition[] = ["top-left", "top-center", "top-right", "center", "bottom-left", "bottom-center", "bottom-right"];

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {positions.map((position) => (
        <Button key={position} size="sm" onClick={() => toast({ title: position, position, id: "position-demo" })}>{position}</Button>
      ))}
    </div>
  );
}
