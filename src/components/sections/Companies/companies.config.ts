import type { Company } from './groupCompanies'

// Only add confirmed relationships with permission for this use and artwork in public/logos.
// Keep the working list and all unapproved artwork outside the app.
type ApprovedCompany = Company & { confirmed: true; public_use: 'approved' }

const approved: readonly ApprovedCompany[] = []

export const companies = approved.filter(
  (entry) => entry.confirmed && entry.public_use === 'approved',
)
