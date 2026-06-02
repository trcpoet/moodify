const { spawn } = require("node:child_process");

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

const services = [
  {
    name: "backend",
    command: npmCommand,
    args: ["run", "dev", "--prefix", "Backend"],
  },
  {
    name: "frontend",
    command: npmCommand,
    args: ["run", "dev", "--prefix", "frontend"],
  },
];

const children = new Set();
let shuttingDown = false;

function stopAll(signal = "SIGTERM") {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  for (const child of children) {
    child.kill(signal);
  }
}

for (const service of services) {
  const child = spawn(service.command, service.args, {
    cwd: __dirname + "/..",
    env: process.env,
    stdio: "inherit",
  });

  children.add(child);

  child.on("exit", (code, signal) => {
    children.delete(child);

    if (shuttingDown) {
      return;
    }

    stopAll();
    process.exitCode = code ?? (signal ? 1 : 0);
  });
}

process.on("SIGINT", () => stopAll("SIGINT"));
process.on("SIGTERM", () => stopAll("SIGTERM"));
