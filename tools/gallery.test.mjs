import assert from "node:assert/strict";
import { test } from "node:test";

import { rootReadme } from "./gallery.mjs";

test("the root README links the showcase site first, then Kition and the developer docs", () => {
  const readme = rootReadme([]);
  assert.match(readme, /^\[Showcase\]\(https:\/\/kition\.ai\/showcase\) · \[Kition\]\(https:\/\/kition\.ai\) · \[Developer docs\]\(https:\/\/developer\.kition\.ai\)$/m);
});
