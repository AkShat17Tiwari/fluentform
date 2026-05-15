import type { Request, Response } from 'express';
import type { AuthService } from '../services/auth.service';
import type { RegisterRequest, LoginRequest, RefreshTokenRequest } from '@fluentform/api-contracts';

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  async register(req: Request, res: Response) {
    const body = req.body as RegisterRequest;
    const tokens = await this.authService.register(body);
    res.status(201).json({ success: true, data: tokens });
  }

  async login(req: Request, res: Response) {
    const body = req.body as LoginRequest;
    const tokens = await this.authService.login(body);
    res.json({ success: true, data: tokens });
  }

  async refresh(req: Request, res: Response) {
    const body = req.body as RefreshTokenRequest;
    const tokens = await this.authService.refresh(body.refreshToken);
    res.json({ success: true, data: tokens });
  }

  async me(req: Request, res: Response) {
    const userId = (req as any).user?.sub;
    if (!userId) return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'No token' } });
    const profile = await this.authService.getProfile(userId);
    res.json({ success: true, data: profile });
  }
}
