import pino, { Logger as PinoInstance } from 'pino';
import { envConfig, EnvConfigService } from '../../config/env.config';

export class Logger {
  private logger: PinoInstance;

  private constructor(
    private readonly env: EnvConfigService,
    private readonly context: string
  ) {
    this.logger = pino({
      base: {
        context: this.context,
      },
      msgPrefix: `[${context}] `,
      level: this.env.get('LOG_LEVEL') || 'info',
      // Gunakan pino-pretty kalau di mode development biar enak dibaca
      transport: this.env.get('APP_ENV') !== 'production'
        ? {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:standard',
            ignore: 'pid,hostname,context',
          },
        }
        : undefined,
    });
  }

  public static create(context: string): Logger {
    return new Logger(envConfig, context);
  }

  public info(message: string, payload: Record<string, unknown> = {}): void {
    this.logger.info(payload, message);
  }

  public warn(message: string, payload: Record<string, unknown> = {}): void {
    this.logger.warn(payload, message);
  }

  public error(message: string, error?: Error | unknown, payload: Record<string, unknown> = {}): void {
    this.logger.error({ err: error, ...payload }, message);
  }

  public debug(message: string, payload: Record<string, unknown> = {}): void {
    this.logger.debug(payload, message);
  }

  // Method buat handle log umum (seperti console.log)
  public log(message: string): void {
    this.info(message);
  }
}