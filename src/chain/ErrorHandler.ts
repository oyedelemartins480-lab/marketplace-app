import { RequestHandler, ChainRequest, ChainResult } from './RequestHandler';

export class ErrorHandler extends RequestHandler {
  protected process(request: ChainRequest): ChainResult {
    // last stop in the chain — if we got here, everything else passed
    console.log('[Chain] request passed all checks:', request);
    return { success: true };
  }
}