import { execFileSync, spawn } from "node:child_process";
import { generateKeyPairSync, randomUUID, sign } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createServer as createSecureServer } from "node:https";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const { AUTH0_AUDIENCE, CERTIFICATE, IDENTITY_PORT, SERVICES_PORT } =
  process.env;
const issuer = `https://localhost:${IDENTITY_PORT}/`;
const keyId = "e2e";
const RUN_DELAY_MS = 1_000;
const RUNNING = { status: { id: 2 } };
const { privateKey, publicKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

const programs = {
  102: { command: "node", file: "main.cjs" },
  109: { command: "python3", file: "main.py" },
  113: { command: "python3", file: "main.py" },
};

const encode = (text) => Buffer.from(text).toString("base64");
const decode = (text) => Buffer.from(text ?? "", "base64").toString();

const sendJson = (response, body, status = 200) =>
  response
    .writeHead(status, { "content-type": "application/json" })
    .end(JSON.stringify(body));

function createCertificate() {
  const key = `${CERTIFICATE}.key`;
  mkdirSync(dirname(CERTIFICATE), { recursive: true });
  execFileSync(
    "openssl",
    [
      ...["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2"],
      ...["-subj", "/CN=localhost", "-addext", "subjectAltName=DNS:localhost"],
      ...["-keyout", key, "-out", CERTIFICATE],
    ],
    { stdio: "ignore" },
  );
  return { key: readFileSync(key), cert: readFileSync(CERTIFICATE) };
}

function createToken(subject) {
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: issuer,
    aud: AUTH0_AUDIENCE,
    sub: subject,
    iat: now,
    exp: now + 3600,
  };
  const content = [{ alg: "RS256", typ: "JWT", kid: keyId }, claims]
    .map((part) => Buffer.from(JSON.stringify(part)).toString("base64url"))
    .join(".");
  const signature = sign("sha256", Buffer.from(content), privateKey);
  return `${content}.${signature.toString("base64url")}`;
}

async function runProgram(submission) {
  const program = programs[submission.language_id];

  if (!program) {
    return { status: { id: 13 } };
  }

  const folder = await mkdtemp(join(tmpdir(), "stackduel-e2e-"));

  try {
    await writeFile(
      join(folder, program.file),
      decode(submission.source_code),
    );
    return await new Promise((resolve, reject) => {
      const child = spawn(program.command, [program.file], {
        cwd: folder,
        env: { PATH: process.env.PATH },
        timeout: submission.wall_time_limit * 1000,
      });
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", (chunk) => (stdout += chunk));
      child.stderr.on("data", (chunk) => (stderr += chunk));
      child.stdin.on("error", () => {});
      child.stdin.end(decode(submission.stdin));
      child.on("error", reject);
      child.on("close", (code, signal) =>
        resolve({
          status: { id: signal ? 5 : code === 0 ? 3 : 11 },
          stdout: encode(stdout),
          stderr: encode(stderr),
          time: "0.01",
          memory: 2048,
        }),
      );
    });
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

const results = new Map();

function startProgram(submission) {
  const token = randomUUID();
  results.set(token, RUNNING);
  setTimeout(async () => {
    const result = await runProgram(submission).catch(() => ({
      status: { id: 13 },
    }));
    results.set(token, result);
  }, RUN_DELAY_MS);
  return { token };
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
  }
  return JSON.parse(body);
}

createSecureServer(createCertificate(), (request, response) =>
  sendJson(
    response,
    request.url === "/keys"
      ? { keys: [{ ...publicKey.export({ format: "jwk" }), kid: keyId }] }
      : { issuer, jwks_uri: `${issuer}keys` },
  ),
).listen(Number(IDENTITY_PORT));

createServer(async (request, response) => {
  const { pathname, searchParams } = new URL(request.url, "http://localhost");

  if (pathname === "/token") {
    return sendJson(response, { token: createToken(searchParams.get("sub")) });
  }

  if (pathname !== "/submissions/batch") {
    return sendJson(response, {}, pathname === "/health" ? 200 : 404);
  }

  if (request.method === "POST") {
    const { submissions } = await readJson(request);
    return sendJson(response, submissions.map(startProgram), 201);
  }

  const tokens = searchParams.get("tokens").split(",");
  return sendJson(response, {
    submissions: tokens.map((token) => ({ token, ...results.get(token) })),
  });
}).listen(Number(SERVICES_PORT));
