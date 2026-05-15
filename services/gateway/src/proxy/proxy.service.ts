import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Request, Response } from 'express';
import { config } from '../config/env';
import { catchError, lastValueFrom } from 'rxjs';

@Injectable()
export class ProxyService {
  private serviceMap: Record<string, string> = {
    auth: config.authServiceUrl,
    pronunciation: config.pronunciationServiceUrl,
    speech: config.speechServiceUrl,
    analytics: config.analyticsServiceUrl,
  };

  constructor(private readonly httpService: HttpService) {}

  async forwardRequest(req: Request, res: Response, targetService: string) {
    const targetBaseUrl = this.serviceMap[targetService];
    if (!targetBaseUrl) {
      throw new InternalServerErrorException(`Unknown service target: ${targetService}`);
    }

    // Rewrite path: /api/v1/auth/login -> /auth/login
    // We strip the /api/v1 part so internal services can mount cleanly
    const rewrittenPath = req.url.replace('/api/v1', '');
    const targetUrl = `${targetBaseUrl}${rewrittenPath}`;

    const headers = { ...req.headers };
    delete headers.host; // prevent host mismatch

    try {
      const response = await lastValueFrom(
        this.httpService.request({
          url: targetUrl,
          method: req.method,
          data: req.body,
          headers,
          responseType: 'stream',
        }).pipe(
          catchError((e) => {
            // Forward the axios error response if it exists
            if (e.response) {
               res.status(e.response.status);
               e.response.data.pipe(res);
               return [] as any; 
            }
            throw e;
          })
        )
      );
      
      if (response && response.status) {
         res.status(response.status);
         Object.entries(response.headers).forEach(([key, value]) => {
           res.setHeader(key, value as string);
         });
         response.data.pipe(res);
      }
    } catch (err: any) {
      // If it's a network error (e.g. connection refused)
      res.status(502).json({
        success: false,
        error: {
          code: 'BAD_GATEWAY',
          message: 'Upstream service is unreachable',
          details: err.message,
        }
      });
    }
  }
}
