import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersRepository } from '../users/users.repository';
import type { RegisterRequestDto, LoginRequestDto, AuthTokensDto } from '@fluentform/api-contracts';
import { EventType, createEvent } from '@fluentform/event-contracts';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepo: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(data: RegisterRequestDto): Promise<AuthTokensDto> {
    const existing = await this.usersRepo.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await this.usersRepo.create({
      email: data.email,
      passwordHash,
      displayName: data.displayName,
      nativeLanguage: data.nativeLanguage,
      targetLanguage: data.targetLanguage,
      proficiencyLevel: 'beginner',
      roles: ['USER'],
      preferences: {},
      isEmailVerified: false,
      avatarUrl: null,
    });

    // Emit event
    const event = createEvent(EventType.USER_REGISTERED, 'auth-service', {
      userId: user.id,
      email: user.email,
      displayName: user.displayName,
      nativeLanguage: user.nativeLanguage,
      targetLanguage: user.targetLanguage,
    });
    console.log('[auth] Emitting event:', event.type);

    return this.generateTokens(user.id, user.email);
  }

  async login(data: LoginRequestDto): Promise<AuthTokensDto> {
    const user = await this.usersRepo.findByEmail(data.email);
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const valid = await bcrypt.compare(data.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Emit event
    const event = createEvent(EventType.USER_LOGGED_IN, 'auth-service', {
      userId: user.id,
      ip: 'unknown',
      userAgent: 'unknown',
    });
    console.log('[auth] Emitting event:', event.type);

    return this.generateTokens(user.id, user.email);
  }

  async googleLogin(googleUser: any): Promise<AuthTokensDto> {
    let user = await this.usersRepo.findByGoogleId(googleUser.googleId);
    
    if (!user) {
      user = await this.usersRepo.findByEmail(googleUser.email);
      if (user) {
         // Link google account to existing user
         user = await this.usersRepo.update(user.id, { googleId: googleUser.googleId, avatarUrl: googleUser.avatarUrl });
      } else {
        // Create new user
        user = await this.usersRepo.create({
          email: googleUser.email,
          googleId: googleUser.googleId,
          displayName: googleUser.displayName,
          avatarUrl: googleUser.avatarUrl,
          nativeLanguage: 'en',
          targetLanguage: 'en',
          proficiencyLevel: 'beginner',
          roles: ['USER'],
          preferences: {},
          isEmailVerified: true, // Google emails are verified
        });
      }
    }

    return this.generateTokens(user!.id, user!.email);
  }

  async refresh(refreshToken: string): Promise<AuthTokensDto> {
    try {
      const payload = this.jwtService.verify(refreshToken);
      if (payload.type !== 'refresh') {
         throw new UnauthorizedException('Invalid token type');
      }
      return this.generateTokens(payload.sub, payload.email);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private generateTokens(userId: string, email: string): AuthTokensDto {
    const accessToken = this.jwtService.sign(
      { sub: userId, email },
      { expiresIn: '15m' }
    );
    const refreshToken = this.jwtService.sign(
      { sub: userId, email, type: 'refresh' },
      { expiresIn: '7d' }
    );
    
    return { accessToken, refreshToken, expiresIn: 900 };
  }
}
