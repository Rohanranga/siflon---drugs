/**
 * Content Policy Constants
 *
 * All placeholders follow the content policy from TECHNICAL_PLAN.md:
 * Use [CONTENT_PENDING_APPROVAL] labels for missing data, never invent specifications.
 */

// Type definitions for pending data
export interface LeadershipMember {
  name: string;
  title: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  description: string;
  descriptionPending?: boolean;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
}

export interface Region {
  name: string;
  countries: string[];
  keyProducts: string[];
}

interface IsoCertificate {
  name: string;
  status: string;
}

interface Certification {
  name: string;
  status: string;
  details?: string;
}

export type ProductCategory = {
  name: string;
  color: string;
};

// Legal / Company Information - PLACEHOLDER ITEMS
export const LEGAL_ENTITY_NAME = '[CONTENT_PENDING_APPROVAL]';
export const VAT_ID = '[CONTENT_PENDING_APPROVAL]';
export const LEADERSHIP_TEAM: LeadershipMember[] = []; // PENDING I5 approval
export const SUBSIDIARY_COUNT = '[CONTENT_PENDING_APPROVAL]'; // PENDING I6 approval
export const FOUNDING_YEARS = {
  group: 1996,
  drugs: 1999,
};

// Contact Information - PLACEHOLDER ITEMS
export const CONTACT_INFO = {
  corporateAddress:
    'Plot No. 76 & 77, Madinaguda, Near Miyapur, Hyderabad-500050, Telangana, INDIA', // VERIFIED C1 from genuine Siflon Drugs contact page (www.siflondrugs.com crawl, 2026-12-05)
  phones: {
    main: '+91-40-32573153',
    sales: '+91-9652636363',
  },
  emails: {
    info: 'info@siflondrugs.com',
    marketing: 'marketing@siflondrugs.com',
    technical: '[CONTENT_PENDING_APPROVAL]', // PENDING C2 approval
    pv: '[CONTENT_PENDING_APPROVAL]', // PENDING C2 approval
    exports: '[CONTENT_PENDING_APPROVAL]', // PENDING C5 approval
  },
};

// Form Routing - PENDING C5 approval
export const FORM_ROUTING = {
  sales: '[CONTENT_PENDING_APPROVAL]', // PENDING C5
  technical: '[CONTENT_PENDING_APPROVAL]', // PENDING C5
  export: '[CONTENT_PENDING_APPROVAL]', // PENDING C5
};

// Manufacturing Information
export const FACILITY_INFO = {
  addresses: {
    // K-6, VERIFIED C1: both addresses taken verbatim from the genuine Siflon
    // Drugs contact page (www.siflondrugs.com crawl, 2026-12-05).
    corporate:
      'Plot No. 76 & 77, Madinaguda, Near Miyapur, Hyderabad-500050, Telangana, INDIA.',
    factory:
      'Sy.No: 25/4, Rachanapalli (V), Ananthapur-515004, Andhra Pradesh, INDIA.',
  },
  capacity: {
    current: 350,
    planned: 1000,
    unit: 'MT/yr',
  },
  photos: [], // PENDING M2 approval
  features: [
    'PTFE-lined components',
    'Formulations',
    'Franchisee outlets',
  ],
};

// Certifications - PLACEHOLDER ITEMS
export const CERTIFICATIONS = {
  iso: {
    '9001': { name: 'ISO 9001:2015', status: '[CONTENT_PENDING_APPROVAL]' }, // PENDING Q1
    '14001': { name: 'ISO 14001', status: '[CONTENT_PENDING_APPROVAL]' }, // PENDING Q1
    '45001': { name: 'ISO 45001', status: '[CONTENT_PENDING_APPROVAL]' }, // PENDING Q1
  },
  whoGMP: {
    status: 'OBSERVED',
    details: '[CONTENT_PENDING_APPROVAL]', // PENDING Q2
  },
  cep: [] as Certification[], // PENDING Q3/Q4
};

// Export Information
// VERIFIED I3/I4 from the genuine Siflon Drugs exports page
// (www.siflondrugs.com crawl, 2026-12-05): 32 countries across five regions.
// Source defects preserved as published and flagged, not silently corrected:
// - "Mexico" is listed under South America.
// - "Ethopia" [sic] appears under Middle East.
export const EXPORT_INFO = {
  countryCount: 32, // VERIFIED I3 from genuine exports.html (2026-12-05 crawl)
  countries: [
    'Pakistan', 'Bangladesh', 'China', 'Nepal', 'Vietnam', 'Indonesia',
    'Uzbekistan', 'Russia', 'Saudi Arabia', 'Syria',
    'Mexico', 'Argentina', 'Peru', 'Brazil', 'Uruguay',
    'Sudan', 'Morocco', 'Kenya', 'South Africa', 'Tunisia', 'Tanzania',
    'Spain', 'Estonia', 'Germany', 'Netherlands', 'Ireland', 'Bulgaria',
    'France',
    'Jordan', 'Egypt', 'Turkey', 'Ethopia',
  ] as string[], // VERIFIED I4 — verbatim, source spelling "Ethopia" preserved
  regions: [
    { name: 'Asia', countries: ['Pakistan', 'Bangladesh', 'China', 'Nepal', 'Vietnam', 'Indonesia', 'Uzbekistan', 'Russia', 'Saudi Arabia', 'Syria'], keyProducts: [] },
    { name: 'South America', countries: ['Mexico', 'Argentina', 'Peru', 'Brazil', 'Uruguay'], keyProducts: [] },
    { name: 'Africa', countries: ['Sudan', 'Morocco', 'Kenya', 'South Africa', 'Tunisia', 'Tanzania'], keyProducts: [] },
    { name: 'Europe', countries: ['Spain', 'Estonia', 'Germany', 'Netherlands', 'Ireland', 'Bulgaria', 'France'], keyProducts: [] },
    { name: 'Middle East', countries: ['Jordan', 'Egypt', 'Turkey', 'Ethopia'], keyProducts: [] },
  ] as Region[], // VERIFIED I4 — five regions verbatim from genuine exports.html (2026-12-05)
};

// Job Openings - SECURITY CRITICAL
// T9: Careers page security rebuild from scratch
// H1: No job openings until HR provides data
export const JOB_OPENINGS: JobOpening[] = []; // PENDING H1 approval - SECURITY REBUILD REQUIRED
export const CAREERS_APPROVAL_PROCESS = '[CONTENT_PENDING_APPROVAL]'; // PENDING H4 approval

// Careers Info Object (for page consumption)
export const CAREERS_INFO = {
  openings: [] as JobOpening[], // PENDING H1 approval - populated when HR provides data
  approvalProcess: CAREERS_APPROVAL_PROCESS,
};

// Product Data — centralised source is src/data/products.ts (P1–P7 pending)
export { PRODUCTS, PRODUCT_CATEGORIES, type ProductCategoryKey } from '@/data/products';

// News & Updates — T10 pending stakeholder submission
export const NEWS_ARTICLES: { slug: string; title: string; date: string; excerpt: string; category?: string }[] = [];

// Site Metadata
export const SITE_METADATA = {
  name: 'Siflon Drugs',
  description: 'Veterinary Pharmaceuticals, Scientifically Delivered',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.siflondrugs.com',
};

/**
 * Content Policy Reminder:
 *
 * All placeholders marked [CONTENT_PENDING_APPROVAL] indicate:
 * 1. Stakeholder has not yet provided final content
 * 2. Content is documented as MISSING in STAKEHOLDER-APPROVAL-TRACKER.md
 * 3. Placeholder will be replaced upon stakeholder sign-off
 * 4. Never invent values - always use placeholder until approved
 */