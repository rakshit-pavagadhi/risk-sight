import { Request, Response, NextFunction } from 'express';
import { QuoteService } from '../services/quote.service';

export class QuoteController {
  private quoteService = new QuoteService();

  getQuotes = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const search = req.query.search as string;
      
      const quotes = await this.quoteService.getQuotes(page, limit, search);
      res.json(quotes);
    } catch (error) { next(error); }
  };

  getQuoteById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.quoteService.getQuoteById(req.params.id);
      res.json(result);
    } catch (error) { next(error); }
  };

  createQuote = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const quote = await this.quoteService.createQuote(req.body);
      res.status(201).json(quote);
    } catch (error) { next(error); }
  };

  updateStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.quoteService.updateQuoteStatus(req.params.id, req.body.status);
      res.json(result);
    } catch (error) { next(error); }
  };

  analyzeQuote = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.quoteService.analyzeQuote(req.params.id);
      res.json(result);
    } catch (error) { next(error); }
  };
}