import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { useAppStore } from '@/src/store/appStore';
import { colors } from '@/src/theme';

export default function Index() {
  const user = useAppStore((s) => s.user);

  if (user === undefined) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  if (user.role === 'provider') {
    return <Redirect href="/(provider)/home" />;
  }

  return <Redirect href="/(customer)/home" />;
}
