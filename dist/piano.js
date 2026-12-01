"use strict";

(() => {
  const scale = [60, 62, 64, 65, 67, 69, 71, 72];
  const recordings = [
    { midi: 60, file: "audio/piano-c4.mp3" },
    { midi: 69, file: "audio/piano-a4.mp3" }
  ];
  const Audio = window.AudioContext || window.webkitAudioContext;
  const preference = "typelabz.piano.enabled";
  let enabled = true;
  try { enabled = localStorage.getItem(preference) !== "false"; } catch {}

  let context, master, pianoWave, loading;
  let testStep = 0;
  let entryValue = "";

  // Decode ahead of the first key without opening an autoplay-restricted output.
  function prepareSamples() {
    if (!enabled || !Audio || loading) return;
    try {
      const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const decoder = Offline ? new Offline(1, 1, 44100) : context;
      if (!decoder) return;
      loading = true;
      for (const sample of recordings) {
        fetch(sample.file)
          .then(response => {
            if (!response.ok) throw Error("Piano recording unavailable");
            return response.arrayBuffer();
          })
          .then(bytes => decoder.decodeAudioData(bytes))
          .then(buffer => { sample.buffer = buffer; })
          .catch(() => {}); // The synthesized piano remains playable offline.
      }
    } catch {}
  }

  function getOutput() {
    if (!enabled || !Audio) return null;
    if (!context) {
      try {
        context = new Audio({ latencyHint: "interactive" });
        master = context.createGain();
        master.gain.value = .42;
        master.connect(context.destination);
        pianoWave = context.createPeriodicWave(
          new Float32Array(7),
          new Float32Array([0, 1, .31, .14, .06, .07, .03])
        );
        prepareSamples();
      } catch { return null; }
    }
    return context;
  }

  function prepareGesture(event) {
    if (!event.target.closest?.("#entrance, #test-area, [data-piano-toggle]")) return;
    const output = getOutput();
    if (output && output.state !== "running") output.resume().catch(() => {});
  }

  function strike(midi, delay) {
    const start = context.currentTime + delay;
    const end = start + .68;
    const envelope = context.createGain();
    envelope.connect(master);
    const sample = recordings[midi <= 64 ? 0 : 1];
    let voice;
    if (sample.buffer) {
      voice = context.createBufferSource();
      voice.buffer = sample.buffer;
      voice.playbackRate.value = 2 ** ((midi - sample.midi) / 12);
      envelope.gain.setValueAtTime(1, start);
      envelope.gain.setValueAtTime(.95, start + .11);
    } else {
      voice = context.createOscillator();
      voice.frequency.value = 440 * 2 ** ((midi - 69) / 12);
      voice.setPeriodicWave(pianoWave);
      envelope.gain.setValueAtTime(.001, start);
      envelope.gain.exponentialRampToValueAtTime(.21, start + .006);
      envelope.gain.exponentialRampToValueAtTime(.055, start + .13);
    }
    envelope.gain.exponentialRampToValueAtTime(.001, end);
    voice.connect(envelope);
    voice.onended = () => { voice.disconnect(); envelope.disconnect(); };
    voice.start(start);
    voice.stop(end);
  }

  function playStep(step, delay = 0) {
    if (!enabled || document.hidden) return;
    const output = getOutput();
    if (!output) return;
    const midi = scale[step % scale.length];
    if (output.state === "running") {
      strike(midi, delay);
    } else {
      const requested = performance.now();
      output.resume().then(() => {
        if (enabled && !document.hidden && performance.now() - requested < 250) strike(midi, delay);
      }).catch(() => {});
    }
  }

  function entryInput(event) {
    const field = event.target;
    if (field.id !== "entrance-input" || event.isComposing) return;
    const before = entryValue;
    entryValue = field.value;
    if (before === entryValue || event.inputType?.startsWith("delete")) return;
    let data = event.data;
    if (!data) {
      let from = 0;
      while (from < field.selectionStart && before[from] === entryValue[from]) from++;
      data = entryValue.slice(from, field.selectionStart);
    }
    const first = Math.max(0, field.selectionStart - data.length);
    Array.from(data).forEach((letter, index) => {
      if (/^[a-z]$/i.test(letter)) playStep(first + index, .035 * index);
    });
  }

  function showPreference() {
    for (const button of document.querySelectorAll("[data-piano-toggle]")) {
      button.disabled = !Audio;
      button.setAttribute("aria-pressed", String(Boolean(Audio && enabled)));
      button.querySelector("[data-piano-label]").textContent = !Audio ? "Piano unavailable" : enabled ? "Piano on" : "Piano off";
    }
    if (master) master.gain.setTargetAtTime(enabled ? .42 : 0, context.currentTime, .008);
    prepareSamples();
  }

  function toggle(event) {
    enabled = !enabled;
    try { localStorage.setItem(preference, String(enabled)); } catch {}
    showPreference();
    if (enabled) getOutput()?.resume().catch(() => {});
    if (event.detail > 0 && event.currentTarget.closest("#entrance")) {
      document.getElementById("entrance-input").focus({ preventScroll: true });
    }
  }

  window.TypeLabzPiano = {
    resetTest() { testStep = 0; },
    testLetter(letter) { if (/^[a-z]$/i.test(letter)) playStep(testStep++); }
  };

  // Capturing the committed event includes the last letter before the modal closes.
  document.addEventListener("input", entryInput, true);
  document.addEventListener("compositionend", entryInput, true);
  for (const event of ["keydown", "pointerdown", "touchend"]) {
    document.addEventListener(event, prepareGesture, { capture: true, passive: true });
  }
  for (const button of document.querySelectorAll("[data-piano-toggle]")) {
    button.addEventListener("click", toggle);
  }
  window.addEventListener("storage", event => {
    if (event.key === preference || event.key === null) {
      enabled = event.newValue !== "false";
      showPreference();
    }
  });
  showPreference();
})();
