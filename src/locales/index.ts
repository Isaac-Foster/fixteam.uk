import pt from "./pt.json";
import en from "./en.json";

export type Lang = "pt" | "en";
export type Dictionary = typeof pt;

export const dictionaries: Record<Lang, Dictionary> = { pt, en };

export const DEFAULT_LANG: Lang = "pt";

// Troca os marcadores {chave} de um texto traduzido.
export function format(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
