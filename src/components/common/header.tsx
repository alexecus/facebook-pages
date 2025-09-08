import Link from "next/link";

export default function Header() {
  return (
    <header className="mx-4 mt-6 flex h-12 items-center justify-between rounded-sm bg-white px-4 text-sm shadow lg:mx-12 lg:px-8">
      <nav className="flex space-x-6">
        <Link
          href="/privacy"
          className="text-gray-600 transition-colors hover:text-gray-900"
        >
          Privacy Policy
        </Link>
        <Link
          href="/terms"
          className="text-gray-600 transition-colors hover:text-gray-900"
        >
          Terms of Service
        </Link>
      </nav>
    </header>
  );
}
