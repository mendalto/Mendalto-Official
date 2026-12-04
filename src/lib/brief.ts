/**
 * One validation source for the brief form, shared by client and server
 * (PRD §5.5 / §6.1).
 */
import { contact, type PackageId } from "@/content/site";

export interface BriefInput {
  name: string;
  email: string;
  company: string;
  need: PackageId | "";
  tangle: string;
  budget: string;
  timeline: string;
  consent: boolean;
}

export type BriefField = keyof BriefInput;
export type BriefErrors = Partial<Record<BriefField, string>>;

export const REQUIRED_FIELDS: BriefField[] = ["name", "email", "company", "need", "budget", "tangle", "consent"];

export const TANGLE_MIN = 30;
export const TANGLE_MAX = 2000;

const EMAIL_RE =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

const FREE_MAIL = [
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "yahoo.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "gmx.com",
  "yandex.com",
  "mail.com",
];

const PACKAGE_IDS = ["mvp", "rescue", "cto", "unsure"];

export function validateField(field: BriefField, v: BriefInput): string | undefined {
  switch (field) {
    case "name": {
      const n = v.name.trim().length;
      if (n === 0) return "Please tell us your name.";
      if (n < 2) return "That name looks too short.";
      if (n > 80) return "Please keep your name under 80 characters.";
      return;
    }
    case "email": {
      const e = v.email.trim();
      if (!e) return "We need an email to reply to.";
      if (!EMAIL_RE.test(e) || e.length > 254) return "That email looks incomplete.";
      return;
    }
    case "company": {
      const n = v.company.trim().length;
      if (n === 0) return "Which company is this for?";
      if (n < 2) return "That company name looks too short.";
      if (n > 120) return "Please keep the company name under 120 characters.";
      return;
    }
    case "need":
      if (!PACKAGE_IDS.includes(v.need)) return "Pick the option closest to what you need.";
      return;
    case "tangle": {
      const n = v.tangle.trim().length;
      if (n === 0) return "Give us a few lines about the problem.";
      if (n < TANGLE_MIN) return `A little more detail, please: at least ${TANGLE_MIN} characters.`;
      if (n > TANGLE_MAX) return `Please keep it under ${TANGLE_MAX.toLocaleString("en")} characters.`;
      return;
    }
    case "budget":
      if (!(contact.budgets as readonly string[]).includes(v.budget))
        return "Pick the budget range closest to yours, or let us help you figure it out.";
      return;
    case "consent":
      if (!v.consent) return "Please confirm you're happy for us to use these details to reply.";
      return;
    default:
      return;
  }
}

export function validateBrief(v: BriefInput): BriefErrors {
  const errors: BriefErrors = {};
  for (const f of REQUIRED_FIELDS) {
    const msg = validateField(f, v);
    if (msg) errors[f] = msg;
  }
  return errors;
}

/** Soft warning only, never blocks (PRD §5.5). */
export function isFreeMail(email: string) {
  const domain = email.trim().toLowerCase().split("@")[1];
  return !!domain && FREE_MAIL.includes(domain);
}
