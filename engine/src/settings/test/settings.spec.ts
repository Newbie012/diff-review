import { describe, expect, it } from "vitest";
import { findSettings, readChanges, type SettingsFile } from "../settings.ts";

const defaults = { reviewEveryPull: false, maxCodeLines: 500, maxReviews: 10, tone: "Dry." };

const file: SettingsFile = {
  defaults,
  repositories: { "acme/shop": { reviewEveryPull: true, maxReviews: 3 } },
};

describe("settings of a repository", () => {
  it("should replace only the defaults that the repository changes", () => {
    // ACT
    const settings = findSettings(file, "acme/shop");

    // ASSERT
    expect(settings).toEqual({ ...defaults, reviewEveryPull: true, maxReviews: 3 });
  });

  it("should be the defaults for a repository that changes nothing", () => {
    // ACT
    const settings = findSettings(file, "acme/api");

    // ASSERT
    expect(settings).toEqual(defaults);
  });
});

describe("changed settings", () => {
  it("should keep only the settings", () => {
    // ACT
    const changes = readChanges({
      reviewEveryPull: true,
      tone: "Plain.\n No jokes. ",
      people: ["me"],
    });

    // ASSERT
    expect(changes).toEqual({ reviewEveryPull: true, tone: "Plain. No jokes." });
  });

  it.each([
    { name: "a word for a number", value: { maxCodeLines: "many" } },
    { name: "zero", value: { maxReviews: 0 } },
    { name: "a fraction", value: { maxReviews: 1.5 } },
    { name: "a number that is too high", value: { maxReviews: 1000 } },
    { name: "a word for a choice", value: { reviewEveryPull: "maybe" } },
    { name: "an empty tone", value: { tone: " " } },
    { name: "a tone that is too long", value: { tone: "a".repeat(301) } },
  ])("should refuse $name", ({ value }) => {
    // ACT
    const changes = readChanges(value);

    // ASSERT
    expect(changes).toBeNull();
  });
});
