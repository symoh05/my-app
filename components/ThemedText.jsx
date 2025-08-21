import { Text } from 'react-native';
import { useThemeColor } from '@/hooks/useThemeColor';

export function ThemedText({ style, lightColor, darkColor, type = 'default', ...rest }) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'title' ? { fontSize: 32, fontWeight: 'bold' } : null,
        type === 'subtitle' ? { fontSize: 20, fontWeight: '600' } : null,
        type === 'defaultSemiBold' ? { fontWeight: '600' } : null,
        style,
      ]}
      {...rest}
    />
  );
}