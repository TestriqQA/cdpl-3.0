"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PhoneInput from "@/components/ui/PhoneNumberInput";
import CustomFlag from "@/components/ui/CustomFlag";
import { useThankYouRedirect } from "@/hooks/useThankYouRedirect";
import { useFormErrorReset } from "@/hooks/useFormErrorReset";
import { validateEmail, validateFullName, validatePhone } from "@/lib/form-validation";

const INPUT =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

export default function SimpleCourseLeadForm({ source }: { source: string; courseName?: string }) {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "" });
  const [errors, setErrors] = useState<{ fullName: string | null; email: string | null; phone: string | null }>({
    fullName: null,
    email: null,
    phone: null,
  });
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const goToThankYou = useThankYouRedirect();

  const setError = (field: keyof typeof errors) => (value: string | null) =>
    setErrors((e) => ({ ...e, [field]: value }));
  useFormErrorReset(formRef, [setError("fullName"), setError("email"), setError("phone")]);

  const check = (field: keyof typeof errors, value: string) => {
    const error =
      field === "fullName" ? validateFullName(value) : field === "email" ? validateEmail(value) : validatePhone(value);
    setErrors((e) => ({ ...e, [field]: error }));
    return error === null;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = [check("fullName", form.fullName), check("email", form.email), check("phone", form.phone)].every(Boolean);
    if (!ok) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source }),
      });
      if (res.ok) {
        setForm({ fullName: "", email: "", phone: "" });
        goToThankYou();
      } else {
        alert("Form submission failed. Please try again.");
      }
    } catch {
      alert("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const border = (field: keyof typeof errors) => (errors[field] ? "border-rose-400" : "border-slate-300");

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label="Request a callback"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <style jsx global>{`
        .simple-phone {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .simple-phone .PhoneInputInput {
          width: 100%;
          padding: 0.625rem 0.875rem;
          border: 1px solid #cbd5e1;
          border-radius: 0.5rem;
          font-size: 0.875rem;
          color: #0f172a;
          outline: none;
        }
        .simple-phone .PhoneInputInput:focus {
          border-color: #ff8c00;
          box-shadow: 0 0 0 2px rgba(255, 140, 0, 0.2);
        }
        .simple-phone.has-error .PhoneInputInput {
          border-color: #f87171;
        }
      `}</style>

      <h2 className="text-lg font-bold text-slate-900">Request a Callback</h2>
      <p className="mt-1 text-sm text-slate-600">Get the fees and next batch date on a quick call.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="slf-name" className="mb-1 block text-sm font-semibold text-slate-700">
            Full name
          </label>
          <input
            id="slf-name"
            name="fullName"
            type="text"
            maxLength={35}
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => {
              setForm((f) => ({ ...f, fullName: e.target.value }));
              check("fullName", e.target.value);
            }}
            className={`${INPUT} ${border("fullName")}`}
            placeholder="Your name"
          />
          {errors.fullName && <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="slf-email" className="mb-1 block text-sm font-semibold text-slate-700">
            Email
          </label>
          <input
            id="slf-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => {
              setForm((f) => ({ ...f, email: e.target.value }));
              check("email", e.target.value);
            }}
            className={`${INPUT} ${border("email")}`}
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-xs text-rose-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="slf-phone" className="mb-1 block text-sm font-semibold text-slate-700">
            Mobile number
          </label>
          <PhoneInput
            id="slf-phone"
            international
            limitMaxLength
            defaultCountry="IN"
            flagComponent={CustomFlag}
            value={form.phone}
            onChange={(phone) => {
              setForm((f) => ({ ...f, phone: phone || "" }));
              if (phone) check("phone", phone);
            }}
            className={`simple-phone ${errors.phone ? "has-error" : ""}`}
            placeholder="Phone number"
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-700">{errors.phone}</p>}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending…" : "Request a Callback"}
          {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>

        <p className="text-center text-xs text-slate-500">
          By submitting, you agree to our{" "}
          <Link href="/privacy-policy" className="underline hover:text-brand">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
