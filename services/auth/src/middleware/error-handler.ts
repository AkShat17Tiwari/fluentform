import type { Request, Response, NextFunction } from 'express';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error('[auth] error:', err.message);
  const statusCode = err.message.includes('Invalid') ? 401 : err.message.includes('already') ? 409 : 500;
  res.status(statusCode).json({
    success: false,
    error: { code: statusCode === 401 ? 'UNAUTHORIZED' : 'ERROR', message: err.message },
  });
}
