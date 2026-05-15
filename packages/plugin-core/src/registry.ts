import { Plugin, PluginContext } from './types';

export class PluginRegistry {
  private plugins: Map<string, Plugin> = new Map();
  private providers: Map<string, any[]> = new Map();
  private routes: Map<string, any> = new Map();

  private context: PluginContext = {
    registerRoute: (path, handler) => {
      this.routes.set(path, handler);
    },
    registerProvider: (type, provider) => {
      if (!this.providers.has(type)) {
        this.providers.set(type, []);
      }
      this.providers.get(type)!.push(provider);
    },
    getProvider: <T>(type: string): T | undefined => {
      const typeProviders = this.providers.get(type);
      if (typeProviders && typeProviders.length > 0) {
        // Return the first registered provider of this type
        return typeProviders[0] as T;
      }
      return undefined;
    }
  };

  async loadPlugin(plugin: Plugin): Promise<void> {
    if (this.plugins.has(plugin.id)) {
      console.warn(`Plugin ${plugin.id} is already loaded.`);
      return;
    }

    if (plugin.dependencies) {
      for (const dep of plugin.dependencies) {
        if (!this.plugins.has(dep)) {
          throw new Error(`Missing dependency ${dep} for plugin ${plugin.id}`);
        }
      }
    }

    await plugin.initialize(this.context);
    this.plugins.set(plugin.id, plugin);
    console.log(`Plugin ${plugin.name} loaded successfully.`);
  }

  getRoutes() {
    return this.routes;
  }
}

// Global registry instance
export const registry = new PluginRegistry();
