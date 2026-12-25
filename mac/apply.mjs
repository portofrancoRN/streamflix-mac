// Reintroduce macOS nel sorgente originale. Uso: node mac/apply.mjs <cartella-upstream>
// Se l'upstream cambia in un punto modificato qui, lo script si ferma con un errore chiaro.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = process.argv[2];
if (!root) throw new Error("manca la cartella del sorgente");
const client = join(root, "desktop-client");

function patch(file, search, replacement) {
  const path = join(client, file);
  const src = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  if (!src.includes(search)) throw new Error(`patch non applicabile a ${file}: non trovo "${search}"`);
  writeFileSync(path, src.replace(search, () => replacement));
}

// jpackage su macOS produce un bundle .app
patch("scripts/copy-backend.mjs",
  'const jpackageDir = join(repoRoot, "desktop", "build", "jpackage", "streamflix-backend");',
  'const jpackageDir = join(repoRoot, "desktop", "build", "jpackage",\n  process.platform === "darwin" ? "streamflix-backend.app" : "streamflix-backend");');

patch("src/backend-manager.js",
  'return path.join(dir, "bin", "streamflix-backend");',
  'if (process.platform === "darwin") return path.join(dir, "Contents", "MacOS", "streamflix-backend");\n  return path.join(dir, "bin", "streamflix-backend");');

// ogni architettura ha le sue risorse: Resources/arm64 e Resources/x64
patch("src/main.js",
  "if (app.isPackaged) return process.resourcesPath;",
  'if (app.isPackaged) return path.join(process.resourcesPath, process.platform === "darwin" ? process.arch : "");');

// senza firma Apple niente aggiornamento automatico: su Mac mostriamo solo un avviso
patch("src/auto-update.js",
  "if (!app.isPackaged) return;",
  'if (!app.isPackaged) return;\n  if (process.platform === "darwin") return require("./mac-notice").initMacNotice(win);');

// il repository da controllare è quello che sta compilando (impostato da GitHub Actions)
const repo = process.env.GITHUB_REPOSITORY;
if (!repo) throw new Error("manca GITHUB_REPOSITORY (utente/repository)");
writeFileSync(join(client, "src", "mac-notice.js"),
  readFileSync(join(here, "mac-notice.js"), "utf8").replace("__REPO__", repo));

// il server Next.js va avviato dall'Helper di Electron (nascosto), altrimenti compare "exec" nel Dock
patch("src/frontend-manager.js",
  "const child = spawn(process.execPath, [serverJs], {",
  `const name = path.basename(process.execPath);
  const helper = path.join(path.dirname(process.execPath), "..", "Frameworks",
    name + " Helper.app", "Contents", "MacOS", name + " Helper");
  const runtime = process.platform === "darwin" && fs.existsSync(helper) ? helper : process.execPath;
  const child = spawn(runtime, [serverJs], {`);

const pkgPath = join(client, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.build.extraResources = [
  { from: "resources/arm64", to: "arm64" },
  { from: "resources/x64", to: "x64" },
];
pkg.build.mac = {
  icon: "assets/icon.icns",
  // file identici nelle due build temporanee: non vanno fusi con lipo
  x64ArchFiles: "Contents/Resources/{arm64,x64}/**",
};
// riquadro "Informazioni su": autore originale più chi cura la versione Mac
pkg.build.mac.extendInfo = {
  NSHumanReadableCopyright: "Copyright © 2026 MyLuxy\nVersione macOS: Portofranco",
};
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
copyFileSync(join(here, "icon.icns"), join(client, "assets", "icon.icns"));
console.log("patch macOS applicate");
