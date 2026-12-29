import { createServer } from "node:http";

const problems = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    slug: "two-sum",
    title: "Two Sum",
    difficulty: 200,
    difficultyTier: "Easy",
    versionNumber: 1,
    tags: ["arrays", "hashing"],
    question:
      "Return the **indices** of two numbers that add up to `target`.\n\n- Use each element once\n- Any order is fine\n\n```\nnums = [2, 7, 11, 15], target = 9\n```",
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    slug: "hello-world",
    title: "Hello World",
    difficulty: 50,
    difficultyTier: "Beginner",
    versionNumber: 1,
    tags: ["strings"],
    question: "Return a greeting.",
  },
];

const profiles = new Map();

const listItem = (problem) => ({ ...problem, question: undefined });

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  const send = (status, body) =>
    response
      .writeHead(status, {
        "content-type": "application/json",
        "access-control-allow-origin": "*",
        "access-control-allow-headers": "authorization, content-type",
        "access-control-allow-methods": "GET, PUT",
      })
      .end(JSON.stringify(body));

  if (request.method === "OPTIONS") {
    return send(200, {});
  }

  if (pathname === "/api/v1/problems") {
    return send(200, {
      results: problems.map(listItem),
      total: problems.length,
      page: 1,
      size: 20,
      totalPages: 1,
      hasPrevious: false,
      hasNext: false,
    });
  }

  if (pathname === "/api/v1/me") {
    const token = request.headers.authorization;

    if (request.method === "PUT") {
      let body = "";
      request.on("data", (chunk) => (body += chunk));
      request.on("end", () => {
        profiles.set(token, {
          username: JSON.parse(body).username,
          bio: null,
          imageUrl: null,
          isPrivate: false,
          createdAt: "2026-01-01T00:00:00Z",
        });
        send(200, profiles.get(token));
      });
      return;
    }

    const profile = profiles.get(token);
    return profile ? send(200, profile) : send(404, { status: 404 });
  }

  const slug = pathname.match(/^\/api\/v1\/problems\/([^/]+)$/)?.[1];
  const problem = problems.find((current) => current.slug === slug);
  return problem ? send(200, problem) : send(404, { status: 404 });
}).listen(Number(process.env.PORT));
