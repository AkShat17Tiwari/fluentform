import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import type { UserProfileDto } from '@fluentform/api-contracts';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findById(id: string): Promise<UserProfileDto | null> {
    const user = await this.usersRepository.findById(id);
    if (!user) return null;
    
    // Strip sensitive fields
    const { passwordHash, googleId, ...profile } = user as any;
    return profile;
  }
}
