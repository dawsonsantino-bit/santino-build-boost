export const business = { phone: '469-545-4459', phoneHref: 'tel:+14695454459', email: 'dawson.santino@gmail.com', legalName: 'santinotech.net LLC', pixelId: '1442792964378841', ownsSoftware: true, perSeatFee: 0, longTermContract: false, discoveryMinutes: 30, earliestLaunchWeeks: 2, serviceArea: 'Allen, TX · Serving Dallas–Fort Worth & nationwide' } as const;
export const tiers = [
  { name: 'Starter CRM', tagline: 'Your essential operations, connected.', features: ['Core pipeline', 'Lead management', 'Quotes & invoices'] },
  { name: 'Growth CRM', tagline: 'Keep every opportunity moving.', features: ['Everything in Starter', 'Workflow automations', 'SMS & email follow-up', 'Customer portal'] },
  { name: 'Custom Platform', tagline: 'Built beyond the standard playbook.', features: ['Everything in Growth', 'AI phone agent', 'Custom integrations', 'Anything custom'] },
] as const;
export type Tier = (typeof tiers)[number]['name'];
export type RequestMode = 'demo' | 'quote';
export function requestSelection(mode: RequestMode, tier: Tier | '' = '') { return { mode, tier: mode === 'quote' ? tier : '' }; }
export const comparison = [
  { label: "Built for your industry's workflow", ours: 'Yes', ghl: 'Generic agency templates', salesforce: 'Highly configurable, needs a consultant' },
  { label: 'You own the software', ours: 'Yes', ghl: 'No, subscription', salesforce: 'No, subscription' },
  { label: 'Per-user fees', ours: 'None', ghl: 'No per-user fee, but usage fees for SMS, calls, email and AI', salesforce: '$25–$550 per user/month' },
  { label: 'Setup done for you', ours: 'Included', ghl: 'DIY or hire an agency', salesforce: 'Usually a paid consultant' },
  { label: 'Custom features on request', ours: 'Yes', ghl: 'Limited', salesforce: 'Through developers' },
  { label: 'Local DFW support', ours: 'Yes', ghl: 'No', salesforce: 'No' },
  { label: 'Starting price', ours: 'Custom quote', ghl: '$97–$497/mo + usage', salesforce: '$25–$550/user/mo' },
] as const;
export const industries = [
  { name: 'Restoration', path: '/crm-for-restoration', label: 'From first loss to final invoice.', description: 'Claim intake, adjuster coordination, insurance approval and supplements.' },
  { name: 'Construction', path: '/crm-for-construction', label: 'Built around the job site.', description: 'Leads, estimates, production, crews and invoicing in one workflow.' },
  { name: 'Roofing', path: '/crm-for-roofing', label: 'Every roof. Every stage.', description: 'Inspections, estimates, scheduling and project handoffs.' },
  { name: 'Restaurants', path: '/crm-for-restaurants', label: 'Keep service moving.', description: 'Customer management, AI phone answering and voice ordering.' },
] as const;
export const faqs = [
  ['How is this different from GoHighLevel?', 'GoHighLevel is a subscription platform centered on agency marketing workflows. We build your CRM around your actual job stages and crew operations. You own the software, with no per-seat fees.'],
  ['From Salesforce?', 'Salesforce is highly configurable, but typically involves per-user subscriptions and consultants. We design, build and launch a system specifically for your team, with ownership included.'],
  ['How much does a custom CRM cost?', 'Pricing is per project, not per seat. Scope, integrations and custom features determine your quote. A free discovery call helps us recommend the right starting point.'],
  ['How long does it take?', 'A focused CRM can be live in as little as 2 weeks. More complex platforms and integrations take longer. We agree on your scope and launch timeline before the build.'],
  ['Do I own the software?', 'Yes. You own the software we build for you. Hosting and third-party services may have their own ongoing costs; those are discussed in your project quote.'],
  ['Can you move my data from GoHighLevel, Salesforce, JobNimbus or spreadsheets?', 'Yes. We review your existing exports, map the fields and plan the migration. What can move depends on the data and access your current system provides.'],
  ['Do you work outside DFW?', 'Yes. We work remotely with businesses nationwide and provide local support in Dallas–Fort Worth. We are based in Allen, TX.'],
  ['What if I need changes later?', 'We offer ongoing support and custom improvements as your business grows. New features and support arrangements are scoped with you, so you know what is included.'],
] as const;
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} | SantinoTech` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | SantinoTech` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
