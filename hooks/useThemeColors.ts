import { useColorScheme } from 'react-native';

export function useThemeColors() {
  const colorScheme = useColorScheme() ?? 'light';
  const isDark = colorScheme === 'dark';

  return {
    isDark,
    background: isDark ? 'bg-slate-900' : 'bg-white',
    card: isDark ? 'bg-slate-800' : 'bg-gray-50',
    text: isDark ? 'text-slate-100' : 'text-slate-900',
    mutedText: isDark ? 'text-slate-400' : 'text-gray-600',
    border: isDark ? 'border-slate-700' : 'border-gray-300',
    placeholder: isDark ? '#94a3b8' : '#9ca3af',
  };
}
