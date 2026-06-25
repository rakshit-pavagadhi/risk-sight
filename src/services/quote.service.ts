import { QuoteRepository } from '../repositories/quote.repository';
import { FastApiService } from './fastapi.service';
import { QuoteRequest } from '../models/quote.model';
import { v4 as uuidv4 } from 'uuid';

export class QuoteService {
  private repository = new QuoteRepository();
  private fastApiService = new FastApiService();

  async getQuotes(page: number, limit: number, search?: string) {
    const offset = (page - 1) * limit;
    return this.repository.findAll(limit, offset, search);
  }

  async getQuoteById(id: string) {
    const data = await this.repository.findById(id);
    if (!data) throw new Error('Quote not found');
    return data;
  }

  async createQuote(data: Omit<QuoteRequest, 'id' | 'created_date' | 'status'>) {
    const newQuote: QuoteRequest = {
      id: `Q${Math.floor(1000 + Math.random() * 9000)}`, // Generate like Q1001
      customer: data.customer,
      project: data.project,
      estimated_value: data.estimated_value,
      status: 'New',
      created_date: new Date().toISOString()
    };
    return this.repository.create(newQuote);
  }

  async updateQuoteStatus(id: string, status: string) {
    const success = await this.repository.updateStatus(id, status);
    if (!success) throw new Error('Quote not found');
    return { id, status };
  }

  async analyzeQuote(id: string) {
    // 1. Find quote
    const quoteData = await this.repository.findById(id);
    if (!quoteData) throw new Error('Quote not found');

    // 2. Call FastAPI
    const analysisResult: any = await this.fastApiService.analyzeQuote(id);

    // 3. Save analysis
    const fullAnalysis = {
      quote_id: id,
      risk: analysisResult.risk,
      confidence: analysisResult.confidence,
      missing_items: analysisResult.missing_items,
      analyzed_at: new Date().toISOString()
    };
    await this.repository.saveAnalysis(fullAnalysis);

    // 4. Return combined response
    return {
      quote: quoteData.quote,
      analysis: fullAnalysis
    };
  }
}