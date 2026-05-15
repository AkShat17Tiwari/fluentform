import type { UserProfile, RegisterRequest } from '@fluentform/api-contracts';

// In-memory store for development; swap with Prisma/Postgres adapter in production
interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  displayName: string;
  avatarUrl: string | null;
  nativeLanguage: string;
  targetLanguage: string;
  proficiencyLevel: 'beginner' | 'intermediate' | 'advanced' | 'native';
  preferences: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export class UserRepository {
  private users: Map<string, UserRecord> = new Map();

  async create(data: RegisterRequest & { passwordHash: string }): Promise<UserRecord> {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const user: UserRecord = {
      id,
      email: data.email,
      passwordHash: data.passwordHash,
      displayName: data.displayName,
      avatarUrl: null,
      nativeLanguage: data.nativeLanguage ?? 'en',
      targetLanguage: data.targetLanguage ?? 'en',
      proficiencyLevel: 'beginner',
      preferences: {},
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(id, user);
    return user;
  }

  async findByEmail(email: string): Promise<UserRecord | null> {
    for (const user of this.users.values()) {
      if (user.email === email) return user;
    }
    return null;
  }

  async findById(id: string): Promise<UserProfile | null> {
    const user = this.users.get(id);
    if (!user) return null;
    const { passwordHash, ...profile } = user;
    return profile;
  }
}
