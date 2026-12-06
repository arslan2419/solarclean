import { Ionicons } from '@expo/vector-icons';
import { Stack, router } from 'expo-router';
import { Pressable } from 'react-native';

import { colors } from '@/src/theme';
import { goBackOr } from '@/src/utils/navigation';

export const unstable_settings = {
  initialRouteName: 'index',
};

function DetailBack() {
  return (
    <Pressable
      onPress={() => goBackOr('/(customer)/bookings')}
      hitSlop={12}
      style={{ paddingHorizontal: 8 }}
    >
      <Ionicons name="chevron-back" size={28} color={colors.primary} />
    </Pressable>
  );
}

export default function BookingsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'My bookings' }} />
      <Stack.Screen
        name="[bookingId]"
        options={{
          title: 'Booking detail',
          headerLeft: () => <DetailBack />,
        }}
      />
      <Stack.Screen
        name="review"
        options={{
          title: 'Leave a review',
          headerLeft: () => (
            <Pressable
              onPress={() => {
                if (router.canGoBack()) router.back();
                else router.replace('/(customer)/bookings');
              }}
              hitSlop={12}
              style={{ paddingHorizontal: 8 }}
            >
              <Ionicons name="chevron-back" size={28} color={colors.primary} />
            </Pressable>
          ),
        }}
      />
    </Stack>
  );
}
