import { Request, Response, NextFunction } from 'express';

export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(`[Error] ${err.message}`, err);
  
  if (err.message === 'Quote not found') {
    return res.status(404).json({ error: err.message });
  }
  
  if (err.isFastApiError) {
    return res.status(502).json({ error: 'FastAPI service unavailable or returned an error' });
  }

  res.status(500).json({ error: 'Internal Server Error' });
};