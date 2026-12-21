"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { Bell, Gift, MapPin, ChevronDown } from "lucide-react";
import FormAlert from "@/components/FormAlert";
import FieldError from "@/components/FieldError";
import { subscribeNewsletter } from "@/services/newsletter";
import { newsletterFeedbackMessage } from "@/lib/newsletterFeedback";
import { isValidEmail } from "@/lib/contactValidation";
import { useClearOnRouteChange } from "@/lib/useClearOnRouteChange";
import "./NewsletterSection.css";

const FEATURES = [
  {
    title: "Exclusive Offers",
    subtitle: "Special deals & discounts",
    Icon: Gift,
  },
  {
    title: "Safety Updates",
    subtitle: "Important alerts & news",
    Icon: Bell,
  },
  {
    title: "Travel Tips",
    subtitle: "Expert guides & more",
    Icon: MapPin,
  },
] as const;

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  useClearOnRouteChange(() => {
    setAlertVisible(false);
    setStatus({ type: null, message: "" });
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || loading) return;
    if (!isValidEmail(trimmed)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      setAlertVisible(true);
      return;
    }

    setLoading(true);
    try {
      await subscribeNewsletter(trimmed);
      setStatus({
        type: "success",
        message: "You’re subscribed! Watch your inbox for travel tips and offers.",
      });
      setAlertVisible(true);
      setEmail("");
    } catch (err: unknown) {
      setStatus({
        type: "error",
        message: newsletterFeedbackMessage(err),
      });
      setAlertVisible(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!alertVisible) return;
    const timer = window.setTimeout(() => {
      setAlertVisible(false);
      setStatus({ type: null, message: "" });
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [alertVisible]);

  return (
    <section className="sil" aria-labelledby="sil-heading">
      <div className="sil__art" aria-hidden="true">
        <svg viewBox="0 0 470 200" fill="none">
          <path d="M280 117c49-25 78 51 107 9s-45-75-40-27 85 32 102-53"
            stroke="white" strokeWidth="4" strokeDasharray="8 9" strokeLinecap="round" />
          <path fill="white" fillRule="evenodd" d="M449 53S432 33 432 22a17 17 0 1 1 34 0c0 11-17 31-17 31Zm0-24a7 7 0 1 0 0-14 7 7 0 1 0 0 14Z" />
        </svg>
        <Image src="/images/footer/taxi.webp" alt="" width={400} height={220} />
      </div>
      <div className="sil__copy">
        <h2 id="sil-heading">Stay in the loop</h2>
        <details>
          <summary>
            Get travel tips, safety updates and exclusive offers.
            <ChevronDown size={15} aria-hidden="true" />
          </summary>
          <p>Stay Connected</p>
          <ul>
            {FEATURES.map(({ title, subtitle, Icon }) => (
              <li key={title}>
                <Icon size={16} aria-hidden="true" />
                <strong>{title}</strong> {subtitle}
              </li>
            ))}
          </ul>
        </details>
      </div>
      <div className="sil__signup">
        <form className="sil__form" method="post" onSubmit={handleSubmit}>
          <label htmlFor="sil-email" className="sr-only">
            Email address
          </label>
          <input
            id="sil-email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status.type) setStatus({ type: null, message: "" });
            }}
            placeholder="Your email address"
            required
            disabled={loading}
            className="sil__input"
            autoComplete="email"
          />
          <button type="submit" className="sil__submit" disabled={loading}>
            <span className="tp-gradient-text">{loading ? "Subscribing…" : "Subscribe"}</span>
          </button>
        </form>
        {status.type === "error" ? (
          <FieldError message={status.message} />
        ) : status.type === "success" && status.message ? (
          <p
            className="mt-1.5 rounded-[10px] bg-[#FFF6D0] px-2.5 py-1.5 font-poppins text-[11px] font-medium text-[#0b0b0b]"
            role="status"
          >
            {status.message}
          </p>
        ) : null}
      </div>

      {alertVisible ? (
        <FormAlert status={status.type} message={status.message} />
      ) : null}
    </section>
  );
}
