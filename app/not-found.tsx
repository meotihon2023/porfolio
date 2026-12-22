import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="lit flex min-h-svh flex-col justify-end pb-16 text-white">
      <div className="wrap">
        <h1 className="h2">This road is closed.</h1>
        <p className="mt-5 text-xl">There is no page at this address.</p>
        <Link href="/" className="btn-line mt-8">Go to the portfolio</Link>
        <div className="hatch mt-16" aria-hidden="true" />
      </div>
    </main>
  );
}
