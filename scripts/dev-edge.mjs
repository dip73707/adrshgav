import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const viteEntry = resolve(projectRoot, "node_modules/vite/bin/vite.js");

function isPortAvailable(port) {
  return new Promise((resolveAvailability) => {
    const probe = createServer();
    probe.once("error", () => resolveAvailability(false));
    probe.once("listening", () => probe.close(() => resolveAvailability(true)));
    probe.listen(port, "127.0.0.1");
  });
}

let port = 5173;
while (port < 5190 && !(await isPortAvailable(port))) port += 1;
if (port === 5190) {
  console.error("Could not find an available Vite port between 5173 and 5189.");
  process.exit(1);
}

const vite = spawn(process.execPath, [viteEntry, "--host", "127.0.0.1", "--port", String(port), "--strictPort"], {
  cwd: projectRoot,
  stdio: "inherit",
});

const edgeCandidates = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  process.env.LOCALAPPDATA && resolve(process.env.LOCALAPPDATA, "Microsoft/Edge/Application/msedge.exe"),
].filter(Boolean);
const edgePath = edgeCandidates.find((candidate) => existsSync(candidate));

let edgeOpened = false;
for (let attempt = 0; attempt < 60 && vite.exitCode === null; attempt += 1) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/`);
    if (response.ok) {
      const url = `http://127.0.0.1:${port}/`;
      if (edgePath) {
        const edge = spawn(edgePath, [url], { detached: true, stdio: "ignore" });
        edge.unref();
        console.log(`Opening ${url} in Microsoft Edge.`);
      } else {
        const edge = spawn("cmd.exe", ["/c", "start", "", `microsoft-edge:${url}`], { detached: true, stdio: "ignore" });
        edge.unref();
        console.log(`Opening ${url} with the Microsoft Edge protocol.`);
      }
      edgeOpened = true;
      break;
    }
  } catch {
    // Vite is still starting; retry until it responds.
  }
  await delay(500);
}

if (!edgeOpened && vite.exitCode === null) {
  console.error("Vite did not become ready in time. Open its Local URL in Microsoft Edge.");
}

vite.once("exit", (code) => process.exit(code ?? 0));
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => vite.kill(signal));
}
