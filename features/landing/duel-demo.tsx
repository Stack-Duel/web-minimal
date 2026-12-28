import { BrowserMockup } from "./browser-mockup";
import { DuelVideo } from "./duel-video";

export function DuelDemo() {
  return (
    <section className="px-4 pb-16">
      <div className="mx-auto max-w-6xl">
        <BrowserMockup>
          <DuelVideo />
        </BrowserMockup>
      </div>
    </section>
  );
}
