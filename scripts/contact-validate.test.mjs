import assert from "node:assert/strict";
import http from "node:http";
import test from "node:test";
import { handleContact, validateContact } from "../src/lib/contact/validate.ts";

const fictional = {
  name: "Ana Demo",
  email: "ana@empresa-demo.example",
  company: "Empresa Exemplo DEMO",
  subject: "comercial",
  message: "Queremos organizar a prospeção para um novo mercado.",
  company_website: "",
};

test("rejects an invalid email and names the field", () => {
  const result = validateContact({ ...fictional, email: "nao-e-email" });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.field, "email");
    assert.match(result.message, /email/i);
  }
});

test("rejects a subject outside the fixed list", () => {
  const result = validateContact({ ...fictional, subject: "odoo" });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.field, "subject");
});

test("does not claim delivery when no destination is configured", async () => {
  const result = await handleContact(fictional, "");
  assert.equal(result.status, 503);
  assert.equal(result.payload.ok, false);
  assert.equal(result.payload.code, "not_configured");
});

test("rejects a honeypot submission", async () => {
  const result = await handleContact(
    { ...fictional, company_website: "https://spam.example" },
    "http://127.0.0.1:9/",
  );
  assert.equal(result.status, 400);
  assert.equal(result.payload.ok, false);
});

test("delivers fictional data to a local destination", async () => {
  let received = "";
  const server = http.createServer((request, response) => {
    const chunks = [];
    request.on("data", (chunk) => chunks.push(chunk));
    request.on("end", () => {
      received = Buffer.concat(chunks).toString("utf8");
      response.writeHead(204);
      response.end();
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;
  try {
    const result = await handleContact(fictional, `http://127.0.0.1:${port}/`);
    assert.equal(result.status, 200);
    assert.equal(result.payload.ok, true);
    const json = JSON.parse(received);
    assert.equal(json.email, fictional.email);
    assert.equal(json.message, fictional.message);
    assert.equal(Object.hasOwn(json, "company_website"), false);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
  }
});

test("reports a network failure and keeps the message valid for a retry", async () => {
  const result = await handleContact(fictional, "http://destino-teste.local/hook", async () => {
    throw new Error("network");
  });
  assert.equal(result.status, 502);
  assert.equal(result.payload.code, "delivery_failed");
  const again = validateContact(fictional);
  assert.equal(again.ok, true);
  if (again.ok) assert.equal(again.value.message, fictional.message);
});
