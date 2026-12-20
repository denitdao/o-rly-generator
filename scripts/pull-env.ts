import { existsSync, writeFileSync } from "node:fs";

if (!existsSync(".env")) {
  writeFileSync(".env", "NEXT_PUBLIC_POSTHOG_KEY=local-placeholder\n", {
    flag: "wx",
    mode: 0o600,
  });
}
