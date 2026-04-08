/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WP_GRAPHQL_URL: string;
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
