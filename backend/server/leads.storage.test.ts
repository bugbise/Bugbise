import fs from "node:fs/promises";
import { afterEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { ENV } from "./_core/env";
import { sendLeadNotificationEmail } from "./email";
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
    vi.restoreAllMocks();
    await fs.rm(LOCAL_STORAGE_DIR, { recursive: true, force: true });
  });

  it("stores a submitted lead when DATABASE_URL is unset", async () => {
    const prevResend = ENV.resendApiKey;
    ENV.resendApiKey = "";

    try {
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
      expect(result.emailed).toBe(false);
    } finally {
      ENV.resendApiKey = prevResend;
    }
  });

  it("sends enquiry notification to bugbise@gmail.com via Resend SDK over HTTPS", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ id: "email_test_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    const prevKey = ENV.resendApiKey;
    const prevTo = ENV.contactToEmail;
    ENV.resendApiKey = "re_test_key";
    ENV.contactToEmail = "bugbise@gmail.com";

    try {
      const result = await sendLeadNotificationEmail({
        id: 7,
        name: "Aarav",
        email: "aarav@example.com",
        interestedIn: "Branding",
        message: "Looking to refresh our brand identity.",
        mode: "growth",
      });

      expect(result).toEqual({
        sent: true,
        provider: "resend",
        id: "email_test_123",
      });
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      const [url, init] = fetchSpy.mock.calls[0];
      expect(url).toBe("https://api.resend.com/emails");
      expect(init?.method).toBe("POST");
      const headers = new Headers(init?.headers);
      expect(headers.get("Authorization")).toBe("Bearer re_test_key");
      const body = JSON.parse(String(init?.body));
      expect(body).toEqual(
        expect.objectContaining({
          to: ["bugbise@gmail.com"],
          reply_to: "aarav@example.com",
        })
      );
    } finally {
      ENV.resendApiKey = prevKey;
      ENV.contactToEmail = prevTo;
    }
  });

  it("returns failure cleanly when Resend API returns an error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          name: "validation_error",
          statusCode: 403,
          message: "Domain is not verified",
        }),
        {
          status: 403,
          headers: { "Content-Type": "application/json" },
        }
      )
    );

    const prevKey = ENV.resendApiKey;
    ENV.resendApiKey = "re_test_key";

    try {
      const result = await sendLeadNotificationEmail({
        id: 8,
        name: "Mira",
        email: "mira@example.com",
        interestedIn: "Software",
        message: "Need help shipping a custom web platform.",
        mode: "innovation",
      });

      expect(result).toEqual({
        sent: false,
        reason: "Domain is not verified",
      });
    } finally {
      ENV.resendApiKey = prevKey;
    }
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
