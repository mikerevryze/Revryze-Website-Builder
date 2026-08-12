import { useSEO } from "@/hooks/use-seo";
import { CONTACT_EMAIL } from "@/config/site";
import { Layout } from "@/components/layout/Layout";

const sections = [
  {
    heading: "1. Services Provided",
    body: "Revryze provides sales and marketing services for membership-based and franchise businesses, including pre-sale campaign management, lead generation, CRM and automation setup, and an AI-assisted communication system that engages leads by SMS, email, and social channels and books appointments to the Client's calendar. The specific scope, deliverables, and pricing for any engagement are defined in the separate written agreement signed by the Client.",
  },
  {
    heading: "2. Fees and Billing",
    body: "Client agrees to pay all fees as set out in their signed engagement agreement and any applicable invoices. Messaging and communication usage may be subject to additional costs where usage exceeds the allocation defined in the Client's agreement. Revryze reserves the right to suspend or terminate services for non-payment.",
  },
  {
    heading: "3. Cancellation",
    body: "Cancellation terms, notice periods, and any refund provisions are governed by the individual engagement agreement signed by the Client. In the absence of specific terms in that agreement, services may be cancelled with thirty (30) days' written notice, and fees for the current billing cycle are non-refundable.",
  },
  {
    heading: "4. Messaging and Consent",
    body: "By providing your phone number and opting in, you consent to receive calls and text messages related to our services. Message and data rates may apply. You may opt out of text messages at any time by replying STOP, and you can reply HELP for assistance. Consent to receive messages is not a condition of purchase.",
  },
  {
    heading: "5. Liability and Disclaimers",
    body: 'Services are provided "as is" without warranties of any kind. Revryze is not liable for indirect, incidental, or consequential damages arising from the use of our services.',
  },
  {
    heading: "6. Governing Law",
    body: "This Agreement is governed by the laws of the State of North Carolina.",
  },
  {
    heading: "7. Amendments",
    body: "Revryze may modify these terms with prior notice. Continued use of our services constitutes acceptance of any changes.",
  },
];

export default function Terms() {
  useSEO("Terms & Conditions | Revryze", "Terms and conditions governing the use of services provided by Growth Point Solutions, LLC dba Revryze.");

  return (
    <Layout>
      <section className="py-24" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <p
            className="text-xs font-bold tracking-widest uppercase mb-6"
            style={{ color: "var(--slate)" }}
          >
            Last updated: June 2026
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
            style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
          >
            Terms &amp; Conditions
          </h1>
          <p className="text-lg mb-12 leading-relaxed" style={{ color: "var(--slate)" }}>
            These Terms &amp; Conditions ("Agreement") govern your use of the services provided by
            Growth Point Solutions, LLC, doing business as Revryze ("Revryze," "Company," "we,"
            "us," or "our"). By using our services, you ("Client") agree to the following.
          </p>

          <div className="space-y-10">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2
                  className="text-xl font-bold mb-3"
                  style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                >
                  {s.heading}
                </h2>
                <p className="leading-relaxed" style={{ color: "var(--slate)" }}>
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-16 pt-8 border-t text-sm"
            style={{ borderColor: "var(--border-subtle)", color: "var(--slate)" }}
          >
            Growth Point Solutions, LLC dba Revryze. Contact:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="transition-colors"
              style={{ color: "var(--mint)" }}
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
