# Stay on TypeScript 6

We pin `typescript@^6` even though TypeScript 7 is out. TypeScript 7 (the native Go port) no longer ships the classic JavaScript compiler API, which `ts-node-dev` (the `dev` script), `ts-node` (the coverage script) and the Nest CLI type checker (`nest build` with `typeCheck`) depend on, and `@nestjs/schematics` 12 still declares a `typescript@^6` peer. Upgrade when the Nest CLI and schematics accept TypeScript 7; Dependabot will surface it.

## Consequences

- Type-aware linting already runs on the TypeScript 7 engine through `oxlint-tsgolint`, which is why `tsconfig.json` has no `baseUrl` (tsgolint rejects it) and `paths` start with `./`.
