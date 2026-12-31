import type { Extension } from "@codemirror/state";

type Language = {
  load: () => Promise<Extension>;
};

export const languages = {
  javascript: {
    load: () =>
      import("@codemirror/lang-javascript").then((module) =>
        module.javascript(),
      ),
  },
  python: {
    load: () =>
      import("@codemirror/lang-python").then((module) => module.python()),
  },
  java: {
    load: () => import("@codemirror/lang-java").then((module) => module.java()),
  },
  cpp: {
    load: () => import("@codemirror/lang-cpp").then((module) => module.cpp()),
  },
} satisfies Record<string, Language>;

export type LanguageId = keyof typeof languages;

export const languageIds = Object.keys(languages) as LanguageId[];

export const isLanguageId = (slug: string): slug is LanguageId =>
  Object.hasOwn(languages, slug);
