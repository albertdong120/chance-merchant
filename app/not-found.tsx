import type { Metadata } from "next";
import Link from "next/link";
import "./portal/portal.css";

export const metadata: Metadata = { title: "Page not found · Chance Merchant" };

export default function NotFound() {
  return (
    <div className="portal lost">
      <main className="wrap">
        <div className="stamp decision-reject">404</div>
        <p className="hero-headline">This page didn&apos;t get in.</p>
        <Link href="/portal" className="btn">
          Back to your application
        </Link>
      </main>
    </div>
  );
}
