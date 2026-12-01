"use strict";

// The URL identifies a report. Its keystrokes stay in this tab's session storage.
const resultPage = (() => {
  const storagePrefix = "typelabz.report.v1.";
  const latest = new Map();
  const map = document.querySelector(".map-panel");
  const mapPosition = document.createComment("keyboard map");
  map.before(mapPosition);

  function address(id) {
    const url = new URL(location.href);
    url.hash = "";
    if (id) url.searchParams.set("result", id);
    else url.searchParams.delete("result");
    return url;
  }

  function snapshot(summary) {
    const extras = new Map();
    for (const action of state.actions) {
      if (action.extra) {
        const start = wordStart(action.start);
        extras.set(start, (extras.get(start) || "") + action.extra.textContent);
      }
    }
    return {
      summary, lesson, title: $("session-title").textContent, extras: [...extras],
      text: state.text, typed: state.typed, samples: state.samples,
      edits: [...state.edits], events: state.events, date: state.date, elapsed: state.elapsed
    };
  }

  function remember(data) {
    const id = data.summary.id;
    latest.set(id, data);
    if (latest.size > 5) latest.delete(latest.keys().next().value);
    try {
      const key = storagePrefix + "recent";
      const recent = JSON.parse(sessionStorage.getItem(key) || "[]");
      while (recent.length >= 5) sessionStorage.removeItem(storagePrefix + recent.shift());
      sessionStorage.setItem(storagePrefix + id, JSON.stringify(data));
      sessionStorage.setItem(key, JSON.stringify([...recent, id]));
    } catch { /* The in-memory report still works when tab storage is full or disabled. */ }
  }

  function restore(data) {
    const s = data.summary;
    settings = {kind: s.kind, target: s.target, profile: s.profile, caps: s.caps, punctuation: s.punctuation};
    $("test-mode").value = s.kind;
    $("profile").value = s.profile;
    $("caps").checked = s.caps;
    $("punct").checked = s.punctuation;
    setTargets();
    $("profile-note").textContent = profileNotes[s.profile] + (s.kind === "chars" ? " Spaces and punctuation count toward the target." : "");
    $("session-title").textContent = data.title;
    mode = s.phase;
    lesson = data.lesson;
    state = {
      done: true, since: null, last: null, elapsed: data.elapsed, limit: Infinity,
      text: "", nodes: [], typed: data.typed, shots: s.attempts, hits: s.hits,
      samples: data.samples, edits: new Set(data.edits), events: data.events, date: data.date, actions: []
    };
    $("passage").replaceChildren();
    appendPrompt(data.text);
    for (const [position, text] of data.extras) {
      const extra = document.createElement("span");
      extra.className = "bad extra";
      extra.textContent = text;
      state.nodes[position].parentElement.append(extra);
    }
    field.disabled = true;
    resumeButton.hidden = true;
  }

  function scrollToTop() {
    window.scrollTo({top: 0, behavior: "instant"});
  }

  function layout(available) {
    document.documentElement.classList.add("result-route");
    document.title = "Session results · TypeLabz";
    $("report").hidden = false;
    $("missing-result").hidden = available;
    $("result-content").hidden = !available;
    $("report-title").focus({preventScroll: true});
    scrollToTop();
  }

  function display(data, restored) {
    if (restored) restore(data);
    selected = null;
    view = "timing";
    meters();
    paintBoard();
    $("word-detail").hidden = true;
    for (const detail of $("report").querySelectorAll(".report-detail")) detail.open = false;
    $("result-map-slot").append(map);
    layout(true);
    report();
    if (data.summary.attempts) void accountProgress.complete(data.summary, {restored});
  }

  function finish(summary) {
    const data = snapshot(summary);
    remember(data);
    history.pushState(null, "", address(summary.id));
    display(data, false);
  }

  function openFromLocation() {
    const id = new URL(location.href).searchParams.get("result");
    if (id === null) return false;
    clearInterval(timer);
    stopReplay?.();
    let data = latest.get(id);
    try {
      if (!data) data = JSON.parse(sessionStorage.getItem(storagePrefix + id));
      if (data && data.summary.id === id) {
        display(data, true);
        return true;
      }
    } catch { /* Stale or unavailable tab data gets the empty report. */ }
    if (state) { state.since = null; state.done = true; }
    field.disabled = true;
    layout(false);
    return true;
  }

  function leave() {
    const leavingReport = !$("report").hidden;
    if (new URL(location.href).searchParams.has("result")) history.pushState(null, "", address());
    document.documentElement.classList.remove("result-route");
    document.title = "TypeLabz";
    $("report").hidden = true;
    if (map.parentElement === $("result-map-slot")) mapPosition.after(map);
    if (leavingReport) scrollToTop();
  }

  window.addEventListener("popstate", () => {
    if (!openFromLocation() && !$("report").hidden) reset();
  });
  window.addEventListener("pageshow", () => {
    if (!$("report").hidden) requestAnimationFrame(scrollToTop);
  });
  return {finish, openFromLocation, leave};
})();
