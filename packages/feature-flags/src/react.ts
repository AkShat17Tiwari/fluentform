import { useState, useEffect, createContext, useContext } from 'react';
import { featureFlags, UserContext } from './manager';

// Context to provide user context globally for React components
export const FeatureFlagContext = createContext<UserContext | undefined>(undefined);

export function useFeatureFlag(flagId: string, fallback = false): boolean {
  const userCtx = useContext(FeatureFlagContext);
  const [enabled, setEnabled] = useState(() => featureFlags.isEnabled(flagId, userCtx, fallback));

  useEffect(() => {
    // In a real system, you might listen for flag updates (SSE/WebSocket) here
    // For now, we just evaluate it once on mount/context change
    setEnabled(featureFlags.isEnabled(flagId, userCtx, fallback));
  }, [flagId, userCtx, fallback]);

  return enabled;
}
