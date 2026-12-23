"use client";

import { useState } from "react";
import { CALENDAR_URL, CONTACT_EMAIL } from "@/config/booking";
import { bookPage } from "@/content/pt/site";
import { SEND_ERROR, SEND_OK, SUBJECTS, subjectFromQuery, validateContact, type SubjectId } from "@/lib/contact/validate";
import styles from "./page.module.css";

export function BookPanel({ subject }: { subject: string }) {
  const initial = subjectFromQuery(subject);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState<SubjectId | "">(initial);
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [field, setField] = useState("");
  const [fieldMessage, setFieldMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusText, setStatusText] = useState("");
  const [copied, setCopied] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(bookPage.copied);
    } catch {
      setCopied(bookPage.copyFailed);
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const payload = {
      name,
      email,
      company,
      subject: topic,
      message,
      company_website: trap,
    };
    const parsed = validateContact(payload);
    if (!parsed.ok) {
      setField(parsed.field);
      setFieldMessage(parsed.message);
      setStatus("idle");
      setStatusText("");
      return;
    }
    setField("");
    setFieldMessage("");
    setStatus("sending");
    setStatusText(bookPage.sending);
    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; field?: string };
      if (!response.ok || !data.ok) {
        if (data.field) {
          setField(data.field);
          setFieldMessage(data.message || SEND_ERROR);
          setStatus("idle");
          setStatusText("");
          return;
        }
        setStatus("error");
        setStatusText(data.message || SEND_ERROR);
        return;
      }
      setStatus("success");
      setStatusText(data.message || SEND_OK);
    } catch {
      setStatus("error");
      setStatusText(SEND_ERROR);
    }
  }

  function describedBy(id: string) {
    return field === id ? `${id}-error` : undefined;
  }

  return (
    <div className={styles.grid2}>
      <section className={styles.card} aria-labelledby="calendar-heading">
        <h2 id="calendar-heading">{bookPage.calendarTitle}</h2>
        <p className={styles.lead}>{bookPage.calendarText}</p>
        <div className={styles.actions}>
          <a className="btn btn-meet" href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
            {bookPage.calendarCta}
            <span className="meet-arrow" aria-hidden="true">
              ↗
            </span>
            <span className="sr-only"> (abre noutro separador)</span>
          </a>
        </div>
        <p className={styles.note}>{bookPage.calendarNote}</p>
      </section>

      <section className={styles.card} aria-labelledby="message-heading">
        <h2 id="message-heading">{bookPage.messageTitle}</h2>
        <p className={styles.lead}>{bookPage.messageText}</p>
        <p>
          {bookPage.emailLead}{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={copyEmail}>
            {bookPage.copy}
          </button>
          <a className={styles.secondary} href="#mensagem">
            {bookPage.messageCta}
          </a>
        </div>
        {copied ? <p role="status">{copied}</p> : null}

        <form id="mensagem" className={styles.form} noValidate onSubmit={onSubmit}>
          <div className={styles.hp} aria-hidden="true">
            <label htmlFor="company_website">Website</label>
            <input
              id="company_website"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              value={trap}
              onChange={(event) => setTrap(event.target.value)}
            />
          </div>
          <label htmlFor="nome">
            Nome
            <input
              id="nome"
              name="name"
              autoComplete="name"
              value={name}
              aria-invalid={field === "name"}
              aria-describedby={describedBy("name")}
              className={field === "name" ? styles.invalid : undefined}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          {field === "name" ? <p id="name-error" className={styles.error}>{fieldMessage}</p> : null}
          <label htmlFor="email">
            Email para resposta
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              aria-invalid={field === "email"}
              aria-describedby={describedBy("email")}
              className={field === "email" ? styles.invalid : undefined}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          {field === "email" ? <p id="email-error" className={styles.error}>{fieldMessage}</p> : null}
          <label htmlFor="empresa">
            Empresa (opcional)
            <input
              id="empresa"
              name="company"
              autoComplete="organization"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />
          </label>
          <label htmlFor="assunto">
            Assunto (opcional)
            <select
              id="assunto"
              name="subject"
              value={topic}
              aria-invalid={field === "subject"}
              aria-describedby={describedBy("subject")}
              className={field === "subject" ? styles.invalid : undefined}
              onChange={(event) => setTopic(subjectFromQuery(event.target.value))}
            >
              <option value="">Escolher assunto</option>
              {SUBJECTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          {field === "subject" ? <p id="subject-error" className={styles.error}>{fieldMessage}</p> : null}
          <label htmlFor="mensagem-texto">
            Em que podemos ajudar?
            <textarea
              id="mensagem-texto"
              name="message"
              value={message}
              aria-invalid={field === "message"}
              aria-describedby={field === "message" ? "message-error privacy-note" : "privacy-note"}
              className={field === "message" ? styles.invalid : undefined}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          <p id="mensagem-hint" className={styles.note}>
            Por exemplo: Queremos organizar a prospeção para um novo mercado.
          </p>
          {field === "message" ? <p id="message-error" className={styles.error}>{fieldMessage}</p> : null}
          <p id="privacy-note" className={styles.note}>
            {bookPage.privacy.split("Política de Privacidade")[0]}
            <a href="/politica-de-privacidade">Política de Privacidade</a>.
          </p>
          <button className="btn btn-meet" type="submit" disabled={status === "sending"} aria-describedby="privacy-note">
            {status === "sending" ? bookPage.sending : bookPage.submit}
          </button>
          {statusText ? (
            <p className={styles.status} role="alert">
              {statusText}
            </p>
          ) : null}
        </form>
      </section>
    </div>
  );
}
