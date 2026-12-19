export type Company = {
  name: string
  asset: string
  relationship: 'design_partner' | 'developer_employer'
  personalCapacity?: boolean
  paddedArtwork?: boolean
}

export function groupCompanies(records: readonly Company[], failed: readonly string[] = []) {
  const unique = new Map<string, Company>()
  for (const company of records) {
    const { name, asset, relationship } = company
    const key = name.trim().toLowerCase()
    if (!key || failed.includes(asset) || !/^\/logos\/[\w-]+\.(svg|png)$/.test(asset)) continue
    if (relationship !== 'design_partner' && relationship !== 'developer_employer') continue
    if (!unique.has(key) || relationship === 'design_partner') unique.set(key, company)
  }

  const companies = [...unique.values()]
  return {
    partners: companies.filter((company) => company.relationship === 'design_partner'),
    employers: companies.filter((company) => company.relationship === 'developer_employer'),
  }
}
