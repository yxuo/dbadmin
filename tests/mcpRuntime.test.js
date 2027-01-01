const assert = require("node:assert/strict");
const test = require("node:test");

test("SQLite MCP dependency can load outside the VS Code extension host", () => {
  assert.doesNotThrow(() => require("../out/engines/sqliteEngine"));
});

test("MCP server source reads the extension package version", () => {
  const source = require("node:fs").readFileSync(
    require("node:path").join(__dirname, "../src/mcp/server.ts"),
    "utf8",
  );
  const extensionPackage = require("../package.json");

  assert.match(source, /require\(["']\.\.\/\.\.\/package\.json["']\)/);
  assert.match(extensionPackage.version, /^\d+\.\d+\.\d+$/);
});
