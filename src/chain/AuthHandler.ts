import { RequestHandler, ChainRequest, ChainResult } from './RequestHandler';

export class AuthHandler extends RequestHandler {
  protected process(request: ChainRequest): ChainResult {
    if (!request.sellerId) {
      return { success: false, error: 'You must be logged in to do this.' };
    }
    return { success: true };
  }
}