export type LeadPayload = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  interestedIn: string;
  budget?: string;
  message: string;
  mode: "growth" | "innovation";
};

let clientPromise: Promise<
  ReturnType<
    typeof import("@trpc/client").createTRPCClient<
      import("../../../backend/server/routers").AppRouter
    >
  >
> | null = null;

function getLeadClient() {
  if (!clientPromise) {
    clientPromise = Promise.all([
      import("@trpc/client"),
      import("superjson"),
    ]).then(([{ createTRPCClient, httpBatchLink }, { default: superjson }]) =>
      createTRPCClient<import("../../../backend/server/routers").AppRouter>({
        links: [
          httpBatchLink({
            url: "/api/trpc",
            transformer: superjson,
            fetch(input, init) {
              return globalThis.fetch(input, {
                ...(init ?? {}),
                credentials: "include",
              });
            },
          }),
        ],
      })
    );
  }
  return clientPromise;
}

/** Warms the tRPC client chunk only when the user interacts with the enquiry form. */
export function preloadSubmitLead(): void {
  void getLeadClient();
}

export async function submitLead(payload: LeadPayload) {
  const client = await getLeadClient();
  return client.leads.create.mutate(payload);
}
