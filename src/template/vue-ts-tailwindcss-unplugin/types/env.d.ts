/// <reference types="vite/client" />
/// <reference types="vue-router/auto-routes" />

// IntelliSense for TypeScript: https://vitejs.dev/guide/env-and-mode#intellisense-for-typescript
interface ImportMetaEnv {
  readonly VITE_CLI: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
