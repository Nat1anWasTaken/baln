import * as React from "react";

import { Input } from "@/components/ui/input";

type NumberFieldProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange"
> & {
  value: number;
  onValueChange: (value: number) => void;
};

/**
 * A positive whole-number field. It is a native number input everywhere, so
 * phones raise the system numeric keyboard and its Enter key keeps working.
 * An empty field reports 0.
 */
const NumberField = React.forwardRef<HTMLInputElement, NumberFieldProps>(
  function NumberField(
    { value, onValueChange, placeholder = "0", ...props },
    ref,
  ) {
    return (
      <Input
        ref={ref}
        type="number"
        min={1}
        step={1}
        inputMode="numeric"
        autoComplete="off"
        placeholder={placeholder}
        {...props}
        value={Number.isFinite(value) && value !== 0 ? value : ""}
        onChange={(event) =>
          onValueChange(
            event.target.value === "" ? 0 : event.target.valueAsNumber,
          )
        }
      />
    );
  },
);

export { NumberField };
