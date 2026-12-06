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
import { formatDateTime, titleCase } from '@/src/utils/mockApi';
import type { Alert } from '@/src/types';

export default function AlertsScreen() {
  const userId = useAppStore((s) => s.user?.id);
  const markAlertRead = useAppStore((s) => s.markAlertRead);
  const markAllAlertsRead = useAppStore((s) => s.markAllAlertsRead);
  const alerts = useAppStore((s) => s.alerts);
  const all = useMemo(
    () =>
      alerts
        .filter((a) => a.userId === userId)
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [alerts, userId]
  );
  const { items, loading, error, reload } = useMockList<Alert[]>(all, []);

  return (
    <View style={styles.container}>
      <Button label="Mark all read" variant="secondary" onPress={markAllAlertsRead} />
      <View style={{ height: spacing.md }} />

      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error && items.length === 0 ? (
        <EmptyState
          icon="notifications-off-outline"
          title="Inbox empty"
          message="Maintenance and booking alerts will show up here."
        />
      ) : null}

      {!loading && !error ? (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: spacing.md, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <Card
              style={!item.read ? styles.unread : undefined}
              onPress={() => markAlertRead(item.id)}
            >
              <View style={styles.row}>
                <Text style={styles.title}>{item.title}</Text>
                <Badge
                  label={titleCase(item.type)}
                  color={item.read ? colors.textMuted : colors.primary}
                  soft={item.read ? colors.surfaceMuted : colors.primaryLight}
                />
              </View>
              <Body muted>{item.message}</Body>
              <Text style={styles.meta}>
                {formatDateTime(item.createdAt)}
                {!item.read ? ' · Unread' : ''}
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
  unread: { borderColor: colors.primary, backgroundColor: '#F4FBF8' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  title: { ...typography.subtitle, color: colors.text, flex: 1 },
  meta: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
});
