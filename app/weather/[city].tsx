import { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme, type Theme } from '../../src/theme';

function readCity(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw ?? '';
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export default function WeatherScreen() {
  const theme = useTheme();
  const styles = createStyles(theme);
  const params = useLocalSearchParams<{ city: string }>();
  const city = readCity(params.city);
  const { add } = useRecentSearches();
  const { data, isLoading, isError, error, refetch, isRefetching } = useCityWeather(city);

  useEffect(() => {
    if (data) add(data.city.name);
  }, [data, add]);

  const goBack = (): void => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const notFound = isError && error?.message === 'City not found';
  const failed = isError && !notFound;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => {
            void refetch();
          }}
          tintColor={theme.colors.primary}
          colors={[theme.colors.primary]}
        />
      }
    >
      <Stack.Screen options={{ title: data?.city.name ?? city }} />

      {isLoading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.message}>Loading weather</Text>
        </View>
      )}

      {notFound && (
        <View style={styles.center}>
          <Text style={styles.errorText}>City not found</Text>
          <Pressable onPress={goBack} accessibilityRole="button" style={styles.button}>
            <Text style={styles.buttonText}>Back to search</Text>
          </Pressable>
        </View>
      )}

      {failed && (
        <View style={styles.center}>
          <Text style={styles.errorText}>Could not load the weather</Text>
          <Pressable
            onPress={() => {
              void refetch();
            }}
            accessibilityRole="button"
            style={styles.button}
          >
            <Text style={styles.buttonText}>Retry</Text>
          </Pressable>
        </View>
      )}

      {data && (
        <View style={styles.card}>
          <Text style={styles.cityName}>{data.city.name}</Text>
          {data.city.country ? <Text style={styles.muted}>{data.city.country}</Text> : null}
          <Text style={styles.temperature}>{Math.round(data.current.temperature_2m)}°C</Text>
          <Text style={styles.condition}>{describeWeather(data.current.weather_code)}</Text>
          <Text style={styles.muted}>Humidity: {data.current.relative_humidity_2m}%</Text>
        </View>
      )}
    </ScrollView>
  );
}

function createStyles(t: Theme) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: t.colors.background },
    content: { flexGrow: 1, padding: 16 },
    center: { alignItems: 'center', marginTop: 48, gap: 16 },
    message: { fontFamily: t.fontFamily, fontSize: t.fontSize.body, color: t.colors.muted },
    errorText: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.title,
      fontWeight: '700',
      color: t.colors.error,
      textAlign: 'center',
    },
    button: {
      minHeight: 48,
      paddingHorizontal: 24,
      borderRadius: 10,
      backgroundColor: t.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.body,
      fontWeight: '700',
      color: t.colors.onPrimary,
    },
    card: {
      alignItems: 'center',
      padding: 24,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: t.colors.border,
      backgroundColor: t.colors.surface,
      gap: 8,
    },
    cityName: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.title,
      fontWeight: '700',
      color: t.colors.text,
    },
    temperature: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.huge,
      fontWeight: '700',
      color: t.colors.text,
    },
    condition: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.title,
      color: t.colors.primary,
    },
    muted: { fontFamily: t.fontFamily, fontSize: t.fontSize.body, color: t.colors.muted },
  });
}