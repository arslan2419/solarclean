import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import {
  Badge,
  Body,
  Button,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/src/components/ui';
import { useMockList } from '@/src/hooks/useMockList';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';
import { formatCurrency } from '@/src/utils/mockApi';
import type { ServiceOffering } from '@/src/types';

export default function ServicesIndex() {
  const userId = useAppStore((s) => s.user?.id);
  const providers = useAppStore((s) => s.providers);
  const allServices = useAppStore((s) => s.services);
  const toggleServiceActive = useAppStore((s) => s.toggleServiceActive);
  const provider = useMemo(
    () => providers.find((p) => p.userId === userId),
    [providers, userId]
  );
  const all = useMemo(
    () => allServices.filter((svc) => svc.providerId === provider?.id),
    [allServices, provider?.id]
  );
  const { items, loading, error, reload } = useMockList<ServiceOffering[]>(all, []);

  return (
    <View style={styles.container}>
      <Button
        label="Add service"
        icon="add-outline"
        onPress={() => router.push('/(provider)/services/edit')}
      />
      <View style={{ height: spacing.md }} />

      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error && items.length === 0 ? (
        <EmptyState
          icon="construct-outline"
          title="No services yet"
          message="Create at least one service so customers can book you."
          actionLabel="Add service"
          onAction={() => router.push('/(provider)/services/edit')}
        />
      ) : null}

      {!loading && !error ? (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: spacing.md, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <Card>
              <View style={styles.row}>
                <Text style={styles.title}>{item.name}</Text>
                <Badge
                  label={item.active ? 'Active' : 'Inactive'}
                  color={item.active ? colors.success : colors.textMuted}
                  soft={item.active ? colors.successSoft : colors.surfaceMuted}
                />
              </View>
              <Body muted>{item.description}</Body>
              <Text style={styles.meta}>
                {formatCurrency(item.price)} · {item.durationMinutes} min
              </Text>
              <View style={styles.actions}>
                <Button
                  label="Edit"
                  variant="secondary"
                  onPress={() =>
                    router.push({
                      pathname: '/(provider)/services/edit',
                      params: { serviceId: item.id },
                    })
                  }
                />
                <Button
                  label={item.active ? 'Deactivate' : 'Activate'}
                  variant="ghost"
                  onPress={() => toggleServiceActive(item.id)}
                />
              </View>
            </Card>
          )}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, backgroundColor: colors.background },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  title: { ...typography.subtitle, color: colors.text, flex: 1 },
  meta: { ...typography.bodyBold, color: colors.primary, marginTop: spacing.sm },
  actions: { marginTop: spacing.md, gap: spacing.sm },
});
