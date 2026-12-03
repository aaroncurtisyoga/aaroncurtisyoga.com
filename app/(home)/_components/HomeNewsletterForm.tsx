"use client";

import { useNewsletterSignup } from "@/app/_hooks/useNewsletterSignup";

export default function HomeNewsletterForm() {
  const {
    register,
    onSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useNewsletterSignup();

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-wrap gap-3">
        <label htmlFor="home-newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          {...register("email")}
          id="home-newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          disabled={isSubmitting}
          aria-invalid={errors.email ? true : undefined}
          className="min-w-0 flex-[999_1_200px] rounded-full bg-sand px-[22px] py-4 text-base leading-[normal] text-ink placeholder:text-ink-label focus:outline-none focus-visible:ring-2 focus-visible:ring-moss disabled:opacity-60"
        />
        {/* The button may grow, but the input's grow factor is 999 times
            larger. Side by side the input takes the spare room and the button
            stays its natural size; once the row wraps on a phone the button
            is alone on its line and fills it. */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-[1_0_auto] rounded-full bg-ink px-[26px] py-4 font-medium text-sand transition-opacity hover:opacity-70 disabled:opacity-60"
        >
          {isSubmitting ? "Signing up…" : "Sign up"}
        </button>
      </div>
      {errors.email?.message ? (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {errors.email.message}
        </p>
      ) : isSubmitSuccessful ? (
        <p role="status" className="mt-3 text-sm text-ink-muted">
          You’re on the list. Thank you!
        </p>
      ) : null}
    </form>
  );
}
