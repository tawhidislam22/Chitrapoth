declare module 'tsup' {
  /** Minimal typings for `tsup` config used by this repo */
  export type TsupConfig = Record<string, any>;
  export function defineConfig(config: TsupConfig): TsupConfig;
  export default defineConfig;
}
