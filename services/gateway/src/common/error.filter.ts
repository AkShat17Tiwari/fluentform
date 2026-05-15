import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalErrorFilter implements ExceptionFilter {
  private readonly logger = new Logger('GatewayError');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status = 
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message = 
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    this.logger.error(`[${status}] ${request.method} ${request.url} - ${JSON.stringify(message)}`);

    response.status(status).json({
      success: false,
      error: {
        code: typeof message === 'object' && (message as any).code ? (message as any).code : 'GATEWAY_ERROR',
        message: typeof message === 'object' && (message as any).message ? (message as any).message : message,
        details: typeof message === 'object' && (message as any).details ? (message as any).details : undefined,
        timestamp: new Date().toISOString(),
        path: request.url,
      },
    });
  }
}
