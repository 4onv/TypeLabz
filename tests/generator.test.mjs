import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../dist/generator.js", import.meta.url), "utf8");
const { vocabularies, targets, createGenerator } = vm.runInNewContext(
  source + "\n;({ vocabularies, targets, createGenerator })"
);

test("word profiles contain distinct, typeable words and preserve hard-mode difficulty", () => {
  for (const [profile, minimum] of Object.entries({ standard: 2700, hard: 700, code: 1000 })) {
    const bank = vocabularies[profile];
    assert.ok(bank.length >= minimum, profile);
    assert.equal(new Set(bank).size, bank.length, profile);
    assert.ok(bank.every(word => /^[a-z]+$/.test(word)), profile);
  }
  assert.ok(vocabularies.hard.every(word => word.length >= 10));
});

test("consecutive word and timed batches exhaust the shuffled deck before repeating", () => {
  for (const [profile, bank] of Object.entries(vocabularies)) {
    const generator = createGenerator({ profile });
    const first = generator.words(25).split(" ");
    const rest = generator.words(bank.length - first.length).split(" ");
    assert.deepEqual(new Set([...first, ...rest]), new Set(bank));
    assert.notEqual(generator.words(1), rest.at(-1));
  }
});

test("all character targets use complete tokens and honor both modifiers", () => {
  for (const profile of [...Object.keys(vocabularies), "raw"]) {
    const bank = new Set(vocabularies[profile]);
    for (const punctuation of [false, true]) {
      for (const caps of [false, true]) {
        for (const target of targets.chars) {
          const text = createGenerator({ profile, punctuation, caps }).characters(target);
          assert.equal(text.length, target);
          const words = text.split(" ");
          assert.equal(words.some(word => /[,.;!?:]$/.test(word)), punctuation);
          for (const [i, token] of words.entries()) {
            assert.match(token, /^[a-z]+[,.;!?:]?$/i);
            assert.equal(/^[A-Z]/.test(token), caps && i % 3 === 0);
            const word = token.toLowerCase().replace(/[,.;!?:]$/, "");
            if (profile === "raw") assert.match(word, /^[a-z]{4,9}$/);
            else assert.ok(bank.has(word), word);
          }
        }
      }
    }
  }
});
