/**
 * Product Data — Centralised source for all 19 product pages.
 *
 * Source authority (Phase 8A, per DRUGS-SOURCE-CORRECTION-AUDIT.md):
 *
 * 1. The 12 specification sets (praziquantel … triclabendazole) are the
 *    authoritative Siflon Drugs source: the genuine www.siflondrugs.com crawl
 *    (Lineage A, `exisiting website\www.siflondrugs.com`, crawl date
 *    2026-12-05T09:54Z; 12 API spec pages). Appearance, assay, solubility,
 *    packing, standards, shelf-life notes and spec rows for these 12 products
 *    are re-based from that crawl.
 * 2. The 7 additional catalogue slugs (halquinol, enrofloxacin,
 *    niclosamide-piperazine-salt, oxfendazole, toltrazuril, albendazole,
 *    nitroxynil) come from the earlier legacy crawl (Lineage B,
 *    `docs/research/probe/raw/`, 2026-11-27, 19-product state). The current
 *    genuine catalogue lists only the 12 API pages above; these 7 are
 *    PRESERVED, not deleted or hidden, pending business confirmation (B-7).
 * 3. The siflonpharma.com crawl used in Phase 7 is NOT an authority for
 *    Siflon Drugs content (it is a separate Siflon group entity). No Pharma
 *    crawl data was used for these records.
 *
 * Verbatim policy: formula / CAS / chemical name / spec values are stored
 * verbatim; typos from the source are preserved intentionally and never
 * auto-corrected, except where the owner has explicitly approved a
 * correction (recorded below and in the Phase 8C report).
 *
 * Phase 8C owner-approved decisions (2026-12-05, PHASE-8B register):
 * - F-1 APPROVED: Unicode subscript notation is the canonical internal
 *   format for molecular formulas (lossless normalization of the source
 *   HTML `<sub>` markup). All formulas in this file are consistent
 *   Unicode subscripts.
 * - F-4 APPROVED (praziquantel only): the stored value was a data-entry
 *   error ("C₁9H₂4N₂O₂" — mixed subscript/plain). Corrected to
 *   "C₁₉H₂₄N₂O₂", verified against the authoritative source
 *   (praziquantel.html: C<sub>19</sub> H<sub>24</sub> N<sub>2</sub> O<sub>2</sub>).
 * - F-2 APPROVED (closantel-amino-compound only): chemical name restored to
 *   the exact source wording "2, 4 Dichloro" (space after the comma, per
 *   closantel-amino-compound.html:169).
 *
 * Deferred (NOT changed, gated pending separate owner input):
 * - F-3: shelf-life wording ("5 years normal" / "5 years ambient" kept);
 *   each affected product to be verified independently before any change.
 * - B-7: the 7 legacy-only slugs remain preserved, unchanged.
 *
 * See docs/research/CONTENT-EVIDENCE-REGISTER.md,
 * docs/research/LEGACY-PRODUCT-PAGE-INVESTIGATION.md and
 * docs/implementation/DRUGS-SOURCE-CORRECTION-AUDIT.md for evidence
 * references.
 */

export interface SpecRow {
  key: string;
  value: string | null;
}

export interface Product {
  slug: string;
  name: string;
  /** Matches one of PRODUCT_CATEGORY_KEYS */
  categoryKey: string;
  casNumber: string;
  /** Null if not present on legacy page (e.g. Triclabendazole) */
  chemicalName: string | null;
  molecularFormula: string;
  /** null = not captured (P1 pending) */
  molecularWeight: string | null;
  appearance: string | null;
  solubility: string | null;
  assay: string | null;
  shelfLife: string | null;
  packing: string | null;
  standard: string | null;
  description: string | null;
  /** Legacy layout variant used for reference only; not exposed publicly */
  legacyLayout: 'modern' | 'legacy';
  specRows: SpecRow[];
  /** Set true if the observed category may differ from pharmacological class */
  categoryFlagged?: boolean;
  /** Additional notes about data quality */
  notes?: string;
}

export const PRODUCT_CATEGORIES = {
  anthelmintics: {
    name: 'Anthelmintics',
    cssClass: 'anthelmintic',
  },
  antiprotozoals: {
    name: 'Antiprotozoals',
    cssClass: 'antiprotozoal',
  },
  ectoparasiticides: {
    name: 'Ectoparasiticides',
    cssClass: 'ectoparasiticide',
  },
  antibiotics: {
    name: 'Antibiotics',
    cssClass: 'antibiotic',
  },
  other: {
    name: 'Other',
    cssClass: 'other',
  },
} as const;

export type ProductCategoryKey = keyof typeof PRODUCT_CATEGORIES;

/** All 19 products ordered as they appeared on the legacy dropdown */
export const PRODUCTS: Product[] = [
  {
    slug: 'halquinol',
    name: 'Halquinol',
    categoryKey: 'other',
    casNumber: '8067-69-4',
    chemicalName: 'Mixture of 5,7-Dichloro-8-quinolinol / 5-Chloro-8-quinolinol / 7-Chloro-8-quinolinol',
    molecularFormula: 'C₉H₅ClNOR',
    molecularWeight: null,
    appearance: null,
    solubility: null,
    assay: null,
    shelfLife: '5 years ambient',
    packing: '25/50 Kg',
    standard: null,
    description: 'Feed supplement & Antimicrobial (Growth Promoter)',
    legacyLayout: 'modern',
    specRows: [],
    notes:
      'Legacy-only slug (Lineage B, 2026-11-27 crawl). Not in the current genuine 12-product API catalogue; preserved pending business confirmation (B-7). No authoritative spec data available — no specifications invented.',
  },
  {
    slug: 'enrofloxacin',
    name: 'Enrofloxacin',
    categoryKey: 'antibiotics',
    casNumber: '93106-60-6',
    chemicalName: null,
    molecularFormula: 'C₁₉H₂₂FN₃O₃',
    molecularWeight: null,
    appearance: null,
    solubility: null,
    assay: null,
    shelfLife: '5 years ambient',
    packing: '25/50 Kg',
    standard: null,
    description: null,
    legacyLayout: 'modern',
    specRows: [],
    categoryFlagged: true,
    notes:
      'Legacy page lists category as "Anthelmintic"; this entry uses "Antibiotics" based on pharmacological class (fluoroquinolone). Confirm with QA. Legacy-only slug (Lineage B, 2026-11-27 crawl), not in the current genuine 12-product API catalogue; preserved pending business confirmation (B-7).',
  },
  {
    slug: 'niclosamide-piperazine-salt',
    name: 'Niclosamide Piperazine Salt',
    categoryKey: 'anthelmintics',
    casNumber: '34892-17-6',
    chemicalName:
      'Piperazine, compd. with 5-chloro-N-(2-chloro-4-nitrophenyl)-2-hydroxybenzamide',
    molecularFormula: 'C₁₇H₁₈Cl₂N₄O₄',
    molecularWeight: null,
    appearance: null,
    solubility: null,
    assay: null,
    shelfLife: '5 years ambient',
    packing: '25/50 Kg',
    standard: null,
    description: null,
    legacyLayout: 'modern',
    specRows: [],
    notes:
      'Legacy-only slug (Lineage B, 2026-11-27 crawl). Not in the current genuine 12-product API catalogue; preserved pending business confirmation (B-7). No authoritative spec data available — no specifications invented.',
  },
  {
    slug: 'oxfendazole',
    name: 'Oxfendazole',
    categoryKey: 'anthelmintics',
    casNumber: '53716-50-0',
    chemicalName: 'Methyl N-[6-(benzene sulfinyl)-1H-1,3-benzodiazol-2-yl] carbamate',
    molecularFormula: 'C₁₅H₁₃N₃O₃S',
    molecularWeight: null,
    appearance: null,
    solubility: null,
    assay: null,
    shelfLife: '5 years ambient',
    packing: '25/50 Kg',
    standard: 'IP/BP/USP',
    description: null,
    legacyLayout: 'modern',
    specRows: [],
    notes:
      'Legacy-only slug (Lineage B, 2026-11-27 crawl). Not in the current genuine 12-product API catalogue; preserved pending business confirmation (B-7). No authoritative spec data available — no specifications invented.',
  },
  {
    slug: 'toltrazuril',
    name: 'Toltrazuril',
    categoryKey: 'antiprotozoals',
    casNumber: '69004-03-1',
    chemicalName:
      '1-Methyl-3-[3-methyl-4-[4-[(trifluoromethyl)thio]phenoxy]phenyl]-1,3,5-triazine-2,4,6(1H,3H,5H)-trione',
    molecularFormula: 'C₁₈H₁₄F₃N₃O₄S',
    molecularWeight: null,
    appearance: null,
    solubility: null,
    assay: null,
    shelfLife: '5 years ambient',
    packing: '25/50 Kg',
    standard: 'In-house',
    description: null,
    legacyLayout: 'modern',
    specRows: [],
    notes:
      'Legacy-only slug (Lineage B, 2026-11-27 crawl). Not in the current genuine 12-product API catalogue; preserved pending business confirmation (B-7). No authoritative spec data available — no specifications invented.',
  },
  {
    slug: 'albendazole',
    name: 'Albendazole',
    categoryKey: 'anthelmintics',
    casNumber: '54965-21-8',
    chemicalName: 'Methyl (5-(propylthio)-1H-benzo[d]imidazol-2-yl)carbamate',
    molecularFormula: 'C₁₂H₁₅N₃O₂S',
    molecularWeight: null,
    appearance: null,
    solubility: null,
    assay: null,
    shelfLife: '5 years ambient',
    packing: '25/50 kg',
    standard: 'IP/USP/BP/EP',
    description: null,
    legacyLayout: 'modern',
    specRows: [],
    notes:
      'Legacy-only slug (Lineage B, 2026-11-27 crawl). Not in the current genuine 12-product API catalogue; preserved pending business confirmation (B-7). No authoritative spec data available — no specifications invented.',
  },
  {
    slug: 'nitroxynil',
    name: 'Nitroxynil',
    categoryKey: 'anthelmintics',
    casNumber: '1689-89-0',
    chemicalName: '4-Hydroxy-3-iodo-5-nitrobenzonitrile',
    molecularFormula: 'C₇H₃IN₂O₃',
    molecularWeight: null,
    appearance: null,
    solubility: null,
    assay: null,
    shelfLife: '5 years ambient',
    packing: '25/50 Kg',
    standard: 'BP/IP',
    description: null,
    legacyLayout: 'modern',
    specRows: [],
    notes:
      'Legacy page incorrectly referenced Images/Toltrazuril.png for this product image. Placeholder image is used until a correct asset is provided. Legacy-only slug (Lineage B, 2026-11-27 crawl); not in the current genuine 12-product API catalogue — preserved pending business confirmation (B-7).',
  },
  {
    slug: 'praziquantel',
    name: 'Praziquantel',
    categoryKey: 'anthelmintics',
    casNumber: '55268-74-1',
    chemicalName:
      '2-(cyclohexanecarbonyl)-3,6,7,11b-tetrahydro-1H-pyrazino[2,1-a]isoquinolin-4-one',
    molecularFormula: 'C₁₉H₂₄N₂O₂',
    molecularWeight: null,
    appearance: 'A white crystalline powder',
    solubility: null,
    assay: 'NLT 98.0%',
    shelfLife: null,
    packing: '25/50 kg',
    standard: 'IH',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'A white crystalline powder' },
      { key: 'Identification', value: 'As per IH' },
      { key: 'Moisture content', value: 'NMT0.5%w/w' },
      { key: 'Related Substances', value: 'As per IH' },
      { key: 'Purity by HPLC', value: 'NLT 98.0%' },
    ],
  },
  {
    slug: 'clorsulon',
    name: 'Clorsulon',
    categoryKey: 'anthelmintics',
    casNumber: '60200-06-8',
    chemicalName:
      '4-amino-6-(1,2,2-trichloroethenyl)benzene-1,3-disulfonamide',
    molecularFormula: 'C₈H₈Cl₃N₃O₄S₂',
    molecularWeight: null,
    appearance: 'White Powder',
    solubility: null,
    assay: 'NLT 99%',
    shelfLife: null,
    packing: '25/50 kg',
    standard: 'USP',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'White Powder' },
      { key: 'Identification', value: 'As per USP' },
      { key: 'Residue on ignition', value: 'NMT 0.1%w/w' },
      { key: 'Chromatographic purity by TLC-T.I', value: 'NMT 2.0%' },
      { key: 'Chromatographic purity by HPLC', value: 'NLT 99%' },
    ],
  },
  {
    slug: 'fenbendazole',
    name: 'Fenbendazole',
    categoryKey: 'anthelmintics',
    casNumber: '43210-67-9',
    chemicalName: 'Methyl 5-(phenylthio)-2-benzimidazolecarbamate',
    molecularFormula: 'C₁₅H₁₃N₃O₂S',
    molecularWeight: null,
    appearance: 'White to off white powder',
    solubility: null,
    assay: 'NLT 99%',
    shelfLife: null,
    packing: '25/50 kg',
    standard: 'USP/EP/BP Vet',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'White to off white powder' },
      { key: 'Identification', value: 'As per USP/EP/BP Vet' },
      { key: 'Residue on ignition', value: 'NMT 0.3%' },
      { key: 'Related substances', value: 'As per USP' },
      { key: 'Purity by HPLC', value: 'NLT 99%' },
    ],
  },
  {
    slug: 'butaphosphon',
    name: 'Butaphosphon',
    categoryKey: 'other',
    casNumber: '17316-67-5',
    chemicalName: '[2-(butylamino)propan-2-yl]phosphoric Acid',
    molecularFormula: 'C₇H₁₇NO₂P⁺',
    molecularWeight: null,
    appearance: 'A white crystalline powder',
    solubility: null,
    assay: '98.0 to 102.0%',
    shelfLife: null,
    packing: '10/25 kg',
    standard: null,
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'A white crystalline powder' },
      { key: 'Identification', value: 'Matches with standard spectrum' },
      { key: 'Loss on Drying', value: 'NMT 0.5%' },
      { key: 'Related substances by HPLC', value: 'NLT 99.0%' },
      { key: 'Assay', value: '98.0 to 102.0%' },
    ],
    notes:
      'Standard field was not present on the genuine source page (www.siflondrugs.com crawl, 2026-12-05); stored as null. Spec rows re-based from the same source, verbatim.',
  },
  {
    slug: 'oxyclozanide',
    name: 'Oxyclozanide',
    categoryKey: 'anthelmintics',
    casNumber: '2277-92-1',
    chemicalName:
      '2,3,5-trichloro-N-(3,5-Dichloro-2-hydroxyphenyl)-6-Hydroxybenzamide',
    molecularFormula: 'C₁₃H₆Cl₅NO₃',
    molecularWeight: null,
    appearance: 'A pale cream coloured odourless powder',
    solubility:
      'Water: Slightly Soluble / Accetone: Freely Soluble / Ethanol (96%): Soluble / Chloroform: Slightly Soluble',
    assay: 'NLT 98% - NMT 101% (on dry basis)',
    shelfLife: '5 years normal',
    packing: '25/50 kg',
    standard: 'IP/BP',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'A pale cream coloured odourless powder' },
      { key: 'Solubility', value: 'Water: Slightly Soluble / Accetone: Freely Soluble / Ethanol (96%): Soluble / Chloroform: Slightly Soluble' },
      { key: 'Identification', value: 'As per BP Vet' },
      { key: 'Ionisable Chlorine', value: 'NMT 1.4 ml' },
      { key: 'Related Substances By HPLC', value: 'As Per BP Vet' },
      { key: 'Loss on Drying (Vocc.60c)', value: 'NMT 0.1% W/W' },
      { key: 'Sulphated ash', value: 'NMT 0.2% W/W' },
      { key: 'Assay', value: 'NLT 98% - NMT 101% (on dry basis)' },
    ],
    notes:
      'Genuine source specs contained a typo ("Accetone") which has been preserved verbatim (www.siflondrugs.com crawl, 2026-12-05).',
  },
  {
    slug: 'rafoxanide',
    name: 'Rafoxanide',
    categoryKey: 'anthelmintics',
    casNumber: '37052-78-9',
    chemicalName:
      'N-(3-chloro-4-(4-Chlorophenoxy)phenyl)-2-hydroxy-3,5-diiodobenzamide',
    molecularFormula: 'C₁₉H₁₁Cl₂I₂NO₃',
    molecularWeight: null,
    appearance: 'A greyish white to brown coloured odourless powder',
    solubility:
      'Water: Practically insoluble / Accetone: Soluble in 25 parts / Chloroform: Soluble in 40 parts',
    assay: 'NLT 98% - NMT 101% (on dry basis)',
    shelfLife: '5 years normal',
    packing: '25/50 kg',
    standard: 'IP/BP',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'A greyish white to brown coloured odourless powder' },
      { key: 'Solubility', value: 'Water: Practically insoluble / Accetone: Soluble in 25 parts / Chloroform: Soluble in 40 parts' },
      { key: 'Identification', value: 'As per BP Vet' },
      { key: 'Related Substances By HPLC', value: 'As Per BP Vet' },
      { key: 'Loss on Drying', value: 'NMT 0.5% W/W' },
      { key: 'Sulphated ash', value: 'NMT 0.1% W/W' },
      { key: 'Assay', value: 'NLT 98% - NMT 101% (on dry basis)' },
    ],
  },
  {
    slug: 'closantel-amino-compound',
    name: 'Closantel Amino Compound',
    categoryKey: 'anthelmintics',
    casNumber: '61437-85-2',
    chemicalName: '4-amino-2, 4 Dichloro-5-methyldiphenyl acetonitrile',
    molecularFormula: 'C₁₅H₁₂Cl₂N₂',
    molecularWeight: null,
    appearance: 'Creamy white powder',
    solubility: null,
    assay: 'NLT 98.0%',
    shelfLife: '5 years normal',
    packing: '25/50 kg',
    standard: 'IHS',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'Creamy white powder' },
      { key: 'Identification', value: 'As per IHS' },
      { key: 'Related Substances By HPLC', value: 'As Per IHS' },
      { key: 'Moisture Content', value: 'NMT 0.5%' },
      { key: 'Purity By HPLC', value: 'NLT 98.0%' },
    ],
    notes:
      'Category field was not present on the genuine source page (www.siflondrugs.com crawl, 2026-12-05). Spec rows re-based from the same source, verbatim. Chemical name now stored in the exact source spelling (Phase 8C owner-approved F-2): the source line reads "4-amino-2, 4 Dichloro-5-methyldiphenyl acetonitrile" — note the space after the comma in "2, 4" (closantel-amino-compound.html:169); the earlier stored form "2,4-Dichloro" was a hyphenation added in an earlier phase and has been reverted per the approved decision. Source value preserved verbatim; the "2, 4" spacing is a source defect, kept intentionally.',
  },
  {
    slug: 'diiodosalicylic-acid',
    name: 'Diiodosalicylic Acid',
    categoryKey: 'other',
    casNumber: '133-91-5',
    chemicalName: '3,5-Di iodo-2-hydroxbenzoic acid',
    molecularFormula: 'C₇H₄I₂O₃',
    molecularWeight: null,
    appearance: 'White to off white crystalline powder',
    solubility: null,
    assay: 'NLT 98%',
    shelfLife: '5 years normal',
    packing: '25/50 kg',
    standard: 'IHS',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'White to off white crystalline powder' },
      { key: 'Identification', value: 'As per IHS' },
      { key: 'Related Substances By HPLC', value: 'As Per IHS' },
      { key: 'Moisture Content', value: 'NMT 0.5%' },
      { key: 'Sulphated ash', value: 'NMT 0.2%' },
      { key: 'Purity by HPLC', value: 'NLT 98%' },
    ],
    categoryFlagged: true,
    notes:
      'Genuine source page listed category as "Anthelmintic"; pharmacological class differs. Preserving as "Other" until confirmed by QA (www.siflondrugs.com crawl, 2026-12-05). Spec rows re-based from the same source, verbatim.',
  },
  {
    slug: 'closantel-base',
    name: 'Closantel Base',
    categoryKey: 'anthelmintics',
    casNumber: '57808-65-8',
    chemicalName:
      "5'-Chloro-alpha-4-(p-chlorophenyl)-alpha-4-cyano-3,5-di-iodo-2,4-salicycloxylidide",
    molecularFormula: 'C₂₂H₁₄Cl₂I₂N₂O₂',
    molecularWeight: null,
    appearance: 'White to off white crystalline powder',
    solubility:
      'Dimethyl formamide: Freely Soluble / Accetone: Soluble / Water: Insoluble',
    assay: 'NLT 98% - NMT 101% (on dry basis)',
    shelfLife: '5 years normal',
    packing: '25/50 kg',
    standard: 'IHS',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'White to off white crystalline powder' },
      { key: 'Solubility', value: 'Dimethyl formamide: Freely Soluble / Accetone: Soluble / Water: Insoluble' },
      { key: 'Identification', value: 'As per IHS' },
      { key: 'Related Substances By HPLC', value: 'As Per IHS' },
      { key: 'Loss on Drying', value: 'NMT 0.5% W/W' },
      { key: 'Sulphated ash', value: 'NMT 0.3% W/W' },
      { key: 'Assay', value: 'NLT 98% - NMT 101% (on dry basis)' },
    ],
  },
  {
    slug: 'closantel-sodium',
    name: 'Closantel Sodium',
    categoryKey: 'anthelmintics',
    casNumber: '61438-64-0',
    chemicalName:
      'N-(5-Chloro-4-(RS)-(4-chlorophenyl) cyanomethyl)-2-methylphenyl)-2-hydroxy-3,5-dioiodobenzamide sodium salt',
    molecularFormula: 'C₂₂H₁₃Cl₂I₂N₂NaO₂',
    molecularWeight: null,
    appearance: 'Yellow powder slightly hygroscopic',
    solubility:
      'Water: Slightly Soluble / Ethanol (96%): Freely Soluble / Methanol: Soluble',
    assay: 'NLT 98.5% - NMT 101.5% (on dry basis)',
    shelfLife: '5 years normal',
    packing: '25/50 kg',
    standard: 'IP/BP',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'Yellow powder slightly hygroscopic' },
      { key: 'Solubility', value: 'Water: Slightly Soluble / Ethanol (96%): Freely Soluble / Methanol: Soluble' },
      { key: 'Identification', value: 'As per BP Vet' },
      { key: 'Related Substances By HPLC', value: 'As Per BP Vet' },
      { key: 'Moisture Content', value: '4.8 to 5.8% W/W' },
      { key: 'Assay', value: 'NLT 98.5% - NMT 101.5% (on dry basis)' },
    ],
  },
  {
    slug: 'niclosamide',
    name: 'Niclosamide',
    categoryKey: 'anthelmintics',
    casNumber: '50-65-7',
    chemicalName: '5-chloro-N-(2-chloro-4-nitrophenyl)-2-Hydroxybenzamide',
    molecularFormula: 'C₁₃H₈Cl₂N₂O₄',
    molecularWeight: null,
    appearance: 'A yellowish white to yellowish, fine crystals or powder, odourless',
    solubility:
      'Accetone: Sparingly Soluble / Ethanol (96%): Slightly Soluble / Water: Practically insoluble',
    assay: 'NLT 98% - NMT 101% (on dry basis)',
    shelfLife: '5 years normal',
    packing: '25/50 kg',
    standard: 'IP/BP',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'A yellowish white to yellowish, fine crystals or powder, odourless' },
      { key: 'Solubility', value: 'Accetone: Sparingly Soluble / Ethanol (96%): Slightly Soluble / Water: Practically insoluble' },
      { key: 'Identification', value: 'As per BP Vet' },
      { key: 'Related Substances By HPLC', value: 'As Per BP Vet' },
      { key: 'Loss on Drying (Vocc.60c)', value: 'NMT 0.5% W/W' },
      { key: 'Sulphated ash', value: 'NMT 0.1% W/W' },
      { key: 'Assay', value: 'NLT 98% - NMT 101% (on dry basis)' },
    ],
  },
  {
    slug: 'triclabendazole',
    name: 'Triclabendazole',
    categoryKey: 'anthelmintics',
    casNumber: '68786-66-3',
    chemicalName: null,
    molecularFormula: 'C₁₄H₉Cl₃N₂OS',
    molecularWeight: null,
    appearance: 'Off white to light brown color crystalline or amorphous powder',
    solubility: 'Absolute Alcohol: Soluble',
    assay: 'NLT 98% - NMT 102% (on dry basis)',
    shelfLife: '5 years normal',
    packing: '25/50 kg',
    standard: 'IHS',
    description: null,
    legacyLayout: 'legacy',
    specRows: [
      { key: 'Description', value: 'Off white to light brown color crystalline or amorphous powder' },
      { key: 'Solubility', value: 'Absolute Alcohol: Soluble' },
      { key: 'Identification', value: 'As per IHS' },
      { key: 'Related Substances By HPLC', value: 'As Per IHS' },
      { key: 'Moisture Content', value: 'NMT 1.0% W/W' },
      { key: 'Sulphated ash', value: 'NMT 0.5% W/W' },
      { key: 'Assay', value: 'NLT 98% - NMT 102% (on dry basis)' },
    ],
    notes:
      'Chemical Name field was not present on the genuine source page (www.siflondrugs.com crawl, 2026-12-05); stored as null. Spec rows re-based from the same source, verbatim.',
  },
];
