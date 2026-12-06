import { Stack } from 'expo-router';

import { colors } from '@/src/theme';

export default function MarketplaceLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Cleaning marketplace' }} />
      <Stack.Screen name="[providerId]" options={{ title: 'Provider' }} />
      <Stack.Screen name="book" options={{ title: 'Book service' }} />
    </Stack>
  );
}
