import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { EditorSettings } from "./editor-settings";
import { useEditorStore } from "./editor-store";

describe("EditorSettings", () => {
  beforeEach(() => {
    useEditorStore.setState(useEditorStore.getInitialState(), true);
  });

  it.each([
    ["Tabs", { indentStyle: "tabs", tabSize: 4 }],
    ["2", { indentStyle: "spaces", tabSize: 2 }],
  ])("switches to %s", async (name, expected) => {
    const user = userEvent.setup();
    render(<EditorSettings />);
    await user.click(screen.getByRole("button", { name: "Editor settings" }));
    await user.click(await screen.findByRole("menuitemradio", { name }));

    expect(useEditorStore.getState()).toMatchObject(expected);
  });
});
