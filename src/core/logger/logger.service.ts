import { Injectable, LoggerService } from '@nestjs/common';

type LogLevel = 'log' | 'error' | 'warn' | 'debug' | 'verbose';

@Injectable()
export class AppLogger implements LoggerService {
  log(message: string, context?: string): void {
    this.write('log', message, context);
  }

  error(message: string, trace?: string, context?: string): void {
    this.write('error', message, context, trace);
  }

  warn(message: string, context?: string): void {
    this.write('warn', message, context);
  }

  debug(message: string, context?: string): void {
    this.write('debug', message, context);
  }

  verbose(message: string, context?: string): void {
    this.write('verbose', message, context);
  }

  private write(level: LogLevel, message: string, context?: string, trace?: string): void {
    const timestamp = new Date().toISOString();
    const ctx = context ? ` ${context}` : '';

    if (process.env.LOG_PRETTY !== 'false') {
      const levelLabel = level.toUpperCase().padEnd(7, ' ');
      const line = `[${timestamp}] ${levelLabel}${ctx} ${message}`;
      if (level === 'error') {
        console.error(line);
        if (trace) {
          console.error(trace);
        }
        return;
      }
      console.log(line);
      return;
    }

    const payload = { level, message, context, trace, timestamp };
    if (level === 'error') {
      console.error(JSON.stringify(payload));
      return;
    }
    console.log(JSON.stringify(payload));
  }
}
