import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { EditorView } from "@codemirror/view";
import { tags } from "@lezer/highlight";

const theme = EditorView.theme({
  "&": {
    height: "100%",
    fontSize: "14px",
    color: "var(--card-foreground)",
    backgroundColor: "var(--card)",
  },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "var(--font-geist-mono), monospace" },
  ".cm-content": { caretColor: "var(--foreground)" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--foreground)" },
  ".cm-gutters": {
    color: "var(--muted-foreground)",
    backgroundColor: "var(--card)",
    borderRight: "none",
  },
  ".cm-activeLine, .cm-activeLineGutter": {
    backgroundColor: "color-mix(in oklab, var(--muted) 50%, transparent)",
  },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground":
    {
      backgroundColor: "color-mix(in oklab, var(--primary) 30%, transparent)",
    },
  ".cm-panels, .cm-tooltip": {
    color: "var(--popover-foreground)",
    backgroundColor: "var(--popover)",
    borderColor: "var(--border)",
  },
  ".cm-tooltip-autocomplete > ul > li[aria-selected]": {
    color: "var(--accent-foreground)",
    backgroundColor: "var(--accent)",
  },
});

const highlighting = HighlightStyle.define([
  {
    tag: [tags.keyword, tags.modifier, tags.operatorKeyword],
    color: "light-dark(#0000ff, #569cd6)",
  },
  { tag: tags.controlKeyword, color: "light-dark(#af00db, #c586c0)" },
  {
    tag: [tags.string, tags.special(tags.string)],
    color: "light-dark(#a31515, #ce9178)",
  },
  {
    tag: [tags.number, tags.bool, tags.null],
    color: "light-dark(#098658, #b5cea8)",
  },
  { tag: tags.comment, color: "light-dark(#008000, #6a9955)" },
  {
    tag: [
      tags.function(tags.variableName),
      tags.function(tags.propertyName),
      tags.function(tags.definition(tags.variableName)),
    ],
    color: "light-dark(#795e26, #dcdcaa)",
  },
  {
    tag: [tags.typeName, tags.className],
    color: "light-dark(#267f99, #4ec9b0)",
  },
  {
    tag: [tags.variableName, tags.propertyName],
    color: "light-dark(#001080, #9cdcfe)",
  },
]);

export const editorTheme = [theme, syntaxHighlighting(highlighting)];
