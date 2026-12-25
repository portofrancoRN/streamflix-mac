"use strict";

// avvisa quando nel repository della build Mac c'è una release più recente
const { app, dialog, net, shell } = require("electron");

const REPO = "__REPO__";
const RECHECK_INTERVAL_MS = 4 * 60 * 60 * 1000;

let started = false;
let notified = null;
let currentWin = null;

function isNewer(latest, current) {
  const a = latest.split(".").map(Number);
  const b = current.split(".").map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
  }
  return false;
}

async function check() {
  try {
    const res = await net.fetch(`https://api.github.com/repos/${REPO}/releases/latest`);
    if (!res.ok) return;
    const version = String((await res.json()).tag_name).replace(/^v/, "");
    if (version === notified || !isNewer(version, app.getVersion())) return;
    if (!currentWin || currentWin.isDestroyed()) return;
    notified = version;
    const { response } = await dialog.showMessageBox(currentWin, {
      type: "info",
      message: `È disponibile StreamFlix ${version}`,
      detail: `Versione installata: ${app.getVersion()}`,
      buttons: ["Scarica", "Più tardi"],
      defaultId: 0,
      cancelId: 1,
    });
    if (response === 0) shell.openExternal(`https://github.com/${REPO}/releases/latest`);
  } catch {
    // offline o GitHub non raggiungibile: riprova al prossimo giro
  }
}

function initMacNotice(win) {
  currentWin = win;
  if (started) return;
  started = true;
  check();
  setInterval(check, RECHECK_INTERVAL_MS);
}

module.exports = { initMacNotice };
