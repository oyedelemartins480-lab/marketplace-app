import { RequestHandler, ChainRequest, ChainResult } from './RequestHandler';

export class ValidationHandler extends RequestHandler {
  protected process(request: ChainRequest): ChainResult {
    const title = request.title as string | undefined;
    const price = request.price as number | undefined;

    if (!title || title.trim().length === 0) {
      return { success: false, error: 'Title is required.' };
    }
    if (title.trim().length < 3) {
      return { success: false, error: 'Title must be at least 3 characters.' };
    }
    if (price === undefined || isNaN(price) || price <= 0) {
      return { success: false, error: 'Please enter a valid price.' };
    }

    return { success: true };
  }
}