"use client";

import { Arrow, Roll } from "@/components/Type";
import { inquiry, inside } from "@/content/inside-labels";
import { useCopy } from "./useCopy";

export function ContactForm({ email }: { email: string }) {
  const { copy, copied, feedback } = useCopy();

  function draft(form: HTMLFormElement) {
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    for (const field of ["name", "email", "message"]) {
      const input = form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement;
      if (!read(field)) input.setCustomValidity(inquiry.blank);
      else if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(read(field))) {
        input.setCustomValidity(inquiry.invalidEmail);
      }
    }
    if (!form.reportValidity()) return;
    const lines = [
      `${read("name")} <${read("email")}>`,
      read("type") && `${inquiry.type} — ${read("type")}`,
      read(inquiry.detail.name) && `${inquiry.detail.label} — ${read(inquiry.detail.name)}`,
    ];
    return `${lines.filter(Boolean).join("\n")}\n\n${read("message")}`;
  }

  return (
    <form
      className="inquiry-form"
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      onInput={(event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)
          target.setCustomValidity("");
      }}
      onSubmit={(event) => {
        event.preventDefault();
        const body = draft(event.currentTarget);
        if (body)
          window.location.href = `mailto:${email}?subject=${encodeURIComponent(inquiry.subject)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <label>
        {inquiry.name}
        <input
          required
          autoComplete="name"
          name="name"
          maxLength={100}
          placeholder={inquiry.namePlaceholder}
        />
      </label>
      <label>
        {inquiry.email}
        <input
          required
          type="email"
          autoComplete="email"
          name="email"
          maxLength={254}
          placeholder={inquiry.emailPlaceholder}
        />
      </label>
      <label>
        {inquiry.type}
        <select name="type" defaultValue="">
          <option value="">{inquiry.optional}</option>
          {inquiry.topics.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label>
        {inquiry.detail.label}
        <input
          name={inquiry.detail.name}
          autoComplete={inquiry.detail.name === "company" ? "organization" : undefined}
          maxLength={100}
          placeholder={inquiry.optional}
        />
      </label>
      <label>
        {inquiry.message}
        <textarea
          required
          name="message"
          maxLength={3000}
          rows={5}
          placeholder={inquiry.messagePlaceholder}
        />
      </label>
      <div>
        <div className="inside-links">
          <button type="submit" className="action">
            <Roll text={inquiry.open} />
            <Arrow direction="up-right" />
          </button>
          <button
            type="button"
            className="action"
            onClick={(event) => {
              const form = event.currentTarget.form;
              const body = form && draft(form);
              if (body) void copy(body);
            }}
          >
            <Roll text={copied ? inside.copied : inquiry.copy} />
          </button>
        </div>
        {feedback}
      </div>
    </form>
  );
}
