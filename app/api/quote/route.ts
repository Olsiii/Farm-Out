import { quoteSchema } from "@/lib/quoteSchema";
import { renderRows, sendMail } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { serviceOptions } from "@/content/contact";

const FORM_FIELDS = ["name", "email", "company", "country", "message"] as const;

export async function POST(req: Request) {
  if (!rateLimit(`quote:${clientIp(req)}`)) {
    return Response.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    const fields = [
      ...new Set(
        parsed.error.issues
          .map((i) => String(i.path[0]))
          .filter((f): f is (typeof FORM_FIELDS)[number] => (FORM_FIELDS as readonly string[]).includes(f)),
      ),
    ];
    // Honeypot filled: pretend success so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) {
      return Response.json({ ok: true });
    }
    return Response.json({ error: "Invalid request", fields }, { status: 400 });
  }

  const d = parsed.data;
  const serviceLabels = d.services.map((v) => serviceOptions.find((s) => s.value === v)?.label ?? v);
  const { text, html } = renderRows("New quote request", [
    ["Name", d.name],
    ["Work email", d.email],
    ["Company", d.company],
    ["Customers in", d.country],
    ["Services", serviceLabels.join(", ")],
    ["Languages", d.languages.join(", ")],
    ["Agents", d.agents ?? ""],
    ["Message", d.message],
  ]);

  try {
    await sendMail({
      subject: `Quote request: ${d.company.replace(/[\r\n]+/g, " ")}`,
      replyTo: d.email,
      text,
      html,
    });
  } catch (err) {
    console.error("[api/quote] send failed", err);
    return Response.json({ error: "Could not send request" }, { status: 500 });
  }

  return Response.json({ ok: true });
}
