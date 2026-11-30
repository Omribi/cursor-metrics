import { describe, expect, it } from "bun:test";
import { readFileSync } from "fs";
import packageJson from "../package.json";

describe("package configuration", () => {
  it("shows a friendly label for billing cycle in the usage duration setting", () => {
    const usageDurationConfig = packageJson.contributes.configuration.properties["cursorUsage.usageDuration"];

    expect(usageDurationConfig.enum).toContain("billingCycle");
    expect(usageDurationConfig.enumItemLabels).toEqual([
      "Last 24 hours",
      "Last 7 days",
      "Last 30 days",
      "Current Billing Cycle",
    ]);
  });

  it("keeps the display name while using a unique VS Marketplace package id", () => {
    expect(packageJson.displayName).toBe("Cursor Usage");
    expect(packageJson.scripts["package:vsm"]).toContain("cursor-usage-auto");
    expect(packageJson.scripts["publish:vsm"]).toContain("cursor-usage-auto");
  });

  it("exposes model table sorting settings with token-desc defaults", () => {
    const sortByConfig = packageJson.contributes.configuration.properties["cursorUsage.modelBreakdownSortBy"];
    const sortOrderConfig = packageJson.contributes.configuration.properties["cursorUsage.modelBreakdownSortOrder"];

    expect(sortByConfig.default).toBe("tokens");
    expect(sortByConfig.enum).toEqual(["model", "requests", "tokens", "spend"]);
    expect(sortByConfig.enumItemLabels).toEqual(["Model", "Requests", "Tokens", "Spend"]);

    expect(sortOrderConfig.default).toBe("desc");
    expect(sortOrderConfig.enum).toEqual(["asc", "desc"]);
    expect(sortOrderConfig.enumItemLabels).toEqual(["Ascending", "Descending"]);
  });

  it("exposes a setting to hide zero-token models in the breakdown", () => {
    const hideZeroTokenConfig = packageJson.contributes.configuration.properties["cursorUsage.excludeZeroTokenModels"];

    expect(hideZeroTokenConfig.default).toBe(false);
    expect(hideZeroTokenConfig.type).toBe("boolean");
  });

  it("polls usage while focused on a one-minute default", () => {
    const pollIntervalConfig = packageJson.contributes.configuration.properties["cursorUsage.pollInterval"];

    expect(pollIntervalConfig.default).toBe(1);
    expect(pollIntervalConfig.enum).toEqual([1, 5, 10, 30, 60]);
    expect(pollIntervalConfig.description).toContain("while the Cursor window is focused");
  });

  it("exposes a setting for quota-aware event display", () => {
    const quotaAwareConfig = packageJson.contributes.configuration.properties["cursorUsage.quotaAwareEventDisplay"];

    expect(quotaAwareConfig.default).toBe(true);
    expect(quotaAwareConfig.type).toBe("boolean");
  });

  it("does not depend on external sqlite binaries or native bindings", () => {
    const vscodeIgnore = readFileSync(".vscodeignore", "utf-8").split(/\r?\n/);
    const esbuildConfig = readFileSync("esbuild.config.mjs", "utf-8");

    expect(packageJson.dependencies).toBeUndefined();
    expect(packageJson.scripts.package).not.toContain("--no-dependencies");
    expect(packageJson.scripts["package:vsm"]).not.toContain("--no-dependencies");
    expect(vscodeIgnore).toContain("node_modules/");
    expect(vscodeIgnore).toContain("node-compile-cache/");
    expect(esbuildConfig).toContain('external: ["vscode"]');
  });
});
