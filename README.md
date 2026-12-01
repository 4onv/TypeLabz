# TypeLabz

[Open TypeLabz on GitHub Pages](https://4onv.github.io/TypeLabz/)

TypeLabz measures the gaps between keystrokes. Use the keyboard map to compare left-to-left and right-to-right movements on US QWERTY, or inspect the letters in a particular word. A practice session targets a slow pair or a missed letter and retests it in fresh words.

Type **TypeLabz** to enter the lab on your first visit in a tab. The entrance accepts any capitalization. Branching electrical arcs light up the edges of the dormant console. The final letter ignites a core that sends light around the panels. With reduced motion enabled, the entrance stays still and the final letter opens the console immediately. Your test starts with the first character you type into the passage.

Completing **TypeLabz** plays one piano note. During a test, drill or retest, each submitted word plays the next note in an ascending scale. The final word in a fixed-length test sounds as soon as you finish it. Use the piano control on the entrance or in the console to mute the notes. TypeLabz remembers your choice on this browser. [Piano sample credits](dist/audio/ATTRIBUTION.md)

Choose a time, word or character target. Draw from 2,763 everyday words, 720 uncommon words of at least ten letters, or 1,058 programming terms. Random letters, punctuation and capitals are also available. Space submits the current word, so an extra or missing letter stays with that word.

Hold **R** for three seconds in the typing area to restart with the same settings. A quick tap types the letter. Press **Esc** to pause and **Enter** on the resume button to continue. Clicking away or switching tabs also pauses a run. Click **Outta focus** to return to the same letter. Time away is excluded from your speed, key timings and replay.

Each test, drill and retest opens a results page with WPM, accuracy and active time above the replay and keyboard analysis. **Start another test** returns to the console. The five most recent reports can be reopened in the same tab with browser history. Download an offline replay to keep it beyond that tab.

## Save progress

Typing tests and replay downloads run directly on GitHub Pages. To keep a result, use the save link on the results screen. It opens the account service, where you can review the summary and sign in with ChatGPT. Progress includes recent sessions, personal-best test WPM, accuracy and active typing time. [Open your progress](https://keytempo-typing-lab.xuechuifengxiaoxiami.chatgpt.site/#account-panel)

Use **Save offline replay** on the results screen to download a self-contained HTML player. It shows the passage, keystroke timing, errors and corrections. Open it in a browser to step through a run without an internet connection. The account database stores session summaries. Full replay events stay in the browser or the file you save.

## Run locally

Use Node.js 24 or newer. From the repository root:

```sh
node scripts/build-worker.mjs
node scripts/preview.mjs
```

Open the loopback address the server prints. Rebuild and restart after editing the client or Worker. To try the progress flow locally, start the preview with `node scripts/preview.mjs --demo-account`, then use its sign-in link. This mode uses a local demonstration identity and an in-memory SQLite database that resets on server restart.

## Project layout

- `dist/` contains the editable browser app, generators, replay player, styles and Keytrace logo.
- `worker/handler.mjs` handles account and progress requests. The deployed app relies on Sites to authenticate visitors and supply trusted identity headers.
- `drizzle/` contains database migrations. The Worker uses the D1 binding named `DB`.
- `scripts/build-worker.mjs` bundles the client and handler into `dist/server/index.js` for deployment.
- `.github/workflows/pages.yml` deploys browser changes from `main` to GitHub Pages. It uses `scripts/build-pages.mjs` to stage the public assets and link them to the account service.

If you self-host, use an authenticating gateway that strips incoming identity headers and sets its own verified user ID before forwarding requests to the Worker. The local demo account is part of the loopback preview only.
