import {
  BUSINESS_IDENTITY,
  type ServiceDivisionIdentity,
} from '@/lib/seo/businessIdentity';

export type ServiceDivisionId = ServiceDivisionIdentity['id'];

export interface ServiceScopeGroup {
  readonly category: string;
  readonly items: readonly string[];
}

export interface ServiceCaseStudyRef {
  readonly projectName: string;
  readonly location: string;
  readonly type: string;
  readonly href: string;
}

export interface ServiceDivisionData {
  readonly id: ServiceDivisionId;
  readonly anchorId: ServiceDivisionId;
  readonly code: ServiceDivisionIdentity['code'];
  readonly number: ServiceDivisionIdentity['number'];
  readonly title: string;
  readonly href: ServiceDivisionIdentity['href'];
  readonly canonicalUrl: ServiceDivisionIdentity['url'];
  readonly tagline: string;
  readonly summary: string;
  readonly description: string;
  readonly enquiryLabel: string;
  readonly image: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly imageAlt: string;
  readonly schemaImageCaption?: string;
  readonly areaServed: string;
  readonly scopeItems: readonly ServiceScopeGroup[];
  readonly deliverables: readonly string[];
  readonly caseStudyRef: ServiceCaseStudyRef;
}

interface ServiceContentDefinition {
  readonly id: ServiceDivisionId;
  readonly tagline: string;
  readonly summary: string;
  readonly description: string;
  readonly enquiryLabel: string;
  readonly image: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly imageAlt: string;
  readonly schemaImageCaption?: string;
  readonly scopeItems: readonly ServiceScopeGroup[];
  readonly deliverables: readonly string[];
  readonly caseStudyRef: ServiceCaseStudyRef;
}

function getRequiredDivisionIdentity(
  id: ServiceDivisionId
): ServiceDivisionIdentity {
  const division = BUSINESS_IDENTITY.serviceDivisions.find(
    (item) => item.id === id
  );
  if (!division) {
    throw new Error(
      `Missing BUSINESS_IDENTITY.serviceDivisions definition for "${id}".`
    );
  }
  return division;
}

const SERVICE_CONTENT_DEFINITIONS: readonly ServiceContentDefinition[] = [
  {
    id: 'development-sales',
    tagline:
      'Residential & Approved Real Estate Projects, Including Off-Plan Developments',
    summary:
      'Development and sale of residential and other approved real estate projects, including off-plan developments.',
    description:
      'At ChapelHill Multicompany Limited, our Property Development and Sales division plans, builds, and delivers contemporary residential and approved real estate projects tailored to homeowners and property buyers. From completed apartment residences ready for immediate occupation to structured off-plan developments, every project prioritizes sound design, verified title documentation, and dependable delivery.',
    enquiryLabel: 'Enquire About Property Development & Sales',
    image: '/images/lekki-phase-1/lekki 3d/Lekki phase 1(4).jpeg',
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt:
      'ChapelHill Multicompany Limited Property Development and Sales showcase',
    scopeItems: [
      {
        category: 'Residential & Approved Developments',
        items: [
          'Design and development of residential apartment buildings and terraces',
          'Execution of other approved residential and mixed-use real estate projects',
          'Site preparation, roadworks, stormwater drainage, and estate utilities',
          'Coordinated architectural design and statutory building approvals',
        ],
      },
      {
        category: 'Off-Plan & Completed Property Sales',
        items: [
          'Structured off-plan acquisition opportunities with milestone payment plans',
          'Completed turnkey residences ready for inspection and physical handover',
          'Transparent allocation guidance for domestic and diaspora buyers',
          'Verified title documentation and conveyancing support upon purchase',
        ],
      },
    ],
    deliverables: [
      'Approved architectural and statutory documentation',
      'Flexible outright and milestone off-plan payment structures',
      'End-to-end handover support for buyers and corporate purchasers',
    ],
    caseStudyRef: {
      projectName: 'IVY Heights, Ikate, Lekki Phase 1, Lagos',
      location: 'Ikate, Lekki Phase 1, Lagos',
      type: 'Pre-Construction / Off-Plan 2 & 3 Bed Apartments',
      href: '/projects/lekki-phase-1-project',
    },
  },
  {
    id: 'construction-management',
    tagline:
      'Construction for Individuals & Corporate Clients, Renovations & Remodelling',
    summary:
      'Construction services for individuals and corporate clients, project coordination, renovations, remodelling and related construction solutions.',
    description:
      'Whether commissioning a ground-up residential or corporate building, completing an uncompleted carcass structure, or renovating and remodelling an existing property, ChapelHill Multicompany Limited provides disciplined construction execution and end-to-end project coordination. We manage contractors, technical consultants, material quality, and milestone schedules from pre-contract planning through final completion.',
    enquiryLabel: 'Request Construction or Project Proposal',
    image:
      '/images/Beachwood Lagos/ongoing Beachwood project lagos/Beach wood construction progress (1).jpeg',
    imageWidth: 1020,
    imageHeight: 765,
    imageAlt:
      'ChapelHill Multicompany Limited Construction and Project Management site work',
    scopeItems: [
      {
        category: 'Individual & Corporate Construction',
        items: [
          'Ground-up construction for private homeowners and corporate clients',
          'Sub-structure foundations, structural framing, and civil works',
          'Pre-contract feasibility, quantity surveying, and budget planning',
          'Post-contract project coordination and contractor supervision',
        ],
      },
      {
        category: 'Renovations, Remodelling & Finishing',
        items: [
          'Completion of carcass and semi-completed structures to turnkey standard',
          'Interior and exterior property renovations and spatial remodelling',
          'Rapid wall partitions, ceiling works, tiling, glazing, and joinery',
          'MEP upgrades, acoustic enhancements, and site quality inspections',
        ],
      },
    ],
    deliverables: [
      'Regular milestone progress updates with site photo and video logs',
      'Structured cost tracking and pre-/post-contract supervision',
      'Thorough snag clearance and quality verification before handover',
    ],
    caseStudyRef: {
      projectName: 'Beachwood Lagos Project',
      location: 'Ibeju-Lekki Axis, Lagos',
      type: 'Active Residential Construction Commission',
      href: '/projects/beachwood-lagos',
    },
  },
  {
    id: 'facility-management',
    tagline:
      'Preventive Maintenance, Building Repairs & Estate Infrastructure Care',
    summary:
      'Property maintenance, facility management, building repairs, infrastructure maintenance and other approved management services.',
    description:
      'ChapelHill Multicompany Limited provides structured property maintenance and facility management so residential homeowners, estate communities, and corporate facility owners can preserve asset condition without operational stress. Our technical team handles routine diagnostics, building repairs, electro-mechanical systems care, and shared estate infrastructure maintenance.',
    enquiryLabel: 'Enquire About Facility Management',
    image: '/maintenance.webp',
    imageWidth: 1280,
    imageHeight: 853,
    imageAlt:
      'ChapelHill Multicompany Limited Property and Facility Management team',
    schemaImageCaption: 'Property and facility management services.',
    scopeItems: [
      {
        category: 'Property Maintenance & Building Repairs',
        items: [
          'Plumbing, booster pump servicing, and drainage line clearance',
          'Electrical systems upkeep, distribution boards, and solar/power care',
          'Air-conditioning servicing, HVAC diagnostics, and preventive repairs',
          'Roof leakage remediation, waterproofing, painting, tiling, and masonry',
        ],
      },
      {
        category: 'Facility & Infrastructure Management',
        items: [
          'Ongoing residential estate and commercial facility management',
          'Interlocked roads, perimeter drainage, and estate infrastructure maintenance',
          'Groundskeeping, common-area upkeep, and security access coordination',
          'Planned preventive maintenance schedules and responsive callouts',
        ],
      },
    ],
    deliverables: [
      'Responsive technical repair dispatch and preventive maintenance logs',
      'Preservation of building integrity and electro-mechanical systems',
      'Structured upkeep of shared estate infrastructure and utilities',
    ],
    caseStudyRef: {
      projectName: 'Ivy Homes, Abijo GRA',
      location: 'Abijo GRA Corridor, Lekki-Epe',
      type: 'Managed Residential Apartment Community',
      href: '/projects/ivy-homes-abijo',
    },
  },
  {
    id: 'joint-ventures',
    tagline:
      'Collaborations with Landowners, Investors, Developers & Financial Institutions',
    summary:
      'Engagement with landowners, investors, developers, financial institutions and other strategic partners on suitable property development opportunities.',
    description:
      'ChapelHill Multicompany Limited partners with landowners, private and institutional investors, co-developers, and financial institutions to unlock viable property development opportunities. By combining technical development expertise, legal diligence, and transparent governance structures, we collaborate with strategic partners to transform well-located land and capital into completed real estate assets.',
    enquiryLabel: 'Discuss a Joint Venture or Partnership',
    image: '/images/joint-venture-partnerships.jpg',
    imageWidth: 1200,
    imageHeight: 896,
    imageAlt:
      'ChapelHill Multicompany Limited Joint Ventures and Investment Partnerships briefing room',
    schemaImageCaption: 'Joint ventures and investment partnerships.',
    scopeItems: [
      {
        category: 'Landowner & Co-Developer Joint Ventures',
        items: [
          'Joint-venture development structuring on well-situated land parcels',
          'Title verification, technical site assessment, and development feasibility',
          'Shared architectural planning, statutory approvals, and build execution',
          'Transparent equity, milestone, and unit allocation frameworks',
        ],
      },
      {
        category: 'Investor & Institutional Partnerships',
        items: [
          'Structured real estate development collaborations with private investors',
          'Engagement with financial institutions on vetted development projects',
          'Dedicated project governance, cost transparency, and milestone reporting',
          'End-to-end delivery from concept structuring to sales or asset management',
        ],
      },
    ],
    deliverables: [
      'Clear joint-venture terms and transparent title due diligence',
      'Feasibility analysis, architectural concepting, and budget planning',
      'Structured partner reporting across planning, build, and delivery',
    ],
    caseStudyRef: {
      projectName: 'IVY Homes, Ogudu GRA (SOLD OUT)',
      location: 'Ogudu GRA, Mainland Prime',
      type: 'Ongoing Construction · Fully Sold Out',
      href: '/projects/ogudu-gra-project',
    },
  },
] as const;

export const SERVICES_DATA: readonly ServiceDivisionData[] =
  SERVICE_CONTENT_DEFINITIONS.map((definition) => {
    const identity = getRequiredDivisionIdentity(definition.id);
    return {
      ...definition,
      id: identity.id,
      anchorId: identity.id,
      code: identity.code,
      number: identity.number,
      title: identity.name,
      href: identity.href,
      canonicalUrl: identity.url,
      areaServed: BUSINESS_IDENTITY.address.addressCountry,
    };
  });

export function getAllServices(): readonly ServiceDivisionData[] {
  return SERVICES_DATA;
}

export function getServiceById(
  id: string
): ServiceDivisionData | undefined {
  return SERVICES_DATA.find((service) => service.id === id);
}
