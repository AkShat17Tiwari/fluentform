export interface PluginContext {
  registerRoute: (path: string, handler: any) => void;
  registerProvider: (type: string, provider: any) => void;
  getProvider: <T>(type: string) => T | undefined;
}

export interface Plugin {
  id: string;
  version: string;
  name: string;
  dependencies?: string[];
  initialize: (context: PluginContext) => Promise<void> | void;
  destroy?: () => Promise<void> | void;
}

export interface AIProvider {
  name: string;
  analyze: (audio: Buffer) => Promise<any>;
}

export interface AnalyticsProvider {
  name: string;
  trackEvent: (eventName: string, payload: any) => void;
}
