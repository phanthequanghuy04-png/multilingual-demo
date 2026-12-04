"use client";

import { useState, type FormEvent } from "react";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/i18n/routing";

interface Errors {
  name?: string;
  email?: string;
  date?: string;
  time?: string;
  guests?: string;
}

// All UI strings are resolved server-side (contact page) and passed in as
// props, so this form needs no next-intl client code. guestsOne/guestsOther
// are the ICU plural resolved for 1 and 2 guests ("1 guest" / "2 guests",
// "1 khách" / "2 khách"); the leading number is swapped for the picked
// count at render time.
export interface BookingTexts {
  formTitle: string;
  formIntro: string;
  requiredHint: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  dateLabel: string;
  timeLabel: string;
  guestsLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  submit: string;
  sending: string;
  successTitle: string;
  successText: string;
  bookAnother: string;
  errorRequired: string;
  errorEmail: string;
  errorDate: string;
  errorPastDate: string;
  errorTime: string;
  errorGuests: string;
  guestsOne: string;
  guestsOther: string;
}

const TIMES = [
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

export default function BookingForm({
  texts: t,
  locale,
}: {
  texts: BookingTexts;
  locale: Locale;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = t.errorRequired;
    if (!email.trim()) next.email = t.errorRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = t.errorEmail;
    if (!date) next.date = t.errorDate;
    else {
      const picked = new Date(`${date}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (picked < today) next.date = t.errorPastDate;
    }
    if (!time) next.time = t.errorTime;
    const n = Number(guests);
    if (!Number.isInteger(n) || n < 1 || n > 12)
      next.guests = t.errorGuests;
    return next;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSending(true);
    // Demo only: no backend. Simulate a short send, then show confirmation.
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 600);
  }

  if (sent) {
    const summaryDate = date
      ? formatDate(new Date(`${date}T00:00:00`), locale)
      : "";
    const n = Number(guests);
    const guestsText = (n === 1 ? t.guestsOne : t.guestsOther).replace(
      /^\d+/,
      String(n),
    );
    return (
      <div
        role="status"
        className="rounded-2xl border border-leaf-500 bg-white p-6 text-start sm:p-8"
      >
        <p className="text-3xl" aria-hidden="true">
          ✅
        </p>
        <h2 className="mt-3 text-2xl font-bold text-coffee-900">
          {t.successTitle}
        </h2>
        <p className="mt-2 leading-relaxed text-coffee-700">
          {t.successText}
        </p>
        <dl className="mt-6 space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="font-semibold text-coffee-900">{t.nameLabel}:</dt>
            <dd className="text-coffee-700">{name}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold text-coffee-900">{t.dateLabel}:</dt>
            <dd className="text-coffee-700">{summaryDate}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold text-coffee-900">{t.timeLabel}:</dt>
            <dd className="text-coffee-700">{time}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold text-coffee-900">
              {t.guestsLabel}:
            </dt>
            <dd className="text-coffee-700">{guestsText}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setDate("");
            setTime("");
            setGuests("2");
            setNotes("");
            setErrors({});
          }}
          className="mt-6 rounded-full border border-coffee-300 px-5 py-2.5 text-sm font-medium text-coffee-800 transition hover:bg-cream-100"
        >
          {t.bookAnother}
        </button>
      </div>
    );
  }

  const inputCls =
    "mt-1 w-full rounded-xl border border-coffee-100 bg-white px-4 py-3 text-coffee-900 placeholder:text-coffee-300 focus:border-leaf-500 focus:outline-none";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-bold text-coffee-900">{t.formTitle}</h2>
      <p className="mt-2 text-sm leading-relaxed text-coffee-700">
        {t.formIntro}
      </p>
      <p className="mt-2 text-xs text-coffee-500">{t.requiredHint}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className="text-sm font-semibold text-coffee-900">
            {t.nameLabel} *
          </label>
          <input
            id="bk-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "bk-name-error" : undefined}
            className={inputCls}
          />
          {errors.name && (
            <p id="bk-name-error" role="alert" className="mt-1 text-sm text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bk-email" className="text-sm font-semibold text-coffee-900">
            {t.emailLabel} *
          </label>
          <input
            id="bk-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.emailPlaceholder}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "bk-email-error" : undefined}
            className={inputCls}
          />
          {errors.email && (
            <p id="bk-email-error" role="alert" className="mt-1 text-sm text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bk-date" className="text-sm font-semibold text-coffee-900">
            {t.dateLabel} *
          </label>
          <input
            id="bk-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "bk-date-error" : undefined}
            className={inputCls}
          />
          {errors.date && (
            <p id="bk-date-error" role="alert" className="mt-1 text-sm text-red-700">
              {errors.date}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bk-time" className="text-sm font-semibold text-coffee-900">
            {t.timeLabel} *
          </label>
          <select
            id="bk-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-invalid={!!errors.time}
            aria-describedby={errors.time ? "bk-time-error" : undefined}
            className={inputCls}
          >
            <option value="">—</option>
            {TIMES.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
          {errors.time && (
            <p id="bk-time-error" role="alert" className="mt-1 text-sm text-red-700">
              {errors.time}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bk-guests" className="text-sm font-semibold text-coffee-900">
            {t.guestsLabel} *
          </label>
          <input
            id="bk-guests"
            type="number"
            min={1}
            max={12}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            aria-invalid={!!errors.guests}
            aria-describedby={errors.guests ? "bk-guests-error" : undefined}
            className={inputCls}
          />
          {errors.guests && (
            <p id="bk-guests-error" role="alert" className="mt-1 text-sm text-red-700">
              {errors.guests}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bk-notes" className="text-sm font-semibold text-coffee-900">
            {t.notesLabel}
          </label>
          <input
            id="bk-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t.notesPlaceholder}
            className={inputCls}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={sending}
        className="mt-7 min-h-12 w-full rounded-full bg-coffee-800 px-6 py-3 font-semibold text-white transition hover:bg-coffee-700 disabled:opacity-60 sm:w-auto"
      >
        {sending ? t.sending : t.submit}
      </button>
    </form>
  );
}
