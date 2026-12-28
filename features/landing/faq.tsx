import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/ui/accordion";

const questions = [
  {
    question: "Is Stack Duel free to use?",
    answer:
      "Yes. You can create a free account, solve problems, and compete in games without paying anything.",
  },
  {
    question: "What programming languages are supported?",
    answer:
      "JavaScript, Python, Java, and C++. If there is a language you would like to see, let us know.",
  },
  {
    question: "How are matches judged?",
    answer:
      "Submissions are judged instantly against a set of test cases. You solve as many problems as you can in the time limit, and the player with the most points wins.",
  },
  {
    question: "What game modes are available?",
    answer:
      "You can compete head-to-head, join a free-for-all lobby, or race solo against the clock.",
  },
  {
    question: "Stack Duel is in alpha. What does that mean?",
    answer:
      "The platform is still under active development, so features may change and you may run into occasional bugs. Feedback is welcome.",
  },
];

export function Faq() {
  return (
    <section className="border-t py-20">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-center text-3xl font-bold">
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="mt-10">
          {questions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="py-4 text-base">
                {question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-base text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
