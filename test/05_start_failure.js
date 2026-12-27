"use strict";

const assert = require("assert");
const { execFileSync } = require("child_process");

if (process.argv[2] === "--denied") {
  const { watch } = require("../fsevents");
  const dir = process.cwd();
  assert.throws(() => watch(dir, () => {}), err => {
    return err.code === "ERR_FSEVENTS_START" && err.message === "could not watch: " + dir;
  });
} else {
  // Keep the directory readable, but deny registration with the FSEvents service.
  const profile = '(version 1)(allow default)(deny mach-lookup (global-name "com.apple.FSEvents"))';
  execFileSync("/usr/bin/sandbox-exec", ["-p", profile, process.execPath, __filename, "--denied"], {
    timeout: 10000,
    stdio: "inherit"
  });
}
