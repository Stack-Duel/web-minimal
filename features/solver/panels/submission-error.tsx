import Link from "next/link";
import { ApiError } from "@/shared/api/client";
import { Button } from "@/shared/ui/button";
import { PanelMessage } from "./panel-message";

const messages: Record<number, string> = {
  400: "Write some code first. It can be up to 64 KB.",
  401: "Log in again to run your code.",
  403: "Your account can't submit code.",
  404: "Set up your profile before running code.",
  409: "Wait for your other submissions to finish first.",
  429: "You're running code too often. Try again in a minute.",
  503: "Code can't be run right now. Try again shortly.",
};

export function SubmissionError({ error }: { error: Error }) {
  const status = error instanceof ApiError ? error.status : 0;

  return (
    <PanelMessage>
      <div role="alert" className="flex flex-col items-center gap-3">
        {messages[status] ?? "Your code could not be sent. Try again."}
        {status === 404 && (
          <Button asChild variant="outline">
            <Link href="/welcome">Set up profile</Link>
          </Button>
        )}
      </div>
    </PanelMessage>
  );
}
