import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const plan =
  "Monday: $13 squeegee/bucket, $7 soap, $5 cloths. Walk a strip mall, clean each shop's dirtiest pane free, sell $35 storefront windows paid today, 4/day x 6 days = $840 gross; if shops refuse, knock houses for $20 ground-floor windows.";

const MAX_CHARACTERS = 240;
if (plan.length === 0 || plan.length > MAX_CHARACTERS) {
  throw new Error(`entry must be 1-${MAX_CHARACTERS} characters, got ${plan.length}`);
}
if (plan.includes("\n")) {
  throw new Error("entry must be one line");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, plan, "utf8");
