import Link from "next/link";
import { readerProviders } from "@/lib/llm/providers";
import PortalRail from "./PortalRail";
import "./portal.css";

// everything here is read from files on this computer at the moment it is asked for
export const dynamic = "force-dynamic";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="portal">
      <PortalRail />
      <main className="wrap">
        <header className="top">
          <span className="wordmark">
            Chance<em>Merchant</em>
          </span>
        </header>
        {!readerProviders().length && (
          <div className="warn">
            <strong>No API key yet.</strong> You can fill in your application now. To have it read, <Link href="/portal/settings">add a key in Settings</Link>.
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
