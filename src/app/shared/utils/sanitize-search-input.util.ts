export function sanitizeSearchInput(value: string): string {
  const trimmed = value.trim();
  const withoutTags = trimmed.replace(/[<>]/g, '');
  return withoutTags.slice(0, 50);
}
