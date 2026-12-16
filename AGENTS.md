# AGENTS.md

Instructions for AI coding agents (Claude Code, OpenCode, Copilot, …) and humans working on this service.

NestJS 12 on Fastify, Node 26, TypeScript 6, pnpm 9. Tests with vitest; lint and format with oxlint and oxfmt; git hooks with lefthook.

## Commands

| Task                                   | Command                                     |
| -------------------------------------- | ------------------------------------------- |
| Install (also installs git hooks)      | `pnpm install`                              |
| Lint / auto-fix                        | `pnpm run lint` / `pnpm run lint:fix`       |
| Format / check                         | `pnpm run format` / `pnpm run format:check` |
| All tests + global coverage gate (80%) | `pnpm run test`                             |
| Unit or e2e only                       | `pnpm run test:unit` / `pnpm run test:e2e`  |
| Build                                  | `pnpm run build`                            |

Do not run `pnpm run dev` in the foreground: it never exits. To run the service, use Docker (below).

## Architecture

Read [ADR 0001](docs/adr/0001-hexagonal-architecture.md) before adding code.

- `src/contexts/<name>/`: one feature/bounded context, split in layers:
  - `domain/`: entities, value objects and ports (interfaces). Plain TypeScript.
  - `application/`: use cases. Plain TypeScript, depends only on `domain/`.
  - `infrastructure/`: adapters implementing ports (DB, HTTP clients, in-memory).
  - `api/`: Nest controllers, one per resource (e.g. `UserController`).
  - `<name>.module.ts`: wires everything with factories and DI tokens.
- `src/core/`: cross-cutting app pieces (health, logger, config).
- `src/shared/`: framework-free domain code reused across contexts.

`src/contexts/users` is the reference example. To add a context, follow [`.claude/skills/new-context/SKILL.md`](.claude/skills/new-context/SKILL.md).

Rules (enforced by oxlint, they fail pre-commit and CI):

- `domain/` and `application/` never import `@nestjs/*` or outer layers.
- `shared/` never imports `@nestjs/*`, `@contexts/*` or `@core/*`.
- No import cycles.

Conventions:

- Controllers hold no logic. One controller per resource, one method per endpoint named after the action (`list`, `create`, `findById`…); each method only receives the input, calls one use case and maps the result (or domain errors) to the response.
- Use cases are one class per operation (`ListUsers`, `CreateUser`) with a single `run()` method.

- Inject with explicit tokens: `@Inject(ListUsers)`, `@Inject(USER_REPOSITORY)`. Do not rely on implicit type-based injection.
- Use the path aliases (`@contexts/…`, `@core/…`, `@shared/…`, `@tests/…`) across modules; relative imports only inside a context.

## Tests

- Unit tests mirror `src/` under `tests/unit/src/…` (e.g. `tests/unit/src/contexts/users/application/list-users.use-case.test.ts`). Mock ports with `createMock` from `@tests/utils/mock`.
- E2E tests live in `tests/e2e/<context>.test.ts` and boot `AppModule`.
- Every behavior change needs tests. Every new or changed endpoint needs an e2e test.
- Global coverage must stay ≥ 80% (`nyc.config.js`); `src/main.ts` is excluded.

## Definition of done

A change is done only when all of these pass locally:

```sh
pnpm run lint && pnpm run format:check && pnpm run test && pnpm run build
```

- Do not disable lint rules, skip tests or lower coverage thresholds to make a check pass. If a rule is wrong, say so and propose changing it.
- Do not bypass git hooks (`--no-verify`, `LEFTHOOK=0`).
- Optional manual check: run the service with Docker and `curl` the endpoint.

## Git

- Never commit or push directly to a shared branch (`main`, `develop`, …). Work on a branch and always open a PR against the branch you started from: if your branch came from `develop`, the PR targets `develop`.
- Commit messages and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `ci:`, …); commitlint and CI check them.
- Stage files by name (`git add <file>`), never `git add -A` or `git add .`.
- Agents: do not commit, push or open a PR without the human's explicit confirmation at that moment; a previous confirmation does not cover the next one. Leave changes uncommitted for review and say which files and message would go in.

## Docker

The dev service is `my-service-dev` (`docker-compose.yml`). Run commands from the repo root and keep the default project name (no `-p`).

- Start in the background: `docker compose up -d [--build] my-service-dev`. Never without `-d`.
- Logs: `docker compose logs --tail=200 my-service-dev`. Never `-f`.
- Status: `docker compose ps`. Restart: `docker compose restart my-service-dev`. Run inside: `docker compose exec -T my-service-dev <cmd>`.
- `node_modules` lives in a named volume that is not refreshed by rebuilding the image. After changing dependencies, reinstall inside it:
  `docker compose run --rm --no-deps -T --entrypoint sh my-service-dev -c 'pnpm install --frozen-lockfile --store-dir /app/node_modules/.pnpm-store'`, then restart.
- Ask before `docker compose down -v`, `docker volume rm`, `docker system prune` or deleting images: data is lost.

## Decisions and vocabulary

- Architecture decisions: [`docs/adr/`](docs/adr/). Read them before changing tooling or structure; they explain choices that look wrong without context (e.g. TypeScript 6 instead of 7).
- Domain terms: [`GLOSSARY.md`](GLOSSARY.md). Use its terms in code and docs.
- To record a decision or a term, follow [`.claude/skills/domain-modeling/SKILL.md`](.claude/skills/domain-modeling/SKILL.md).
