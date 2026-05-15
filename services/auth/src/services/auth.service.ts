import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import type { UserRepository } from '../repositories/user.repository';
import type { RegisterRequest, LoginRequest, AuthTokens, UserProfile } from '@fluentform/api-contracts';
import { getEnvOrDefault } from '@fluentform/utils';

const JWT_SECRET = getEnvOrDefault('JWT_SECRET', 'dev-secret-change-in-production');
const JWT_EXPIRES = '15m';
const REFRESH_EXPIRES = '7d';

export class AuthService {
  constructor(private readonly userRepo: UserRepository) {}

  async register(data: RegisterRequest): Promise<AuthTokens> {
    const existing = await this.userRepo.findByEmail(data.email);
    if (existing) throw new Error('Email already registered');

    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await this.userRepo.create({ ...data, passwordHash });
    return this.generateTokens(user.id, user.email);
  }

  async login(data: LoginRequest): Promise<AuthTokens> {
    const user = await this.userRepo.findByEmail(data.email);
    if (!user) throw new Error('Invalid credentials');

    const valid = await bcrypt.compare(data.password, user.passwordHash);
    if (!valid) throw new Error('Invalid credentials');

    return this.generateTokens(user.id, user.email);
  }

  async refresh(token: string): Promise<AuthTokens> {
    try {
      const payload = jwt.verify(token, JWT_SECRET) as { sub: string; email: string };
      return this.generateTokens(payload.sub, payload.email);
    } catch {
      throw new Error('Invalid refresh token');
    }
  }

  async getProfile(userId: string): Promise<UserProfile | null> {
    return this.userRepo.findById(userId);
  }

  private generateTokens(userId: string, email: string): AuthTokens {
    const accessToken = jwt.sign({ sub: userId, email }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
    const refreshToken = jwt.sign({ sub: userId, email, type: 'refresh' }, JWT_SECRET, { expiresIn: REFRESH_EXPIRES });
    return { accessToken, refreshToken, expiresIn: 900 };
  }
}
