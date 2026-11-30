import type { Property } from '@/lib/propertiesData';

/**
 * Approved Schema.org entity types for ChapelHill development pages.
 * All six published projects now have owner-confirmed classifications;
 * unverified future projects fall back conservatively to `Place`.
 */
export type ApprovedProjectSchemaType =
  | 'ApartmentComplex'
  | 'Apartment'
  | 'SingleFamilyResidence'
  | 'Place';

/**
 * Physical scope classification verified against `lib/propertiesData.ts`,
 * rendered project detail components, and business-owner confirmations.
 */
export type ProjectPhysicalScope =
  | 'multi-unit-development'
  | 'individual-residential-building'
  | 'individual-residential-unit'
  | 'ambiguous';

export type ProjectClassificationStatus = 'approved' | 'fallback-unverified';

/**
 * Verified geographic attributes derived strictly from each project's
 * documented location. Unverified future projects may omit structured country,
 * locality, and region fields rather than assuming `NG` / `Nigeria`.
 */
export interface ProjectAddressData {
  readonly addressLocality?: string;
  readonly addressRegion?: string;
  readonly addressCountry?: 'NG';
  readonly countryName?: 'Nigeria';
  readonly locationLabel: string;
}

/**
 * Verified project characteristics retained internally for schema generation.
 * Square metres (`sqm`) is the authoritative measurement unit; unconfirmed
 * attributes are intentionally omitted, and internal fields are mapped only via
 * an explicit Schema.org allowlist in `lib/seo/schema.ts`.
 */
export interface ProjectSchemaCharacteristics {
  readonly documentedMainResidenceBedrooms?: number;
  readonly floorSizeSqm?: number;
  readonly floorSizeIncludesBq?: boolean;
  readonly numberOfFloors?: number;
  readonly parkingSpaces?: number;
  readonly siteAreaSqm?: number;
  readonly buildingFootprintSqm?: number;
  readonly developmentStage?:
    | 'pre-construction/off-plan'
    | 'ongoing-construction'
    | 'completed';
  readonly verifiedAmenities?: readonly string[];
  readonly unitConfigurationsSummary?: string;
}

export interface VerifiedProjectImageData {
  readonly path: string;
  readonly width: number;
  readonly height: number;
}

export interface ProjectSchemaAttributes {
  readonly slug: string;
  readonly schemaType: ApprovedProjectSchemaType;
  readonly physicalScope: ProjectPhysicalScope;
  readonly classificationStatus: ProjectClassificationStatus;
  readonly address: ProjectAddressData;
  readonly schemaDescription?: string;
  readonly imageCaption?: string;
  readonly verifiedImage?: VerifiedProjectImageData;
  readonly characteristics?: ProjectSchemaCharacteristics;
  readonly classificationNotes?: readonly string[];
}

/**
 * Authoritative, server-safe registry of verified project-specific structured
 * data attributes keyed by canonical project slug.
 *
 * Canonical slugs, names, images, and verified dimensions remain centralized in
 * `lib/propertiesData.ts`, `lib/projectSeoMetadata.ts`, and `lib/seo/schema.ts`.
 */
export const PROJECT_SCHEMA_DATA_BY_SLUG: Readonly<
  Record<string, ProjectSchemaAttributes | undefined>
> = {
  'lekki-phase-1-project': {
    slug: 'lekki-phase-1-project',
    schemaType: 'ApartmentComplex',
    physicalScope: 'multi-unit-development',
    classificationStatus: 'approved',
    address: {
      addressLocality: 'Ikate, Lekki Phase 1',
      addressRegion: 'Lagos',
      addressCountry: 'NG',
      countryName: 'Nigeria',
      locationLabel: 'Ikate, Lekki Phase 1, Lagos',
    },
    schemaDescription:
      'Pre-construction / off-plan residential development featuring 2- and 3-bedroom apartments in Ikate, Lekki Phase 1, Lagos, with a proposed 24-month build schedule.',
    imageCaption:
      'IVY Heights, Ikate, Lekki Phase 1, Lagos — illustrative architectural 3D render',
    verifiedImage: {
      path: '/images/lekki-phase-1/lekki 3d/Lekki phase 1(4).jpeg',
      width: 1536,
      height: 1024,
    },
    characteristics: {
      developmentStage: 'pre-construction/off-plan',
      unitConfigurationsSummary: '2 & 3-Bedroom Apartments',
    },
    classificationNotes: [
      'Approved multi-unit ApartmentComplex featuring 2- and 3-bedroom apartments.',
      'Pre-construction / off-plan stage; total apartment count is unconfirmed and proposed amenities are not represented as completed facilities.',
    ],
  },
  'ivy-homes-abijo': {
    slug: 'ivy-homes-abijo',
    schemaType: 'ApartmentComplex',
    physicalScope: 'multi-unit-development',
    classificationStatus: 'approved',
    address: {
      addressLocality: 'Abijo GRA, Lekki',
      addressRegion: 'Lagos State',
      addressCountry: 'NG',
      countryName: 'Nigeria',
      locationLabel: 'Abijo GRA, Lekki Axis, Lagos State, Nigeria',
    },
    schemaDescription:
      'Completed luxury-finished 1-, 2-, and 3-bedroom flats in Abijo GRA, Lekki with 24/7 solar-backed power, fitted kitchens, and dedicated parking.',
    imageCaption:
      'Ivy Homes Abijo GRA — completed residential apartment building',
    verifiedImage: {
      path: '/images/Ivy Homes Abijo GRA/Ivy Homes Abijo GRA 1.webp',
      width: 2160,
      height: 3840,
    },
    characteristics: {
      developmentStage: 'completed',
      numberOfFloors: 3,
      parkingSpaces: 12,
      siteAreaSqm: 861.88,
      buildingFootprintSqm: 318.66,
      unitConfigurationsSummary: '1, 2 & 3 Bedroom Flats',
      verifiedAmenities: [
        '24/7 power with installed solar system',
        '24/7 manned gatehouse security',
        '12 dedicated car parking spaces',
        'Fitted kitchens',
      ],
    },
    classificationNotes: [
      'Approved completed 3-floor multi-unit ApartmentComplex offering 1-, 2-, and 3-bedroom flats with 12 parking spaces.',
      'Total apartment count remains unconfirmed and is omitted from structured data.',
    ],
  },
  'ogudu-gra-project': {
    slug: 'ogudu-gra-project',
    schemaType: 'Apartment',
    physicalScope: 'individual-residential-unit',
    classificationStatus: 'approved',
    address: {
      addressLocality: 'Ogudu GRA',
      addressRegion: 'Lagos',
      addressCountry: 'NG',
      countryName: 'Nigeria',
      locationLabel: 'Ogudu GRA, Mainland Prime, Lagos',
    },
    schemaDescription:
      'Multi-level 5-bedroom penthouse residence (440 sqm) plus separate 24 sqm ensuite service quarters under active construction within a multi-unit apartment building in Ogudu GRA, Lagos.',
    imageCaption:
      'IVY Homes, Ogudu GRA — architectural exterior perspective',
    verifiedImage: {
      path: '/images/5 bed Ogudu GRA Project/5 bed ogudu GRA 1.webp',
      width: 2160,
      height: 3840,
    },
    characteristics: {
      developmentStage: 'ongoing-construction',
      documentedMainResidenceBedrooms: 5,
    },
    classificationNotes: [
      'Business-owner confirmed: represents one individual penthouse unit within a multi-unit apartment building (Apartment).',
      'Unresolved factual uncertainties retained internally: 440 sqm penthouse and separate 24 sqm service quarters are not combined as total gross floor area, floorSize and numberOfBedrooms are omitted, and containing building unit count is unconfirmed.',
    ],
  },
  'royal-garden-5-bed-duplex-1': {
    slug: 'royal-garden-5-bed-duplex-1',
    schemaType: 'SingleFamilyResidence',
    physicalScope: 'individual-residential-building',
    classificationStatus: 'approved',
    address: {
      addressLocality: 'Royal Gardens Estate, Lekki-Ajah',
      addressRegion: 'Lagos State',
      addressCountry: 'NG',
      countryName: 'Nigeria',
      locationLabel: 'Royal Gardens Estate, Lekki-Ajah, Lagos State, Nigeria',
    },
    schemaDescription:
      'Completed 5-bedroom fully detached duplex with self-contained Boys’ Quarters (BQ) on a 600 sqm plot in Royal Gardens Estate, Lekki-Ajah, Lagos State.',
    imageCaption:
      'Royal Gardens 5-Bed Duplex & BQ (Phase 1) — completed interior fitted kitchen',
    verifiedImage: {
      path: '/images/Royal garden 5 bed duplex with Bq 1/Royal garden 5 bed  (1).jpeg',
      width: 810,
      height: 1080,
    },
    characteristics: {
      developmentStage: 'completed',
      documentedMainResidenceBedrooms: 5,
      floorSizeSqm: 420,
      floorSizeIncludesBq: true,
      siteAreaSqm: 600,
      verifiedAmenities: [
        "Self-contained Boys' Quarters (BQ)",
        'Fitted kitchen',
        '24/7 Royal Gardens Estate security',
      ],
    },
    classificationNotes: [
      'Business-owner confirmed: individual completed detached duplex (SingleFamilyResidence); 420 sqm total documented floor area includes the Boys’ Quarters; plot area is 600 sqm.',
      'Unresolved factual uncertainties retained internally: documented bedroom count (5) covers the main residence only; aggregate bedroom and bathroom counts including the BQ are not inferred.',
    ],
  },
  'royal-garden-5-bed-duplex-2': {
    slug: 'royal-garden-5-bed-duplex-2',
    schemaType: 'SingleFamilyResidence',
    physicalScope: 'individual-residential-building',
    classificationStatus: 'approved',
    address: {
      addressLocality: 'Royal Gardens Estate, Lekki-Ajah',
      addressRegion: 'Lagos State',
      addressCountry: 'NG',
      countryName: 'Nigeria',
      locationLabel: 'Royal Gardens Estate, Lekki-Ajah, Lagos State, Nigeria',
    },
    schemaDescription:
      'Completed 5-bedroom fully detached contemporary duplex with self-contained Boys’ Quarters (BQ) on a 600 sqm plot in Royal Gardens Estate, Lekki-Ajah, Lagos State.',
    imageCaption:
      'Royal Gardens 5-Bed Duplex & BQ (Phase 2) — completed residence exterior',
    verifiedImage: {
      path: '/Royal Garden 5 bed with bq 2/Royal garden 5 bed (11).jpeg',
      width: 828,
      height: 1029,
    },
    characteristics: {
      developmentStage: 'completed',
      documentedMainResidenceBedrooms: 5,
      floorSizeSqm: 430,
      floorSizeIncludesBq: true,
      siteAreaSqm: 600,
      verifiedAmenities: [
        "Self-contained Boys' Quarters (BQ)",
        'Fitted kitchen',
        '24/7 estate security',
      ],
    },
    classificationNotes: [
      'Business-owner confirmed: individual completed detached duplex (SingleFamilyResidence); 430 sqm total documented floor area includes the Boys’ Quarters; plot area is 600 sqm.',
      'Unresolved factual uncertainties retained internally: documented bedroom count (5) covers the main residence only; aggregate bedroom and bathroom counts including the BQ are not inferred.',
    ],
  },
  'beachwood-lagos': {
    slug: 'beachwood-lagos',
    schemaType: 'SingleFamilyResidence',
    physicalScope: 'individual-residential-unit',
    classificationStatus: 'approved',
    address: {
      addressLocality: 'Beachwood Estate, Ibeju-Lekki',
      addressRegion: 'Lagos State',
      addressCountry: 'NG',
      countryName: 'Nigeria',
      locationLabel: 'Beachwood Estate, Ibeju-Lekki Axis, Lagos State, Nigeria',
    },
    schemaDescription:
      'Ongoing direct-client 5-bedroom semi-detached duplex under construction in Beachwood Estate, Ibeju-Lekki, Lagos State, designed to include a rooftop terrace, dedicated borehole water system, and 24/7 power provision.',
    imageCaption:
      'Beachwood Lagos — 5-Bed Semi-Detached Duplex architectural 3D render',
    verifiedImage: {
      path: '/images/Beachwood Lagos/Beachwood project lagos 3d/Beachwood 3d images (1).jpeg',
      width: 1080,
      height: 607,
    },
    characteristics: {
      developmentStage: 'ongoing-construction',
      documentedMainResidenceBedrooms: 5,
      floorSizeSqm: 420,
    },
    classificationNotes: [
      'Business-owner confirmed: represents one semi-detached single-family residence (SingleFamilyResidence) under ongoing construction with 420 sqm total gross floor area.',
      'Unresolved factual uncertainties retained internally: whether the 420 sqm gross floor area or documented 5-bedroom count includes the Maid’s BQ remains unconfirmed and is not inferred.',
    ],
  },
};

function hasOwnProjectRecord(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(
    PROJECT_SCHEMA_DATA_BY_SLUG,
    slug
  );
}

/**
 * Returns verified project-specific structured data attributes for an approved
 * canonical project slug, or `undefined` if not verified or if the key matches
 * an inherited prototype property.
 */
export function getVerifiedProjectSchemaData(
  slug: string
): ProjectSchemaAttributes | undefined {
  if (!hasOwnProjectRecord(slug)) {
    return undefined;
  }
  return PROJECT_SCHEMA_DATA_BY_SLUG[slug];
}

/**
 * Returns project schema attributes with a safe conservative `Place` fallback
 * for any future project that does not yet have approved schema attributes.
 * Unknown slugs never resolve inherited object properties and never invent
 * structured country or address fields.
 */
export function getProjectSchemaAttributes(
  property: Pick<Property, 'slug' | 'location'>
): ProjectSchemaAttributes {
  const verified = getVerifiedProjectSchemaData(property.slug);
  if (verified) {
    return verified;
  }

  return {
    slug: property.slug,
    schemaType: 'Place',
    physicalScope: 'ambiguous',
    classificationStatus: 'fallback-unverified',
    address: {
      locationLabel: property.location,
    },
    classificationNotes: [
      'Unverified fallback: conservative Place classification applied without assumed country or structured address fields.',
    ],
  };
}

/**
 * Ordered list of all verified project schema attribute records.
 */
export const PROJECT_SCHEMA_DATA_LIST: readonly ProjectSchemaAttributes[] =
  Object.values(PROJECT_SCHEMA_DATA_BY_SLUG).filter(
    (entry): entry is ProjectSchemaAttributes => entry !== undefined
  );
