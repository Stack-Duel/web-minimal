const colors = new Map([
  ["cpp", "#f34b7d"],
  ["csharp", "#178600"],
  ["go", "#00add8"],
  ["java", "#b07219"],
  ["javascript", "#d4b830"],
  ["kotlin", "#a97bff"],
  ["php", "#4f5d95"],
  ["python", "#3776ab"],
  ["ruby", "#cc342d"],
  ["rust", "#dea584"],
  ["swift", "#f05138"],
  ["typescript", "#3178c6"],
]);

export const languageColor = (slug: string) =>
  colors.get(slug) ?? "var(--muted-foreground)";
