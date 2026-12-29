import type { Layout } from "@/shared/workspace/state/layout";
import { createWorkspace } from "@/shared/workspace/state/workspace";

export const solveTabs = ["description", "code", "tests", "submission"] as const;

export type SolveTab = (typeof solveTabs)[number];

const layout: Layout = {
  root: "main",
  nodes: {
    main: {
      type: "split",
      direction: "horizontal",
      children: ["editor", "side"],
      sizes: { editor: 50, side: 50 },
    },
    editor: { type: "group", tabs: ["code"], active: "code" },
    side: {
      type: "split",
      direction: "vertical",
      children: ["problem", "execution"],
      sizes: { problem: 55, execution: 45 },
    },
    problem: { type: "group", tabs: ["description"], active: "description" },
    execution: { type: "group", tabs: ["tests", "submission"], active: "tests" },
  },
};

export const createSolveWorkspace = () =>
  createWorkspace({
    name: "stackduel-solve-layout",
    layout,
    compactTabs: [...solveTabs],
  });
