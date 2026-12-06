import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import {
  Body,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/src/components/ui';
import { useMockList } from '@/src/hooks/useMockList';
import { users } from '@/src/mocks/data';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';
import { formatDate } from '@/src/utils/mockApi';
import type { Review } from '@/src/types';

export default function ProviderReviewsScreen() {
  const userId = useAppStore((s) => s.user?.id);
  const providers = useAppStore((s) => s.providers);
  const allReviews = useAppStore((s) => s.reviews);
  const provider = useMemo(
    () => providers.find((p) => p.userId === userId),
    [providers, userId]
  );
  const all = useMemo(
    () => allReviews.filter((r) => r.providerId === provider?.id),
    [allReviews, provider?.id]
  );
  const { items, loading, error, reload } = useMockList<Review[]>(all, []);

  return (
    <View style={styles.container}>
      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error && items.length === 0 ? (
        <EmptyState
          icon="star-outline"
          title="No reviews yet"
          message="Completed jobs will unlock customer ratings here."
        />
      ) : null}

      {!loading && !error ? (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: spacing.md, paddingBottom: 40 }}
          renderItem={({ item }) => {
            const customer = users.find((u) => u.id === item.customerId);
            return (
              <Card>
                <Text style={styles.stars}>{'★'.repeat(item.rating)}</Text>
                <Body muted>{item.comment}</Body>
                <Text style={styles.meta}>
                  {customer?.name ?? 'Customer'} · {formatDate(item.createdAt)}
                </Text>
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
  stars: { ...typography.subtitle, color: colors.accent, marginBottom: 4 },
  meta: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
});
