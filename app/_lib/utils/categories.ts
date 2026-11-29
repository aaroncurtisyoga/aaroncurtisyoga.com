/**
 * An event's category names as one label, e.g. "Meditation, Sound Bath".
 * Events carry a list of categories; the reads sort them by name, so the
 * label is stable from page to page.
 */
export function categoryNames(
  categories: { name: string }[] | null | undefined,
  separator = ", ",
): string {
  return (categories ?? []).map((category) => category.name).join(separator);
}
