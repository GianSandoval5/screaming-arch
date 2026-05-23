function splitWords(value: string): string[] {
  return value
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function toKebabCase(value: string): string {
  return splitWords(value).join("-");
}

export function toPascalCase(value: string): string {
  return splitWords(value).map(capitalize).join("");
}

export function toCamelCase(value: string): string {
  const [firstWord, ...remainingWords] = splitWords(value);

  if (!firstWord) {
    return "";
  }

  return [firstWord, ...remainingWords.map(capitalize)].join("");
}
