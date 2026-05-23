import { describe, expect, it } from "vitest";
import { getFeatureFiles } from "../src/templates/featureTemplate";

describe("getFeatureFiles", () => {
  it("returns the expected files for a feature", () => {
    const files = getFeatureFiles("auth");

    expect(files.map((file) => file.path)).toEqual([
      "index.ts",
      "domain/entities/Auth.ts",
      "domain/repositories/AuthRepository.ts",
      "domain/usecases/GetAuthUseCase.ts",
      "application/dtos/AuthDTO.ts",
      "application/services/AuthService.ts",
      "infrastructure/repositories/AuthRepositoryImpl.ts",
      "presentation/hooks/useAuth.ts",
    ]);
  });

  it("uses PascalCase and camelCase in generated content", () => {
    const files = getFeatureFiles("user-profile");
    const entity = files.find((file) => file.path === "domain/entities/UserProfile.ts");
    const service = files.find(
      (file) => file.path === "application/services/UserProfileService.ts",
    );

    expect(entity?.content).toContain("export class UserProfile");
    expect(service?.content).toContain("const userProfile =");
  });
});
