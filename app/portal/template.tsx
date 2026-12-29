/** Remounts on every portal navigation, so each page slides in (see .pagefx in portal.css). */
export default function PortalTemplate({ children }: { children: React.ReactNode }) {
  return <div className="pagefx">{children}</div>;
}
