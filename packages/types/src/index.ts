// Re-export all contract types for convenience
export type * from '@fluentform/api-contracts';
export type { DomainEvent } from '@fluentform/event-contracts';
export { EventType, createEvent } from '@fluentform/event-contracts';

// ── Frontend-specific types ───────────────────

export type Theme = 'light' | 'dark' | 'system';

export interface AppConfig {
  apiBaseUrl: string;
  wsBaseUrl: string;
  environment: 'development' | 'staging' | 'production';
  featureFlags: FeatureFlags;
}

export interface FeatureFlags {
  offlineMode: boolean;
  edgeInference: boolean;
  azureSpeech: boolean;
  whisperTranscription: boolean;
  socialLogin: boolean;
  conversationMode: boolean;
}

// ── Audio types ───────────────────────────────

export interface AudioConfig {
  sampleRate: number;
  channels: number;
  bitDepth: number;
  noiseSuppression: boolean;
  autoGainControl: boolean;
  echoCancellation: boolean;
}

export interface AudioChunk {
  data: Float32Array;
  sampleRate: number;
  timestamp: number;
  index: number;
}

export interface RecorderState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  audioLevel: number;
  error: string | null;
}

// ── Navigation ────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  children?: NavItem[];
}

// ── WebSocket ─────────────────────────────────

export type WSMessageType =
  | 'audio_chunk'
  | 'assessment_result'
  | 'transcription'
  | 'error'
  | 'ping'
  | 'pong';

export interface WSMessage<T = unknown> {
  type: WSMessageType;
  payload: T;
  timestamp: number;
}

// ── Pagination ────────────────────────────────

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
