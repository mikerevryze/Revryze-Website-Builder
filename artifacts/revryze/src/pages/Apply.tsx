import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { BookCallLink } from "@/components/BookCallLink";
import { Layout } from "@/components/layout/Layout";
import { PILL_MINT, WRAP, slate } from "@/components/site";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { track } from "@/lib/analytics";

type FieldName =
  | "name"
  | "email"
  | "phone"
  | "company"
  | "operatorType"
  | "industry"
  | "interestedIn";

type FormState = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  operatorType: "",
  industry: "",
  interestedIn: "",
};

const operatorOptions = ["Franchisee", "Franchisor", "Independent"];
const industryOptions = [
  "Boutique Fitness",
  "Wellness and Recovery",
  "Beauty and Personal Care",
  "Other",
];
const interestOptions = ["Pre-launch", "Always On", "Both"];

const inputClass =
  "mt-2 h-12 w-full rounded-xl border px-4 outline-none transition-colors focus:border-[var(--mint)]";

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Work email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid work email.";
  }
  if (!values.phone.trim()) errors.phone = "Phone is required.";
  if (!values.company.trim()) errors.company = "Brand / company is required.";
  if (!values.operatorType) errors.operatorType = "Choose an operator type.";
  if (!values.industry) errors.industry = "Choose an industry.";
  if (!values.interestedIn) errors.interestedIn = "Choose what you are interested in.";
  return errors;
}

function isFieldValid(name: FieldName, value: string): boolean {
  const trimmed = value.trim();
  if (name === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  return trimmed.length > 0;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm" style={{ color: "#ff8f8f" }} role="alert">
      {message}
    </p>
  );
}

function RadioGroup({
  legend,
  name,
  options,
  value,
  error,
  onChange,
}: {
  legend: string;
  name: FieldName;
  options: string[];
  value: string;
  error?: string;
  onChange: (name: FieldName, value: string) => void;
}) {
  const errorId = `${name}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="font-medium" style={{ color: "var(--bone)" }}>
        {legend} <span style={{ color: "var(--mint)" }}>*</span>
      </legend>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors"
            style={{
              backgroundColor: value === option ? "rgba(43, 240, 166, 0.1)" : "var(--ink)",
              borderColor: value === option ? "var(--mint)" : "var(--border-subtle)",
              color: "var(--bone)",
            }}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(name, option)}
              className="h-4 w-4 accent-[var(--mint)]"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

export default function Apply() {
  useSEO(
    "Apply to work with us | Revryze",
    "Apply to work with Revryze for Pre-launch membership sales, Always On lead conversion, or both.",
  );

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const submissionInFlight = useRef(false);

  useEffect(() => {
    track("apply_start");
  }, []);

  const setField = (name: FieldName, value: string) => {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name] || !isFieldValid(name, value)) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setSubmitError("");
  };

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    setField(event.target.name as FieldName, event.target.value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationResult = validate(form);
    console.log("[Revryze apply] state", form);
    console.log("[Revryze apply] validation result", validationResult);
    setErrors(validationResult);
    setSubmitError("");

    if (Object.keys(validationResult).length > 0) return;
    if (submissionInFlight.current) return;

    submissionInFlight.current = true;
    setIsSubmitting(true);
    try {
      const query = new URLSearchParams(window.location.search);
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "apply",
          fields: {
            ...form,
            formName: "Application",
            sourcePage: window.location.pathname,
            utmSource: query.get("utm_source") ?? "",
            utmMedium: query.get("utm_medium") ?? "",
            utmCampaign: query.get("utm_campaign") ?? "",
          },
        }),
      });

      const responseText = await response.text();
      if (!response.ok) {
        throw new Error(responseText || `HTTP ${response.status} ${response.statusText}`);
      }

      track("apply_submit", { interested_in: form.interestedIn });
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setSubmitError(message);
    } finally {
      submissionInFlight.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className={`${WRAP} relative pt-12 md:pt-20 pb-24 md:pb-32 grid lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-start`}>
          <header className="lg:sticky lg:top-32">
            <h1 className="text-[2.75rem] sm:text-6xl leading-[1.04] text-balance mb-6">Let's fill your room.</h1>
            <p className="text-lg leading-relaxed mb-8" style={slate}>
              Tell us where you are now. We will follow up within one business day.
            </p>
            <BookCallLink placement="apply_top" className={PILL_MINT}>
              Book a 30-min call
            </BookCallLink>
            <p className="mt-4" style={slate}>
              Or apply below.
            </p>
          </header>

          <div className="rounded-2xl border border-[#1c2821] bg-[#101513] p-6 md:p-10">
            {isSubmitted ? (
              <div className="py-16 text-center" aria-live="polite">
                <div
                  className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full text-3xl font-bold"
                  style={{ backgroundColor: "rgba(43, 240, 166, 0.14)", color: "var(--mint)" }}
                >
                  ✓
                </div>
                <h2
                  className="text-3xl font-bold md:text-4xl"
                  style={{ color: "var(--bone)", fontFamily: "var(--app-font-display)" }}
                >
                  Got it. We will reach out within one business day.
                </h2>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-6 md:grid-cols-2">
                  <label className="font-medium" style={{ color: "var(--bone)" }}>
                    Name <span style={{ color: "var(--mint)" }}>*</span>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleInput}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={inputClass}
                      style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
                    />
                    <FieldError id="name-error" message={errors.name} />
                  </label>

                  <label className="font-medium" style={{ color: "var(--bone)" }}>
                    Work email <span style={{ color: "var(--mint)" }}>*</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleInput}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={inputClass}
                      style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
                    />
                    <FieldError id="email-error" message={errors.email} />
                  </label>

                  <label className="font-medium" style={{ color: "var(--bone)" }}>
                    Phone <span style={{ color: "var(--mint)" }}>*</span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleInput}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      className={inputClass}
                      style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
                    />
                    <FieldError id="phone-error" message={errors.phone} />
                  </label>

                  <label className="font-medium" style={{ color: "var(--bone)" }}>
                    Brand / company <span style={{ color: "var(--mint)" }}>*</span>
                    <input
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={handleInput}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? "company-error" : undefined}
                      className={inputClass}
                      style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
                    />
                    <FieldError id="company-error" message={errors.company} />
                  </label>
                </div>

                <div className="mt-8 space-y-8">
                  <RadioGroup
                    legend="Operator type"
                    name="operatorType"
                    options={operatorOptions}
                    value={form.operatorType}
                    error={errors.operatorType}
                    onChange={setField}
                  />
                  <RadioGroup
                    legend="Industry"
                    name="industry"
                    options={industryOptions}
                    value={form.industry}
                    error={errors.industry}
                    onChange={setField}
                  />
                  <RadioGroup
                    legend="Interested in"
                    name="interestedIn"
                    options={interestOptions}
                    value={form.interestedIn}
                    error={errors.interestedIn}
                    onChange={setField}
                  />
                </div>

                {submitError && (
                  <div
                    className="mt-8 rounded-xl border p-4 text-sm"
                    style={{ borderColor: "#ff8f8f", backgroundColor: "rgba(255, 143, 143, 0.08)", color: "#ffb1b1" }}
                    role="alert"
                  >
                    {submitError}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-8 h-13 w-full rounded-full text-base font-semibold active:scale-[0.99] md:w-auto md:px-10"
                  style={{ backgroundColor: "var(--mint)", color: "#000" }}
                >
                  {isSubmitting ? "Submitting..." : "Submit application"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}