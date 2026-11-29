/** A successful empty taxonomy list is authoritative; missing/malformed data is not. */
export const reconcileTaxonomySelection = <T extends { taxonomy?: string }>(
  taxonomies: unknown,
  choiceItems: T[],
  dispTaxonomies: string[],
): { choiceItems: T[]; dispTaxonomies: string[] } | null => {
  if (
    !Array.isArray(taxonomies) ||
    !taxonomies.every(
      (item) => item && typeof item.slug === "string" && item.slug.length > 0,
    )
  ) {
    return null;
  }
  const allowed = new Set(taxonomies.map((item) => item.slug));
  return {
    // Do not validate term IDs against the first page of terms returned by REST.
    choiceItems: choiceItems.filter((item) => allowed.has(item.taxonomy)),
    dispTaxonomies: dispTaxonomies.filter((slug) => allowed.has(slug)),
  };
};
