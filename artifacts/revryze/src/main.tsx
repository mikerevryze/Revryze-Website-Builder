import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { CONTACT_EMAIL, CONTACT_PHONE } from "./config/site";

// Inject Organization JSON-LD from the canonical config so contact details
// have a single source of truth.
const jsonLd = document.createElement("script");
jsonLd.type = "application/ld+json";
jsonLd.textContent = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Revryze",
  url: "https://revryze.com",
  telephone: CONTACT_PHONE,
  email: CONTACT_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "9820 Northcross Center Ct",
    addressLocality: "Huntersville",
    addressRegion: "NC",
    postalCode: "28078",
    addressCountry: "US",
  },
});
document.head.appendChild(jsonLd);

createRoot(document.getElementById("root")!).render(<App />);
