import { db } from '../utils/db';
import { QuoteRequest, AnalysisResult } from '../models/quote.model';

export class QuoteRepository {
  // Includes Bonus: Pagination & Search
  async findAll(limit: number, offset: number, search?: string): Promise<QuoteRequest[]> {
    let query = `SELECT * FROM QuoteRequest`;
    const params: any[] = [];
    
    if (search) {
      query += ` WHERE customer LIKE ? OR project LIKE ?`;
      params.push(`%${search}%`, `%${search}%`);
    }
    
    query += ` ORDER BY created_date DESC LIMIT ? OFFSET ?`;
    params.push(limit, offset);
    return db.all(query, params);
  }

  async findById(id: string) {
    const quote = await db.get(`SELECT * FROM QuoteRequest WHERE id = ?`, [id]);
    if (!quote) return null;
    
    const dbAnalysis = await db.all(`SELECT * FROM AnalysisResult WHERE quote_id = ? ORDER BY analyzed_at DESC`, [id]);
    const analysis = dbAnalysis.map((a: any) => ({
      ...a,
      missing_items: JSON.parse(a.missing_items)
    }));

    return { quote, analysis };
  }

  async create(quote: QuoteRequest): Promise<QuoteRequest> {
    await db.run(
      `INSERT INTO QuoteRequest (id, customer, project, status, estimated_value, created_date) VALUES (?, ?, ?, ?, ?, ?)`,
      [quote.id, quote.customer, quote.project, quote.status, quote.estimated_value, quote.created_date]
    );
    return quote;
  }

  async updateStatus(id: string, status: string): Promise<boolean> {
    const result = await db.run(`UPDATE QuoteRequest SET status = ? WHERE id = ?`, [status, id]);
    return (result.changes ?? 0) > 0;
  }

  async saveAnalysis(analysis: AnalysisResult): Promise<void> {
    await db.run(
      `INSERT INTO AnalysisResult (quote_id, risk, confidence, missing_items, analyzed_at) VALUES (?, ?, ?, ?, ?)`,
      [analysis.quote_id, analysis.risk, analysis.confidence, JSON.stringify(analysis.missing_items), analysis.analyzed_at]
    );
  }
}