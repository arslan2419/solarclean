import { Stack } from 'expo-router';

import { colors } from '@/src/theme';

export default function MonitoringLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Panel monitoring' }} />
      <Stack.Screen name="add" options={{ title: 'Add panel' }} />
      <Stack.Screen name="[panelId]" options={{ title: 'Panel detail' }} />
      <Stack.Screen name="detection/[detectionId]" options={{ title: 'Detection' }} />
    </Stack>
  );
}
