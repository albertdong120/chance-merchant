import "server-only";
import { readSettings, writeSettings } from "./store";

/**
 * The API keys. Each can come from the environment (.env) or from the Settings page, which saves to data/settings.json.
 * The environment wins, so a key set there can't be changed from the page. A key is only ever sent to its own vendor:
 * the browser gets keyStatus(), never the key.
 */
export type KeyName = "anthropic" | "openai";

const ENV: Record<KeyName, string> = { anthropic: "ANTHROPIC_API_KEY", openai: "OPENAI_API_KEY" };
export const isKeyName = (s: unknown): s is KeyName => s === "anthropic" || s === "openai";

const fromEnv = (name: KeyName) => process.env[ENV[name]]?.trim() || undefined;
const fromSettings = (name: KeyName) => {
  const v = readSettings()[name];
  return typeof v === "string" && v ? v : undefined;
};

export const apiKey = (name: KeyName): string | undefined => fromEnv(name) ?? fromSettings(name);

export interface KeyStatus {
  source: "env" | "settings" | null;
  /** the last four characters, to tell keys apart */
  last4: string | null;
}

export function keyStatus(name: KeyName): KeyStatus {
  const key = apiKey(name);
  return { source: fromEnv(name) ? "env" : key ? "settings" : null, last4: key ? key.slice(-4) : null };
}

/** Save a key from the Settings page, or remove it with null. */
export function saveKey(name: KeyName, key: string | null) {
  const { [name]: _, ...rest } = readSettings();
  writeSettings(key ? { ...rest, [name]: key } : rest);
}
