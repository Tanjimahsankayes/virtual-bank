import Link from "next/link";
import { FiShield } from "react-icons/fi";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#F5F8FF] px-6 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <FiShield size={26} />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-[#102344]">Access denied</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          You do not have permission to access this workspace.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
        >
          Return to home
        </Link>
      </section>
    </main>
  );
}
