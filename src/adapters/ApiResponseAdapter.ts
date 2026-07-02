export const ApiResponseAdapter = {
  /**
   * Safely reads a field from raw backend JSON, falling back to a default
   * if the field is missing or backend uses a slightly different key.
   */
  field<T>(raw: Record<string, unknown>, keys: string[], fallback: T): T {
    for (const key of keys) {
      if (raw[key] !== undefined && raw[key] !== null) {
        return raw[key] as T;
      }
    }
    return fallback;
  },
};