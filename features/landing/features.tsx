import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

const features = [
  {
    title: "Competitive games",
    description:
      "Battle head-to-head, join a free-for-all lobby, or race solo against the clock.",
  },
  {
    title: "Leaderboards",
    description:
      "Every match is ranked and judged instantly, so you always know where you stand against other developers.",
  },
  {
    title: "Multiple languages",
    description: "Solve problems in the programming language you already know.",
  },
];

export function Features() {
  return (
    <section className="border-t py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold">Built to compete</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map(({ title, description }) => (
            <li key={title}>
              <Card className="h-full [--card-spacing:--spacing(8)]">
                <CardHeader className="gap-3">
                  <CardTitle className="text-xl font-semibold">
                    <h3>{title}</h3>
                  </CardTitle>
                  <CardDescription className="text-base">
                    {description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
