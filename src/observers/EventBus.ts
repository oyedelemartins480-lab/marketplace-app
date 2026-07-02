type Listener<T = unknown> = (payload: T) => void;

class EventBusSingleton {
  private static instance: EventBusSingleton;
  private listeners: Map<string, Listener[]> = new Map();

  private constructor() {}

  static getInstance(): EventBusSingleton {
    if (!EventBusSingleton.instance) {
      EventBusSingleton.instance = new EventBusSingleton();
    }
    return EventBusSingleton.instance;
  }

  subscribe<T>(event: string, listener: Listener<T>): () => void {
    const existing = this.listeners.get(event) ?? [];
    this.listeners.set(event, [...existing, listener as Listener]);

    // returns an "unsubscribe" function for cleanup
    return () => {
      const current = this.listeners.get(event) ?? [];
      this.listeners.set(event, current.filter((l) => l !== listener));
    };
  }

  publish<T>(event: string, payload: T): void {
    const listeners = this.listeners.get(event) ?? [];
    listeners.forEach((listener) => listener(payload));
  }
}

export const EventBus = EventBusSingleton.getInstance();