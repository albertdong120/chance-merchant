/** Shown the moment a portal tab is clicked, while the server renders the page. */
export default function PortalLoading() {
  return (
    <section className="skel" aria-busy="true" aria-label="Loading">
      <div className="skel-head">
        <i style={{ width: "34%" }} />
      </div>
      <div className="skel-body">
        <i />
        <i style={{ width: "85%" }} />
        <i style={{ width: "60%" }} />
        <i style={{ width: "72%" }} />
      </div>
    </section>
  );
}
