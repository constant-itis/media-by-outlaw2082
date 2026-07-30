const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const {
  assertAbsolutePath,
  assertExistingInputFile,
  assertNonEmptyString,
  assertPlainObject,
  assertStringArray,
  sanitizeErrorMessage,
  validateBatchPaths,
  validateOutputDirectory,
  validateProbePayload
} = require("../../electron/ipc-validation.cjs");

test("plain-object validation rejects unsafe values", () => {
  assert.doesNotThrow(() => assertPlainObject({}));
  assert.throws(() => assertPlainObject(null));
  assert.throws(() => assertPlainObject([]));
  assert.throws(() => assertPlainObject(Object.create({ polluted: true })));
});

test("string validation rejects empty, NUL, and excessive text", () => {
  assert.throws(() => assertNonEmptyString(""));
  assert.throws(() => assertNonEmptyString("a\0b"));
  assert.throws(() => assertNonEmptyString("x".repeat(20_000)));
});

test("absolute-path validation accepts Polish Windows-style names and rejects relative paths", () => {
  assert.doesNotThrow(() => assertAbsolutePath("C:\\Zażółć gęślą jaźń\\plik (1).mp4"));
  assert.throws(() => assertAbsolutePath("relative\\file.mp4"));
});

test("file and output-directory validation distinguish files and directories", async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "media-ipc-security-"));
  const file = path.join(root, "zażółć test.txt");
  const output = path.join(root, "output directory");
  fs.writeFileSync(file, "safe");
  try {
    await assert.doesNotReject(() => assertExistingInputFile(file));
    await assert.rejects(() => assertExistingInputFile(path.join(root, "missing.txt")));
    await assert.rejects(() => assertExistingInputFile(root));
    await assert.doesNotReject(() => validateOutputDirectory(root));
    await assert.doesNotReject(() => validateOutputDirectory(output));
    await assert.rejects(() => validateOutputDirectory(file));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("probe validation rejects oversized arrays and malformed payloads", () => {
  assert.doesNotThrow(() => validateProbePayload(["C:\\input file.mp4"], { language: "pl" }));
  assert.throws(() => assertStringArray(new Array(1_001).fill("C:\\file.mp4")));
  assert.throws(() => validateProbePayload(["relative.mp4"], {}));
  assert.throws(() => validateProbePayload(["C:\\file.mp4"], []));
});

test("batch path validation covers the payload shape used by FFmpeg handlers", () => {
  const validPayload = {
    mediaType: "video",
    operationId: "convert_video",
    inputPaths: ["C:\\Zażółć gęślą jaźń\\plik wejściowy.mp4"],
    outputDir: "C:\\Zażółć gęślą jaźń\\wynik",
    unexpected: "ignored by path validation"
  };

  assert.equal(validateBatchPaths(validPayload), validPayload);
  assert.throws(() => validateBatchPaths());
  assert.throws(() => validateBatchPaths([]));
  assert.throws(() => validateBatchPaths({ ...validPayload, inputPaths: undefined }));
  assert.throws(() => validateBatchPaths({ ...validPayload, inputPaths: [] }));
  assert.throws(() => validateBatchPaths({ ...validPayload, inputPaths: ["relative.mp4"] }));
  assert.throws(() => validateBatchPaths({ ...validPayload, outputDir: undefined }));
});

test("error messages are safely shortened", () => {
  assert.equal(sanitizeErrorMessage(new Error("safe message")), "safe message");
  assert.equal(sanitizeErrorMessage(new Error("x".repeat(600))), "The request could not be completed.");
});
