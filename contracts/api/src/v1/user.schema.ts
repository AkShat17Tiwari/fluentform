import { z } from 'zod';

export const UserRoleSchema = z.enum(['USER', 'ADMIN', 'TEACHER']);
export const ProficiencyLevelSchema = z.enum(['beginner', 'intermediate', 'advanced', 'native']);

export const UserProfileSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  displayName: z.string(),
  avatarUrl: z.string().url().nullable(),
  nativeLanguage: z.string(),
  targetLanguage: z.string(),
  proficiencyLevel: ProficiencyLevelSchema,
  roles: z.array(UserRoleSchema).default(['USER']),
  preferences: z.record(z.unknown()),
  isEmailVerified: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const UpdateProfileRequestSchema = UserProfileSchema.pick({
  displayName: true,
  nativeLanguage: true,
  targetLanguage: true,
  proficiencyLevel: true,
  avatarUrl: true,
  preferences: true,
}).partial();

export type UserRole = z.infer<typeof UserRoleSchema>;
export type ProficiencyLevel = z.infer<typeof ProficiencyLevelSchema>;
export type UserProfileDto = z.infer<typeof UserProfileSchema>;
export type UpdateProfileRequestDto = z.infer<typeof UpdateProfileRequestSchema>;
