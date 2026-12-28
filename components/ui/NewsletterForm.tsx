"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

type NewsletterValues = {
  email: string;
};

export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ mode: "onTouched" });

  const onSubmit = async () => {
    // shortcut: client-only subscription; connect a mailing provider before launch.
    await new Promise((resolve) => setTimeout(resolve, 400));
    setSubscribed(true);
    reset();
  };

  if (subscribed) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white/80 sm:rounded-full"
      >
        <CheckCircle2
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-brand-pale"
        />
        You are on the list. Look out for the next edition of The Livly Letter.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Subscribe to The Livly Letter"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={
            errors.email ? "newsletter-email-error" : undefined
          }
          className={`h-12 w-full flex-1 rounded-full border bg-white/[0.05] px-5 text-sm text-white outline-none transition-colors duration-300 placeholder:text-white/35 focus:bg-white/[0.08] ${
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
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-brand-pale active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Send aria-hidden="true" className="h-4 w-4" />
          {isSubmitting ? "Joining..." : "Subscribe"}
        </button>
      </div>
      {errors.email?.message ? (
        <p
          id="newsletter-email-error"
          role="alert"
          className="mt-2 pl-5 text-xs leading-5 text-[#F3B7A2]"
        >
          {errors.email.message}
        </p>
      ) : null}
    </form>
  );
}
