'use strict';

/** A successful empty taxonomy list is authoritative; missing/malformed data is not. */
const reconcileTaxonomySelection = (taxonomies, choiceItems, dispTaxonomies) => {
    if (!Array.isArray(taxonomies) ||
        !taxonomies.every((item) => item && typeof item.slug === "string" && item.slug.length > 0)) {
        return null;
    }
    const allowed = new Set(taxonomies.map((item) => item.slug));
    return {
        // Do not validate term IDs against the first page of terms returned by REST.
        choiceItems: choiceItems.filter((item) => allowed.has(item.taxonomy)),
        dispTaxonomies: dispTaxonomies.filter((slug) => allowed.has(slug)),
    };
};

exports.reconcileTaxonomySelection = reconcileTaxonomySelection;
//# sourceMappingURL=taxonomySelection.js.map
