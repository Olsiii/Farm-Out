import { newsletterSchema } from "@/lib/quoteSchema";
import { renderRows, sendMail } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  if (!rateLimit(`newsletter:${clientIp(req)}`)) {
    return Response.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return Response.json({ ok: true });
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const { text, html } = renderRows("New newsletter sign-up", [
    ["Type", "newsletter"],
    ["Email", parsed.data.email],
  ]);

  try {
    await sendMail({ subject: "Newsletter sign-up", replyTo: parsed.data.email, text, html });
  } catch (err) {
    console.error("[api/newsletter] send failed", err);
    return Response.json({ error: "Could not subscribe" }, { status: 500 });
  }

  return Response.json({ ok: true });
}
