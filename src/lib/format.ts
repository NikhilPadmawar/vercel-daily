export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" })
    .format(new Date(iso));
}
export const prettyCategory = (slug: string) => slug.replace("-", " ");