type Reply = { status?: number; body?: unknown };
type Handler = (request: Request) => Reply | Promise<Reply>;

let handlers: Record<string, Handler> = {};
let requests: Request[] = [];

export function mockApi(next: Record<string, Handler>) {
  handlers = { ...handlers, ...next };
}

export const requestsTo = (route: string) =>
  requests.filter((request) => routeOf(request) === route);

export function resetApi() {
  handlers = {};
  requests = [];
}

const routeOf = ({ method, url }: Request) =>
  `${method} ${new URL(url).pathname}`;

export async function fakeFetch(input: RequestInfo | URL, init?: RequestInit) {
  const request =
    input instanceof Request
      ? input
      : new Request(new URL(input, "http://site.test"), init);
  const handler = handlers[routeOf(request)];

  if (!handler) {
    throw new Error(`No mock for ${routeOf(request)}.`);
  }

  requests.push(request.clone());
  const { status = 200, body } = await handler(request);
  return body === undefined
    ? new Response(null, { status: status === 200 ? 204 : status })
    : Response.json(body, { status });
}
