import { describe, expect, it } from "vitest";
import { toCamelCase, toKebabCase, toPascalCase } from "../src/utils/casing";

describe("casing utils", () => {
  it.each([
    ["auth", "auth"],
    ["user-profile", "user-profile"],
    ["user_profile", "user-profile"],
    ["user profile", "user-profile"],
    ["UserProfile", "user-profile"],
  ])("converts %s to kebab-case", (input, expected) => {
    expect(toKebabCase(input)).toBe(expected);
  });

  it.each([
    ["auth", "Auth"],
    ["user-profile", "UserProfile"],
    ["user_profile", "UserProfile"],
    ["user profile", "UserProfile"],
    ["UserProfile", "UserProfile"],
  ])("converts %s to PascalCase", (input, expected) => {
    expect(toPascalCase(input)).toBe(expected);
  });

  it.each([
    ["auth", "auth"],
    ["user-profile", "userProfile"],
    ["user_profile", "userProfile"],
    ["user profile", "userProfile"],
    ["UserProfile", "userProfile"],
  ])("converts %s to camelCase", (input, expected) => {
    expect(toCamelCase(input)).toBe(expected);
  });
});
