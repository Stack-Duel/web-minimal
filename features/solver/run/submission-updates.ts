import { getAccessToken } from "@auth0/nextjs-auth0/client";
import type { HubConnection } from "@microsoft/signalr";
import { env } from "@/shared/env";

let current: HubConnection | undefined;
let watchedId: string | undefined;

export const isWatching = (submissionId: string) => watchedId === submissionId;

export function stopWatching() {
  const connection = current;
  current = undefined;
  watchedId = undefined;
  void connection?.stop();
}

export async function watchSubmission(
  submissionId: string,
  onChange: () => void,
) {
  stopWatching();
  const { HttpTransportType, HubConnectionBuilder, LogLevel } = await import(
    "@microsoft/signalr"
  );
  const connection = new HubConnectionBuilder()
    .withUrl(`${env.NEXT_PUBLIC_API_URL}/hubs/live`, {
      accessTokenFactory: () => getAccessToken(),
      skipNegotiation: true,
      transport: HttpTransportType.WebSockets,
    })
    .configureLogging(LogLevel.None)
    .build();
  current = connection;

  connection.on("SubmissionChanged", onChange);
  connection.onclose(() => {
    if (current === connection) {
      stopWatching();
      onChange();
    }
  });

  try {
    await connection.start();
    await connection.invoke("WatchSubmission", submissionId);

    if (current === connection) {
      watchedId = submissionId;
      onChange();
    }
  } catch {
    if (current === connection) {
      stopWatching();
    }
  }
}
