// Contact and company details. Everything is optional: anything left unset is
// simply not shown. With neither email nor phone set, the contact section shows
// its fallback line instead.

export interface SiteConfig {
  email?: string
  /** As it should be read, e.g. "01 234 5678". Dialled with spaces removed. */
  phone?: string
  companyNumber?: string
  registeredOffice?: string
}

export const siteConfig: SiteConfig = {
  email: 'contact@62lower.ie',
}
