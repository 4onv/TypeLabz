"use strict";

(() => {
  const sessionKey = "typelabz.entered";
  if (location.hash === "#account-panel" || location.hash === "#report") return;
  try {
    if (sessionStorage.getItem(sessionKey) === "1") return;
  } catch { /* Typing still opens the lab when tab storage is unavailable. */ }

  const root = document.documentElement;
  // This script runs in the head, before the dashboard's first paint.
  root.classList.add("lab-loading");
  document.addEventListener("DOMContentLoaded", () => {
    const dialog = document.getElementById("entrance");
    const field = document.getElementById("entrance-input");
    const word = document.getElementById("entrance-word");
    const hint = document.getElementById("entrance-hint");
    const target = word.textContent;
    const instruction = matchMedia("(pointer: coarse)").matches
      ? "Tap the word, then type it to enter" : hint.textContent;
    const letters = Array.from(target, character => {
      const letter = document.createElement("span");
      letter.textContent = character;
      return letter;
    });
    word.replaceChildren(...letters);

    function render() {
      const typed = field.value.toLowerCase();
      let firstError = -1;
      for (const [i, letter] of letters.entries()) {
        const entered = i < typed.length;
        const wrong = entered && typed[i] !== target[i].toLowerCase();
        if (wrong && firstError < 0) firstError = i;
        letter.classList.toggle("lit", entered && !wrong);
        letter.classList.toggle("miss", wrong);
        letter.classList.toggle("next", i === field.selectionStart);
      }
      word.classList.toggle("at-end", field.selectionStart === target.length);
      const message = firstError < 0 ? instruction
        : "Backspace to correct the highlighted letter";
      if (hint.textContent !== message) hint.textContent = message;
      field.setAttribute("aria-invalid", String(firstError >= 0));
    }

    function openLab() {
      if (!dialog.open || field.value.toLowerCase() !== target.toLowerCase()) return;
      try { sessionStorage.setItem(sessionKey, "1"); } catch {}
      root.classList.remove("lab-entering");
      root.classList.add("lab-awakening");
      dialog.close();
      dialog.inert = true;
      document.getElementById("capture").focus({preventScroll: true});
      // The controls are already live while the visual overlay fades.
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        root.classList.remove("lab-awakening");
      } else {
        window.setTimeout(() => root.classList.remove("lab-awakening"), 560);
      }
    }

    field.addEventListener("input", event => {
      render();
      if (!event.isComposing) openLab();
    });
    field.addEventListener("compositionend", () => { render(); openLab(); });
    field.addEventListener("keyup", render);
    field.addEventListener("select", render);
    field.addEventListener("paste", event => event.preventDefault());
    field.addEventListener("drop", event => event.preventDefault());
    dialog.addEventListener("cancel", event => event.preventDefault());
    dialog.addEventListener("click", () => field.focus({preventScroll: true}));

    render();
    dialog.showModal();
    root.classList.replace("lab-loading", "lab-entering");
    field.focus({preventScroll: true});
  }, {once: true});
})();
