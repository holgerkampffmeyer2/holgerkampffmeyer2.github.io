/**
 * Simple template helper for string interpolation.
 * Replaces {key} placeholders with values from the provided object.
 */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}