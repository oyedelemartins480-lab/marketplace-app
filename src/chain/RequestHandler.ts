export interface ChainRequest {
  [key: string]: unknown;
}

export interface ChainResult {
  success: boolean;
  error?: string;
}

export abstract class RequestHandler {
  private nextHandler: RequestHandler | null = null;

  setNext(handler: RequestHandler): RequestHandler {
    this.nextHandler = handler;
    return handler; // allows chaining: a.setNext(b).setNext(c)
  }

  handle(request: ChainRequest): ChainResult {
    const result = this.process(request);
    if (!result.success) {
      return result;
    }
    if (this.nextHandler) {
      return this.nextHandler.handle(request);
    }
    return { success: true };
  }

  protected abstract process(request: ChainRequest): ChainResult;
}