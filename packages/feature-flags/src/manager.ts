// Type definitions
export interface UserContext {
  id: string;
  email?: string;
  roles?: string[];
  country?: string;
}

export interface FeatureFlagDefinition {
  id: string;
  enabled: boolean;
  environments?: ('development' | 'staging' | 'production')[];
  rolloutPercentage?: number; // 0-100
  targetUsers?: string[]; // user IDs
  targetRoles?: string[];
}

export class FeatureFlagManager {
  private static instance: FeatureFlagManager;
  private flags: Map<string, FeatureFlagDefinition> = new Map();
  private environment: 'development' | 'staging' | 'production' = 'development';

  private constructor() {}

  public static getInstance(): FeatureFlagManager {
    if (!FeatureFlagManager.instance) {
      FeatureFlagManager.instance = new FeatureFlagManager();
    }
    return FeatureFlagManager.instance;
  }

  public init(environment: 'development' | 'staging' | 'production', flags: FeatureFlagDefinition[]) {
    this.environment = environment;
    flags.forEach(flag => this.flags.set(flag.id, flag));
  }

  public isEnabled(flagId: string, userCtx?: UserContext, fallback = false): boolean {
    const flag = this.flags.get(flagId);
    if (!flag) return fallback;

    // 1. Check master switch
    if (!flag.enabled) return false;

    // 2. Check environment
    if (flag.environments && !flag.environments.includes(this.environment)) {
      return false;
    }

    // 3. Check exact user targeting
    if (userCtx && flag.targetUsers && flag.targetUsers.includes(userCtx.id)) {
      return true;
    }

    // 4. Check role targeting
    if (userCtx?.roles && flag.targetRoles) {
      const hasRole = userCtx.roles.some(role => flag.targetRoles!.includes(role));
      if (hasRole) return true;
    }

    // 5. Check staged rollout
    if (flag.rolloutPercentage !== undefined && userCtx) {
      // Deterministic hashing based on userId + flagId
      const hash = this.simpleHash(`${userCtx.id}-${flagId}`);
      if ((hash % 100) < flag.rolloutPercentage) {
        return true;
      } else {
        return false;
      }
    }

    // Default to true if enabled globally and no specific targeting restricted it
    if (!flag.targetUsers && !flag.targetRoles && flag.rolloutPercentage === undefined) {
      return true;
    }

    return false;
  }

  private simpleHash(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }
}

export const featureFlags = FeatureFlagManager.getInstance();
