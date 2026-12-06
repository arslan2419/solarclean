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
import { colors, spacing, statusColor, typography } from '@/src/theme';
import { formatDateTime } from '@/src/utils/mockApi';
import type { Panel } from '@/src/types';

export default function MonitoringIndex() {
  const userId = useAppStore((s) => s.user?.id);
  const panels = useAppStore((s) => s.panels);
  const allPanels = useMemo(
    () => panels.filter((p) => p.customerId === userId),
    [panels, userId]
  );
  const { items, loading, error, reload } = useMockList<Panel[]>(allPanels, []);

  return (
    <View style={styles.container}>
      <Button
        label="Add panel"
        icon="add-outline"
        onPress={() => router.push('/(customer)/monitoring/add')}
      />
      <View style={{ height: spacing.md }} />

      {loading ? <LoadingState label="Loading panels…" /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error && items.length === 0 ? (
        <EmptyState
          icon="sunny-outline"
          title="No panels yet"
          message="Link a solar panel to start receiving AI monitoring results."
          actionLabel="Add panel"
          onAction={() => router.push('/(customer)/monitoring/add')}
        />
      ) : null}

      {!loading && !error && items.length > 0 ? (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 40, gap: spacing.md }}
          renderItem={({ item }) => (
            <Card onPress={() => router.push(`/(customer)/monitoring/${item.id}`)}>
              <View style={styles.row}>
                <Text style={styles.title}>{item.name}</Text>
                <Badge
                  label={item.status.replace(/_/g, ' ')}
                  color={statusColor(item.status)}
                  soft={`${statusColor(item.status)}22`}
                />
              </View>
              <Body muted>{item.location}</Body>
              <Text style={styles.meta}>
                {item.capacityKw} kW · Last scan {formatDateTime(item.lastScanAt)}
              </Text>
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
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  title: { ...typography.subtitle, color: colors.text, flex: 1 },
  meta: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
});
