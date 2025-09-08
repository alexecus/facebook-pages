import { ReactElement } from "react";

import Layout from "@/layout/layout";

import { NextPageWithLayout } from "./_app";

const Privacy: NextPageWithLayout = () => {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold text-gray-900">Privacy Policy</h1>

      <div className="prose prose-gray max-w-none">
        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            About Our Facebook App
          </h2>
          <p className="mb-4 text-gray-700">
            This Facebook app is designed to help automate content posting to
            Facebook pages. The app allows page administrators to schedule and
            publish content more efficiently.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Information We Collect
          </h2>
          <p className="mb-4 text-gray-700">
            When you use our Facebook app, we may collect the following
            information:
          </p>
          <ul className="mb-4 list-disc pl-6 text-gray-700">
            <li>
              Your Facebook page access tokens (to post content on your behalf)
            </li>
            <li>Page information such as page name and ID</li>
            <li>Content you provide for posting (text, images, links)</li>
            <li>Basic usage analytics to improve our service</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            How We Use Your Information
          </h2>
          <p className="mb-4 text-gray-700">
            We use the collected information solely to:
          </p>
          <ul className="mb-4 list-disc pl-6 text-gray-700">
            <li>Post content to your Facebook pages as instructed</li>
            <li>Provide and maintain our automation service</li>
            <li>Improve the functionality and reliability of our app</li>
            <li>Provide technical support when needed</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Data Storage and Security
          </h2>
          <p className="mb-4 text-gray-700">
            We implement industry-standard security measures to protect your
            data. Access tokens are stored securely and used only for the
            intended posting functionality. We do not store your personal
            Facebook data beyond what&apos;s necessary for the service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Information Sharing
          </h2>
          <p className="mb-4 text-gray-700">
            We do not sell, trade, rent, or share your personal information or
            page data with third parties. Your data is used exclusively for
            providing the automated posting service you&apos;ve requested.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Your Rights and Control
          </h2>
          <p className="mb-4 text-gray-700">
            You can revoke access to our app at any time through your Facebook
            app settings. You maintain full control over your Facebook page and
            can delete any posts made by our app directly through Facebook.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-800">
            Contact Us
          </h2>
          <p className="mb-4 text-gray-700">
            If you have any questions about this Privacy Policy or our Facebook
            app, please contact us at your preferred contact method.
          </p>
        </section>
      </div>
    </div>
  );
};

Privacy.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Privacy;
