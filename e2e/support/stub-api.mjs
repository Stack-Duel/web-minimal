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

const languages = [
  { slug: "java", name: "Java", versions: ["27", "25", "21"] },
  { slug: "javascript", name: "JavaScript", versions: ["26", "24"] },
  { slug: "python", name: "Python", versions: ["3.15", "3.14"] },
];

const starters = {
  java: "class Solution {}",
  javascript: "function solve() {}",
  python: "def solve(): pass",
};

const setups = languages.flatMap(({ slug, name, versions }) =>
  versions.map((version) => ({
    id: `${slug}-${version}`,
    language: slug,
    languageName: name,
    languageVersion: version,
  })),
);

const setupsOf = ({ slug }) =>
  slug === "hello-world"
    ? setups.filter(({ id }) => id === "python-3.14")
    : setups;

const setupDetail = ({ id, language, languageVersion }) => ({
  id,
  language,
  languageVersion,
  versionNumber: 1,
  starterCode: starters[language],
  testType: "Function",
  entryPoint: "solve",
  providedCode: null,
  signature: {
    types: [],
    parameters: [
      { name: "nums", type: "integer[]" },
      { name: "target", type: "integer" },
    ],
    returnType: "integer[]",
    methods: null,
  },
  sampleTestCases: [
    { name: "Example 1", input: [[2, 7, 11, 15], 9], expectedOutput: [0, 1] },
    { name: "Example 2", input: [Array(200).fill(7), 14], expectedOutput: [0, 1] },
  ],
});

const submissions = new Map();

const finish = (submission) => {
  const isAccepted = submission.kind === "Run";
  const results = [
    {
      position: 0,
      status: "Accepted",
      runtimeMs: 12,
      memoryKb: 2048,
      output: {
        name: "Example 1",
        input: [[2, 7, 11, 15], 9],
        expectedOutput: [0, 1],
        actualOutput: "[0,1]",
        stdout: "checking pairs",
        stderr: null,
      },
    },
    { position: 1, status: "WrongAnswer", runtimeMs: 12, memoryKb: 2048, output: null },
  ].slice(0, isAccepted ? 1 : 2);

  return {
    ...submission,
    status: isAccepted ? "Accepted" : "WrongAnswer",
    passedCount: 1,
    testCount: results.length,
    runtimeMs: 12,
    memoryKb: 2048,
    completedAt: new Date().toISOString(),
    results,
  };
};

const profiles = new Map();
const chosenLanguages = new Map();

async function readJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
  }
  return JSON.parse(body);
}

const savedText = (sent, current = null) =>
  sent == null ? current : sent.trim() || null;

const publicView = (profile) =>
  profile.isPrivate ? { ...profile, bio: null, imageUrl: null } : profile;

const languagesOf = (token) => chosenLanguages.get(token) ?? [];

const listItem = (problem) => ({ ...problem, question: undefined });

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  const send = (status, body) =>
    response
      .writeHead(status, {
        "content-type": "application/json",
        "access-control-allow-origin": "*",
        "access-control-allow-headers": "authorization, content-type",
        "access-control-allow-methods": "GET, POST, PUT",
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

  const token = request.headers.authorization;
  const isUpdate = request.method === "PUT";

  if (pathname === "/api/v1/languages") {
    return send(200, languages);
  }

  if (pathname === "/api/v1/me/languages") {
    if (isUpdate) {
      const { languages: slugs } = await readJson(request);
      chosenLanguages.set(
        token,
        slugs.map((slug) => languages.find((item) => item.slug === slug)),
      );
      profiles.get(token).isSetupComplete = true;
    }
    return send(200, languagesOf(token));
  }

  if (pathname === "/api/v1/me/visibility") {
    Object.assign(profiles.get(token), await readJson(request));
    return send(200, profiles.get(token));
  }

  if (pathname === "/api/v1/me") {
    if (isUpdate) {
      const current = profiles.get(token);
      const { username, bio, imageUrl } = await readJson(request);
      profiles.set(token, {
        isPrivate: false,
        createdAt: "2026-01-01T00:00:00Z",
        usernameChangeableAt: null,
        isSetupComplete: false,
        ...current,
        username,
        bio: savedText(bio, current?.bio),
        imageUrl: savedText(imageUrl, current?.imageUrl),
      });
    }
    const profile = profiles.get(token);
    return profile ? send(200, profile) : send(404, { status: 404 });
  }

  const player = pathname.match(/^\/api\/v1\/users\/([^/]+)(\/languages)?$/);

  if (player) {
    const [, username, wantsLanguages] = player;
    const [owner, profile] =
      [...profiles].find(([, item]) => item.username === username) ?? [];

    if (wantsLanguages) {
      return send(200, profile?.isPrivate ? [] : languagesOf(owner));
    }
    return profile
      ? send(200, publicView(profile))
      : send(404, { status: 404 });
  }

  const submittedTo = pathname.match(/\/setups\/([^/]+)\/submissions$/)?.[1];

  if (submittedTo) {
    const { kind } = await readJson(request);
    const submission = {
      id: crypto.randomUUID(),
      problemSetupId: submittedTo,
      kind,
      status: "Queued",
      compileOutput: null,
      passedCount: 0,
      testCount: 2,
      runtimeMs: null,
      memoryKb: null,
      createdAt: new Date().toISOString(),
      completedAt: null,
      results: [],
    };
    submissions.set(submission.id, submission);
    return send(201, submission);
  }

  const submission = submissions.get(
    pathname.match(/^\/api\/v1\/submissions\/([^/]+)$/)?.[1],
  );

  if (submission) {
    submissions.set(submission.id, finish(submission));
    return send(200, submission);
  }

  const setupId = pathname.match(
    /^\/api\/v1\/problems\/[^/]+\/setups\/([^/]+)$/,
  )?.[1];

  if (setupId) {
    const setup = setups.find(({ id }) => id === setupId);
    return setup ? send(200, setupDetail(setup)) : send(404, { status: 404 });
  }

  const slug = pathname.match(/^\/api\/v1\/problems\/([^/]+)$/)?.[1];
  const problem = problems.find((current) => current.slug === slug);
  return problem ? send(200, { ...problem, setups: setupsOf(problem) }) : send(404, { status: 404 });
}).listen(Number(process.env.PORT));
