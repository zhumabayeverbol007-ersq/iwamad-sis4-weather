import { Platform, useColorScheme } from 'react-native';

export type Theme = {
  dark: boolean;
  colors: {
    background: string;
    surface: string;
    text: string;
    muted: string;
    primary: string;
    onPrimary: string;
    error: string;
    border: string;
  };
  fontSize: {
    small: number;
    body: number;
    title: number;
    huge: number;
  };
  fontFamily: string;
};


const fontFamily: string =
  Platform.OS === 'ios' ? 'System' : Platform.OS === 'android' ? 'sans-serif' : 'system-ui';

const fontSize = {
  small: 14,
  body: 16,
  title: 24,
  huge: 72,
};

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: '#EEF6FC',
    surface: '#FFFFFF',
    text: '#0F172A',
    muted: '#475569',
    primary: '#0369A1',
    onPrimary: '#FFFFFF',
    error: '#B91C1C',
    border: '#CBD5E1',
  },
  fontSize,
  fontFamily,
};

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: '#0B1220',
    surface: '#16213A',
    text: '#F1F5F9',
    muted: '#94A3B8',
    primary: '#38BDF8',
    onPrimary: '#0B1220',
    error: '#F87171',
    border: '#334155',
  },
  fontSize,
  fontFamily,
};


export function useTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}
