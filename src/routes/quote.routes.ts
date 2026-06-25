import { Router } from 'express';
import { QuoteController } from '../controllers/quote.controller';
import { validate } from '../middleware/validation.middleware';
import { createQuoteSchema, updateStatusSchema } from '../utils/schemas';

const router = Router();
const controller = new QuoteController();

router.get('/', controller.getQuotes);
router.get('/:id', controller.getQuoteById);
router.post('/', validate(createQuoteSchema), controller.createQuote);
router.patch('/:id/status', validate(updateStatusSchema), controller.updateStatus);
router.post('/:id/analyze', controller.analyzeQuote);

export default router;