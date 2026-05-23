#!/usr/bin/env node

import { createFeature } from "./commands/createFeature";
export { createFeature } from "./commands/createFeature";
export { getFeatureFiles, type FeatureFile } from "./templates/featureTemplate";
export { toCamelCase, toKebabCase, toPascalCase } from "./utils/casing";

const helpText = `
@giansandoval/screaming-arch

Usage:
  screaming-arch create <feature-name>
  screaming-arch --help

Examples:
  screaming-arch create auth
  screaming-arch create products
`;

export function showHelp(): void {
  console.log(helpText);
}

export async function runCli(argv = process.argv.slice(2)): Promise<void> {
  const [command, featureName] = argv;

  if (!command || command === "--help" || command === "-h") {
    showHelp();
    return;
  }

  if (command === "create") {
    if (!featureName) {
      console.error("Feature name is required.");
      console.log("Example: screaming-arch create auth");
      process.exitCode = 1;
      return;
    }

    try {
      createFeature(featureName);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(message);
      process.exitCode = 1;
    }

    return;
  }

  console.error(`Unknown command: ${command}`);
  showHelp();
  process.exitCode = 1;
}

if (
  typeof require !== "undefined" &&
  typeof module !== "undefined" &&
  require.main === module
) {
  void runCli();
}
