import { Stack } from 'expo-router';

import { colors } from '@/src/theme';

export default function ProviderProfileLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Business profile' }} />
      <Stack.Screen name="reviews" options={{ title: 'Reviews' }} />
    </Stack>
  );
}
