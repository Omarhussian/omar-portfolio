"use client";

import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from "lucide-react";

const ADDRESS = "omarh3795@gmail.com";
const PROJECT_TYPES = [
  "Web app", "Mobile app", "Design system", "3D / interactive",
  "Full-time role", "Something else",
] as const;
type Field = "name" | "email" | "projectType" | "message";
type Errors = Partial<Record<Field, string>>;

const fieldClass = "mt-2 block w-full rounded-none border-2 border-[#171816] bg-[#FAF9F4] px-3 py-2.5 text-base text-[#171816] placeholder:text-[#686860] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457E6]";
const actionClass = "inline-flex items-center justify-center gap-2 rounded-none border-2 border-[#171816] px-4 py-2.5 font-semibold shadow-[3px_3px_0_#171816] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457E6] motion-reduce:transform-none motion-reduce:transition-none";

export default function CollaborateForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  function stopGalleryKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape") event.stopPropagation();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      projectType: String(data.get("projectType") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };
    const nextErrors: Errors = {};
    if (!values.name) nextErrors.name = "Please enter your name.";
    const emailInput = form.elements.namedItem("email");
    if (!values.email) nextErrors.email = "Please enter your email address.";
    else if (emailInput instanceof HTMLInputElement && !emailInput.validity.valid) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!PROJECT_TYPES.some((type) => type === values.projectType)) {
      nextErrors.projectType = "Please choose a project type.";
    }
    if (!values.message) nextErrors.message = "Please tell me a little about your project or role.";
    setErrors(nextErrors);
    setStatus("");

    const firstInvalid = (Object.keys(nextErrors) as Field[])[0];
    if (firstInvalid) {
      // Wait for aria-describedby targets to be committed before moving focus.
      requestAnimationFrame(() => {
        const field = formRef.current?.elements.namedItem(firstInvalid);
        if (field instanceof HTMLElement) field.focus();
      });
      return;
    }

    const subject = `${values.projectType} enquiry from ${values.name}`;
    const body = `Name: ${values.name}\nEmail: ${values.email}\nProject type: ${values.projectType}\n\n${values.message}`;
    try {
      window.location.href = `mailto:${ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("Your email app should have opened with the message. If not, write to omarh3795@gmail.com.");
    } catch {
      setStatus("Your email app could not be opened. Please write to omarh3795@gmail.com.");
    }
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Could not copy the address. Select and copy omarh3795@gmail.com manually.");
    }
  }

  function errorFor(field: Field) {
    return errors[field] ? (
      <p id={`${id}-${field}-error`} className="mt-2 text-sm font-semibold text-[#173FAA]">
        {errors[field]}
      </p>
    ) : null;
  }

  function accessibilityFor(field: Field) {
    return {
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined,
    };
  }

  return (
    <div className="space-y-7 text-[#171816]" onKeyDown={stopGalleryKeys}>
      <div className="space-y-3">
        <h3 className="text-2xl font-bold tracking-tight">Let’s make something worth showing.</h3>
        <p id={`${id}-help`} className="text-sm leading-relaxed text-[#686860]">
          Tell me what you have in mind. This form prepares a draft in your email app for you to review and send.
        </p>
      </div>

      <form ref={formRef} onSubmit={submit} noValidate aria-describedby={`${id}-help`} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="text-sm font-semibold">Name (required)</label>
            <input id={`${id}-name`} name="name" autoComplete="name" required className={fieldClass} {...accessibilityFor("name")} />
            {errorFor("name")}
          </div>
          <div>
            <label htmlFor={`${id}-email`} className="text-sm font-semibold">Email (required)</label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" required className={fieldClass} {...accessibilityFor("email")} />
            {errorFor("email")}
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-projectType`} className="text-sm font-semibold">Project type (required)</label>
          <select id={`${id}-projectType`} name="projectType" required defaultValue="" className={fieldClass} {...accessibilityFor("projectType")}>
            <option value="" disabled>Choose a project type</option>
            {PROJECT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
          {errorFor("projectType")}
        </div>

        <div>
          <label htmlFor={`${id}-message`} className="text-sm font-semibold">Message (required)</label>
          <textarea id={`${id}-message`} name="message" rows={5} required className={`${fieldClass} resize-y`} {...accessibilityFor("message")} />
          {errorFor("message")}
        </div>

        <button type="submit" className={`${actionClass} bg-[#2457E6] text-[#FAF9F4]`}>
          <Mail size={18} aria-hidden="true" /> Open email draft <ArrowUpRight size={18} aria-hidden="true" />
        </button>
        <p role="status" aria-live="polite" aria-atomic="true" className="text-sm leading-relaxed text-[#173FAA]">{status}</p>
      </form>

      <div className="space-y-4 border-t-2 border-[#CBC8BC] pt-5">
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${ADDRESS}`} className="break-all text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457E6]">{ADDRESS}</a>
          <button type="button" onClick={copyAddress} className={`${actionClass} bg-[#FAF9F4] text-sm`}>
            <Copy size={16} aria-hidden="true" /> Copy address
          </button>
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-[#173FAA]">{copyStatus}</p>
        <nav aria-label="Find Omar online" className="flex flex-wrap gap-3">
          <a href="https://github.com/Omarhussian" target="_blank" rel="noopener noreferrer" className={`${actionClass} bg-[#FAF9F4] text-sm`}>
            <Github size={18} aria-hidden="true" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href="https://www.linkedin.com/in/alhussain23/" target="_blank" rel="noopener noreferrer" className={`${actionClass} bg-[#FAF9F4] text-sm`}>
            <Linkedin size={18} aria-hidden="true" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </div>
  );
}
