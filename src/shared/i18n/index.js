import { en } from "./en.js";
import { pl } from "./pl.js";

const DEFAULT_LANGUAGE = "pl";
const STORAGE_KEY = "mediaByOutlaw2082.language";
const SUPPORTED_LANGUAGES = new Set(["pl", "en"]);
const DICTIONARIES = { pl, en };

let currentLanguage = getStoredLanguage();

export function getDefaultLanguage() {
  return DEFAULT_LANGUAGE;
}

export function normalizeLanguage(language) {
  return SUPPORTED_LANGUAGES.has(language) ? language : DEFAULT_LANGUAGE;
}

export function getStoredLanguage() {
  try {
    const storedLanguage = globalThis.localStorage?.getItem(STORAGE_KEY);
    return normalizeLanguage(storedLanguage);
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function setStoredLanguage(language) {
  const normalizedLanguage = normalizeLanguage(language);
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, normalizedLanguage);
  } catch {
    // localStorage can be unavailable in restricted contexts; language still works in memory.
  }
  return normalizedLanguage;
}

export function setLanguage(language) {
  currentLanguage = setStoredLanguage(language);
  return currentLanguage;
}

export function getLanguage() {
  return currentLanguage;
}

export function t(key, params = {}) {
  return tForLanguage(currentLanguage, key, params);
}

export function tForLanguage(language, key, params = {}, fallback = key) {
  const normalizedLanguage = normalizeLanguage(language);
  const value = getDictionaryValue(DICTIONARIES[normalizedLanguage], key)
    ?? getDictionaryValue(DICTIONARIES[DEFAULT_LANGUAGE], key)
    ?? fallback;

  if (typeof value !== "string") {
    return fallback;
  }

  return value.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, paramName) => (
    Object.prototype.hasOwnProperty.call(params, paramName)
      ? String(params[paramName])
      : match
  ));
}

export function translateConfig(key, fallback = "") {
  const value = getDictionaryValue(DICTIONARIES[currentLanguage], key)
    ?? getDictionaryValue(DICTIONARIES[DEFAULT_LANGUAGE], key);

  return typeof value === "string" ? value : fallback;
}

function getDictionaryValue(dictionary, key) {
  return String(key)
    .split(".")
    .reduce((value, segment) => value?.[segment], dictionary);
}

export function applyTranslations(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  root.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
  root.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  root.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  root.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", t(element.dataset.i18nAlt));
  });
  root.querySelectorAll("[data-i18n-value]").forEach((element) => {
    element.value = t(element.dataset.i18nValue);
  });
}

export function localizeCategoryMeta(categoryMeta = {}) {
  return Object.fromEntries(
    Object.entries(categoryMeta).map(([categoryKey, meta]) => [
      categoryKey,
      {
        ...meta,
        label: translateConfig(`categories.${categoryKey}`, meta.label)
      }
    ])
  );
}

export function getLocalizedOperationLabel(operation = {}) {
  return translateConfig(`operations.${operation.id}.label`, operation.label || "");
}

export function getLocalizedOperationDescription(operation = {}, fallback = "") {
  return translateConfig(`operations.${operation.id}.description`, operation.helpText || fallback || "");
}

export function localizeOperation(operation = {}) {
  return {
    ...operation,
    label: getLocalizedOperationLabel(operation),
    helpText: getLocalizedOperationDescription(operation, operation.helpText)
  };
}

export function localizeOperations(operations = {}) {
  return Object.fromEntries(
    Object.entries(operations).map(([categoryKey, categoryOperations]) => [
      categoryKey,
      Array.isArray(categoryOperations)
        ? categoryOperations.map((operation) => localizeOperation(operation))
        : categoryOperations
    ])
  );
}

export function localizeFieldDef(fieldKey, fieldDef = {}, operationId = "") {
  const basePath = `fields.${fieldKey}`;
  const overridePath = operationId ? `operationFields.${operationId}.${fieldKey}` : "";
  const localized = { ...fieldDef };

  localized.label = translateConfig(
    overridePath ? `${overridePath}.label` : "",
    translateConfig(`${basePath}.label`, fieldDef.label || "")
  );

  if (Object.prototype.hasOwnProperty.call(fieldDef, "placeholder")) {
    localized.placeholder = translateConfig(
      overridePath ? `${overridePath}.placeholder` : "",
      translateConfig(`${basePath}.placeholder`, fieldDef.placeholder || "")
    );
  }

  if (Object.prototype.hasOwnProperty.call(fieldDef, "checkboxLabel")) {
    localized.checkboxLabel = translateConfig(
      overridePath ? `${overridePath}.checkboxLabel` : "",
      translateConfig(`${basePath}.checkboxLabel`, fieldDef.checkboxLabel || localized.label)
    );
  }

  if (Object.prototype.hasOwnProperty.call(fieldDef, "helpText")) {
    localized.helpText = translateConfig(
      overridePath ? `${overridePath}.helpText` : "",
      translateConfig(`${basePath}.helpText`, fieldDef.helpText || "")
    );
  }

  if (Array.isArray(fieldDef.options)) {
    localized.options = localizeOptions(fieldKey, fieldDef.options);
  }

  return localized;
}

export function localizeOptions(fieldKey, options = []) {
  if (!Array.isArray(options)) {
    return options;
  }

  return options.map((option) => ({
    ...option,
    label: translateConfig(`options.${fieldKey}.${toOptionKey(option.value)}`, option.label)
  }));
}

function toOptionKey(value) {
  return String(value)
    .replace(/\./g, "_")
    .replace(/[^a-zA-Z0-9_-]/g, "_");
}
