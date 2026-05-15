import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { Injectable } from '@nestjs/common';
import { getEnvOrDefault } from '@fluentform/utils';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor() {
    super({
      clientID: getEnvOrDefault('GOOGLE_CLIENT_ID', 'placeholder-id'),
      clientSecret: getEnvOrDefault('GOOGLE_CLIENT_SECRET', 'placeholder-secret'),
      callbackURL: getEnvOrDefault('GOOGLE_CALLBACK_URL', 'http://localhost:4001/auth/google/callback'),
      scope: ['email', 'profile'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any, done: VerifyCallback): Promise<any> {
    const { name, emails, photos, id } = profile;
    const user = {
      googleId: id,
      email: emails[0].value,
      displayName: name.givenName + ' ' + name.familyName,
      avatarUrl: photos[0].value,
    };
    done(null, user);
  }
}
