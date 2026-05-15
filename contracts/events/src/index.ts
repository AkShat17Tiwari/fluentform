// ── Event-driven communication contracts ──────
// Every cross-service event MUST be defined here.
// Services emit/consume events through these payloads only.

export enum EventType {
  // Auth domain
  USER_REGISTERED = 'user.registered',
  USER_LOGGED_IN = 'user.logged_in',
  USER_PROFILE_UPDATED = 'user.profile_updated',
  USER_DELETED = 'user.deleted',

  // Session domain
  SESSION_CREATED = 'session.created',
  SESSION_COMPLETED = 'session.completed',
  SESSION_ABANDONED = 'session.abandoned',

  // Pronunciation domain
  ASSESSMENT_STARTED = 'assessment.started',
  ASSESSMENT_COMPLETED = 'assessment.completed',
  ASSESSMENT_FAILED = 'assessment.failed',

  // Speech domain
  AUDIO_RECEIVED = 'speech.audio_received',
  TRANSCRIPTION_COMPLETED = 'speech.transcription_completed',

  // Analytics domain
  STREAK_UPDATED = 'analytics.streak_updated',
  XP_EARNED = 'analytics.xp_earned',
  WORD_MASTERED = 'analytics.word_mastered',
  LEVEL_UP = 'analytics.level_up',
}

// ── Base Event ────────────────────────────────
export interface DomainEvent<T = unknown> {
  id: string;
  type: EventType;
  timestamp: string;
  version: number;
  source: string;
  correlationId: string;
  payload: T;
}

// ── Auth Event Payloads ───────────────────────
export interface UserRegisteredPayload {
  userId: string;
  email: string;
  displayName: string;
  nativeLanguage: string;
  targetLanguage: string;
}

export interface UserLoggedInPayload {
  userId: string;
  ip: string;
  userAgent: string;
}

export interface UserProfileUpdatedPayload {
  userId: string;
  changes: Record<string, unknown>;
}

// ── Session Event Payloads ────────────────────
export interface SessionCreatedPayload {
  sessionId: string;
  userId: string;
  targetText: string;
  targetLanguage: string;
  sessionType: string;
}

export interface SessionCompletedPayload {
  sessionId: string;
  userId: string;
  durationSeconds: number;
  overallScore: number;
}

// ── Pronunciation Event Payloads ──────────────
export interface AssessmentCompletedPayload {
  sessionId: string;
  userId: string;
  overallScore: number;
  accuracyScore: number;
  fluencyScore: number;
  prosodyScore: number;
  wordCount: number;
}

export interface AssessmentFailedPayload {
  sessionId: string;
  userId: string;
  errorCode: string;
  errorMessage: string;
}

// ── Speech Event Payloads ─────────────────────
export interface AudioReceivedPayload {
  sessionId: string;
  chunkIndex: number;
  sampleRate: number;
  durationMs: number;
}

export interface TranscriptionCompletedPayload {
  sessionId: string;
  recognizedText: string;
  confidence: number;
  languageCode: string;
}

// ── Analytics Event Payloads ──────────────────
export interface StreakUpdatedPayload {
  userId: string;
  currentStreak: number;
  longestStreak: number;
}

export interface XpEarnedPayload {
  userId: string;
  amount: number;
  reason: string;
  totalXp: number;
}

export interface WordMasteredPayload {
  userId: string;
  word: string;
  language: string;
  bestScore: number;
}

export interface LevelUpPayload {
  userId: string;
  newLevel: string;
  previousLevel: string;
}

// ── Event Factory ─────────────────────────────
export function createEvent<T>(
  type: EventType,
  source: string,
  payload: T,
  correlationId?: string
): DomainEvent<T> {
  return {
    id: crypto.randomUUID(),
    type,
    timestamp: new Date().toISOString(),
    version: 1,
    source,
    correlationId: correlationId ?? crypto.randomUUID(),
    payload,
  };
}
