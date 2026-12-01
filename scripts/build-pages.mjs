import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Publish the browser app under a project subpath. The signed-in API lives on Sites.
const source = fileURLToPath(new URL("../dist/", import.meta.url));
const accountSite = "https://keytempo-typing-lab.xuechuifengxiaoxiami.chatgpt.site";
if (!process.argv[2]) throw new Error("Pass a new output directory for the Pages site.");
const output = resolve(process.argv[2]);
await mkdir(output);
await cp(source, output, {
  recursive: true,
  filter(path) {
    const name = basename(path);
    return name !== "server" && !name.startsWith(".");
  }
});
const index = join(output, "index.html");
const html = await readFile(index, "utf8");
if (!html.includes("</head>")) throw new Error("The account site needs a document head.");
const meta = `<meta name="typelabz-account-site" content="${accountSite}">`;
await writeFile(index, html.replace("</head>", meta + "\n</head>"));
