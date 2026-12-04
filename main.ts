import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const call =
  "SOL closes tomorrow at $69.40: dip buyers defended $62.30 twice and neutral funding leaves room for a relief grind, but the $70.90 high caps it. The call is wrong on an hourly close below $62.30.";

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outDir, "entry.txt"), call + "\n", { mode: 0o644 });
