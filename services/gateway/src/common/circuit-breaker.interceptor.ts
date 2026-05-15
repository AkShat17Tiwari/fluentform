import { Injectable, NestInterceptor, ExecutionContext, CallHandler, RequestTimeoutException, BadGatewayException } from '@nestjs/common';
import { Observable, throwError, TimeoutError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

// A simple Circuit Breaker / Retry interceptor
@Injectable()
export class CircuitBreakerInterceptor implements NestInterceptor {
  private state = 'CLOSED'; // 'CLOSED', 'OPEN', 'HALF_OPEN'
  private failureCount = 0;
  private readonly FAILURE_THRESHOLD = 5;
  private readonly RESET_TIMEOUT = 10000;
  private lastFailureTime = 0;

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.lastFailureTime > this.RESET_TIMEOUT) {
        this.state = 'HALF_OPEN';
      } else {
        return throwError(() => new BadGatewayException('Service temporarily unavailable (Circuit Breaker OPEN)'));
      }
    }

    return next.handle().pipe(
      timeout(5000), // 5s timeout
      catchError(err => {
        if (err instanceof TimeoutError) {
          this.recordFailure();
          return throwError(() => new RequestTimeoutException('Service Request Timeout'));
        }
        
        // Only count 5xx errors towards circuit breaker
        if (err.status >= 500 || err.code === 'ECONNREFUSED') {
          this.recordFailure();
        } else if (this.state === 'HALF_OPEN') {
          this.resetCircuit();
        }

        return throwError(() => err);
      })
    );
  }

  private recordFailure() {
    this.failureCount++;
    this.lastFailureTime = Date.now();
    if (this.failureCount >= this.FAILURE_THRESHOLD) {
      this.state = 'OPEN';
    }
  }

  private resetCircuit() {
    this.state = 'CLOSED';
    this.failureCount = 0;
  }
}
