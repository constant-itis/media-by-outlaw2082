const fs = require("node:fs/promises");
const path = require("node:path");

const MAX_TEXT_LENGTH = 16_384;
const MAX_ARRAY_LENGTH = 1_000;

function isPlainObject(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function assertPlainObject(value, name = "payload") {
  if (!isPlainObject(value)) throw new Error(`${name} must be a plain object.`);
  return value;
}

function assertString(value, name = "value", { maxLength = MAX_TEXT_LENGTH } = {}) {
  if (typeof value !== "string" || value.includes("\0") || value.length > maxLength) throw new Error(`${name} is invalid.`);
  return value;
}

function assertNonEmptyString(value, name = "value", options = {}) {
  assertString(value, name, options);
  if (!value.trim()) throw new Error(`${name} must not be empty.`);
  return value;
}

function assertStringArray(value, name = "values") {
  if (!Array.isArray(value) || value.length > MAX_ARRAY_LENGTH) throw new Error(`${name} is invalid.`);
  value.forEach((item, index) => assertNonEmptyString(item, `${name}[${index}]`));
  return value;
}

function assertAbsolutePath(value, name = "path") {
  assertNonEmptyString(value, name);
  if (!path.isAbsolute(value)) throw new Error(`${name} must be absolute.`);
  return value;
}

async function assertExistingInputFile(value, name = "input file") {
  assertAbsolutePath(value, name);
  const stats = await fs.stat(value);
  if (!stats.isFile()) throw new Error(`${name} must be a file.`);
  return value;
}

async function validateOutputDirectory(value) {
  assertAbsolutePath(value, "output directory");
  try {
    const stats = await fs.stat(value);
    if (!stats.isDirectory()) throw new Error("Output directory is not a directory.");
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
    const parent = path.dirname(value);
    const parentStats = await fs.stat(parent);
    if (!parentStats.isDirectory()) throw new Error("Output directory parent is invalid.");
  }
  return value;
}

function validateProbePayload(inputPaths, payload) {
  assertStringArray(inputPaths, "input paths");
  inputPaths.forEach((item) => assertAbsolutePath(item, "input path"));
  if (payload != null) assertPlainObject(payload, "probe payload");
}

function validateBatchPaths(payload) {
  assertPlainObject(payload, "payload");
  assertStringArray(payload.inputPaths, "input paths");
  if (payload.inputPaths.length === 0) throw new Error("input paths must not be empty.");
  payload.inputPaths.forEach((item) => assertAbsolutePath(item, "input path"));
  assertAbsolutePath(payload.outputDir, "output directory");
  return payload;
}

function sanitizeErrorMessage(error, fallback = "The request could not be completed.") {
  const message = typeof error?.message === "string" ? error.message.replace(/[\r\n]/g, " ").trim() : "";
  return message && message.length <= 512 ? message : fallback;
}

module.exports = {
  MAX_ARRAY_LENGTH,
  MAX_TEXT_LENGTH,
  assertAbsolutePath,
  assertExistingInputFile,
  assertNonEmptyString,
  assertPlainObject,
  assertString,
  assertStringArray,
  sanitizeErrorMessage,
  validateBatchPaths,
  validateOutputDirectory,
  validateProbePayload
};
