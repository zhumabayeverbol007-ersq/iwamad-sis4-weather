import { describe, expect, it } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('maps clear, cloudy, and fog codes', () => {
    expect(describeWeather(0)).toBe('Clear');
    expect(describeWeather(2)).toBe('Partly cloudy');
    expect(describeWeather(3)).toBe('Cloudy');
    expect(describeWeather(45)).toBe('Fog');
  });

  it('maps precipitation and thunderstorm codes and falls back to Unknown', () => {
    expect(describeWeather(53)).toBe('Drizzle');
    expect(describeWeather(61)).toBe('Rain');
    expect(describeWeather(80)).toBe('Rain');
    expect(describeWeather(75)).toBe('Snow');
    expect(describeWeather(95)).toBe('Thunderstorm');
    expect(describeWeather(999)).toBe('Unknown');
  });
});
