export function withRetry<Args extends unknown[], Return>(
  fn: (...args: Args) => Promise<Return>,
  maxAttempts: number = 3,
  delayMs: number = 500
): (...args: Args) => Promise<Return> {
  return async (...args: Args): Promise<Return> => {
    let lastError: unknown;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn(...args);
      } catch (err) {
        lastError = err;
        console.log(`[Retry] attempt ${attempt}/${maxAttempts} failed`);
        if (attempt < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
      }
    }

    throw lastError;
  };
}