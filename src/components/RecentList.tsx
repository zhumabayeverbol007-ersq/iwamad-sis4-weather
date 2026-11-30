import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme, type Theme } from '../theme';

type RecentListProps = {
  onSelect?: (city: string) => void;
};

/**
 * Displays the recent searches list below the search input.
 * Tap searches the city again; long-press removes it.
 */
export function RecentList({ onSelect }: RecentListProps) {
  const { recent, remove } = useRecentSearches();
  const theme = useTheme();
  const styles = createStyles(theme);

  if (recent.length === 0) {
    return null;
  }

  const handlePress = (city: string) => {
    if (onSelect) {
      onSelect(city);
    } else {
      router.push(`/weather/${encodeURIComponent(city)}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Recent searches</Text>
      <Text style={styles.hint}>Tap to search again, long-press to remove</Text>
      <View style={styles.list}>
        {recent.map((city) => (
          <Pressable
            key={city}
            onPress={() => handlePress(city)}
            onLongPress={() => remove(city)}
            style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
          >
            <Text style={styles.itemText}>{city}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function createStyles(t: Theme) {
  return StyleSheet.create({
    container: {
      marginTop: 24,
      gap: 8,
    },
    heading: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.body + 2,
      fontWeight: '600',
      color: t.colors.text,
    },
    hint: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.small,
      color: t.colors.muted,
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
      backgroundColor: t.colors.surface,
      borderColor: t.colors.border,
    },
    itemPressed: {
      opacity: 0.7,
    },
    itemText: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSize.body,
      color: t.colors.text,
    },
  });
}
