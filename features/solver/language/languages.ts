import type { Extension } from "@codemirror/state";

type Language = {
  label: string;
  load: () => Promise<Extension>;
};

export const languages = {
  javascript: {
    label: "JavaScript",
    load: () =>
      import("@codemirror/lang-javascript").then((module) =>
        module.javascript(),
      ),
  },
  python: {
    label: "Python",
    load: () =>
      import("@codemirror/lang-python").then((module) => module.python()),
  },
  java: {
    label: "Java",
    load: () => import("@codemirror/lang-java").then((module) => module.java()),
  },
  cpp: {
    label: "C++",
    load: () => import("@codemirror/lang-cpp").then((module) => module.cpp()),
  },
} satisfies Record<string, Language>;

export type LanguageId = keyof typeof languages;

export const languageIds = Object.keys(languages) as LanguageId[];
