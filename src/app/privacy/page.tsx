import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "1. Information We Collect",
    body: `We collect information you provide directly to us when you create an account, complete verification, post a listing, or communicate through the platform. This includes: name, email address, university affiliation, student ID, National ID (for landlords), Unique Parcel Identifier (for properties), profile photos, and any messages sent via the platform.

We also collect usage data automatically, including IP address, browser type, pages visited, and device identifiers to improve platform security and performance.`,
  },
  {
    title: "2. How We Use Your Information",
    body: `We use the information we collect to: verify student and landlord identities, match students with compatible roommates, display property listings, facilitate in-app communication, process payments and subscriptions, send notifications and service updates, improve platform features, and comply with legal obligations in Rwanda.

We do not sell your personal information to third parties.`,
  },
  {
    title: "3. Identity Verification",
    body: `Student verification uses university email addresses or uploaded student ID cards. Landlord verification uses National ID (NID) documents and Unique Parcel Identifiers (UPI). Verification documents are encrypted at rest, reviewed only by authorised UrugoShare staff, and deleted after verification is complete unless retention is required by law.`,
  },
  {
    title: "4. Information Sharing",
    body: `We share information with other users only as necessary to facilitate the services you request — for example, showing your profile to potential roommate matches or displaying your listing to students searching for housing. We do not share your full National ID, UPI documents, or contact details without your explicit consent.

We may share information with service providers who assist us in operating the platform, subject to confidentiality agreements.`,
  },
  {
    title: "5. Data Security",
    body: `We implement industry-standard security measures including TLS encryption in transit, AES-256 encryption at rest for sensitive documents, access controls, and regular security audits. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: "6. Data Retention",
    body: `We retain your account data for as long as your account is active. You may request deletion of your account and associated data at any time by contacting uwonkundanellyblande@gmail.com. Certain information may be retained for legal compliance purposes as required by Rwandan law.`,
  },
  {
    title: "7. Your Rights",
    body: `Under applicable Rwandan data protection law, you have the right to: access the personal data we hold about you, request correction of inaccurate data, request deletion of your data, object to certain processing activities, and withdraw consent where processing is based on consent. To exercise these rights, contact us at privacy@urugoshare.rw.`,
  },
  {
    title: "8. Cookies",
    body: `We use essential cookies to keep you signed in and remember your preferences. We use analytics cookies to understand how users interact with the platform. You can disable non-essential cookies in your browser settings, though this may affect some platform functionality.`,
  },
  {
    title: "9. Changes to This Policy",
    body: `We may update this Privacy Policy from time to time. We will notify you of significant changes via email or a prominent notice on the platform. Continued use of UrugoShare after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: "10. Contact Us",
    body: `If you have questions about this Privacy Policy or our data practices, contact our Data Protection Officer at privacy@urugoshare.rw or write to: UrugoShare, KG 123 Ave, Kacyiru, Kigali, Rwanda.`,
  },
];

export default function PrivacyPage() {
  return (
    <main>
      <Navbar />

      <div className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-16">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Privacy Policy</h1>
          <p className="text-white/70">Last updated: November 2024</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-14 space-y-10">
        <p className="text-urugo-ink/70 dark:text-white/70 leading-relaxed text-lg">
          UrugoShare (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting the privacy of every student and landlord on our platform. This Privacy Policy explains how we collect, use, and safeguard your information.
        </p>

        {sections.map(({ title, body }) => (
          <section key={title}>
            <h2 className="text-xl font-bold text-urugo-ink dark:text-white mb-3">{title}</h2>
            <div className="space-y-3">
              {body.split("\n\n").map((para, i) => (
                <p key={i} className="text-urugo-ink/70 dark:text-white/70 leading-relaxed text-sm">{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Footer />
    </main>
  );
}
