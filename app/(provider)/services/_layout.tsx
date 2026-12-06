import { Stack } from 'expo-router';

import { colors } from '@/src/theme';

export default function ServicesLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'My services' }} />
      <Stack.Screen name="edit" options={{ title: 'Add service' }} />
    </Stack>
  );
}
