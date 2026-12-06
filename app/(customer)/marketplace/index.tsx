import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import {
  Badge,
  Body,
  Card,
  EmptyState,
  ErrorState,
  Input,
  LoadingState,
} from '@/src/components/ui';
import { useMockList } from '@/src/hooks/useMockList';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';
import { formatCurrency } from '@/src/utils/mockApi';
import type { ProviderProfile } from '@/src/types';

export default function MarketplaceIndex() {
  const providers = useAppStore((s) => s.providers);
  const { items, loading, error, reload } = useMockList<ProviderProfile[]>(providers, []);
  const [query, setQuery] = useState('');
  const [minRating, setMinRating] = useState(0);

  const filtered = useMemo(() => {
    return items
      .filter((p) => p.rating >= minRating)
      .filter(
        (p) =>
          !query.trim() ||
          p.businessName.toLowerCase().includes(query.toLowerCase()) ||
          p.serviceArea.toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) => b.rating - a.rating);
  }, [items, minRating, query]);

  return (
    <View style={styles.container}>
      <Input
        label="Search"
        placeholder="Provider or area"
        value={query}
        onChangeText={setQuery}
      />
      <View style={styles.filters}>
        {[0, 4, 4.5].map((r) => (
          <Card
            key={r}
            style={{
              ...styles.filterChip,
              ...(minRating === r ? styles.filterActive : {}),
            }}
            onPress={() => setMinRating(r)}
          >
            <Text style={styles.filterText}>{r === 0 ? 'All' : `${r}+ ★`}</Text>
          </Card>
        ))}
      </View>

      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error && filtered.length === 0 ? (
        <EmptyState
          icon="storefront-outline"
          title="No providers found"
          message="Try another search or clear the rating filter."
          actionLabel="Clear filters"
          onAction={() => {
            setQuery('');
            setMinRating(0);
          }}
        />
      ) : null}

      {!loading && !error ? (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: spacing.md, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <Card onPress={() => router.push(`/(customer)/marketplace/${item.id}`)}>
              <View style={styles.row}>
                <Text style={styles.title}>{item.businessName}</Text>
                {item.verified ? (
                  <Badge label="Verified" color={colors.info} soft={colors.infoSoft} />
                ) : null}
              </View>
              <Body muted>{item.bio}</Body>
              <Text style={styles.meta}>
                ★ {item.rating.toFixed(1)} ({item.reviewCount}) · from{' '}
                {formatCurrency(item.startingPrice)}
              </Text>
              <Caption>{item.serviceArea}</Caption>
            </Card>
          )}
        />
      ) : null}
    </View>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return <Text style={styles.caption}>{children}</Text>;
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.md, backgroundColor: colors.background },
  filters: { flexDirection: 'row', gap: 8, marginBottom: spacing.sm },
  filterChip: { paddingVertical: 8, paddingHorizontal: 12 },
  filterActive: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  filterText: { ...typography.label, color: colors.text },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  title: { ...typography.subtitle, color: colors.text, flex: 1 },
  meta: { ...typography.bodyBold, color: colors.primary, marginTop: spacing.sm },
  caption: { ...typography.caption, color: colors.textSecondary, marginTop: 4 },
});
