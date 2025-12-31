import { Alert, ApiProduct, Customer, TierConfig } from '../types';

export const REGIONS = ['North America', 'EMEA', 'APAC', 'LATAM'];

export const TIER_CONFIG: Record<string, TierConfig> = {
  'Gold': { quota: 'Unlimited', spikeArrest: '5,000 TPS', color: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500', basePrice: 999, overageRate: 0.001 },
  'Silver': { quota: '10M req/month', spikeArrest: '1,000 TPS', color: 'bg-slate-100 text-slate-800', dot: 'bg-slate-400', basePrice: 499, overageRate: 0.005 },
  'Bronze': { quota: '1M req/month', spikeArrest: '100 TPS', color: 'bg-orange-100 text-orange-800', dot: 'bg-orange-500', basePrice: 0, overageRate: 0.01 }
};

export const REGIONAL_STATS = [
  { region: 'North America', volume: 45, latency: 45, errors: 0.02, consumers: 450, growth: 12, topProduct: 'Payments v2', opportunity: 'Upsell Gold Tier' },
  { region: 'EMEA', volume: 30, latency: 120, errors: 0.05, consumers: 320, growth: 5, topProduct: 'Card Issuance', opportunity: 'Reduce Churn' },
  { region: 'APAC', volume: 20, latency: 320, errors: 0.8, consumers: 180, growth: 24, topProduct: 'KYC Verification', opportunity: 'Fix Latency & Expand' },
  { region: 'LATAM', volume: 5, latency: 410, errors: 1.2, consumers: 54, growth: 8, topProduct: 'Legacy Auth', opportunity: 'Migrate to v2' },
];

export const APIS: ApiProduct[] = [
  { id: 'api-001-v2', name: 'Global Payments v2', productName: 'Payments API Product', category: 'Core Banking', version: '2.4.0', status: 'Stable', description: 'Real-time payment processing and funds transfer API. Supports ISO 20022.' },
  { id: 'api-sepa-inst', name: 'SEPA Instant Credit', productName: 'Payments API Product', category: 'Core Banking', version: '1.0.0', status: 'Stable', description: 'Instant Euro transfers within the SEPA zone (<10s).' },
  { id: 'api-wire-xf', name: 'Cross-Border Wire', productName: 'Payments API Product', category: 'Core Banking', version: '1.2.0', status: 'Stable', description: 'SWIFT-based international wire transfers.' },
  { id: 'api-001-v1', name: 'Legacy Payments', productName: 'Payments API Product', category: 'Core Banking', version: '1.0.0', status: 'Legacy (Active)', expiryDate: '2025-12-31', description: 'Legacy payment processing. Maintained for existing enterprise integrations.' },
  { id: 'api-002', name: 'Account Balance', productName: 'Accounts Data Product', category: 'Information', version: '1.2.1', status: 'Stable', description: 'Retrieve real-time balance and ledger details.' },
  { id: 'api-006', name: 'Transaction History', productName: 'Accounts Data Product', category: 'Information', version: '1.1.0', status: 'Stable', description: 'Historical transaction data retrieval with filters.' },
  { id: 'api-003', name: 'KYC Verification', productName: 'Identity & Compliance Product', category: 'Compliance', version: '3.0.0', status: 'Stable', description: 'Identity verification and AML screening checks.' },
  { id: 'api-kyb', name: 'KYB Business Check', productName: 'Identity & Compliance Product', category: 'Compliance', version: '1.0.0', status: 'Beta', description: 'Know Your Business verification for corporate onboarding.' },
  { id: 'api-004', name: 'FX Rates', productName: 'Treasury Services Product', category: 'Treasury', version: '1.0.5', status: 'Stable', description: 'Live foreign exchange rates and currency conversion.' },
  { id: 'api-005', name: 'Card Issuance', productName: 'Cards Management Product', category: 'Cards', version: '2.1.0', status: 'Stable', description: 'Virtual and physical card issuance management.' },
  { id: 'api-007', name: 'Loan Origination', productName: 'Lending Suite Product', category: 'Lending', version: '2.0.0', status: 'Beta', description: 'End-to-end loan application and approval workflow.' },
  { id: 'api-008', name: 'Fraud Check', productName: 'Security Suite Product', category: 'Security', version: '4.1.2', status: 'Stable', description: 'AI-driven transaction fraud detection scoring.' },
  { id: 'api-009', name: 'Legacy Auth', productName: 'Security Suite Product', category: 'Security', version: '0.9.5', status: 'Retired', description: 'Old SOAP-based authentication service. Replaced by OAuth2 provider.', expiryDate: '2023-01-01' },
];

export const CUSTOMERS: Customer[] = [
  { id: 'cust-1', name: 'FinTech Alpha', region: 'North America', type: 'Enterprise', contact: 'ops@fintechalpha.com', onboarded: '2023-01-15' },
  { id: 'cust-2', name: 'NeoBank Beta', region: 'EMEA', type: 'Startup', contact: 'admin@neobank.io', onboarded: '2023-03-22' },
  { id: 'cust-3', name: 'Global Retail Corp', region: 'APAC', type: 'Enterprise', contact: 'it-security@globalretail.com', onboarded: '2022-11-05' },
  { id: 'cust-4', name: 'SecurePay Ltd', region: 'EMEA', type: 'SME', contact: 'support@securepay.eu', onboarded: '2023-06-10' },
  { id: 'cust-5', name: 'LendFast Inc', region: 'North America', type: 'Startup', contact: 'dev@lendfast.com', onboarded: '2023-08-30' },
  { id: 'cust-6', name: 'AsiaPay Systems', region: 'APAC', type: 'Enterprise', contact: 'noc@asiapay.sg', onboarded: '2022-09-12' },
];

export const LIVE_ALERTS: Alert[] = [
  { id: 'ALT-1001', type: 'critical', message: 'Quota Exhausted: FinTech Alpha', api: 'Payments V2', time: '10 mins ago', status: 'Active', details: { description: 'Customer has exceeded their monthly allocation of 10M requests.', impact: '100% of new requests from this client are being rejected with HTTP 429.', impactAnalysis: { businessRisk: 'Strategic partner blocked.', revenueImpact: '~$2.5k / hr risk.', userExperience: 'Txn Failure', affectedSegment: 'Enterprise' }, logs: [{ts: '14:32:01', level: 'WARN', msg: 'Threshold 99%'}, {ts: '14:35:45', level: 'ERROR', msg: 'Quota Exceeded'}] }},
  { id: 'ALT-1002', type: 'warning', message: 'High Latency detected in APAC', api: 'KYC Verification', time: '25 mins ago', status: 'Active', details: { description: 'P99 Latency > 1.2s.', impact: 'Degraded experience for APAC onboarding flow. No timeouts yet.',
      threshold: 'Target < 400ms', currentValue: '1,240ms (P99)', affectedClient: 'Multiple (Regional)', region: 'APAC',
      impactAnalysis: { businessRisk: 'Slow onboarding flow reduces conversion rate.', revenueImpact: 'Est. 15% drop in new account opens.', userExperience: 'Verification spinner visible > 5s.', affectedSegment: 'APAC Retail Customers' }, logs: [] }},
  { id: 'ALT-1003', type: 'info', message: 'Spike Arrest Triggered', api: 'FX Rates', time: '1 hour ago', status: 'Resolved', details: { description: 'Sudden burst of traffic protected by Spike Arrest policy.', impact: 'Traffic smoothed. 450 requests queued/rejected to protect backend.', impactAnalysis: { businessRisk: 'None. System protection active.', revenueImpact: 'None.', userExperience: 'Potential jitter for high-frequency callers.', affectedSegment: 'Public API Consumers' }, logs: [] }},
  { id: 'ALT-1004', type: 'critical', message: '5xx Error Rate > 2%', api: 'Card Issuance', time: '2 hours ago', status: 'Active', details: { description: 'Elevated 500 Internal Server Errors detected on /issue endpoint.', impact: 'Card creation failures. Critical business process blocked.', threshold: 'Error Rate < 0.1%', currentValue: 'Error Rate: 2.4%', affectedClient: 'All', region: 'EMEA', impactAnalysis: { businessRisk: 'Card issuance revenue halted.', revenueImpact: 'Direct loss of ~$5k/hour.', userExperience: 'Card application failure screen displayed.', affectedSegment: 'All EMEA Card Applicants' }, logs: [] }},
];

export const ALERT_HISTORY: Alert[] = [...LIVE_ALERTS, { id: 'ALT-0998', type: 'warning', message: 'Cert Expiry Warning', api: 'Legacy Auth', time: '1 day ago', status: 'Acknowledged', details: { description: 'SSL Certificate expiring in 14 days.', impact: 'Service outage if not renewed.', impactAnalysis: { businessRisk: 'Total outage of Legacy Auth.', revenueImpact: 'High', userExperience: 'Connection Refused' } } as any }];