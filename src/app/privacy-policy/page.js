import LegalPage from "../../components/LegalPage";

export const metadata = {
  title: "Privacy Policy | SolarFlow",
  description: "Learn how SolarFlow collects, uses, protects, and manages your personal information.",
};

const sections = [
  { id: "information-we-collect", title: "Information we collect", content: <><p>We collect information you provide directly, such as your name, business email, phone number, company name, and any details you share when requesting a demo, contacting support, or using SolarFlow.</p><p>When you use our website or services, we may also collect technical and usage information such as your IP address, browser type, device information, pages visited, timestamps, and interactions with the platform.</p></> },
  { id: "how-we-use-information", title: "How we use your information", content: <><p>We use personal information to respond to enquiries, schedule demonstrations, provide and improve SolarFlow, manage customer accounts, deliver support, maintain security, and communicate relevant service updates.</p><p>Where permitted, we may send product news or marketing communications. You can opt out at any time using the unsubscribe instructions in the message or by contacting us.</p></> },
  { id: "legal-basis", title: "Legal basis for processing", content: <p>Depending on where you are located, we process information to perform a contract, take steps at your request before entering a contract, comply with legal obligations, pursue legitimate business interests, or with your consent. You may withdraw consent at any time without affecting prior lawful processing.</p> },
  { id: "sharing", title: "How we share information", content: <><p>We do not sell your personal information. We may share it with trusted service providers that support hosting, email delivery, analytics, customer support, and business operations. These providers are permitted to use information only to perform services for us.</p><p>We may also disclose information when required by law, to protect rights and safety, or in connection with a merger, acquisition, financing, or sale of all or part of our business.</p></> },
  { id: "cookies", title: "Cookies and analytics", content: <p>Our website may use cookies and similar technologies to remember preferences, understand site usage, improve performance, and measure campaigns. You can control cookies through your browser settings, although disabling some cookies may affect site functionality.</p> },
  { id: "retention-security", title: "Data retention and security", content: <><p>We retain information only as long as reasonably necessary for the purposes described in this policy, including legal, accounting, security, and dispute-resolution requirements.</p><p>We use reasonable administrative, technical, and organizational safeguards to protect information. No online service is completely secure, so we cannot guarantee absolute security.</p></> },
  { id: "your-rights", title: "Your rights and choices", content: <p>Subject to applicable law, you may request access to, correction of, deletion of, or restriction on your personal information. You may also object to certain processing, request portability, or withdraw consent. We may need to verify your identity before completing a request.</p> },
  { id: "children", title: "Children’s privacy", content: <p>SolarFlow is intended for businesses and is not directed to children under 18. We do not knowingly collect personal information from children. If you believe a child has provided information to us, please contact us so we can take appropriate action.</p> },
  { id: "updates-contact", title: "Updates and contact", content: <><p>We may update this policy as our services or legal obligations change. We will post the revised version here and update the date above. Material changes may also be communicated through the service or by email.</p><p>For privacy questions or requests, contact InfotechBrains through the contact options on our website or WhatsApp us at +91 84594 18970.</p></> },
];

export default function PrivacyPolicyPage() {
  return <LegalPage eyebrow="LEGAL · PRIVACY" title="Privacy Policy" updated="August 13, 2026" intro="Your trust matters. This policy explains what information InfotechBrains collects through SolarFlow, why we use it, and the choices available to you." sections={sections} />;
}
