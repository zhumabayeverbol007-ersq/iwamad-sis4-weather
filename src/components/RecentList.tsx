import React from 'react';
import { Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { router } from 'expo-router';
import { useRecentSearches } from '../storage/RecentSearchesContext';

type RecentListProps = {
  onSelect?: (city: string) => void;
};

/**
 * Displays the recent searches list below the search input.
 * Tap searches the city again; long-press removes it.
 */
export function RecentList({ onSelect }: RecentListProps) {
  const { recent, remove } = useRecentSearches();
  // TODO(Part B): replace with useTheme() once src/theme.ts is merged.
  const isDark = useColorScheme() === 'dark';

  if (recent.length === 0) {
    return null;
  }

  const textColor = isDark ? '#f1f5f9' : '#0f172a';
  const mutedColor = isDark ? '#94a3b8' : '#64748b';
  const cardBg = isDark ? '#1e293b' : '#f1f5f9';
  const borderColor = isDark ? '#334155' : '#e2e8f0';

  const handlePress = (city: string) => {
    if (onSelect) {
      onSelect(city);
    } else {
      router.push(`/weather/${encodeURIComponent(city)}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.heading, { color: textColor }]}>Recent searches</Text>
      <Text style={[styles.hint, { color: mutedColor }]}>
        Tap to search again, long-press to remove
      </Text>
      <View style={styles.list}>
        {recent.map((city) => (
          <Pressable
            key={city}
            onPress={() => handlePress(city)}
            onLongPress={() => remove(city)}
            style={({ pressed }) => [
              styles.item,
              {
                backgroundColor: cardBg,
                borderColor,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text style={[styles.itemText, { color: textColor }]}>{city}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    gap: 8,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
  },
  hint: {
    fontSize: 13,
  },
  list: {
    gap: 8,
    marginTop: 4,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  itemText: {
    fontSize: 16,
  },
});
