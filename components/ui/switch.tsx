import * as React from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, ...props }, ref) => (
    <button
      type="button"
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-input bg-input transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary/90",
        className,
      )}
      role="switch"
      aria-checked={props.checked}
      onClick={(event) => {
        props.onChange?.({
          ...event,
          target: {
            ...(event.target as HTMLInputElement),
            checked: !props.checked,
          },
        } as React.ChangeEvent<HTMLInputElement>);
      }}
    >
      <span
        data-state={props.checked ? "checked" : "unchecked"}
        className="pointer-events-none inline-block h-4 w-4 translate-x-1 rounded-full bg-background shadow transition-transform data-[state=checked]:translate-x-4"
      />
      <input ref={ref} type="checkbox" className="sr-only" {...props} />
    </button>
  ),
);

Switch.displayName = "Switch";

