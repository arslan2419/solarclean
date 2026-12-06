import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  Badge,
  Body,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/src/components/ui';
import { useMockList } from '@/src/hooks/useMockList';
import { useAppStore } from '@/src/store/appStore';
import { colors, radii, spacing, statusColor, typography } from '@/src/theme';
import { formatDateTime, titleCase } from '@/src/utils/mockApi';
import type { Booking, BookingStatus } from '@/src/types';

const FILTERS: Array<BookingStatus | 'all'> = [
  'all',
  'pending',
  'confirmed',
  'completed',
  'rejected',
];

export default function ProviderRequestsIndex() {
  const userId = useAppStore((s) => s.user?.id);
  const providers = useAppStore((s) => s.providers);
  const services = useAppStore((s) => s.services);
  const bookings = useAppStore((s) => s.bookings);
  const provider = useMemo(
    () => providers.find((p) => p.userId === userId),
    [providers, userId]
  );
  const all = useMemo(
    () => bookings.filter((b) => b.providerId === provider?.id),
    [bookings, provider?.id]
  );
  const { items, loading, error, reload } = useMockList<Booking[]>(all, []);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('pending');

  const filtered = useMemo(
    () => (filter === 'all' ? items : items.filter((b) => b.status === filter)),
    [filter, items]
  );

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.chip, filter === f && styles.chipActive]}
          >
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>
              {titleCase(f)}
            </Text>
          </Pressable>
        ))}
      </View>

      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error && filtered.length === 0 ? (
        <EmptyState
          icon="clipboard-outline"
          title="Queue empty"
          message={`No ${filter === 'all' ? '' : filter + ' '}requests right now.`}
        />
      ) : null}

      {!loading && !error ? (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: spacing.md, paddingBottom: 40 }}
          renderItem={({ item }) => {
            const service = services.find((s) => s.id === item.serviceId);
            return (
              <Card onPress={() => router.push(`/(provider)/requests/${item.id}`)}>
                <View style={styles.row}>
                  <Text style={styles.title}>{service?.name ?? 'Service'}</Text>
                  <Badge
                    label={item.status}
                    color={statusColor(item.status)}
                    soft={`${statusColor(item.status)}22`}
                  />
                </View>
                <Body muted>{item.address}</Body>
                <Text style={styles.meta}>{formatDateTime(item.scheduledAt)}</Text>
              </Card>
            );
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, backgroundColor: colors.background },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.md },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { ...typography.label, color: colors.textSecondary },
  chipTextActive: { color: colors.white },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  title: { ...typography.subtitle, color: colors.text, flex: 1 },
  meta: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
});
