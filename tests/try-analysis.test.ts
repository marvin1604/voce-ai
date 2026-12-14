import assert from "node:assert/strict";
import { after, test } from "node:test";
import { POST } from "../src/app/api/try-analysis/route";

const originalFetch = globalThis.fetch;
const originalKey = process.env.GEMINI_API_KEY;
const originalMode = process.env.NODE_ENV;
const originalEnabled = process.env.ENABLE_PUBLIC_DEMO_ANALYSIS;

after(() => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of Object.entries({ GEMINI_API_KEY: originalKey, NODE_ENV: originalMode, ENABLE_PUBLIC_DEMO_ANALYSIS: originalEnabled })) {
    if (value === undefined) delete process.env[key]; else process.env[key] = value;
  }
});

function request(body: string) {
  return new Request("http://localhost/api/try-analysis", { method: "POST", headers: { "content-type": "application/json" }, body });
}

test("validates input and limits streamed bodies without content-length", async () => {
  process.env.NODE_ENV = "test";
  assert.equal((await POST(request("{"))).status, 400);
  assert.equal((await POST(request(JSON.stringify({ comment: "corto", rating: 5 })))).status, 400);
  assert.equal((await POST(request(JSON.stringify({ comment: "a".repeat(9000), rating: 5 })))).status, 413);
});

test("maps provider quota and failures without exposing details", async () => {
  process.env.NODE_ENV = "test";
  process.env.GEMINI_API_KEY = "test-only";
  const body = JSON.stringify({ comment: "Servizio lento ma cibo ottimo", rating: 3 });
  globalThis.fetch = async () => new Response(JSON.stringify({ error: { code: 429, message: "secret provider detail", status: "RESOURCE_EXHAUSTED" } }), { status: 429, headers: { "content-type": "application/json" } });
  const quota = await POST(request(body));
  assert.equal(quota.status, 429);
  assert.match((await quota.json()).error, /quota/);
  globalThis.fetch = async () => { throw new Error("secret provider detail"); };
  const failure = await POST(request(body));
  assert.equal(failure.status, 502);
  assert.doesNotMatch((await failure.json()).error, /secret/);
});

test("production is disabled by default", async () => {
  process.env.NODE_ENV = "production";
  delete process.env.ENABLE_PUBLIC_DEMO_ANALYSIS;
  assert.equal((await POST(request("{}"))).status, 503);
});
