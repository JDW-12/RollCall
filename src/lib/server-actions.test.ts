import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Regression guard for P0 #16: ensureCalendarToken and refreshStripe take a bare crewId with
 * no auth check, so they must never be exported from a "use server" file (that would make
 * them callable server actions for anyone, signed in or not). They live in server-only
 * modules and every caller authorises at its own boundary.
 */
const SRC = path.resolve(__dirname, "..");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(entry.name) && !entry.name.endsWith(".test.ts") ? [full] : [];
  });
}

function isUseServerFile(content: string): boolean {
  const firstLine = content.split("\n").find((line) => line.trim() !== "");
  return firstLine?.trim() === '"use server";';
}

describe("server action surface (P0 #16)", () => {
  const useServerFiles = sourceFiles(SRC)
    .map((file) => ({ file: path.relative(SRC, file), content: readFileSync(file, "utf8") }))
    .filter(({ content }) => isUseServerFile(content));

  it("finds the action files", () => {
    expect(useServerFiles.length).toBeGreaterThan(0);
  });

  it.each(["ensureCalendarToken", "refreshStripe"])(
    "does not export %s from any \"use server\" file",
    (name) => {
      const exported = new RegExp(`export\\s+(async\\s+)?(function|const)\\s+${name}\\b`);
      const offenders = useServerFiles.filter(({ content }) => exported.test(content)).map(({ file }) => file);
      expect(offenders).toEqual([]);
    },
  );

  it("keeps the helpers in server-only modules", () => {
    for (const [file, name] of [
      ["lib/calendar-token.ts", "ensureCalendarToken"],
      ["lib/stripe-refresh.ts", "refreshStripe"],
    ] as const) {
      const content = readFileSync(path.join(SRC, file), "utf8");
      expect(content).toContain('import "server-only";');
      expect(content).toContain(`export async function ${name}(`);
    }
  });
});
