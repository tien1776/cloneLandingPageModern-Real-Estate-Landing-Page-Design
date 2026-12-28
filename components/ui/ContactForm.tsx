"use client";

import { Check, Mail, Send } from "lucide-react";
import { useState } from "react";
import { useForm, type FieldError } from "react-hook-form";

type ContactValues = {
  name: string;
  email: string;
  message: string;
};

const inputBase =
  "w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors duration-300 placeholder:text-white/30 focus:bg-white/[0.07]";

function FieldErrorText({
  id,
  error,
}: {
  id: string;
  error?: FieldError;
}) {
  if (!error?.message) return null;

  return (
    <p id={id} role="alert" className="mt-1.5 text-xs leading-5 text-[#F3B7A2]">
      {error.message}
    </p>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ mode: "onTouched" });

  const onSubmit = async (values: ContactValues) => {
    // shortcut: client-only confirmation; connect an email/API endpoint before launch.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSentName(values.name.trim().split(/\s+/)[0] ?? "");
    setSent(true);
    reset();
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:p-9">
      {sent ? (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[430px] flex-col items-start justify-center"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
            <Check aria-hidden="true" className="h-5 w-5" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-white">
            Message received{sentName ? `, ${sentName}` : ""}.
          </h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
            Thanks for reaching out. A Livly advisor will be in touch within one
            business day.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-6 rounded-md text-sm font-semibold text-brand-pale underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-pale">
                Contact form
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-white">
                Tell us what you are looking for
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-brand-pale sm:inline-flex"
            >
              <Mail className="h-[18px] w-[18px]" />
            </span>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-label="Contact Livly"
            className="mt-7 space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-white/70"
                >
                  Full name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={
                    errors.name ? "contact-name-error" : undefined
                  }
                  className={`${inputBase} ${
                    errors.name
                      ? "border-[#E7A28D] focus:border-[#F3B7A2]"
                      : "border-white/15 focus:border-brand-pale"
                  }`}
                  {...register("name", {
                    required: "Please enter your name.",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters.",
                    },
                    validate: (value) =>
                      value.trim().length >= 2 ||
                      "Name must be at least 2 characters.",
                  })}
                />
                <FieldErrorText id="contact-name-error" error={errors.name} />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-white/70"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="alex@example.com"
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={`${inputBase} ${
                    errors.email
                      ? "border-[#E7A28D] focus:border-[#F3B7A2]"
                      : "border-white/15 focus:border-brand-pale"
                  }`}
                  {...register("email", {
                    required: "Please enter your email address.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address.",
                    },
                  })}
                />
                <FieldErrorText id="contact-email-error" error={errors.email} />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-white/70"
              >
                How can we help?
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="I am looking for a three-bedroom home in Austin..."
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={`${inputBase} min-h-[124px] resize-y ${
                  errors.message
                    ? "border-[#E7A28D] focus:border-[#F3B7A2]"
                    : "border-white/15 focus:border-brand-pale"
                }`}
                {...register("message", {
                  required: "Tell us a little about what you need.",
                  minLength: {
                    value: 10,
                    message: "Please add a few more details (at least 10 characters).",
                  },
                  validate: (value) =>
                    value.trim().length >= 10 ||
                    "Please add a few more details (at least 10 characters).",
                })}
              />
              <FieldErrorText
                id="contact-message-error"
                error={errors.message}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-soft hover:text-ink active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>

            <p className="text-xs leading-5 text-white/40">
              We only use your details to respond to this enquiry.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
