"use server";

export type FormState = {
  ok: boolean;
  message: string;
  errors: Partial<Record<"name" | "email" | "vibe" | "message", string>>;
  values?: { name: string; email: string; vibe: string; message: string };
};

const VIBES = ["chill", "chaotic", "main character", "npc"] as const;

/**
 * Forwards a submission to the n8n Webhook node configured in N8N_WEBHOOK_URL.
 * Runs on the server only, so the URL and secret never reach the browser.
 */
async function sendToN8n(values: NonNullable<FormState["values"]>) {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) {
    console.error("N8N_WEBHOOK_URL is not set; see .env.example");
    return false;
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const authHeader = process.env.N8N_WEBHOOK_AUTH_HEADER;
  const authValue = process.env.N8N_WEBHOOK_AUTH_VALUE;
  if (authHeader && authValue) headers[authHeader] = authValue;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        ...values,
        submittedAt: new Date().toISOString(),
        source: "next-form",
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`n8n webhook responded ${res.status}: ${await res.text()}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("n8n webhook request failed:", err);
    return false;
  }
}

export async function submitVibe(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    vibe: String(formData.get("vibe") ?? ""),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: FormState["errors"] = {};
  if (values.name.length < 2) errors.name = "bestie we need a real name 💀";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "that email is giving fake 🚩";
  if (!VIBES.includes(values.vibe as (typeof VIBES)[number]))
    errors.vibe = "pick a vibe, no cap";
  if (values.message.length < 5) errors.message = "say a lil more 👀";

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "not it. fix the red stuff", errors, values };
  }

  const sent = await sendToN8n(values);
  if (!sent) {
    return {
      ok: false,
      message: "server said nah 😭 try again in a sec",
      errors: {},
      values,
    };
  }

  return {
    ok: true,
    message: `ate. no crumbs, ${values.name.split(" ")[0]} ✨`,
    errors: {},
  };
}
