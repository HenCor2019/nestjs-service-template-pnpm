# Tests compile with Vite's Oxc transform, not SWC

vitest configs have no SWC plugin. Vite 8 compiles TypeScript with Oxc, which reads `experimentalDecorators` and `emitDecoratorMetadata` from `tsconfig.json` and emits the decorator metadata Nest needs; path aliases come from `resolve.tsconfigPaths`. Adding `unplugin-swc` back is unnecessary and pulls in a stale transitive `webpack`. SWC is still used for `nest build` (`nest-cli.json` builder, `.swcrc`).

## Considered Options

- **`unplugin-swc` (previous setup)**: needed while Vite used esbuild, which cannot emit decorator metadata. Dropped after verifying `design:paramtypes` is emitted without it.
