export enum LeadStatus {
  NEW = 'New',
  QUALIFIED = 'Qualified',
  CONTACTED = 'Contacted',
  CONVERTED = 'Converted',
  LOST = 'Lost'
}

export enum ContentType {
  SOCIAL_POST = 'Social Post',
  EMAIL = 'Email',
  AD_COPY = 'Ad Copy',
  VIDEO_SCRIPT = 'Video Script'
}

export interface Lead {
  id: string;
  businessName: string;
  industry: string;
  location: string;
  contactName: string;
  email: string;
  score: number;
  status: LeadStatus;
  source: string;
}

export interface ContentItem {
  id: string;
  title: string;
  type: ContentType;
  platform: 'Instagram' | 'LinkedIn' | 'Email' | 'TikTok';
  status: 'Draft' | 'Scheduled' | 'Published';
  createdAt: string;
  body?: string;
}

export interface Metric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}
