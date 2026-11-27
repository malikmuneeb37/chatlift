import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: September 10, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Our Privacy Commitment</h2>
          <p className="mt-2">
            ChatLift is built on a simple principle: <strong>your AI conversations are yours and yours alone.</strong> We collect nothing, store nothing, and see nothing. Privacy is the core of the product, not an afterthought.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Data Collection</h2>
          <p className="mt-2">ChatLift collects no personal data. Specifically:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><strong>No conversation uploads:</strong> Chat text is processed entirely in your browser. It never leaves your device.</li>
            <li><strong>No accounts:</strong> No registration, no email, nothing to sign up for.</li>
            <li><strong>No cookies:</strong> We do not use cookies, tracking pixels, or fingerprinting.</li>
            <li><strong>No analytics tracking:</strong> We do not track pages, clicks, or behaviour.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">How Processing Works</h2>
          <p className="mt-2">
            When you paste a conversation, it is parsed by JavaScript running locally on your device. Summaries, extracts, and files are generated in your browser. Nothing is transmitted to any server.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Third-Party Services</h2>
          <p className="mt-2">
            ChatLift uses no advertising networks, no analytics providers, and no data brokers. The website is hosted on a global edge network which may process technical request data (such as IP addresses) solely to deliver the website and protect it from attacks. This data is never used beyond basic systems operation.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Data Deletion</h2>
          <p className="mt-2">
            There is nothing to delete — reloading or closing the page removes everything instantly. Your clipboard and downloaded files are under your full control.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">GDPR & CCPA Compliance</h2>
          <p className="mt-2">
            Because ChatLift collects no personal data and uses no cookies or tracking, it is compliant with the GDPR and CCPA by design.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Security</h2>
          <p className="mt-2">
            ChatLift is served over HTTPS with automatic DDoS mitigation, rate limiting, and bot protection on the hosting edge, plus strict security headers including Content-Security-Policy, HSTS, X-Frame-Options, and Permissions-Policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Changes to This Policy</h2>
          <p className="mt-2">
            If this policy ever changes (we intend never to start collecting data), we will update this page.
          </p>
        </section>
      </div>
    </div>
  );
}