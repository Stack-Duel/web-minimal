import { act, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import {
  setLanguage,
  setVersion,
  useEditorStore,
} from "@/features/solver/editor/editor-store";
import { LanguageSelect } from "@/features/solver/language/language-select";
import { mockApi, requestsTo } from "../support/fake-api";
import { allLanguages, python, rust } from "../support/players";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

const route = "GET /api/v1/me/languages";
const select = () => screen.getByRole("combobox", { name: "Language" });

const version = () => screen.findByRole("combobox", { name: "Version" });

describe("LanguageSelect", () => {
  beforeEach(() => {
    useEditorStore.setState({ language: null, versions: {} });
    mockApi({ "GET /api/v1/languages": () => ({ body: allLanguages }) });
  });

  describe("language", () => {
    it("starts with the best language the editor supports", async () => {
      signIn();
      mockApi({ [route]: () => ({ body: [rust, python] }) });
      renderApp(<LanguageSelect />);

      await waitFor(() => expect(select()).toHaveTextContent("Python"));
    });

    it("keeps the language picked in the editor", () => {
      signIn();
      setLanguage("java");
      renderApp(<LanguageSelect />);

      expect(select()).toHaveTextContent("Java");
      expect(requestsTo(route)).toHaveLength(0);
    });

    it("falls back to JavaScript when signed out", () => {
      renderApp(<LanguageSelect />);

      expect(select()).toHaveTextContent("JavaScript");
    });
  });

  describe("version", () => {
    it("starts with the newest version", async () => {
      setLanguage("python");
      renderApp(<LanguageSelect />);

      expect(await version()).toHaveTextContent("3.15");
    });

    it("remembers a version for each language", async () => {
      setVersion("python", "3.14");
      setVersion("java", "21");
      setLanguage("python");
      renderApp(<LanguageSelect />);

      expect(await version()).toHaveTextContent("3.14");
      act(() => setLanguage("java"));
      expect(await version()).toHaveTextContent("21");
    });

    it("moves to the newest version when the saved one is gone", async () => {
      setVersion("python", "3.9");
      setLanguage("python");
      renderApp(<LanguageSelect />);

      expect(await version()).toHaveTextContent("3.15");
    });
  });
});
