/** A successful empty taxonomy list is authoritative; missing/malformed data is not. */
export declare const reconcileTaxonomySelection: <T extends {
    taxonomy?: string;
}>(taxonomies: unknown, choiceItems: T[], dispTaxonomies: string[]) => {
    choiceItems: T[];
    dispTaxonomies: string[];
} | null;
