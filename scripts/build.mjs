import { readFile, writeFile } from "node:fs/promises";
import { build } from "esbuild";

const templatePath = new URL("../src/template.html", import.meta.url);
const outputPath = new URL("../docs/index.html", import.meta.url);
const template = await readFile(templatePath, "utf8");
const marker = "<!-- REPORT_BUNDLE -->";

if (template.split(marker).length !== 2) {
  throw new Error("Expected exactly one report bundle marker");
}

const result = await build({
  entryPoints: ["src/main.tsx"],
  bundle: true,
  minify: true,
  jsx: "automatic",
  write: false,
});

const script = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
await writeFile(outputPath, template.replace(marker, () => script), "utf8");
