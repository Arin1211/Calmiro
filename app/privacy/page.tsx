import type { Metadata } from "next";
import Link from "next/link";

// DRAFT: review every statement against how you actually work before publishing.
// This is a starting point, not legal advice. India's DPDP Act, 2023 applies to personal data you collect.

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Calmiro collects, uses and protects your information.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy Policy | Calmiro" },
};

const UPDATED = "26 November 2026";

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-ink-700 leading-relaxed">
      <h1 className="font-serif text-4xl text-ink-900 mb-2">Privacy Policy</h1>
      <p className="text-sm text-ink-400 mb-10">Last updated: {UPDATED}</p>

      <section className="space-y-4 mb-10">
        <h2 className="font-serif text-2xl text-ink-900">Who we are</h2>
        <p>
          Calmiro (calmiro.in) is an online therapy practice run by Bhumika MU. For any privacy question, email{" "}
          <a className="underline" href="mailto:calmiroin@gmail.com">calmiroin@gmail.com</a>.
        </p>
      </section>

      <section className="space-y-4 mb-10">
        <h2 className="font-serif text-2xl text-ink-900">What we collect</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Booking form:</strong> the details you enter, such as your name, contact details and preferred times.</li>
          <li><strong>Messages:</strong> anything you send over WhatsApp or email.</li>
          <li><strong>Website usage:</strong> anonymous performance data (page load speed) collected by our hosting provider. We do not use advertising trackers.</li>
        </ul>
        <p>You can enquire anonymously. You don&apos;t need to share personal details to ask a question.</p>
      </section>

      <section className="space-y-4 mb-10">
        <h2 className="font-serif text-2xl text-ink-900">Session confidentiality</h2>
        <p>
          What you share in sessions stays private. It is never sold or shared with third parties. The only exceptions are
          the narrow situations where the law or professional ethics require disclosure, such as a serious risk of harm
          to you or someone else. Where possible, this would be discussed with you first.
        </p>
      </section>

      <section className="space-y-4 mb-10">
        <h2 className="font-serif text-2xl text-ink-900">Services we use</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Jotform</strong> for the booking form</li>
          <li><strong>WhatsApp</strong> and <strong>Gmail</strong> for messages and confirmations</li>
          <li><strong>Vercel</strong> to host this website</li>
          {/* TODO: add your video-call platform (e.g. Google Meet / Zoom) */}
        </ul>
        <p>Each of these handles data under its own privacy policy.</p>
      </section>

      <section className="space-y-4 mb-10">
        <h2 className="font-serif text-2xl text-ink-900">How long we keep it & your rights</h2>
        <p>
          {/* TODO: state your actual retention period for booking details and session notes. */}
          We keep your information only as long as needed to provide care and meet professional obligations. You can ask
          to see, correct or delete your personal data, or withdraw consent, by emailing us.
        </p>
      </section>

      <p className="text-sm">
        <Link className="underline" href="/">← Back to Calmiro</Link>
      </p>
    </main>
  );
}
