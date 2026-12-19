import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NumberField } from "@/components/ui/number-field";

function setViewport(mobile: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      addEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
      matches: mobile && query === "(max-width: 767px)",
      media: query,
      onchange: null,
      removeEventListener: vi.fn(),
    })),
  );
}

function Harness({ initial = 0 }: { initial?: number }) {
  const [value, setValue] = useState(initial);
  return (
    <>
      <label htmlFor="limit">每期額度</label>
      <NumberField id="limit" value={value} onValueChange={setValue} />
      <output aria-label="saved">{value}</output>
    </>
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("NumberField", () => {
  it("keeps the native number input on desktop", async () => {
    setViewport(false);
    const user = userEvent.setup();
    render(<Harness />);

    const input = screen.getByRole("spinbutton", { name: "每期額度" });
    await user.type(input, "3000");
    expect(screen.getByLabelText("saved")).toHaveTextContent("3000");
    await user.clear(input);
    expect(screen.getByLabelText("saved")).toHaveTextContent("0");
  });

  it("keeps the native numeric input on phones too", async () => {
    setViewport(true);
    const user = userEvent.setup();
    render(<Harness initial={1200} />);

    const input = screen.getByRole("spinbutton", { name: "每期額度" });
    expect(input).toHaveValue(1200);
    expect(input).toHaveAttribute("inputmode", "numeric");
    await user.clear(input);
    await user.type(input, "1500");
    expect(screen.getByLabelText("saved")).toHaveTextContent("1500");
  });
});
