import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

test("signup links default to the public map app and honor an explicit map origin", () => {
  const env = { ...process.env };
  delete env.NEXT_PUBLIC_MAP_ORIGIN;
  const moduleUrl = new URL("../src/lib/map-origin.mjs", import.meta.url);
  const script = `import { mapOrigin } from "${moduleUrl}"; console.log(mapOrigin + "/signup");`;
  for (const [override, expected] of [
    [undefined, "https://map.uncharted.sh/signup"],
    ["http://localhost:3001", "http://localhost:3001/signup"],
  ]) {
    const result = execFileSync(process.execPath, ["--input-type=module", "-e", script], {
      env: override === undefined ? env : { ...env, NEXT_PUBLIC_MAP_ORIGIN: override },
      encoding: "utf8",
    });
    assert.equal(result.trim(), expected);
  }
});
