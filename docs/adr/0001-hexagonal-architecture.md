# Lightweight hexagonal architecture per context

Each context in `src/contexts/` is split into `domain/`, `application/`, `infrastructure/` and `api/`. `domain/` and `application/` are plain TypeScript with no NestJS imports; the context module wires use cases and adapters with factories and DI tokens for the ports. `src/core/` holds cross-cutting app pieces (health, logger, config) and `src/shared/` holds framework-free domain code reused across contexts. We chose this so business logic stays out of controllers and testable without Nest, and so agents and people know where each piece goes. oxlint enforces the boundaries (`no-restricted-imports` per layer, `import/no-cycle`).

## Considered Options

- **Use cases with `@Injectable`**: less wiring code, but couples `application/` to Nest. Rejected to keep the rule simple: only `api/`, `infrastructure/` and modules import `@nestjs/*`.
- **Flat Nest modules (controller + service)**: simpler, but gives no guidance on where logic goes and lets it drift into controllers.
- **All four layers always**: rejected; a context creates only the layers it needs.

## Consequences

- Controllers hold no logic: one controller per resource with one method per endpoint, named after the action (`list`, `create`), each calling a single use case. Use cases are one class per operation with a single `run()`.

- Constructor injection uses explicit tokens (`@Inject(...)`). Besides being robust to `import type`, it avoids an uncoverable branch that decorator metadata emits, which would otherwise lower branch coverage.
