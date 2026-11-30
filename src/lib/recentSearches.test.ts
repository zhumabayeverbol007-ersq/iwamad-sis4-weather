import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('adds a new city to the front of the list', () => {
    expect(addRecent(['Oslo', 'Kyoto'], 'Almaty')).toEqual(['Almaty', 'Oslo', 'Kyoto']);
  });

  it('removes case-insensitive duplicates and moves the city to the front', () => {
    expect(addRecent(['Oslo', 'almaty', 'Kyoto'], 'Almaty')).toEqual([
      'Almaty',
      'Oslo',
      'Kyoto',
    ]);
  });

  it('caps the list at 5 cities', () => {
    const initial = ['Oslo', 'Kyoto', 'Astana', 'Tokyo', 'Paris'];
    expect(addRecent(initial, 'Almaty')).toEqual([
      'Almaty',
      'Oslo',
      'Kyoto',
      'Astana',
      'Tokyo',
    ]);
  });
});

describe('removeRecent', () => {
  it('removes a matching city regardless of case', () => {
    expect(removeRecent(['Almaty', 'Oslo', 'Kyoto'], 'oslo')).toEqual(['Almaty', 'Kyoto']);
  });
});
