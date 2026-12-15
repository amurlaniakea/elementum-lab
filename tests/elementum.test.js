// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const html = fs.readFileSync("index.html", "utf8");
const readme = fs.readFileSync("README.md", "utf8");

describe("Elementum Lab integrity", () => {
  it("includes AGPL-3.0-or-later SPDX, author, Orbitae, Phasemap and screenshot", () => {
    assert.match(html, /SPDX-License-Identifier: AGPL-3\.0-or-later/);
    assert.match(readme, /Pedro Sordo Martínez/);
    assert.match(html, /https:\/\/amurlaniakea\.github\.io\/orbitae\//);
    assert.match(html, /https:\/\/amurlaniakea\.github\.io\/phasemap\//);
    assert.match(readme, /assets\/screenshot\.png/);
    assert.equal(fs.existsSync("assets/screenshot.png"), true);
  });
});
