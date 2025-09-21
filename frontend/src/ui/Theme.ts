 

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  background: string;
  surface: string;
  text: string;
  error: string;
  border: string;
}

export interface AppTheme {
  colors: ThemeColors;
  borderRadius: string;
  spacing: (factor: number) => string;
}

export const theme: AppTheme = {
  colors: {
    primary: '#1976d2',
    primaryDark: '#1565c0',
    background: '#f6f8fa',
    surface: '#fff',
    text: '#222',
    error: '#e53935',
    border: '#bbb',
  },
  borderRadius: '12px',
  spacing: (factor: number) => `${factor * 8}px`,
};
