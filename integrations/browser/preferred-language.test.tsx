import { act, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import {
  setLanguage,
  setVersion,
  useEditorStore,
} from "@/features/solver/editor/editor-store";
import { LanguageSelect } from "@/features/solver/language/language-select";
import { editableSetups } from "@/features/solver/setup/select-setup";
import { useSelectedSetup } from "@/features/solver/setup/use-selected-setup";
import { mockApi, requestsTo } from "../support/fake-api";
import { python, rust } from "../support/players";
import { twoSumSetups } from "../support/problems";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

const route = "GET /api/v1/me/languages";
const setups = editableSetups(twoSumSetups);
const language = () => screen.getByRole("combobox", { name: "Language" });
const version = () => screen.getByRole("combobox", { name: "Version" });

function SelectedLanguage() {
  const selected = useSelectedSetup(setups);
  return selected && <LanguageSelect setups={setups} selected={selected} />;
}

describe("LanguageSelect", () => {
  beforeEach(() => {
    useEditorStore.setState({ language: null, versions: {} });
  });

  it("starts with the player's best language that has a setup", async () => {
    signIn();
    mockApi({ [route]: () => ({ body: [rust, python] }) });
    renderApp(<SelectedLanguage />);

    await waitFor(() => expect(language()).toHaveTextContent("Python"));
    expect(version()).toHaveTextContent("3.15");
  });

  it("keeps the language picked in the editor", () => {
    signIn();
    setLanguage("java");
    renderApp(<SelectedLanguage />);

    expect(language()).toHaveTextContent("Java");
    expect(requestsTo(route)).toHaveLength(0);
  });

  it("uses a preferred language when the picked one has no setup", async () => {
    signIn();
    setLanguage("cpp");
    mockApi({ [route]: () => ({ body: [rust, python] }) });
    renderApp(<SelectedLanguage />);

    await waitFor(() => expect(language()).toHaveTextContent("Python"));
  });

  it("remembers a version for each language", () => {
    setVersion("python", "3.14");
    setVersion("java", "21");
    setLanguage("python");
    renderApp(<SelectedLanguage />);

    expect(version()).toHaveTextContent("3.14");
    act(() => setLanguage("java"));
    expect(version()).toHaveTextContent("21");
  });

  it("offers each language with a setup once", async () => {
    const { user } = renderApp(<SelectedLanguage />);
    language().focus();
    await user.keyboard("{Enter}");

    const options = await screen.findAllByRole("option");
    expect(options.map((option) => option.textContent)).toEqual([
      "Java",
      "JavaScript",
      "Python",
    ]);
  });
});
