/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** MinuteWork API base URL */
  readonly VITE_API_BASE_URL?: string;
  /** Dev API key (local development only) */
  readonly VITE_DEV_API_KEY?: string;
  /** App name displayed in UI */
  readonly VITE_APP_NAME?: string;
  /** Default theme (default | dark | brand-example) */
  readonly VITE_DEFAULT_THEME?: string;
  /** Enable debug mode */
  readonly VITE_DEBUG?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
