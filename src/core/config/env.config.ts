import { z } from 'zod'

const envConfigSchema = z.object({
  // Application Configuration
  APP_NAME: z.string().default('Learn ElysiaJS'),
  APP_ENV: z.enum(['development', 'production', 'test']).default('development'),

  // HTTP Configuration
  HTTP_PORT: z.string().default('8080'),
  HTTP_TIMEOUT: z.string().default('30s'),
  HTTP_PREFIX: z.string().default('/api'),

  // Logging Configuration
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),

  // Database Configuration
  DB_HOST: z.string().default('localhost'),
  DB_PORT: z.string().default('5432'),
  DB_NAME: z.string().default('learn_elysia'),
  DB_USER: z.string().default('learn_elysia_user'),
  DB_PASSWORD: z.string().default('learn_elysia_password'),

  // Redis Configuration
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.string().default('6379'),
  REDIS_PASSWORD: z.string().default('redispassword'),
  REDIS_DB: z.string().default('0'),
})

export type EnvConfigType = z.infer<typeof envConfigSchema>

export class EnvConfigService {
  private config: EnvConfigType | null = null

  public init(): void {
    if (this.config) {
      console.warn('[EnvConfigService] is already initialized. Skipping re-initialization.')
      return
    }

    const result = envConfigSchema.safeParse(process.env)

    if (result.success) {
      this.config = result.data
      console.log('[EnvConfigService] ✅ Environment variables loaded successfully.')
    } else {
      console.error('[EnvConfigService] ❌ Failed to load environment variables:', z.formatError(result.error))
      process.exit(1)
    }
  }

  public get<T extends keyof EnvConfigType>(key: T): EnvConfigType[T] {
    if (!this.config) {
      console.error('[EnvConfigService] Config not initialized. Call init() before accessing configuration.')
      throw new Error('EnvConfigService not initialized. Call init() before accessing configuration.')
    }
    return this.config[key]
  }
}

export const envConfig = new EnvConfigService()