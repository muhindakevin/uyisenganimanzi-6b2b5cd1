# Architecture rules
- Keep the browser-tab icon as a padded square derived from the website logo in public/favicon.png and reference it in the root head so all pages share the brand icon.
- The shared header loads program menu entries from the existing public programs endpoint so navigation follows admin-managed content.
- News URLs use a shared title-and-ID slug helper; numeric legacy URLs redirect to the canonical slug so existing shares stay valid.
- News details load through a public server function with a non-persistent publishable database client using server runtime configuration (never browser VITE configuration) and TanStack Query, so published articles render in initial HTML without privileged access or a preview proxy dependency.- No global bearer-token function middleware in src/start.ts: admin auth is the app's own session, and a browser database client there breaks client-side server-function calls on the published site.

- Homepage and program listing reuse ProgramCard so program previews remain consistent and use admin-managed content.
- Homepage Who We Are uses the saved About story and photos: the main story photo fills the large circle, and the admin-selected secondary photo fills the small circle, falling back to an existing news cover only while no secondary photo is set; never substitute reference-site content.
- Use the shared program-heading style for homepage and program-listing titles so their reference typography and underline stay consistent.
- The partner section uses the shared program-heading and a non-scrolling responsive logo grid, preserving the existing partner list so the reference design does not substitute other organizations.
- Load the shared website font in the root head and define its families in global theme tokens so every page uses the same typography.
- Team photo URLs include the saved updated_at revision; team lists bypass caching and the visible team page refreshes staff and board every five seconds so edits replace stale content without recreating records.
- News story body photos use the shared parser and serializer in src/lib/story-body.ts; the visual admin editor and public story renderer must both use them so uploaded photos never appear as raw markup.
- Site search is a /search page with the query in the URL; it filters the existing public list endpoints with the shared matcher in src/lib/search.ts, so no extra privileged read path is needed.
- Impact numbers live in the site content key `impactItems` (program id, number, description) and are grouped per program by src/lib/impact.ts, so the admin form and the /programs/impact page share one rule; /about/impact permanently redirects there.
- Top page photos live in the site content key `pageBanners` (about, programs, testimonials, clinic) and render through the shared PageBanner under an overlay header, so every menu page gets the same admin-managed banner.
