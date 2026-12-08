// "Open Roles" table. Add a job to ROLES and it appears here, e.g.
// { title: "Video Editor", location: "Remote", category: "Editing", href: "mailto:business@beyondsky.media?subject=Video%20Editor" }
const APPLY = "mailto:business@beyondsky.media?subject=";
const ROLES = [
  { title: "Video Editor", location: "Remote", category: "Post-production", href: `${APPLY}${encodeURIComponent("Application: Video Editor")}` },
  { title: "Script Writer", location: "Remote", category: "Writing", href: `${APPLY}${encodeURIComponent("Application: Script Writer")}` },
];

export default function OpenRoles() {
  return (
    <section className="jr" id="open-roles" aria-labelledby="jr-title">
      <div className="jr__inner">
        <h2 className="jr__title" id="jr-title">Open Roles</h2>
        <div className="jr__table" role="table" aria-label="Open roles">
          <div className="jr__row jr__row--head" role="row">
            <span role="columnheader">Position</span>
            <span role="columnheader">Location</span>
            <span role="columnheader">Category</span>
          </div>
          {ROLES.length === 0 ? (
            <div className="jr__row jr__row--empty" role="row">
              <span role="cell">There are currently no jobs available.</span>
            </div>
          ) : (
            ROLES.map((r) => (
              <a key={r.title} className="jr__row jr__row--job" href={r.href} role="row">
                <span role="cell">{r.title}</span>
                <span role="cell">{r.location}</span>
                <span role="cell" className="jr__cat">
                  {r.category}
                  <span className="jr__apply" aria-hidden="true">Apply ↗</span>
                </span>
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
