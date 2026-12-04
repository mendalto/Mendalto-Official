import { packageLabels, site, type PackageId } from "@/content/site";
import { validateBrief, type BriefErrors, type BriefInput } from "@/lib/brief";

export type BriefResult =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: BriefErrors }
  | { ok: false; reason: "rate_limited" | "server" };

const clean = (v: unknown, max: number) =>
  String(v ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);

export async function submitBrief(raw: Record<string, unknown>): Promise<BriefResult> {
  // Honeypot: real people never fill this.
  if (clean(raw.website, 200)) return { ok: true };

  const input: BriefInput = {
    name: clean(raw.name, 80),
    email: clean(raw.email, 254),
    company: clean(raw.company, 120),
    need: clean(raw.need, 20) as BriefInput["need"],
    tangle: clean(String(raw.tangle ?? "").replace(/\r\n/g, "\n"), 2000),
    budget: clean(raw.budget, 60),
    timeline: clean(raw.timeline, 40),
    consent: raw.consent === true,
  };

  const errors = validateBrief(input);
  if (Object.keys(errors).length) return { ok: false, reason: "invalid", errors };

  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_URL;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) return { ok: false, reason: "server" };
      return { ok: true };
    } catch {
      return { ok: false, reason: "server" };
    }
  }

  const need = packageLabels[input.need as PackageId] ?? input.need;
  const subject = encodeURIComponent(`New brief: ${input.company} (${need})`);
  const body = encodeURIComponent(
    [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Company: ${input.company}`,
      `Need: ${need}`,
      `Budget: ${input.budget || "—"}`,
      `Timeline: ${input.timeline || "—"}`,
      "",
      input.tangle,
    ].join("\n")
  );
  if (typeof window !== "undefined") {
    window.location.href = `mailto:${site.emails[0]}?subject=${subject}&body=${body}`;
  }
  return { ok: true };
}
