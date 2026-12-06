"use client";

import { useState } from "react";
import type { FormEvent } from "react";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialValues: FormValues = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<FormValues> = {};

    if (values.name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Enter a valid email address.";
    if (values.subject.trim().length < 3) nextErrors.subject = "Subject must be at least 3 characters.";
    if (values.message.trim().length < 10) nextErrors.message = "Message must be at least 10 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setValues(initialValues);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold">Full name</label>
        <input id="name" value={values.name} onChange={(e) => updateField("name", e.target.value)} className="form-input" />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email address</label>
        <input id="email" type="email" value={values.email} onChange={(e) => updateField("email", e.target.value)} className="form-input" />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-semibold">Subject</label>
        <input id="subject" value={values.subject} onChange={(e) => updateField("subject", e.target.value)} className="form-input" />
        {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold">Message</label>
        <textarea id="message" rows={5} value={values.message} onChange={(e) => updateField("message", e.target.value)} className="form-input resize-y" />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
      </div>
      <button type="submit" className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800">Send message</button>
      {submitted && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-800">Your message has been received (demo only). No data was sent to a server.</p>}
    </form>
  );
}