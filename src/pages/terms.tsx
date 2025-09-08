import { ReactElement } from "react";

import Layout from "@/layout/layout";

import { NextPageWithLayout } from "./_app";

const Terms: NextPageWithLayout = () => {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold text-gray-900">
        Terms of Service
      </h1>

      <div className="prose prose-gray max-w-none">
        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Acceptance of Terms
          </h2>
          <p className="mb-4 text-gray-700">
            By using our Facebook app for automated content posting, you accept
            and agree to be bound by these Terms of Service. If you do not agree
            with these terms, please do not use our application.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Service Description
          </h2>
          <p className="mb-4 text-gray-700">
            Our Facebook app provides automated content posting services for
            Facebook pages. The service allows page administrators to schedule
            and publish content to their Facebook pages more efficiently.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            User Responsibilities
          </h2>
          <p className="mb-4 text-gray-700">
            When using our service, you agree to:
          </p>
          <ul className="mb-4 list-disc pl-6 text-gray-700">
            <li>Only post content that you own or have permission to share</li>
            <li>
              Comply with Facebook&apos;s Terms of Service and Community Guidelines
            </li>
            <li>Not use the service for spam, harmful, or illegal content</li>
            <li>
              Maintain the security of your Facebook account and page access
            </li>
            <li>Be responsible for all content posted through our app</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Service Limitations
          </h2>
          <p className="mb-4 text-gray-700">
            Our service is subject to Facebook&apos;s API limitations and policies.
            We cannot guarantee uninterrupted service due to factors beyond our
            control, including Facebook platform changes or rate limiting.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Content Ownership
          </h2>
          <p className="mb-4 text-gray-700">
            You retain full ownership of all content you provide for posting. We
            do not claim any rights to your content and only use it as
            instructed for posting to your Facebook pages.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Termination
          </h2>
          <p className="mb-4 text-gray-700">
            You may terminate your use of our service at any time by revoking
            app permissions in your Facebook settings. We reserve the right to
            terminate service for users who violate these terms or engage in
            harmful activities.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Disclaimer and Limitation of Liability
          </h2>
          <p className="mb-4 text-gray-700">
            Our service is provided &quot;as is&quot; without warranties. We are not
            liable for any damages resulting from the use of our service,
            including but not limited to content posting errors, account issues,
            or Facebook policy violations.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Changes to Terms
          </h2>
          <p className="mb-4 text-gray-700">
            We reserve the right to modify these Terms of Service at any time.
            Continued use of the service after changes constitutes acceptance of
            the new terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Contact Information
          </h2>
          <p className="mb-4 text-gray-700">
            If you have any questions about these Terms of Service or our
            Facebook app, please contact us through your preferred communication
            method.
          </p>
        </section>
      </div>
    </div>
  );
};

Terms.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Terms;
