import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, router } from 'expo-router';
import { useTheme, type Theme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={styles.code}>404</Text>
      <Text style={styles.text}>This page does not exist.</Text>
      <Pressable
        onPress={() => router.replace('/')}
        accessibilityRole="link"
        style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}
      >
        <Text style={styles.linkText}>← Back to search</Text>
      </Pressable>
    </View>
  );
}

function createStyles(t: Theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      backgroundColor: t.colors.background,
    },
    code: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.huge,
      fontWeight: '800',
      color: t.colors.primary,
    },
    text: {
      marginTop: 8,
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.body,
      color: t.colors.text,
    },
    link: {
      minHeight: 44,
      marginTop: 20,
      paddingHorizontal: 16,
      justifyContent: 'center',
      borderRadius: 8,
    },
    linkPressed: {
      opacity: 0.6,
    },
    linkText: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.body,
      fontWeight: '600',
      color: t.colors.primary,
    },
  });
}
