import Elysia from "elysia"
import { envConfig } from "./core/config/env.config"
import { Logger } from "./core/infrastructure/logger/logger"
import { elysiaApp } from "./app"
import { env } from "bun"

function bootstrap() {
  // Load Environment Variables
  envConfig.init()

  const logger = Logger.create('Server')

  const server = new Elysia({
    prefix: envConfig.get('HTTP_PREFIX'),
    name: envConfig.get('APP_NAME'),
  })
    .use(elysiaApp)
    .listen(envConfig.get('HTTP_PORT'), () => {
      logger.info(`Server is running on port ${envConfig.get('HTTP_PORT')}`, {
        appName: envConfig.get('APP_NAME'),
        environment: envConfig.get('APP_ENV'),
      })
    })
}

bootstrap()