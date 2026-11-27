import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Terms of Service</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: September 10, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Acceptance of Terms</h2>
          <p className="mt-2">
            By using ChatLift, you agree to these Terms of Service. If you do not agree, please do not use the service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Description of Service</h2>
          <p className="mt-2">
            ChatLift provides a free, browser-based tool for summarizing, exporting, and continuing AI assistant conversations. All processing occurs locally in your browser.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Acceptable Use</h2>
          <p className="mt-2">You agree not to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Use the service for any unlawful purpose</li>
            <li>Attempt to overload, disrupt, or abuse the service</li>
            <li>Reverse engineer or attempt to extract the source code of the service</li>
            <li>Use automated tools to scrape, crawl, or harvest the service</li>
            <li>Claim that automatically generated summaries are original AI-generated content from any platform</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Intellectual Property</h2>
          <p className="mt-2">
            The ChatLift name, branding, logo, and website design are the property of Muneeb. You may not reproduce, duplicate, copy, sell, resell, or exploit any portion of the service without prior written permission.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Disclaimer of Warranties</h2>
          <p className="mt-2">
            The service is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind. We do not warrant that the service will be uninterrupted, error-free, or free of harmful components.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Limitation of Liability</h2>
          <p className="mt-2">
            In no event shall ChatLift, its owner, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the service. Because the service is free, our total liability is limited to the maximum extent permitted by law.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Changes to the Service</h2>
          <p className="mt-2">
            We reserve the right to modify, suspend, or discontinue any part of the service at any time without notice.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Governing Law</h2>
          <p className="mt-2">
            These terms shall be governed by and construed in accordance with the laws of the Islamic Republic of Pakistan, without regard to its conflict of law provisions.
          </p>
        </section>
      </div>
    </div>
  );
}