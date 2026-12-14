import { Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import {
  FastifyAdapter,
  NestFastifyApplication,
} from "@nestjs/platform-fastify";

import { AppModule } from "./app.module";

/**
 * Bootstraps the NestJS application.
 *
 * Creates the application instance using the Fastify adapter, resolves the
 * listening port from the configuration (defaulting to `3000`), and starts the
 * HTTP server bound to `0.0.0.0` so it is reachable from outside the container.
 *
 * @returns A promise that resolves once the server is listening.
 */
async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  const configService = app.get(ConfigService);
  const port = configService.get<string>("PORT", "3000");

  await app.listen(port, "0.0.0.0");

  const logger = app.get(Logger);
  logger.log(`App is ready and listening on port ${port} 🚀`);
}

bootstrap().catch(handleError);

/**
 * Logs an unexpected error and terminates the process with a failure code.
 *
 * Used as the last-resort handler for both bootstrap rejections and uncaught
 * exceptions, ensuring the process does not keep running in an invalid state.
 *
 * @param error - The error or value that triggered the failure.
 */
function handleError(error: unknown) {
  // oxlint-disable-next-line no-console
  console.error(error);
  // oxlint-disable-next-line unicorn/no-process-exit
  process.exit(1);
}

process.on("uncaughtException", handleError);
