/**
 * Branding Types
 *
 * Type definitions for app branding/copy from manifest.
 */

export interface BrandingFeature {
  icon: string;
  title: string;
  description: string;
}

export interface BrandingLogo {
  text: string;
  icon: string | null;
}

export interface BrandingCTA {
  primary: string;
  secondary: string;
}

export interface BrandingAuth {
  signInTitle: string;
  signInDescription: string;
  signUpTitle: string;
  signUpDescription: string;
  forgotPasswordTitle: string;
  forgotPasswordDescription: string;
}

export interface BrandingFooter {
  copyright: string;
}

export interface BrandingLinks {
  terms: string;
  privacy: string;
}

export interface Branding {
  companyName: string;
  tagline: string;
  description: string;
  logo: BrandingLogo;
  features: BrandingFeature[];
  cta: BrandingCTA;
  auth: BrandingAuth;
  footer: BrandingFooter;
  links: BrandingLinks;
}
