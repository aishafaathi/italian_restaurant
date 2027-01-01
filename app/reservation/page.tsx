"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { Toast } from "../components/Toast";

export default function ReservationPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  const [guests, setGuests] = useState("2");
  const [seating, setSeating] = useState("Main Dining");
  const [notes, setNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reservationId, setReservationId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = {
    name: !name.trim() ? "Please enter your full name." : "",
    email: !email.trim()
      ? "Please enter your email address."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? "Please enter a valid email address."
        : "",
    phone: !phone.trim()
      ? "Please enter your phone number."
      : phone.replace(/\D/g, "").length < 7
        ? "Please enter a valid phone number."
        : "",
    date: !date ? "Please select a reservation date." : "",
  };

  function markTouched(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;
    setTouched({ name: true, email: true, phone: true, date: true });
    if (errors.name || errors.email || errors.phone || errors.date) {
      return;
    }
    setSubmitError(null);
    setIsSaving(true);
    try {
      const endpoint = reservationId
        ? `/api/reservations/${reservationId}`
        : "/api/reservations";
      const method = reservationId ? "PATCH" : "POST";
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          date,
          time,
          guests,
          seating,
          notes: notes.trim() || null,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Could not save your reservation.");
      }
      if (data.reservation?.id) {
        setReservationId(data.reservation.id);
      }
      setSubmitted(true);
      setToastMessage(
        reservationId
          ? "Reservation updated! We look forward to hosting you."
          : "Reservation confirmed! We look forward to hosting you."
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving your reservation."
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <>
      <Navbar variant="subpage" />

      <main className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="animate-entrance text-center mb-14">
          <p className="font-label text-label-sm uppercase text-light-secondary dark:text-dark-secondary mb-3">
            RESERVE YOUR TABLE
          </p>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-4">
            An evening at{" "}
            <em className="italic text-light-primary dark:text-dark-primary">
              Casa Italia.
            </em>
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl mx-auto">
            Good food deserves good company. Select your preferred date, time
            and seating below.
          </p>
        </div>

        {submitted ? (
          <div className="bg-light-surface-container dark:bg-dark-surface-container p-8 md:p-12 text-center border border-light-outline/15 dark:border-dark-outline/20">
            <p className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary mb-3">
              GRAZIE · RESERVATION RECEIVED
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
              We look forward to welcoming you, {name || "Guest"}.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant mb-8">
              Table for {guests} on {date || "your selected date"} at {time} (
              {seating}). A confirmation will be sent to{" "}
              {email || "your email"}.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setConfirmCancel(false);
                  setSubmitted(false);
                }}
                className="px-6 py-3.5 border border-light-outline/30 dark:border-dark-outline/30 font-label text-label-md text-light-on-surface dark:text-dark-on-surface cursor-pointer transition-colors duration-button-hover enabled:hover:border-light-primary enabled:hover:text-light-primary enabled:active:bg-light-surface-container-high dark:enabled:hover:border-dark-primary dark:enabled:hover:text-dark-primary dark:enabled:active:bg-dark-surface-container-high focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Modify Reservation
              </button>
              <button
                type="button"
                onClick={() => setConfirmCancel(true)}
                className="px-6 py-3.5 border border-light-primary/50 dark:border-dark-primary/50 font-label text-label-md text-light-primary dark:text-dark-primary cursor-pointer transition-colors duration-button-hover hover:bg-light-primary/10 dark:hover:bg-dark-primary/10"
              >
                Cancel Reservation
              </button>
              <Link
                href="/dining"
                className="bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary px-6 py-3.5 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover active:bg-[#4F251E] dark:hover:bg-dark-primary-hover dark:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
              >
                Return to Dining ↗
              </Link>
            </div>
            {confirmCancel && (
              <div
                role="alertdialog"
                aria-labelledby="cancel-dialog-title"
                className="mt-8 p-6 border border-light-primary/40 dark:border-dark-primary/40 bg-light-surface dark:bg-dark-surface text-center"
              >
                <p
                  id="cancel-dialog-title"
                  className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface mb-4"
                >
                  Cancel reservation for <strong>{name || "Guest"}</strong> on{" "}
                  <strong>{date || "your selected date"}</strong> at{" "}
                  <strong>{time}</strong>?
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      if (reservationId) {
                        try {
                          await fetch(`/api/reservations/${reservationId}`, {
                            method: "DELETE",
                          });
                        } catch {
                          // Still clear local UI state
                        }
                      }
                      setConfirmCancel(false);
                      setSubmitted(false);
                      setReservationId(null);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setDate("");
                      setNotes("");
                      setTouched({});
                      setToastMessage("Your reservation has been cancelled.");
                    }}
                    className="px-5 py-2.5 bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                  >
                    Yes, Cancel It
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(false)}
                    className="px-5 py-2.5 border border-light-outline/30 dark:border-dark-outline/30 font-label text-label-md text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                  >
                    Keep Reservation
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="animate-entrance entrance-delay-1 bg-light-surface-container dark:bg-dark-surface-container p-8 md:p-12 border border-light-outline/10 dark:border-dark-outline/15 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="res-name" className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                  Full Name *
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={name}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  onBlur={() => markTouched("name")}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Marco Rossi"
                  className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface border border-light-outline/20 dark:border-dark-outline/25 text-light-on-surface dark:text-dark-on-surface font-body text-body-md transition-colors duration-button-hover enabled:hover:border-light-outline/45 dark:enabled:hover:border-dark-outline/50 focus:border-light-primary focus:outline-2 focus:outline-offset-2 focus:outline-light-primary dark:focus:border-dark-secondary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {touched.name && errors.name && (
                  <p role="alert" className="mt-1.5 font-body text-body-sm text-light-primary dark:text-dark-primary">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="res-email" className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                  Email Address *
                </label>
                <input
                  id="res-email"
                  type="email"
                  required
                  value={email}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  onBlur={() => markTouched("email")}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="marco@example.com"
                  className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface border border-light-outline/20 dark:border-dark-outline/25 text-light-on-surface dark:text-dark-on-surface font-body text-body-md transition-colors duration-button-hover enabled:hover:border-light-outline/45 dark:enabled:hover:border-dark-outline/50 focus:border-light-primary focus:outline-2 focus:outline-offset-2 focus:outline-light-primary dark:focus:border-dark-secondary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {touched.email && errors.email && (
                  <p role="alert" className="mt-1.5 font-body text-body-sm text-light-primary dark:text-dark-primary">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="res-phone" className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                  Phone Number *
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  required
                  value={phone}
                  aria-invalid={Boolean(touched.phone && errors.phone)}
                  onBlur={() => markTouched("phone")}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface border border-light-outline/20 dark:border-dark-outline/25 text-light-on-surface dark:text-dark-on-surface font-body text-body-md transition-colors duration-button-hover enabled:hover:border-light-outline/45 dark:enabled:hover:border-dark-outline/50 focus:border-light-primary focus:outline-2 focus:outline-offset-2 focus:outline-light-primary dark:focus:border-dark-secondary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {touched.phone && errors.phone && (
                  <p role="alert" className="mt-1.5 font-body text-body-sm text-light-primary dark:text-dark-primary">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="res-guests" className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                  Guests
                </label>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface border border-light-outline/20 dark:border-dark-outline/25 text-light-on-surface dark:text-dark-on-surface font-body text-body-md transition-colors duration-button-hover enabled:hover:border-light-outline/45 dark:enabled:hover:border-dark-outline/50 focus:border-light-primary focus:outline-2 focus:outline-offset-2 focus:outline-light-primary dark:focus:border-dark-secondary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">6 Guests</option>
                  <option value="8+">8+ Guests</option>
                </select>
              </div>

              <div>
                <label htmlFor="res-date" className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                  Date *
                </label>
                <input
                  id="res-date"
                  type="date"
                  required
                  value={date}
                  aria-invalid={Boolean(touched.date && errors.date)}
                  onBlur={() => markTouched("date")}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface border border-light-outline/20 dark:border-dark-outline/25 text-light-on-surface dark:text-dark-on-surface font-body text-body-md transition-colors duration-button-hover enabled:hover:border-light-outline/45 dark:enabled:hover:border-dark-outline/50 focus:border-light-primary focus:outline-2 focus:outline-offset-2 focus:outline-light-primary dark:focus:border-dark-secondary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {touched.date && errors.date && (
                  <p role="alert" className="mt-1.5 font-body text-body-sm text-light-primary dark:text-dark-primary">
                    {errors.date}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="res-time" className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                  Time
                </label>
                <select
                  id="res-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface border border-light-outline/20 dark:border-dark-outline/25 text-light-on-surface dark:text-dark-on-surface font-body text-body-md transition-colors duration-button-hover enabled:hover:border-light-outline/45 dark:enabled:hover:border-dark-outline/50 focus:border-light-primary focus:outline-2 focus:outline-offset-2 focus:outline-light-primary dark:focus:border-dark-secondary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="12:30">12:30 PM (Lunch)</option>
                  <option value="14:00">2:00 PM (Lunch)</option>
                  <option value="19:00">7:00 PM (Dinner)</option>
                  <option value="19:30">7:30 PM (Dinner)</option>
                  <option value="20:30">8:30 PM (Dinner)</option>
                  <option value="21:30">9:30 PM (Dinner)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                Seating Preference
              </label>
              <div className="flex flex-wrap gap-3">
                {["Main Dining", "Terrace", "Chef's Counter", "Private Room"].map(
                  (option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSeating(option)}
                      className={`px-4 py-2.5 border font-label text-label-md transition-colors duration-button-hover cursor-pointer focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed ${
                        seating === option
                          ? "bg-light-primary text-light-on-primary border-light-primary enabled:hover:bg-light-primary-hover enabled:hover:border-light-primary-hover enabled:active:bg-[#4F251E] dark:bg-dark-primary dark:text-dark-on-primary dark:border-dark-primary dark:enabled:hover:bg-dark-primary-hover dark:enabled:hover:border-dark-primary-hover dark:enabled:active:bg-[#E2C2A8]"
                          : "bg-transparent text-light-on-surface dark:text-dark-on-surface border-light-outline/20 dark:border-dark-outline/25 enabled:hover:border-light-primary enabled:hover:text-light-primary enabled:active:bg-light-surface-container-high dark:enabled:hover:border-dark-primary dark:enabled:hover:text-dark-primary dark:enabled:active:bg-dark-surface-container-high"
                      }`}
                    >
                      {option}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <label htmlFor="res-notes" className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                Special Requests (Optional)
              </label>
              <textarea
                id="res-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Dietary preferences, anniversary, or seating notes..."
                className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface border border-light-outline/20 dark:border-dark-outline/25 text-light-on-surface dark:text-dark-on-surface font-body text-body-md transition-colors duration-button-hover enabled:hover:border-light-outline/45 dark:enabled:hover:border-dark-outline/50 focus:border-light-primary focus:outline-2 focus:outline-offset-2 focus:outline-light-primary dark:focus:border-dark-secondary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {submitError && (
              <p
                role="alert"
                className="font-body text-body-md text-light-primary dark:text-dark-primary"
              >
                {submitError}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSaving}
                aria-busy={isSaving}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-8 py-4 font-label text-label-md transition-colors duration-button-hover enabled:hover:bg-light-primary-hover enabled:active:bg-[#4F251E] dark:enabled:hover:bg-dark-primary-hover dark:enabled:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSaving ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="inline-block w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin"
                    />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Confirm Reservation ↗</span>
                )}
              </button>
            </div>
          </form>
        )}
      </main>

      <Footer />
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </>
  );
}
