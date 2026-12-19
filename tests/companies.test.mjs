import assert from 'node:assert/strict'
import test from 'node:test'
import { groupCompanies } from '../src/components/sections/Companies/groupCompanies.ts'

const employer = {
  name: 'Example',
  relationship: 'developer_employer',
  asset: '/logos/example.svg',
  personalCapacity: true,
}
const partner = { ...employer, relationship: 'design_partner', asset: '/logos/partner.png' }

test('empty or invalid records produce no groups', () => {
  const invalid = [
    { name: ' ' },
    { relationship: null },
    { asset: null },
    { asset: '//example.org/logo.svg' },
    { asset: 'https://example.org/logo.svg' },
    { asset: '/logos/../file.svg' },
    { asset: '/logos/example.jpg' },
  ].map((change) => ({ ...employer, ...change }))
  assert.deepEqual(groupCompanies([]), { partners: [], employers: [] })
  assert.deepEqual(groupCompanies(invalid), groupCompanies([]))
})

test('a design partner takes precedence regardless of order and capitalization', () => {
  const duplicate = { ...employer, name: ' example ' }
  for (const records of [
    [duplicate, partner],
    [partner, duplicate],
  ]) {
    assert.deepEqual(groupCompanies(records), { partners: [partner], employers: [] })
  }
})

test('failed artwork is excluded before choosing among duplicate companies', () => {
  const other = { ...partner, name: 'Other', asset: '/logos/other.svg' }
  assert.deepEqual(groupCompanies([partner, other, employer, employer], [partner.asset]), {
    partners: [other],
    employers: [employer],
  })
})
