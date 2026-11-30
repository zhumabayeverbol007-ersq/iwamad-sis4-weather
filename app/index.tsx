import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useTheme, type Theme } from '../src/theme';
import { RecentList } from '../src/components/RecentList';

export default function SearchScreen() {
  const theme = useTheme();
  const styles = createStyles(theme);
  const [city, setCity] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSearch = (): void => {
    const name = city.trim();
    if (name === '') {
      setError('Please type a city name first.');
      return;
    }
    setError('');
    router.push({ pathname: '/weather/[city]', params: { city: name } });
  };

  const handleChange = (text: string): void => {
    setCity(text);
    if (error !== '') {
      setError('');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Find the weather</Text>
      <View style={styles.row}>
        <TextInput
          value={city}
          onChangeText={handleChange}
          placeholder="e.g. Almaty"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
          autoCapitalize="words"
          autoCorrect={false}
        />
        <Pressable
          onPress={handleSearch}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Search</Text>
        </Pressable>
      </View>
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <RecentList />
    </KeyboardAvoidingView>
  );
}

function createStyles(t: Theme) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      padding: 16,
      backgroundColor: t.colors.background,
    },
    title: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.title,
      fontWeight: '700',
      color: t.colors.text,
      marginBottom: 12,
    },
    row: {
      flexDirection: 'row',
      gap: 8,
    },
    input: {
      flex: 1,
      minHeight: 48,
      borderWidth: 1,
      borderColor: t.colors.border,
      borderRadius: 10,
      paddingHorizontal: 12,
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.body,
      color: t.colors.text,
      backgroundColor: t.colors.surface,
    },
    button: {
      minHeight: 48,
      paddingHorizontal: 18,
      borderRadius: 10,
      backgroundColor: t.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonPressed: {
      opacity: 0.75,
    },
    buttonText: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.body,
      fontWeight: '700',
      color: t.colors.onPrimary,
    },
    error: {
      marginTop: 8,
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.small,
      color: t.colors.error,
    },
  });
}
