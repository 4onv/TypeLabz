"use strict";

// Runs before the entrance screen so a result link opens directly at its review.
const resultTransfer = (() => {
  const site = "https://keytempo-typing-lab.xuechuifengxiaoxiami.chatgpt.site";
  const prefix = "#typelabz-result=";
  const fields = ["id", "phase", "kind", "target", "profile", "punctuation", "caps",
    "elapsedMs", "correctChars", "hits", "attempts"];
  const targets = {time: [15, 30, 60, 90, 120], words: [10, 25, 50, 100], chars: [100, 250, 500, 1000]};

  function valid(summary) {
    if (!summary || typeof summary !== "object" || Array.isArray(summary)) return false;
    if (Object.keys(summary).length !== fields.length || !fields.every(key => Object.hasOwn(summary, key))) return false;
    const integer = (value, max) => Number.isSafeInteger(value) && value >= 0 && value <= max;
    return typeof summary.id === "string"
      && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(summary.id)
      && ["test", "drill", "retest"].includes(summary.phase)
      && typeof summary.kind === "string" && Object.hasOwn(targets, summary.kind) && targets[summary.kind].includes(summary.target)
      && ["standard", "hard", "code", "raw"].includes(summary.profile)
      && typeof summary.punctuation === "boolean" && typeof summary.caps === "boolean"
      && integer(summary.elapsedMs, 2147483647) && integer(summary.attempts, 10000000) && summary.attempts > 0
      && integer(summary.hits, summary.attempts) && integer(summary.correctChars, summary.hits);
  }

  function receive() {
    if (location.origin !== site || !location.hash.startsWith(prefix)) return null;
    const fragment = location.hash;
    history.replaceState(history.state, "", "#account-panel");
    const version = prefix + "1.";
    if (fragment.length <= 2048 && fragment.startsWith(version)) {
      try {
        const summary = JSON.parse(decodeURIComponent(fragment.slice(version.length)));
        if (valid(summary)) return {summary};
      } catch { /* Malformed or incomplete link. */ }
    }
    return {summary: null};
  }

  function link(summary) {
    if (!valid(summary)) return null;
    return site + "/" + prefix + "1." + encodeURIComponent(JSON.stringify(summary));
  }

  return {site, incoming: receive(), link, valid};
})();
