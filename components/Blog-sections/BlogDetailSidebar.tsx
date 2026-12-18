"use client";

import { forwardRef, useEffect, useId, useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import FormAlert from "@/components/FormAlert";
import FieldError from "@/components/FieldError";
import { subscribeNewsletter } from "@/services/newsletter";
import { newsletterFeedbackMessage } from "@/lib/newsletterFeedback";
import { isValidEmail } from "@/lib/contactValidation";
import { useClearOnRouteChange } from "@/lib/useClearOnRouteChange";

export type TocItem = {
  id: string;
  text: string;
};

type BlogDetailSidebarProps = {
  tocItems: TocItem[];
};

const BlogDetailSidebar = forwardRef<HTMLElement, BlogDetailSidebarProps>(
  function BlogDetailSidebar({ tocItems }, ref) {
    const mailGradientId = useId();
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
          setStatus({
            type: "error",
            message: "Please enter a valid email address.",
          });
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
      <aside ref={ref} className="space-y-5">
        <div className="overflow-hidden rounded-[28px] border border-[#eceae4] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.06)] sm:rounded-[32px]">
          <div className="bg-tp-gradient px-5 py-5 sm:px-6 sm:py-6">
            <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0b0b0b]">
              <Mail size={20} strokeWidth={2.2} stroke={`url(#${mailGradientId})`} aria-hidden="true">
                <defs>
                  <linearGradient id={mailGradientId} x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FCE001" />
                    <stop offset="100%" stopColor="#FDB813" />
                  </linearGradient>
                </defs>
              </Mail>
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b0b0b]/60 sm:text-[11px]">
              Newsletter
            </p>
            <h2 className="mt-1 text-[20px] font-extrabold leading-tight tracking-tight text-[#0b0b0b] sm:text-[22px]">
              Stay in the loop
            </h2>
          </div>

          <div className="p-5 sm:p-6">
            <p className="mb-5 text-[13px] leading-[1.65] text-[#4a4a45] sm:text-[14px]">
              Get travel tips, route updates, and exclusive offers from Traveling
              Partner — straight to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <label htmlFor="blog-sidebar-email" className="sr-only">
                Email address
              </label>
              <input
                id="blog-sidebar-email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status.type) setStatus({ type: null, message: "" });
                }}
                placeholder="Enter your email"
                required
                disabled={loading}
                autoComplete="email"
                className="w-full rounded-full border border-[#e8e4da] bg-[#faf8f3] px-4 py-3.5 text-[14px] text-[#0b0b0b] outline-none transition-colors placeholder:text-[#9a968c] autofill:[-webkit-text-fill-color:#0b0b0b] autofill:shadow-[inset_0_0_0_1000px_#faf8f3] focus:tp-gradient-border focus:autofill:shadow-[inset_0_0_0_1000px_#ffffff] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b0b0b] px-4 py-3.5 text-[14px] font-bold transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                <span className="tp-gradient-text">{loading ? "Subscribing…" : "Subscribe"}</span>
                {!loading ? <span aria-hidden="true" className="tp-gradient-text">→</span> : null}
              </button>
            </form>
            {status.type === "error" ? (
              <FieldError message={status.message} />
            ) : status.type === "success" && status.message ? (
              <p
                className="mt-3 rounded-[10px] bg-[#FFF6D0] px-2.5 py-1.5 text-[12px] font-medium text-[#0b0b0b]"
                role="status"
              >
                {status.message}
              </p>
            ) : null}

            <p className="mt-4 text-center text-[11px] leading-snug text-[#5c5b55]">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {tocItems.length > 0 ? (
          <div className="rounded-[28px] border border-[#eceae4] bg-white p-5 shadow-[0_8px_28px_rgba(0,0,0,0.06)] sm:rounded-[32px] sm:p-6">
            <p className="w-fit mb-4 text-[10px] font-bold uppercase tracking-[0.16em] tp-gradient-text sm:text-[11px]">
              In This Story
            </p>
            <ul className="space-y-3.5">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-start gap-2.5 text-[13px] font-medium leading-snug text-[#0b0b0b] transition-colors hover:tp-gradient-text sm:text-[14px]"
                  >
                    <span className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-tp-gradient" />
                    <span>{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {alertVisible ? (
          <FormAlert status={status.type} message={status.message} />
        ) : null}
      </aside>
    );
  }
);

export default BlogDetailSidebar;
