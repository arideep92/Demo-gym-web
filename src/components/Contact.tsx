"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  AlertCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { programs } from "@/data/programs";
import { plans } from "@/data/plans";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

interface ContactProps {
  selectedInterest: string;
  onInterestChange: (interest: string) => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const interestOptions = [
  "General Gym Enquiry",
  ...plans.map((p) => `${p.name} Plan (${p.priceMonthly}/mo Demo)`),
  ...programs.map((p) => p.title),
];

function buildWhatsAppUrl(number: string, text: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function Contact({ selectedInterest, onInterestChange }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedLink, setPreparedLink] = useState<{
    url: string;
    messageText: string;
    popupBlocked: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const activeInterest = selectedInterest || interestOptions[0];

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const phoneDigits = form.phone.replace(/\D/g, "");
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = "Please enter a valid 10-digit mobile or WhatsApp number.";
    }

    if (
      trimmedEmail.length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      nextErrors.email = "Please enter a valid email address or leave this field blank.";
    }

    if (trimmedMessage.length < 8) {
      nextErrors.message =
        "Please include a brief note about your goal or preferred visit time (min 8 characters).";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedLink(null);
      return;
    }

    const messageText = [
      `Hello ${siteConfig.brand.name},`,
      `I would like to enquire about: ${activeInterest}`,
      "",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim() || "Not provided"}`,
      `Message: ${values.message.trim()}`,
    ].join("\n");

    const url = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, messageText);
    const openedWindow = window.open(url, "_blank", "noopener,noreferrer");

    setPreparedLink({
      url,
      messageText,
      popupBlocked: openedWindow === null,
    });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!preparedLink) return;
    try {
      await navigator.clipboard.writeText(preparedLink.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello ${siteConfig.brand.name}, I would like to book a gym tour and learn about membership options.`
  );

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#151515]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={siteConfig.contact.eyebrow}
          title={siteConfig.contact.heading}
          subtitle={siteConfig.contact.subheading}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left business details column */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="border border-white/10 bg-[#090909] p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FF6B24]/40 bg-[#151515] text-[#FF6B24]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                    Phone (Configurable)
                  </p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="mt-1 block text-sm sm:text-base font-medium text-white hover:text-[#FF6B24]"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FF6B24]/40 bg-[#151515] text-[#FF6B24]">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                    WhatsApp Front Desk
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white">
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B24] hover:underline"
                  >
                    Open Direct WhatsApp Chat
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FF6B24]/40 bg-[#151515] text-[#FF6B24]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 block text-sm sm:text-base font-medium text-white hover:text-[#FF6B24] break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FF6B24]/40 bg-[#151515] text-[#FF6B24]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                    Gym Address
                  </p>
                  <div className="mt-1 space-y-0.5 text-sm text-[#D4D4D8]">
                    {siteConfig.contact.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-white/10 pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FF6B24]/40 bg-[#151515] text-[#FF6B24]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                    Opening Hours (Sample)
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {siteConfig.contact.openingHours.map((slot) => (
                      <li
                        key={slot.days}
                        className="flex flex-wrap items-center justify-between gap-2 text-[#D4D4D8]"
                      >
                        <span>{slot.days}</span>
                        <span className="font-semibold text-white">
                          {slot.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="border border-white/10 bg-[#090909]/80 p-4 text-xs text-[#A1A1AA] leading-relaxed">
              {siteConfig.contact.placeholderNote}
            </div>
          </Reveal>

          {/* Right WhatsApp enquiry form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-white/10 bg-[#090909] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                    Send Enquiry via WhatsApp
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
                    Validates your details and prepares a prefilled WhatsApp message.
                  </p>
                </div>
                <span className="border border-[#FF6B24]/40 bg-[#151515] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF6B24]">
                  Instant Redirect
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D4D4D8]"
                  >
                    Full Name <span className="text-[#FF6B24]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Arjun Mehta"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="mt-2 w-full border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B24] focus:outline-none"
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D4D4D8]"
                  >
                    Mobile / WhatsApp Number <span className="text-[#FF6B24]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    className="mt-2 w-full border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B24] focus:outline-none"
                  />
                  {errors.phone ? (
                    <p
                      id="contact-phone-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D4D4D8]"
                  >
                    Email Address <span className="text-[#A1A1AA]">(Optional)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="mt-2 w-full border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B24] focus:outline-none"
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D4D4D8]"
                  >
                    Program or Plan Interest
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    value={activeInterest}
                    onChange={(e) => onInterestChange(e.target.value)}
                    className="mt-2 w-full border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#FF6B24] focus:outline-none"
                  >
                    {interestOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D4D4D8]"
                  >
                    Your Goals or Preferred Visit Time{" "}
                    <span className="text-[#FF6B24]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell us your preferred workout slot (morning/evening) or what you'd like to focus on."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className="mt-2 w-full border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B24] focus:outline-none"
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#FF6B24] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#090909] transition-colors hover:bg-[#ff7e42] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Continue to WhatsApp
                </button>
                <p className="text-xs text-[#A1A1AA]">
                  Opens WhatsApp with your prefilled enquiry — no data is stored on a server.
                </p>
              </div>

              {preparedLink ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 border border-[#FF6B24]/50 bg-[#151515] p-5"
                >
                  <p className="text-sm font-semibold text-white">
                    {preparedLink.popupBlocked
                      ? "Your browser prevented opening a new tab automatically."
                      : "WhatsApp enquiry prepared in a new tab."}
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Review and send the prefilled message inside WhatsApp to complete your enquiry. If needed, open the link directly or copy the message below.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={preparedLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#FF6B24] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#090909] hover:bg-[#ff7e42]"
                    >
                      Open WhatsApp Enquiry
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 border border-white/20 bg-[#090909] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[#FF6B24]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#FF6B24]" aria-hidden="true" />
                          Copied Text
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
