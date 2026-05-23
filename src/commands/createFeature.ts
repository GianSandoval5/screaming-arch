import fs from "node:fs";
import path from "node:path";
import { getFeatureFiles } from "../templates/featureTemplate";
import { toKebabCase } from "../utils/casing";

export type CreateFeatureResult = {
  featureName: string;
  basePath: string;
  folders: string[];
  files: string[];
};

export type CreateFeatureOptions = {
  cwd?: string;
  log?: (message: string) => void;
};

export function createFeature(
  featureName: string,
  options: CreateFeatureOptions = {},
): CreateFeatureResult {
  const normalizedName = toKebabCase(featureName);

  if (!normalizedName) {
    throw new Error("Feature name is required.");
  }

  const cwd = options.cwd ?? process.cwd();
  const log = options.log ?? console.log;
  const basePath = path.join(cwd, "src", "features", normalizedName);

  if (fs.existsSync(basePath)) {
    throw new Error(`Feature "${normalizedName}" already exists.`);
  }

  const folders = [
    "domain/entities",
    "domain/repositories",
    "domain/usecases",
    "application/dtos",
    "application/services",
    "infrastructure/datasources",
    "infrastructure/repositories",
    "presentation/components",
    "presentation/hooks",
    "presentation/screens",
  ];

  for (const folder of folders) {
    fs.mkdirSync(path.join(basePath, folder), { recursive: true });
  }

  const files = getFeatureFiles(normalizedName);

  for (const file of files) {
    const filePath = path.join(basePath, file.path);
    fs.writeFileSync(filePath, file.content, "utf8");
  }

  log(`Feature "${normalizedName}" created successfully.`);
  log(`Path: src/features/${normalizedName}`);

  return {
    featureName: normalizedName,
    basePath,
    folders,
    files: files.map((file) => file.path),
  };
}
