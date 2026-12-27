
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const sourcePath = path.join(root, "js", "data.js");
const outputPath = path.join(root, "data.json");

const source = fs.readFileSync(sourcePath, "utf8");

const sandbox = {};

vm.runInNewContext(
  source + "\nglobalThis.__MANHWA_EXPORT__ = MANHWA;",
  sandbox,
  { timeout: 10000 }
);

fs.writeFileSync(
  outputPath,
  JSON.stringify(sandbox.__MANHWA_EXPORT__, null, 2) + "\n",
  "utf8"
);

console.log("ManhwaPics data.json generated successfully!");
