import {clinics} from "./clinics";

// Editorial modification date of this SEO revision, not the build timestamp.
// Update a record when its public content/metadata changes. New content types
// should append records from their own data source rather than manual URLs.
const seoRevision = "2026-09-18";
export const indexableRoutes = [
  {path: "", lastModified: seoRevision},
  {path: "/patients", lastModified: seoRevision},
  {path: "/network", lastModified: "2026-12-01"},
  {path: "/datenschutz", lastModified: "2026-10-07"},
  ...clinics.filter((clinic) => clinic.profileAvailable).map((clinic) => ({
    path: `/network/${clinic.slug}`, lastModified: clinic.slug === "alina-khmelyova-zuerich" ? "2026-12-07" : clinic.slug === "ronja-loeber-handwerker-kassel" ? "2026-12-04" : clinic.slug === "youn-ju-lee-kassel" ? "2026-11-30" : clinic.slug === "claudia-schmook-bad-soden" ? "2026-11-26" : clinic.slug === "hopmann-maak-lemfoerde" ? "2026-10-30" : clinic.slug === "dres-neumeyer-eschlkam" ? "2026-10-21" : seoRevision
  }))
];
