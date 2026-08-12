import { useSEO } from "@/hooks/use-seo";
import { CONTACT_EMAIL } from "@/config/site";
import { Layout } from "@/components/layout/Layout";

const sections = [
  {
    heading: "1. Information We Collect",
    body: "Information you provide: name, email address, phone number, and other contact or business details you submit through forms or in communicating with us. Information we collect automatically: usage data such as IP address, browser type, pages visited, and time on site, including through cookies. Information from third parties: we may receive information from marketing or advertising partners or when you interact with us through a social media account.",
  },
  {
    heading: "2. How We Use Your Information",
    body: "To provide, operate, and maintain our services; to communicate with you and respond to inquiries; to send marketing and promotional materials where you have consented; to analyze and improve our offerings; and to detect, prevent, and address technical issues or fraud.",
  },
  {
    heading: "3. Sharing Your Information",
    body: "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Information sharing with subcontractors who provide support services, such as customer service, is permitted. All other use case categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. We do not sell your personal information. We may share information with trusted service providers who help deliver our services, subject to confidentiality obligations.",
  },
  {
    heading: "4. Cookies and Tracking",
    body: "We use cookies and similar technologies to enhance your experience. You can manage cookie preferences through your browser settings; disabling cookies may affect site functionality.",
  },
  {
    heading: "5. Data Security",
    body: "We take reasonable precautions to protect your information, though no transmission or storage system can be guaranteed fully secure.",
  },
  {
    heading: "6. Your Choices",
    body: "You may access, update, or delete your personal information, opt out of marketing emails using the unsubscribe link, and adjust cookie preferences in your browser. To exercise these rights, contact us using the information below.",
  },
  {
    heading: "7. Third-Party Links",
    body: "Our website may link to third-party sites whose privacy practices we do not control. We encourage you to review their policies.",
  },
  {
    heading: "8. Children's Privacy",
    body: "Our website is not intended for individuals under the age of 13, and we do not knowingly collect their information.",
  },
  {
    heading: "9. Changes to This Policy",
    body: 'We may update this Privacy Policy from time to time. The updated version will be posted with a revised "Last updated" date.',
  },
  {
    heading: "10. Contact Us",
    body: "Growth Point Solutions, LLC dba Revryze.",
  },
];

export default function Privacy() {
  useSEO("Privacy Policy | Revryze", "How Growth Point Solutions, LLC dba Revryze collects, uses, and protects your personal information.");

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
            Privacy Policy
          </h1>
          <p className="text-lg mb-12 leading-relaxed" style={{ color: "var(--slate)" }}>
            Growth Point Solutions, LLC, doing business as Revryze ("Revryze," "we," "our," or
            "us"), is committed to protecting the personal information you share with us. This
            Privacy Policy explains how we collect, use, disclose, and safeguard your information
            when you visit revryze.com or use our services. By using our website, you agree to
            this Privacy Policy.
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
                  {s.heading === "10. Contact Us" && (
                    <>
                      {" "}Email:{" "}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="transition-colors"
                        style={{ color: "var(--mint)" }}
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
