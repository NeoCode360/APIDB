export interface Log {
  ts: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  msg: string;
}

export interface ImpactAnalysis {
  businessRisk?: string;
  revenueImpact?: string;
  userExperience?: string;
  affectedSegment?: string;
}

export interface AlertDetails {
  description: string;
  impact?: string;
  threshold?: string;
  currentValue?: string;
  affectedClient?: string;
  region?: string;
  impactAnalysis?: ImpactAnalysis;
  logs?: Log[];
}

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  api: string;
  time: string;
  status: 'Active' | 'Resolved' | 'Acknowledged';
  details?: AlertDetails;
}

export interface ApiProduct {
  id: string;
  name: string;
  productName: string;
  category: string;
  version: string;
  status: string;
  description: string;
  expiryDate?: string;
}

export interface Customer {
  id: string;
  name: string;
  region: string;
  type: string;
  contact: string;
  onboarded: string;
}

export interface TierConfig {
  quota: string;
  spikeArrest: string;
  color: string;
  dot: string;
  basePrice: number;
  overageRate: number;
}