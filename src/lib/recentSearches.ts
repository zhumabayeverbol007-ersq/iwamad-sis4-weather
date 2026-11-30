const MAX_RECENT = 5;

/**
 * Adds a city to the front of the recent searches list,
 * removing case-insensitive duplicates and capping at 5 items.
 */
export function addRecent(list: string[], city: string): string[] {
  const trimmed = city.trim();
  if (!trimmed) {
    return list;
  }

  const normalized = trimmed.toLowerCase();
  const filtered = list.filter((item) => item.trim().toLowerCase() !== normalized);
  return [trimmed, ...filtered].slice(0, MAX_RECENT);
}

/**
 * Removes a city from the recent searches list (case-insensitive).
 */
export function removeRecent(list: string[], city: string): string[] {
  const normalized = city.trim().toLowerCase();
  if (!normalized) {
    return list;
  }

  return list.filter((item) => item.trim().toLowerCase() !== normalized);
}
