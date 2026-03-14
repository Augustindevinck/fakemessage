#!/usr/bin/env node
import { execSync } from "child_process";

const PORT = process.env.PORT || "5000";

try {
  if (process.platform === "win32") {
    const result = execSync(`netstat -ano | findstr :${PORT}`, {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "ignore"],
    });
    const pids = [
      ...new Set(
        result
          .trim()
          .split("\n")
          .map((line) => line.trim().split(/\s+/).at(-1))
          .filter((pid) => pid && /^\d+$/.test(pid) && pid !== "0")
      ),
    ];
    for (const pid of pids) {
      try {
        execSync(`taskkill /PID ${pid} /F`, { stdio: "ignore" });
        console.log(`✓ Killed process ${pid} on port ${PORT}`);
      } catch {}
    }
  } else {
    execSync(`lsof -ti tcp:${PORT} | xargs kill -9`, { stdio: "ignore" });
    console.log(`✓ Killed processes on port ${PORT}`);
  }
} catch {
  // No process on port — nothing to kill
}
