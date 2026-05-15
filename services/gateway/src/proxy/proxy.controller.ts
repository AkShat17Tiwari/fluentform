import { Controller, All, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { ProxyService } from './proxy.service';
import { AuthGuard } from '../common/auth.guard';

@Controller('api/v1')
export class ProxyController {
  constructor(private readonly proxyService: ProxyService) {}

  // Auth routes (public)
  @All('auth/*')
  async proxyAuth(@Req() req: Request, @Res() res: Response) {
    return this.proxyService.forwardRequest(req, res, 'auth');
  }

  // Pronunciation routes (protected)
  @All('sessions/*')
  @UseGuards(AuthGuard)
  async proxySessions(@Req() req: Request, @Res() res: Response) {
    return this.proxyService.forwardRequest(req, res, 'pronunciation');
  }

  // Speech routes (protected)
  @All('speech/*')
  @UseGuards(AuthGuard)
  async proxySpeech(@Req() req: Request, @Res() res: Response) {
    return this.proxyService.forwardRequest(req, res, 'speech');
  }

  // Analytics routes (protected)
  @All('analytics/*')
  @UseGuards(AuthGuard)
  async proxyAnalytics(@Req() req: Request, @Res() res: Response) {
    return this.proxyService.forwardRequest(req, res, 'analytics');
  }
}
