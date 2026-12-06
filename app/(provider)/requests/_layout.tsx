import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { Pressable } from 'react-native';

import { colors } from '@/src/theme';
import { goBackOr } from '@/src/utils/navigation';

export const unstable_settings = {
  initialRouteName: 'index',
};

function DetailBack() {
  return (
    <Pressable
      onPress={() => goBackOr('/(provider)/requests')}
      hitSlop={12}
      style={{ paddingHorizontal: 8 }}
    >
      <Ionicons name="chevron-back" size={28} color={colors.primary} />
    </Pressable>
  );
}

export default function RequestsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Booking requests' }} />
      <Stack.Screen
        name="[bookingId]"
        options={{
          title: 'Request detail',
          headerLeft: () => <DetailBack />,
        }}
      />
    </Stack>
  );
}
