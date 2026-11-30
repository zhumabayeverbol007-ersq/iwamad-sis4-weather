export type City = {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
};

export type CurrentWeather = {
  city: City;
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
  };
};

export async function searchCity(name: string): Promise<City> {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`
  );

  if (!response.ok) {
    throw new Error('Could not load the weather');
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error('City not found');
  }

  const result = data.results[0];
  return {
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    country: result.country,
  };
}

export async function getCurrentWeather(
  latitude: number,
  longitude: number,
  city: City
): Promise<CurrentWeather> {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`
  );

  if (!response.ok) {
    throw new Error('Could not load the weather');
  }

  const data = await response.json();

  return {
    city: city,
    current: {
      temperature_2m: data.current.temperature_2m,
      relative_humidity_2m: data.current.relative_humidity_2m,
      weather_code: data.current.weather_code,
    },
  };
}