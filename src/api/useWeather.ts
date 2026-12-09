import { useQuery } from '@tanstack/react-query';
import { searchCity, getCurrentWeather, CurrentWeather } from './weather';

export function useCityWeather(name: string) {
  const normalizedName = name.toLowerCase().trim();

  return useQuery<CurrentWeather, Error>({
    queryKey: ['weather', normalizedName],
    queryFn: async () => {
      const city = await searchCity(name);
      return getCurrentWeather(city.latitude, city.longitude, city);
    },
    staleTime: 1000 * 60 * 5,
    retry: (failureCount, error) => {
      if (error.message === 'City not found') {
        return false;
      }
      return failureCount < 2;
    },
  });
}