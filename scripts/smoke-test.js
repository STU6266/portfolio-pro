const assert = require("node:assert/strict");
const { spawn } = require("child_process");

const PORT = 3456;
const BASE_URL = `http://localhost:${PORT}`;
const NEW_PORTFOLIO_URL = "https://portfolio-2a6d.onrender.com";
const redirects = {
  "/": "/",
  "/resume": "/resume",
  "/projects": "/work",
  "/about": "/about",
  "/reiter": "/experience",
  "/interspar": "/experience",
  "/mcdonalds": "/experience",
  "/projects/printtune": "/work/printtune",
  "/projects/unrealdice": "/work/unrealdice",
  "/projects/speed-dungeon": "/work/speed-dungeon",
  "/projects/handcrafted-haven": "/work/handcrafted-haven",
  "/filament": "/work/filament-finder",
  "/projects/ffki-alpha": "/",
  "/projects/board-game-intelligence-api": "/",
  "/filament/add": "/",
  "/hangman": "/",
};

const server = spawn(process.execPath, ["server.js"], {
  cwd: process.cwd(),
  env: {
    ...process.env,
    PORT: String(PORT),
    NODE_ENV: "production",
    FILAMENT_WRITE_ENABLED: "false",
  },
  stdio: ["ignore", "pipe", "pipe"],
});

let output = "";
server.stdout.on("data", (chunk) => {
  output += chunk.toString();
});
server.stderr.on("data", (chunk) => {
  output += chunk.toString();
});

function waitForServer() {
  return new Promise((resolve, reject) => {
    const deadline = Date.now() + 5000;

    async function check() {
      try {
        const res = await fetch(`${BASE_URL}/health`);
        if (res.ok) {
          resolve();
          return;
        }
      } catch (error) {
        // Server is still starting.
      }

      if (Date.now() > deadline) {
        reject(new Error(`Server did not start in time.\n${output}`));
        return;
      }

      setTimeout(check, 150);
    }

    check();
  });
}

async function run() {
  try {
    await waitForServer();

    for (const [legacyPath, newPath] of Object.entries(redirects)) {
      await checkRedirect(legacyPath, newPath);
    }

    await checkRedirect("/projects/printtune/", "/work/printtune", {
      method: "HEAD",
    });
    await checkRedirect("/projects?next=https://example.com", "/work", {
      headers: { Host: "example.com", "X-Forwarded-Host": "example.com" },
    });

    const impressum = await request("/impressum");
    assert.equal(impressum.status, 200);
    assert.match(await impressum.text(), /<h1[^>]*>\s*Impressum\b/i);

    const health = await request("/health");
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: "ok" });

    const filamentData = await request("/data/filaments.json");
    assert.equal(filamentData.status, 200);
    assert.ok(Array.isArray((await filamentData.json()).filaments));

    const filamentWrite = await request("/api/filaments", { method: "POST" });
    assert.equal(filamentWrite.status, 403);
    assert.match((await filamentWrite.json()).error, /disabled on the public portfolio/);

    assert.equal((await request("/this-page-does-not-exist")).status, 404);
    assert.equal((await request("/api/does-not-exist")).status, 404);

    console.log(
      `Smoke tests passed for ${Object.keys(redirects).length} redirects, HEAD, trusted destination, Impressum, health, filament data and API, and 404s.`
    );
  } finally {
    server.kill("SIGTERM");
  }
}

function request(path, options) {
  return fetch(BASE_URL + path, { ...options, redirect: "manual" });
}

async function checkRedirect(legacyPath, newPath, options) {
  const res = await request(legacyPath, options);
  assert.equal(res.status, 301, `${legacyPath} status`);
  assert.equal(
    res.headers.get("location"),
    NEW_PORTFOLIO_URL + newPath,
    `${legacyPath} Location`
  );
  await res.body?.cancel();
}

server.on("exit", (code, signal) => {
  if (code !== null && code !== 0) {
    process.exitCode = code;
  }
});

run().catch((error) => {
  console.error(error.message);
  server.kill("SIGTERM");
  process.exit(1);
});
