const install = Bun.spawnSync(["bun", "install"], {
  stdout: "inherit",
  stderr: "inherit",
});

if (!install.success) {
  process.exit(install.exitCode ?? 1);
}

const convexOnce = Bun.spawnSync(["bunx", "convex", "dev", "--once"], {
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
});

if (!convexOnce.success) {
  process.exit(convexOnce.exitCode ?? 1);
}

const authInit = Bun.spawnSync(["bunx", "@convex-dev/auth"], {
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
});

if (!authInit.success) {
  process.exit(authInit.exitCode ?? 1);
}

const siteUrl = Bun.spawnSync(
  ["bunx", "convex", "env", "set", "SITE_URL", "http://localhost:5173"],
  {
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
  },
);

if (!siteUrl.success) {
  process.exit(siteUrl.exitCode ?? 1);
}

const convex = Bun.spawn(
  [
    "bunx",
    "convex",
    "dev",
    "--start",
    "bun run dev -- --host 0.0.0.0",
  ],
  {
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
  },
);

process.exit(await convex.exited);
