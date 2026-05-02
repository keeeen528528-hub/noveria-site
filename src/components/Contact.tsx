"use client";

import { useState, type FormEvent } from "react";

const inquiryOptions = [
  { value: "rpo", label: "RPO / 採用支援" },
  { value: "sales", label: "Sales Consulting / 営業支援" },
  { value: "marketing", label: "Marketing Consulting / マーケティング支援" },
  { value: "other", label: "Other / その他" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <section
      id="contact"
      className="bg-porcelain px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <span className="hairline" aria-hidden="true" />
            <span className="eyebrow text-brass">Contact</span>
          </div>
          <h2 className="font-display mt-6 text-3xl leading-tight text-british-green md:text-5xl">
            Contact
          </h2>
          <p className="mt-6 text-[0.9375rem] leading-[2] text-graphite md:text-lg md:leading-9">
            採用・営業・マーケティングに関するご相談は、以下よりお問い合わせください。
          </p>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-[2] text-graphite-soft md:text-[0.9375rem] md:leading-8">
            Noveriaでは、RPO・営業支援・マーケティング支援に関するご相談を受け付けています。課題が明確でない段階でも、まずはお気軽にお問い合わせください。
          </p>
        </div>

        <div className="md:col-span-7">
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="border border-british-green/15 bg-porcelain-dark/60 p-8 md:p-12"
            >
              <div className="flex items-center gap-4">
                <span className="hairline" aria-hidden="true" />
                <span className="eyebrow text-brass">Thank you</span>
              </div>
              <p className="font-display mt-6 text-2xl leading-snug text-british-green md:text-3xl">
                お問い合わせありがとうございます。
              </p>
              <p className="mt-4 text-sm leading-8 text-graphite md:text-base md:leading-8">
                内容を確認のうえ、ご連絡いたします。
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="space-y-7 border border-british-green/10 bg-porcelain-dark/40 p-8 md:p-12"
              noValidate
            >
              <Field id="company" label="会社名" optional>
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  className={inputClass}
                />
              </Field>

              <Field id="name" label="お名前" required>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </Field>

              <Field id="email" label="メールアドレス" required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </Field>

              <Field id="topic" label="ご相談領域" required>
                <select
                  id="topic"
                  name="topic"
                  required
                  defaultValue=""
                  className={`${inputClass} bg-[length:0.6rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none'><path d='M1 1l5 5 5-5' stroke='%230E2F2A' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/></svg>\")",
                  }}
                >
                  <option value="" disabled>
                    選択してください
                  </option>
                  {inquiryOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="message" label="お問い合わせ内容" required>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className={`${inputClass} resize-y`}
                />
              </Field>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-british-green px-8 py-4 text-sm tracking-wide text-porcelain transition-colors hover:bg-british-green-dark disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? "送信中..." : "Contact Us"}
                  {!submitting && (
                    <span
                      aria-hidden="true"
                      className="text-brass-soft transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full border-0 border-b border-british-green/25 bg-transparent px-0 py-3 text-base text-graphite placeholder-graphite-soft outline-none transition-colors focus:border-british-green focus:ring-0";

function Field({
  id,
  label,
  required,
  optional,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex items-center gap-3 text-xs tracking-[0.2em] text-british-green uppercase"
      >
        {label}
        {required && (
          <span className="text-[0.65rem] tracking-normal text-brass normal-case">
            必須
          </span>
        )}
        {optional && (
          <span className="text-[0.65rem] tracking-normal text-graphite-soft normal-case">
            任意
          </span>
        )}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
