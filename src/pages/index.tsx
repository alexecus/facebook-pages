import Link from "next/link";
import { ReactElement } from "react";

import Layout from "@/layout/layout";

import { NextPageWithLayout } from "./_app";

const Home: NextPageWithLayout = () => {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="flex flex-col gap-6 text-center">
        <div className="text-4xl font-light tracking-tighter text-gray-800">
          Facebook Documentation
        </div>

        <div className="max-w-2xl text-gray-600">
          Access our privacy policy and terms of service using the navigation
          above.
        </div>

        <div className="flex justify-center gap-4">
          <Link
            href="/privacy"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="rounded-lg border border-gray-300 px-6 py-3 text-gray-700 transition-colors hover:bg-gray-50"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
};

Home.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Home;
