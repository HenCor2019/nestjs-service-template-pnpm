---
name: new-context
description: Add a new context (feature module) under src/contexts/ following the service's hexagonal layout, with its module wiring and unit/e2e tests. Use when asked to create a new context, module, feature, resource or endpoint group.
---

# New context

Follow [ADR 0001](../../../docs/adr/0001-hexagonal-architecture.md) and copy the shape of `src/contexts/users`, the reference example.

## 1. Clarify

- The context name (singular, kebab-case, e.g. `invoice`) and what it does.
- Which use cases and endpoints are needed now. Create only the layers they need; do not add empty folders or placeholder code.
- New domain terms: check `GLOSSARY.md` and add them with the domain-modeling skill.

## 2. Create the layers

Under `src/contexts/<name>/`:

| Layer             | Files                                                                               | Rules                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `domain/`         | `<name>.ts` (entity with `toPrimitives()`), `<name>.repository.ts` (port interface) | Plain TS. No `@nestjs/*`, no outer layers.                                                                         |
| `application/`    | `<verb>-<name>.use-case.ts` (class with `run()`, ports via constructor)             | Plain TS. Depends only on `domain/`.                                                                               |
| `infrastructure/` | `<adapter>-<name>.repository.ts` implementing the port                              | May use Nest or libraries.                                                                                         |
| `api/`            | `<name>.controller.ts` (one per resource)                                           | No logic. One method per endpoint named after the action (`list`, `create`): call one use case, map to primitives. |

## 3. Wire the module

In `src/contexts/<name>/<name>.module.ts`:

- Export a `Symbol` DI token per port (e.g. `INVOICE_REPOSITORY`).
- Provide the adapter under that token, and each use case with `useFactory` + `inject: [TOKEN]`.
- In controllers inject with explicit tokens: `@Inject(ListInvoices)`.
- Import the module in `src/app.module.ts`.

## 4. Tests

- Unit, mirroring `src/` under `tests/unit/src/contexts/<name>/…`: one file per use case (mock ports with `createMock` from `@tests/utils/mock`), adapter and controller.
- E2E: `tests/e2e/<name>.test.ts` booting `AppModule`, one test per endpoint (copy `tests/e2e/users.test.ts`).

## 5. Verify

```sh
pnpm run lint && pnpm run format:check && pnpm run test && pnpm run build
```

All must pass, including the 80% global coverage gate. Fix the code, not the rules.
