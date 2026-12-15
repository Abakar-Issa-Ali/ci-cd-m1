const test = require("node:test");
const assert = require("node:assert");
const { app, addition } = require("../src/app");

let server, url;
test.before(() => {
  server = app.listen(0);
  url = `http://localhost:${server.address().port}`;
});
test.after(() => server.close());

test("addition : 2 + 3 = 5", () => {
  assert.strictEqual(addition(2, 3), 5);
});

test("la page d'accueil repond", async () => {
  const reponse = await fetch(`${url}/`);
  assert.strictEqual(reponse.status, 200);          // 200 = "OK"
  const data = await reponse.json();
  assert.ok(data.message.includes("Bonjour"));
});

test("la page /health repond ok", async () => {
  const reponse = await fetch(`${url}/health`);
  assert.strictEqual(reponse.status, 200);
  assert.deepStrictEqual(await reponse.json(), { status: "ok" });
});