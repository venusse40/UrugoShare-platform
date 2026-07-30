import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing or using UrugoShare you agree to be bound by these Terms of Service and all applicable laws and regulations of Rwanda. If you do not agree with any of these terms, you are prohibited from using the platform. These terms apply to all users including students, landlords, and visitors.`,
  },
  {
    title: "2. Platform Description",
    body: `UrugoShare is a peer-to-peer student housing platform that connects verified university students with verified landlords in Rwanda. We facilitate roommate matching, property listings, in-app communication, and cost-splitting tools. UrugoShare is not a real estate agent and does not own, manage, or control any listed properties.`,
  },
  {
    title: "3. User Eligibility and Verification",
    body: `Student accounts: You must be enrolled at a recognised university in Rwanda. Verification requires a university email address or a valid student ID card. False verification information will result in immediate account suspension.

Landlord accounts: You must be the legal owner or authorised manager of any property you list. Verification requires a valid National ID (NID) and a Unique Parcel Identifier (UPI) confirming property ownership through Rwanda's official land registry.`,
  },
  {
    title: "4. Prohibited Uses",
    body: `You may not use UrugoShare to: post fraudulent, misleading, or inaccurate listings; collect money outside the platform for properties that are not yours; harass, threaten, or discriminate against other users; create multiple accounts to circumvent verification; scrape or copy platform data; or engage in any activity that violates Rwandan law.

Violations may result in immediate account termination and reporting to relevant authorities.`,
  },
  {
    title: "5. Listings and Accuracy",
    body: `Landlords are solely responsible for the accuracy of their listings including pricing, availability, amenities, and photos. UrugoShare reserves the right to remove any listing that violates our policies or misrepresents the property. We verify landlord identity and property ownership but we do not physically inspect properties.`,
  },
  {
    title: "6. Fees and Payments",
    body: `Basic access to UrugoShare is free. Premium features are available through paid subscription plans as outlined on our Pricing page. Transaction fees may apply to confirmed rental agreements as described in your plan. Subscription fees are non-refundable unless required by Rwandan consumer protection law.`,
  },
  {
    title: "7. User Content",
    body: `By posting content on UrugoShare — including listings, reviews, messages, and profile information — you grant us a non-exclusive, royalty-free licence to use, display, and distribute that content for the purpose of operating the platform. You retain ownership of your content. You are solely responsible for ensuring your content does not infringe third-party rights.`,
  },
  {
    title: "8. Reviews and Ratings",
    body: `Reviews must be honest, accurate, and based on genuine experience. Fake reviews — whether positive or negative — are prohibited and may result in account suspension. UrugoShare reserves the right to remove any review that violates these terms or applicable law.`,
  },
  {
    title: "9. Disclaimer of Warranties",
    body: `UrugoShare is provided "as is" without warranties of any kind, express or implied. We do not guarantee the accuracy of listings, the behaviour of other users, or the availability of the platform at all times. Use of the platform is at your own risk.`,
  },
  {
    title: "10. Limitation of Liability",
    body: `To the maximum extent permitted by Rwandan law, UrugoShare shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform including disputes between students and landlords, financial losses, or property damage.`,
  },
  {
    title: "11. Governing Law",
    body: `These Terms of Service are governed by the laws of the Republic of Rwanda. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of Rwanda.`,
  },
  {
    title: "12. Changes to Terms",
    body: `We may update these Terms at any time. Significant changes will be communicated via email or a prominent notice on the platform. Continued use after changes constitutes acceptance of the updated Terms.`,
  },
  {
    title: "13. Contact",
    body: `For questions about these Terms, contact us at legal@urugoshare.rw or: UrugoShare, KG 123 Ave, Kacyiru, Kigali, Rwanda.`,
  },
];

export default function TermsPage() {
  return (
    <main>
      <Navbar />

      <div className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-16">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Terms of Service</h1>
          <p className="text-white/70">Last updated: November 2024</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-14 space-y-10">
        <p className="text-urugo-ink/70 dark:text-white/70 leading-relaxed text-lg">
          Please read these Terms of Service carefully before using UrugoShare. These terms form a binding agreement between you and UrugoShare regarding your use of the platform.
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
