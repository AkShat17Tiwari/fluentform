import { Injectable } from '@nestjs/common';
import type { UserProfileDto } from '@fluentform/api-contracts';

// In a real app, this would use Prisma or TypeORM
interface UserRecord extends UserProfileDto {
  passwordHash?: string;
  googleId?: string;
}

@Injectable()
export class UsersRepository {
  private users = new Map<string, UserRecord>();

  async create(user: Omit<UserRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<UserRecord> {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    
    const newUser: UserRecord = {
      ...user,
      id,
      createdAt: now,
      updatedAt: now,
    };
    
    this.users.set(id, newUser);
    return newUser;
  }

  async findByEmail(email: string): Promise<UserRecord | null> {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  }

  async findById(id: string): Promise<UserRecord | null> {
    return this.users.get(id) ?? null;
  }
  
  async findByGoogleId(googleId: string): Promise<UserRecord | null> {
    for (const user of this.users.values()) {
      if (user.googleId === googleId) {
        return user;
      }
    }
    return null;
  }

  async update(id: string, data: Partial<UserRecord>): Promise<UserRecord | null> {
    const user = await this.findById(id);
    if (!user) return null;
    
    const updated = { ...user, ...data, updatedAt: new Date().toISOString() };
    this.users.set(id, updated);
    return updated;
  }
}
