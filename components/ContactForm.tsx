"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  organisation: string;
  jobTitle: string;
  enquiryType: string;
  message: string;
  acknowledgement: boolean;
  updates: boolean;
}

const INITIAL: FormData = {
  name: "",
  email: "",
  organisation: "",
  jobTitle: "",
  enquiryType: "",
  message: "",
  acknowledgement: false,
  updates: false
};

const ENQUIRY_TYPES = [
  "Book or research enquiry",
  "Speaking or writing enquiry",
  "Academic or publishing collaboration",
  "Correction or content feedback",
  "General enquiry"
];

const INPUT = "w-full rounded-lg border border-secondary/20 bg-background/60 px-4 py-2.5 text-sm text-heading outline-none transition placeholder:text-secondary/70 focus:border-primary/60 focus:ring-1 focus:ring-primary/30";
const LABEL = "mb-1.5 block text-xs font-medium text-secondary/75";
const CONTACT_EMAIL = "lorvexai@gmail.com";
const FIELD_ORDER = ["name", "email", "enquiryType", "message", "acknowledgement"] as const;
const ERR = "mt-1 text-xs text-error";

// Opens the visitor's own email app with their enquiry filled in, used only if the form service fails.
// The body is trimmed because very long mailto links are not handled reliably by email apps.
function fallbackMailto(d: FormData) {
  const subject = d.enquiryType ? `LorvexAI enquiry: ${d.enquiryType}` : "LorvexAI enquiry";
  const body = `${d.message.slice(0, 1500)}\n\nName: ${d.name}${d.organisation ? `\nOrganisation: ${d.organisation}` : ""}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [data, setData] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function set(field: keyof FormData, value: string | boolean) {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validate() {
    const nextErrors: typeof errors = {};
    if (!data.name.trim()) nextErrors.name = "Required";
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) nextErrors.email = "Valid email required";
    if (!data.enquiryType) nextErrors.enquiryType = "Please select an enquiry type";
    if (!data.message.trim()) nextErrors.message = "Required";
    if (!data.acknowledgement) nextErrors.acknowledgement = "Required";
    setErrors(nextErrors);
    return nextErrors;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    const firstInvalid = FIELD_ORDER.find((f) => found[f]);
    if (firstInvalid) {
      // Move focus to the first field with an error so keyboard and screen reader users land on it.
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    setStatus("sending");

    const body = new FormData();
    body.append("Name", data.name);
    body.append("Email", data.email);
    body.append("Organisation", data.organisation || "-");
    body.append("Job Title", data.jobTitle || "-");
    body.append("Enquiry Type", data.enquiryType);
    body.append("Message", data.message);
    body.append("No Services Acknowledgement", data.acknowledgement ? "Accepted" : "Not accepted");
    body.append("Updates Consent", data.updates ? "Accepted" : "Not accepted");

    try {
      const res = await fetch("https://formspree.io/f/xpwzebqp", {
        method: "POST",
        body,
        headers: { Accept: "application/json" }
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-14 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
          <CheckCircle2 size={30} className="text-emerald-400" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-heading">Enquiry received</h3>
          <p className="mt-2 max-w-sm text-sm text-secondary/70">
            Thank you. LorvexAI will review your message and respond where appropriate. Consulting, advisory, client delivery, product implementation, and system development enquiries cannot be accepted.
          </p>
        </div>
        <button type="button" onClick={() => { setData(INITIAL); setStatus("idle"); }} className="text-sm text-secondary/70 transition hover:text-heading">
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="name" className={LABEL}>Name <span className="text-error" aria-hidden="true">*</span></label>
        <input id="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} aria-required="true" className={INPUT} type="text" placeholder="Jane Smith" value={data.name} onChange={(e) => set("name", e.target.value)} />
        {errors.name && <p id="name-error" className={ERR}>{errors.name}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={LABEL}>Email <span className="text-error" aria-hidden="true">*</span></label>
          <input id="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} aria-required="true" className={INPUT} type="email" placeholder="jane@example.com" value={data.email} onChange={(e) => set("email", e.target.value)} />
          {errors.email && <p id="email-error" className={ERR}>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="organisation" className={LABEL}>Organisation <span className="text-secondary/70">(optional)</span></label>
          <input id="organisation" className={INPUT} type="text" placeholder="Organisation name" value={data.organisation} onChange={(e) => set("organisation", e.target.value)} />
        </div>
      </div>

      <div>
        <label htmlFor="jobTitle" className={LABEL}>Job title <span className="text-secondary/70">(optional)</span></label>
        <input id="jobTitle" className={INPUT} type="text" placeholder="Role or function" value={data.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} />
      </div>

      <div>
        <label htmlFor="enquiryType" className={LABEL}>How can LorvexAI help? <span className="text-error" aria-hidden="true">*</span></label>
        <select id="enquiryType" aria-invalid={Boolean(errors.enquiryType)} aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined} aria-required="true" className={INPUT} value={data.enquiryType} onChange={(e) => set("enquiryType", e.target.value)}>
          <option value="">Select an enquiry type</option>
          {ENQUIRY_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        {errors.enquiryType && <p id="enquiryType-error" className={ERR}>{errors.enquiryType}</p>}
      </div>

      <div>
        <label htmlFor="message" className={LABEL}>Message <span className="text-error" aria-hidden="true">*</span></label>
        <textarea id="message" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} aria-required="true" className={INPUT} rows={5} placeholder="Share a book, research, speaking, writing, publishing, correction, or general enquiry. Please do not include confidential or restricted information." value={data.message} onChange={(e) => set("message", e.target.value)} />
        {errors.message && <p id="message-error" className={ERR}>{errors.message}</p>}
      </div>

      <label className="flex cursor-pointer gap-3 rounded-lg border border-secondary/15 bg-background/35 p-4">
        <input id="acknowledgement" type="checkbox" aria-required="true" aria-invalid={Boolean(errors.acknowledgement)} aria-describedby={errors.acknowledgement ? "acknowledgement-error" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-primary" checked={data.acknowledgement} onChange={(e) => set("acknowledgement", e.target.checked)} />
        <span className="text-xs leading-relaxed text-secondary/70">
          I understand that LorvexAI is a personal educational and publishing website and is not currently taking client engagements and does not provide regulated advice or professional services through this site. <span className="text-error" aria-hidden="true">*</span>
        </span>
      </label>
      {errors.acknowledgement && <p id="acknowledgement-error" className={ERR}>{errors.acknowledgement}</p>}

      <label className="flex cursor-pointer gap-3 rounded-lg border border-secondary/15 bg-background/35 p-4">
        <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-primary" checked={data.updates} onChange={(e) => set("updates", e.target.checked)} />
        <span className="text-xs leading-relaxed text-secondary/70">
          I agree to receive a response to my enquiry by email.
        </span>
      </label>

      <p className="text-xs leading-relaxed text-secondary/70">
        We use your details to respond to your enquiry. See our <Link href="/privacy" className="text-primary underline underline-offset-2">Privacy Policy</Link> for how we handle personal data.
      </p>

      {status === "error" && (
        <div role="alert" className="flex items-start gap-2 rounded-lg border border-error/40 bg-error/10 px-4 py-3 text-sm text-error">
          <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            Your message could not be sent. Your details are still in the form, so you can try again, or{" "}
            <a href={fallbackMailto(data)} className="font-semibold underline underline-offset-2">
              email {CONTACT_EMAIL}
            </a>{" "}
            instead.
          </p>
        </div>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary gap-2 text-sm disabled:cursor-not-allowed disabled:opacity-60">
        {status === "sending" ? "Sending..." : "Send Enquiry"}
        {status !== "sending" && <ArrowRight size={14} />}
      </button>
    </form>
  );
}
