import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge, Body, Button, Card, EmptyState, SectionHeader } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';
import { DAY_NAMES, formatCurrency } from '@/src/utils/mockApi';

export default function ProviderDetailScreen() {
  const { providerId } = useLocalSearchParams<{ providerId: string }>();
  const providers = useAppStore((s) => s.providers);
  const allServices = useAppStore((s) => s.services);
  const availability = useAppStore((s) => s.availability);
  const allReviews = useAppStore((s) => s.reviews);

  const provider = useMemo(
    () => providers.find((p) => p.id === providerId),
    [providers, providerId]
  );
  const services = useMemo(
    () => allServices.filter((svc) => svc.providerId === providerId && svc.active),
    [allServices, providerId]
  );
  const slots = useMemo(
    () => availability.filter((a) => a.providerId === providerId && a.enabled),
    [availability, providerId]
  );
  const reviews = useMemo(
    () => allReviews.filter((r) => r.providerId === providerId),
    [allReviews, providerId]
  );

  if (!provider) {
    return (
      <EmptyState
        title="Provider not found"
        message="This provider is not in the mock dataset."
        actionLabel="Back"
        onAction={() => router.back()}
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card>
        <View style={styles.row}>
          <Text style={styles.title}>{provider.businessName}</Text>
          {provider.verified ? (
            <Badge label="Verified" color={colors.info} soft={colors.infoSoft} />
          ) : null}
        </View>
        <Body muted>{provider.bio}</Body>
        <Text style={styles.meta}>
          ★ {provider.rating.toFixed(1)} · {provider.reviewCount} reviews ·{' '}
          {provider.yearsExperience} yrs
        </Text>
        <Caption>Service area: {provider.serviceArea}</Caption>
      </Card>

      <SectionHeader title="Services" />
      {services.length === 0 ? (
        <EmptyState title="No active services" message="This provider has no bookable services." />
      ) : (
        services.map((svc) => (
          <Card key={svc.id} style={{ marginBottom: spacing.sm }}>
            <Text style={styles.cardTitle}>{svc.name}</Text>
            <Body muted>{svc.description}</Body>
            <Text style={styles.price}>
              {formatCurrency(svc.price)} · {svc.durationMinutes} min
            </Text>
            <View style={{ height: spacing.sm }} />
            <Button
              label="Book this service"
              onPress={() =>
                router.push({
                  pathname: '/(customer)/marketplace/book',
                  params: { providerId: provider.id, serviceId: svc.id },
                })
              }
            />
          </Card>
        ))
      )}

      <SectionHeader title="Availability" />
      {slots.length === 0 ? (
        <Card>
          <Body muted>No open slots published right now.</Body>
        </Card>
      ) : (
        <Card>
          {slots.map((slot) => (
            <Text key={slot.id} style={styles.slot}>
              {DAY_NAMES[slot.dayOfWeek]} · {slot.startTime}–{slot.endTime}
            </Text>
          ))}
        </Card>
      )}

      <SectionHeader title="Reviews" />
      {reviews.length === 0 ? (
        <EmptyState title="No reviews yet" message="Be the first to leave a review after a job." />
      ) : (
        reviews.map((rev) => (
          <Card key={rev.id} style={{ marginBottom: spacing.sm }}>
            <Text style={styles.cardTitle}>{'★'.repeat(rev.rating)}</Text>
            <Body muted>{rev.comment}</Body>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return <Text style={styles.caption}>{children}</Text>;
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40, backgroundColor: colors.background },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginBottom: 4 },
  title: { ...typography.title, color: colors.text, flex: 1 },
  meta: { ...typography.bodyBold, color: colors.primary, marginTop: spacing.sm },
  caption: { ...typography.caption, color: colors.textSecondary, marginTop: 4 },
  cardTitle: { ...typography.subtitle, color: colors.text, marginBottom: 4 },
  price: { ...typography.bodyBold, color: colors.text, marginTop: spacing.sm },
  slot: { ...typography.body, color: colors.text, paddingVertical: 4 },
});
