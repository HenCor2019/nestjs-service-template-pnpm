import { Controller, Get, HttpCode, Inject, Logger } from "@nestjs/common";

/**
 * Exposes the health check endpoint used to verify that the service is up.
 *
 * Typically consumed by load balancers, orchestrators, or uptime monitors to
 * determine whether the instance is able to receive traffic.
 */
@Controller("health")
export class HealthController {
  constructor(@Inject(Logger) private readonly logger: Logger) {}

  /**
   * Handles `GET /health` requests.
   *
   * Logs the invocation and responds with HTTP `200` and a simple status
   * payload indicating the service is operational.
   *
   * @returns An object with the current service status.
   */
  @Get()
  @HttpCode(200)
  check() {
    this.logger.log("Health endpoint called!");
    return { status: "ok" };
  }
}
