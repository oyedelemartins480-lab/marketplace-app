export function withLogging<Args extends unknown[], Return>(
  label: string,
  fn: (...args: Args) => Promise<Return>
): (...args: Args) => Promise<Return> {
  return async (...args: Args): Promise<Return> => {
    console.log(`[${label}] called with:`, args);
    const start = Date.now();
    try {
      const result = await fn(...args);
      console.log(`[${label}] succeeded in ${Date.now() - start}ms`);
      return result;
    } catch (err) {
      console.log(`[${label}] failed after ${Date.now() - start}ms:`, err);
      throw err;
    }
  };
}