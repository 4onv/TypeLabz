import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import vm from "node:vm";

const source = file => readFileSync(new URL("../dist/" + file, import.meta.url), "utf8");
const transferScript = source("result-transfer.js"), progressScript = source("progress.js");
const site = "https://keytempo-typing-lab.xuechuifengxiaoxiami.chatgpt.site";
const pages = "https://4onv.github.io";
const sample = {
  id: "f3f26b9f-ffb0-4652-a113-f4dd377c7e81", phase: "test", kind: "words",
  target: 10, profile: "standard", punctuation: false, caps: false,
  elapsedMs: 12000, correctChars: 50, hits: 50, attempts: 53
};

function storage() {
  const entries = new Map();
  return {
    get length() { return entries.size; },
    key: index => Array.from(entries.keys())[index],
    getItem: key => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value),
    removeItem: key => entries.delete(key)
  };
}

function open({origin = site, hash = "", signedIn = false, tab = storage()} = {}) {
  const nodes = new Map(), requests = [];
  function element(id) {
    if (!nodes.has(id)) nodes.set(id, {hidden: true, replaceChildren() {}, scrollIntoView() {}});
    return nodes.get(id);
  }
  const location = {origin, hash};
  const context = vm.createContext({
    location, history: {replaceState: (_state, _title, hash) => { location.hash = hash; }},
    document: {getElementById: element, querySelector: () => origin === pages ? {content: site} : null},
    window: {top: {location}, addEventListener() {}}, localStorage: storage(), sessionStorage: tab,
    async fetch(url, options) {
      requests.push({url, options});
      const reply = url === "/api/account"
        ? {signedIn, name: "Demo", accountId: "example"}
        : {summary: {sessions: 0, bestWpm: null, accuracy: null, activeMs: 0}, recent: []};
      return {ok: true, json: () => reply};
    }
  });
  vm.runInContext(transferScript, context);
  vm.runInContext(progressScript, context);
  return {element, requests, location, run: script => vm.runInContext(script, context)};
}

const settle = () => new Promise(resolve => setImmediate(resolve));
const hashFor = summary => "#typelabz-result=1." + encodeURIComponent(JSON.stringify(summary));
const writes = page => page.requests.filter(req => req.options.method === "POST");

test("Pages keeps the original tab open and exports only the versioned summary", async () => {
  const page = open({origin: pages});
  await page.run("accountProgress.complete(" + JSON.stringify(sample) + ")");
  const link = page.element("guest-save");
  assert.equal(link.target, "_blank");
  assert.match(link.rel, /noopener/);
  assert.equal(link.href, site + "/" + hashFor(sample));
  assert.equal(page.element("account-top").href, site + "/#account-panel");
  assert.equal(page.requests.length, 0);
});

test("a signed-in visitor reviews their numbers before a single authenticated save", async () => {
  const page = open({hash: hashFor(sample), signedIn: true});
  await settle();
  assert.equal(page.location.hash, "#account-panel");
  assert.equal(writes(page).length, 0);
  assert.match(page.element("transfer-description").textContent, /10 words · 50 WPM · 94% accuracy/);
  await page.element("transfer-save").onclick();
  assert.equal(writes(page).length, 1);
  assert.deepEqual(JSON.parse(writes(page)[0].options.body), sample);
  assert.equal(page.element("transfer-status").textContent, "Saved to your progress.");
});

test("reopening a local report does not save it to the current account", async () => {
  const page = open({signedIn: true});
  await page.run("accountProgress.complete(" + JSON.stringify(sample) + ", {restored: true})");
  assert.equal(writes(page).length, 0);
  assert.equal(page.element("guest-save").href, "./#account-panel");
});

test("guest approval survives sign-in and imports once", async () => {
  const tab = storage(), guest = open({hash: hashFor(sample), tab});
  await settle();
  assert.equal(tab.length, 0);
  assert.equal(writes(guest).length, 0);
  await guest.element("transfer-save").onclick();
  assert.match(guest.location.href, /^\/signin-with-chatgpt/);
  const account = open({tab, signedIn: true, hash: "#account-panel"});
  await settle();
  assert.deepEqual(JSON.parse(writes(account)[0].options.body), sample);
  const reload = open({tab, signedIn: true});
  await settle();
  assert.equal(writes(reload).length, 0);
});

test("malformed, oversized, extra-field and unknown-version results cannot be saved", async () => {
  for (const hash of ["#typelabz-result=1.%", "#typelabz-result=1." + "x".repeat(2100),
    hashFor({...sample, events: ["extra"]}), hashFor({...sample, hits: 1000000}),
    hashFor({...sample, kind: "toString"}), hashFor(sample).replace("=1.", "=2.")]) {
    const page = open({hash, signedIn: true});
    await settle();
    assert.equal(page.location.hash, "#account-panel");
    assert.match(page.element("transfer-description").textContent, /invalid/);
    assert.equal(page.element("transfer-save").hidden, true);
    assert.equal(writes(page).length, 0);
  }
  const away = open({origin: pages, hash: hashFor(sample)});
  assert.equal(away.run("resultTransfer.incoming"), null);
});
