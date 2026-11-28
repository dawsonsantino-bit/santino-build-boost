import { describe, expect, test } from 'bun:test';
import { business, comparison, requestSelection, tiers } from './site-data';
describe('requested business rules', () => {
  test('clients own the software', () => expect(business.ownsSoftware).toBe(true));
  test('no per-seat fees', () => expect(business.perSeatFee).toBe(0));
  test('no long-term contract', () => expect(business.longTermContract).toBe(false));
  test('free discovery is 30 minutes', () => expect(business.discoveryMinutes).toBe(30));
  test('earliest launch is two weeks', () => expect(business.earliestLaunchWeeks).toBe(2));
  test('each pricing CTA preselects its quoted tier', () => { for (const tier of tiers) expect(requestSelection('quote', tier.name)).toEqual({ mode: 'quote', tier: tier.name }); });
  test('demo resets a previously chosen quote tier', () => expect(requestSelection('demo', 'Growth CRM')).toEqual({ mode: 'demo', tier: '' }));
  test('competitor starting prices match the supplied comparison', () => expect(comparison.find(row => row.label === 'Starting price')).toEqual({ label: 'Starting price', ours: 'Custom quote', ghl: '$97–$497/mo + usage', salesforce: '$25–$550/user/mo' }));
});
