export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  attachment?: {
    type: 'image';
    data: string; // Base64
  };
}

export enum LegalCategory {
  GENERAL = 'general',
  CONTRACT = 'contract',
  DOCUMENT = 'document',
  FAMILY = 'family',
  PROPERTY = 'property',
  LABOR = 'labor'
}

export interface ChatSession {
  id: string;
  category: LegalCategory;
  messages: Message[];
  updatedAt: Date;
}