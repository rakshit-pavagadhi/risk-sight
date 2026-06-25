import { Request, Response, NextFunction } from 'express';
import { z, AnyZodObject } from 'zod';

export const validate = (schema: AnyZodObject) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      return next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: 'Invalid Request',
          details: error.errors.map(e => ({ path: e.path.join('.'), message: e.message }))
        });
      }
      return next(error);
    }
  };