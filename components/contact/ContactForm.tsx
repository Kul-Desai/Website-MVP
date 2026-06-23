"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

type FormState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const initialState: FormState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, setState] = useState<FormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setState(initialState);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok: boolean; error?: string };

      if (!response.ok || !result.ok) {
        setState({
          status: "error",
          message: result.error ?? "Something went wrong. Please email us directly at info@goodideasolar.com.",
        });
        return;
      }

      formRef.current?.reset();
      setState({ status: "success", message: "Thanks — we'll be in touch." });
    } catch {
      setState({
        status: "error",
        message: "Something went wrong. Please email us directly at info@goodideasolar.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="rounded-lg border border-mist bg-white p-6 shadow-sm">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" type="text" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Property Location" name="propertyLocation" type="text" required />
        <Field label="Approximate Acreage" name="approximateAcreage" type="text" required />
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="font-heading text-base font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="mt-2 w-full rounded-md border border-mist px-3 py-2 text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-green"
        />
      </div>
      {state.status !== "idle" ? (
        <p
          role={state.status === "error" ? "alert" : "status"}
          className={state.status === "error" ? "mt-5 text-brand-blue" : "mt-5 text-brand-green"}
        >
          {state.message}
        </p>
      ) : null}
      <Button type="submit" className="mt-6" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="font-heading text-base font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 w-full rounded-md border border-mist px-3 py-2 text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-green"
      />
    </div>
  );
}
