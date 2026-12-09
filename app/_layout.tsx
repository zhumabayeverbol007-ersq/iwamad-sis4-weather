import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../src/theme';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';


const queryClient = new QueryClient();

export default function RootLayout() {
  const theme = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.text,
            headerTitleStyle: { fontFamily: theme.fontFamily, fontSize: theme.fontSize.body + 2 },
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Weather' }} />
          <Stack.Screen name="weather/[city]" options={{ headerBackTitle: 'Search' }} />
          <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
        </Stack>
        <StatusBar style={theme.dark ? 'light' : 'dark'} />
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}
