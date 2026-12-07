import test from "node:test";
import assert from "node:assert/strict";
import { assertRequestSize, MAX_REQUEST_BYTES } from "../scripts/request-guard.mjs";

test("small player requests remain eligible for GM processing", () => {
  assert.ok(assertRequestSize({questionnaire:{concept:"A wandering storyteller"},answers:[]}) < MAX_REQUEST_BYTES);
});
test("socket size guard measures UTF-8 bytes, not JavaScript character count", () => {
  const payload={story:"🐉".repeat(16000)};
  assert.ok(JSON.stringify(payload).length < MAX_REQUEST_BYTES);
  assert.throws(()=>assertRequestSize(payload),/too large/i);
});
test("socket guard rejects payloads above limit before broadcasting", () => {
  assert.throws(()=>assertRequestSize({story:"x".repeat(MAX_REQUEST_BYTES)}),/too large/i);
});
test("null, undefined and empty payloads remain harmless", () => {
  assert.equal(assertRequestSize(undefined),2);
  assert.equal(assertRequestSize(null),2);
  assert.equal(assertRequestSize({}),2);
});
test("non-serializable payloads fail safely", () => {
  const value={}; value.self=value;
  assert.throws(()=>assertRequestSize(value),/circular/i);
});
