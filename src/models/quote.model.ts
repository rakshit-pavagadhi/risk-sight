export type QuoteStatus = 'New' | 'In Review' | 'Needs Info' | 'Completed';

export interface QuoteRequest {
  id: string;
  customer: string;
  project: string;
  status: QuoteStatus;
  estimated_value: number;
  created_date: string;
}

export interface AnalysisResult {
  quote_id: string;
  risk: string;
  confidence: number;
  missing_items: string[]; 
  analyzed_at: string;
}