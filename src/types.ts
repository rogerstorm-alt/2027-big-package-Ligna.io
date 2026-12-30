export type PipelineStage = 'New Lead' | 'Quote Sent' | 'Call Booked' | 'Build Started';

export interface CrmRecord {
  id: string;
  type: 'quote' | 'booking' | 'chat';
  name: string;
  businessName: string;
  email: string;
  phone: string;
  industry: string;
  website?: string;
  message?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  stage: PipelineStage;
  source: string;
  alertSentAt: string;
  createdAt: string;
}

export type SystemCategory = 'all' | 'website' | 'automation' | 'growth';

export interface SystemItem {
  number: string;
  title: string;
  description: string;
  category: Exclude<SystemCategory, 'all'>;
  groupLabel: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}
