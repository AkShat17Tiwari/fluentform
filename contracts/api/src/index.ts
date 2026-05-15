// ── Shared API Contracts ──────────────────────────────────────────────
// This file exports versioned Zod schemas and their inferred TypeScript types.
// The frontend and backend communicate strictly via these typed contracts.

// Core wrappers
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
  };
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

export interface HealthCheckResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  version: string;
  uptime: number;
  services: Record<string, { status: string; latencyMs: number }>;
}

// v1 Exports
export * as v1 from './v1';

// Provide backward compatibility aliases to the previous loose types
import { RegisterRequestDto, LoginRequestDto, AuthTokensDto, RefreshTokenRequestDto } from './v1/auth.schema';
import { UserProfileDto, UpdateProfileRequestDto } from './v1/user.schema';

export type RegisterRequest = RegisterRequestDto;
export type LoginRequest = LoginRequestDto;
export type AuthTokens = AuthTokensDto;
export type RefreshTokenRequest = RefreshTokenRequestDto;
export type UserProfile = UserProfileDto;
export type UpdateProfileRequest = UpdateProfileRequestDto;

// (Keep old Session/Analytics loose types until they are migrated to Zod)
export type SessionType = 'free_practice' | 'guided_lesson' | 'word_drill' | 'conversation';
export interface CreateSessionRequest { targetText: string; targetLanguage?: string; sessionType?: SessionType; }
export interface PracticeSession { id: string; userId: string; sessionType: SessionType; targetText: string; targetLanguage: string; durationSeconds: number; overallScore: number | null; createdAt: string; }
export interface PronunciationScores { overallScore: number; accuracyScore: number; fluencyScore: number; prosodyScore: number; completenessScore: number; }
export interface WordAssessment { word: string; score: number; offsetMs: number; durationMs: number; errorType: 'none' | 'mispronunciation' | 'omission' | 'insertion' | null; }
export interface PhonemeAssessment { phoneme: string; score: number; offsetMs: number; durationMs: number; }
export interface AssessmentResult { sessionId: string; scores: PronunciationScores; words: WordAssessment[]; phonemes: PhonemeAssessment[]; recognizedText: string; feedback: Record<string, string>; }
export interface SubmitAudioRequest { sessionId: string; audioBlob: Blob; format?: 'wav' | 'webm' | 'ogg'; }
export interface DashboardStats { totalSessions: number; totalPracticeSeconds: number; averageScore: number; currentStreak: number; totalXp: number; wordsMastered: number; weeklyProgress: { day: string; score: number; sessions: number; }[]; }
