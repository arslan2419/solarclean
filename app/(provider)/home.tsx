import { router } from 'expo-router';
import { useMemo, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Card, SectionHeader } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';
import { formatDateTime } from '@/src/utils/mockApi';

export default function ProviderHome() {
  const user = useAppStore((s) => s.user);
  const providers = useAppStore((s) => s.providers);
  const allBookings = useAppStore((s) => s.bookings);
  const allReviews = useAppStore((s) => s.reviews);

  const provider = useMemo(
    () => providers.find((p) => p.userId === user?.id),
    [providers, user?.id]
  );
  const bookings = useMemo(
    () => allBookings.filter((b) => b.providerId === provider?.id),
    [allBookings, provider?.id]
  );
  const pending = useMemo(
    () => bookings.filter((b) => b.status === 'pending'),
    [bookings]
  );
  const todayJobs = useMemo(
    () => bookings.filter((b) => b.status === 'confirmed' || b.status === 'pending'),
    [bookings]
  );
  const reviews = useMemo(
    () => allReviews.filter((r) => r.providerId === provider?.id),
    [allReviews, provider?.id]
  );

  const isNew = bookings.length === 0 && reviews.length === 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.hello}>{provider?.businessName ?? user?.name}</Text>
      <Body muted>Provider dashboard — manage requests and schedule.</Body>
      <View style={{ height: spacing.sm }} />
      {isNew ? (
        <Card style={{ backgroundColor: colors.accentSoft, marginBottom: spacing.md }}>
          <Text style={styles.cardTitle}>Welcome, new provider</Text>
          <Body muted>
            Add services and availability so customers can book you. Reviews will appear after
            completed jobs.
          </Body>
        </Card>
      ) : null}

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{pending.length}</Text>
          <Caption>Pending</Caption>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{todayJobs.length}</Text>
          <Caption>Upcoming</Caption>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{provider?.rating?.toFixed(1) ?? '—'}</Text>
          <Caption>Rating</Caption>
        </Card>
      </View>

      <SectionHeader
        title="Pending requests"
        actionLabel="See all"
        onAction={() => router.push('/(provider)/requests')}
      />
      {pending.length === 0 ? (
        <Card>
          <Body muted>No pending booking requests.</Body>
        </Card>
      ) : (
        pending.slice(0, 3).map((b) => (
          <Card
            key={b.id}
            style={{ marginBottom: spacing.sm }}
            onPress={() => {
              router.push('/(provider)/requests');
              setTimeout(() => {
                router.push(`/(provider)/requests/${b.id}`);
              }, 50);
            }}
          >
            <Text style={styles.cardTitle}>{formatDateTime(b.scheduledAt)}</Text>
            <Body muted>{b.address}</Body>
          </Card>
        ))
      )}

      <View style={{ height: spacing.lg }} />
      <Button
        label="Manage services"
        variant="secondary"
        onPress={() => router.push('/(provider)/services')}
      />
      <View style={{ height: spacing.sm }} />
      <Button
        label="Edit availability"
        variant="secondary"
        onPress={() => router.push('/(provider)/availability')}
      />
      <View style={{ height: spacing.sm }} />
      <Button
        label="Customer reviews"
        variant="ghost"
        onPress={() => router.push('/(provider)/profile/reviews')}
      />
    </ScrollView>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return <Text style={styles.caption}>{children}</Text>;
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40 },
  hello: { ...typography.hero, color: colors.text },
  statsRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  statCard: { flex: 1, alignItems: 'center' },
  statValue: { ...typography.title, color: colors.primary },
  caption: { ...typography.caption, color: colors.textSecondary },
  cardTitle: { ...typography.subtitle, color: colors.text, marginBottom: 4 },
});
