import fs from "node:fs/promises";
import { afterEach, describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import {
  LOCAL_STORAGE_DIR,
  resolveLocalStoragePath,
  storagePut,
} from "./storage";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "http", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("leads.create & local storage fallback", () => {
  afterEach(async () => {
    await fs.rm(LOCAL_STORAGE_DIR, { recursive: true, force: true });
  });

  it("stores a submitted lead when DATABASE_URL is unset", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.leads.create({
      name: "Test Lead",
      company: "BUGBISE",
      email: "lead@bugbise.com",
      interestedIn: "Product Development",
      message: "Building a new digital platform with BUGBISE.",
      mode: "innovation",
    });

    expect(result.success).toBe(true);
    expect(typeof result.id).toBe("number");
  });

  it("writes files to local storage", async () => {
    const saved = await storagePut("test/hello.txt", "hello bugbise");
    expect(saved.url).toBe(`/storage/${saved.key}`);

    const content = await fs.readFile(
      resolveLocalStoragePath(saved.key),
      "utf-8"
    );
    expect(content).toBe("hello bugbise");
  });
});
