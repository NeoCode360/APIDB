import { CUSTOMERS } from '../data/mockData';
import { Customer } from '../types';

export const generateTimeSeries = (points: number, baseValue: number, volatility: number) => {
  return Array.from({ length: points }, (_, i) => {
    const time = new Date();
    time.setHours(time.getHours() - (points - i));
    return {
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      value: Math.max(0, Math.floor(baseValue + (Math.random() - 0.5) * volatility)),
      errors: Math.floor(Math.random() * (baseValue * 0.05)),
      latency: Math.floor(100 + Math.random() * 200),
      p99: Math.floor(300 + Math.random() * 200),
      tps: Math.floor(baseValue / 60 + (Math.random() * 20)),
      spikeLimit: 2000,
      clientError: Math.floor(Math.random() * 40),
      serverError: Math.floor(Math.random() * 5)
    };
  });
};

export const generateSubscriptions = (apiId: string) => {
  const count = 4 + (apiId.length % 3); 
  return Array.from({ length: count }, (_, i) => {
    const cust = CUSTOMERS[(i + apiId.length) % CUSTOMERS.length];
    return {
      id: `sub-${apiId}-${i}`,
      customerName: cust.name,
      customerRegion: cust.region,
      tier: cust.type === 'Enterprise' ? 'Gold' : 'Bronze',
      status: Math.random() > 0.1 ? 'Active' : 'Suspended',
      health: Math.random() > 0.8 ? 92 : 99.9
    };
  });
};

// --- NEW ADDITION: Needed for CustomerProfileView ---
export const generateCustomerDetails = (customer: Customer) => {
  const seed = customer.id.charCodeAt(customer.id.length - 1);
  const appCount = (seed % 3) + 1;
  
  // Generate mock apps for this customer
  const apps = Array.from({ length: appCount }, (_, i) => ({
    id: `app-${customer.id}-${i}`,
    name: `${customer.name.split(' ')[0]} ${i === 0 ? 'Prod' : i === 1 ? 'Staging' : 'Dev'} App`,
    status: i === 0 ? 'Approved' : 'Revoked',
    apiKey: `xxxxxxxx-xxxx-4xxx-yxxx-${Math.random().toString(16).substr(2, 8)}`,
    products: i === 0 ? ['Payments v2', 'KYC Verification', 'FX Rates'] : ['Payments v2'],
    expiry: 'Never'
  }));

  // Generate mock certificates
  const certCount = (seed % 2) + 1;
  const certs = Array.from({ length: certCount }, (_, i) => {
    const isMtls = i === 0;
    const daysUntilExpiry = isMtls ? (seed * 10) % 100 : (seed * 5) % 40; 
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + daysUntilExpiry);
    
    let status = 'Valid';
    if (daysUntilExpiry < 7) status = 'Expiring Soon';
    if (daysUntilExpiry < 0) status = 'Expired';

    return {
      id: `cert-${customer.id}-${i}`,
      cn: isMtls ? `${customer.name.toLowerCase().replace(/ /g, '-')}.mtls` : `signing-key-${i}`,
      type: isMtls ? 'mTLS (Client Auth)' : 'Message Signing',
      serial: Math.random().toString(16).substr(2, 12).toUpperCase(),
      expiryDate: expiryDate.toLocaleDateString(),
      daysRemaining: daysUntilExpiry,
      status: status
    };
  });
  
  return { ...customer, apps, certs };
};