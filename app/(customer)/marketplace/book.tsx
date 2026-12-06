import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Card, EmptyState, Input } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, radii, spacing, typography } from '@/src/theme';
import { formatCurrency, formatDateTime } from '@/src/utils/mockApi';

const SLOT_OPTIONS = [
  '2026-03-06T10:00:00Z',
  '2026-03-06T14:00:00Z',
  '2026-03-07T09:00:00Z',
  '2026-03-08T11:00:00Z',
];

export default function BookServiceScreen() {
  const { providerId, serviceId } = useLocalSearchParams<{
    providerId: string;
    serviceId: string;
  }>();
  const user = useAppStore((s) => s.user);
  const providers = useAppStore((s) => s.providers);
  const allServices = useAppStore((s) => s.services);
  const allPanels = useAppStore((s) => s.panels);
  const createBooking = useAppStore((s) => s.createBooking);
  const provider = useMemo(
    () => providers.find((p) => p.id === providerId),
    [providers, providerId]
  );
  const service = useMemo(
    () => allServices.find((svc) => svc.id === serviceId),
    [allServices, serviceId]
  );
  const panels = useMemo(
    () => allPanels.filter((p) => p.customerId === user?.id),
    [allPanels, user?.id]
  );

  const [panelId, setPanelId] = useState(panels[0]?.id ?? '');
  const [scheduledAt, setScheduledAt] = useState(SLOT_OPTIONS[0]);
  const [address, setAddress] = useState(user?.address ?? '');
  const [notes, setNotes] = useState('');
  const [forceFail, setForceFail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const noSlots = useMemo(() => false, []);

  if (!provider || !service) {
    return (
      <EmptyState
        title="Booking unavailable"
        message="Provider or service is missing."
        actionLabel="Back"
        onAction={() => router.back()}
      />
    );
  }

  const onConfirm = async () => {
    const next: Record<string, string> = {};
    if (!address.trim()) next.address = 'Address is required';
    if (!scheduledAt) next.slot = 'Pick a time slot';
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);

    if (forceFail) {
      Alert.alert('Booking failed', 'Mock failure — please try another slot.');
      return;
    }

    const booking = createBooking({
      customerId: user!.id,
      providerId: provider.id,
      serviceId: service.id,
      panelId: panelId || undefined,
      scheduledAt,
      address: address.trim(),
      notes: notes.trim() || undefined,
      detectionId: undefined,
    });

    Alert.alert('Booking requested', 'Your request was sent to the provider.', [
      {
        text: 'View booking',
        onPress: () => {
          // Land on list first so detail has a proper back target
          router.replace('/(customer)/bookings');
          setTimeout(() => {
            router.push(`/(customer)/bookings/${booking.id}`);
          }, 50);
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Card>
        <Text style={styles.title}>{service.name}</Text>
        <Body muted>{provider.businessName}</Body>
        <Text style={styles.price}>
          {formatCurrency(service.price)} · {service.durationMinutes} min
        </Text>
      </Card>

      <Text style={styles.label}>Select panel (optional)</Text>
      <View style={styles.chipRow}>
        {panels.map((p) => (
          <Pressable
            key={p.id}
            onPress={() => setPanelId(p.id)}
            style={[styles.chip, panelId === p.id && styles.chipActive]}
          >
            <Text style={[styles.chipText, panelId === p.id && styles.chipTextActive]}>
              {p.name}
            </Text>
          </Pressable>
        ))}
        {panels.length === 0 ? <Body muted>No panels linked.</Body> : null}
      </View>

      <Text style={styles.label}>Time slot</Text>
      {noSlots ? (
        <EmptyState title="No slots" message="Provider has no open slots." />
      ) : (
        <View style={styles.chipRow}>
          {SLOT_OPTIONS.map((slot) => (
            <Pressable
              key={slot}
              onPress={() => setScheduledAt(slot)}
              style={[styles.chip, scheduledAt === slot && styles.chipActive]}
            >
              <Text style={[styles.chipText, scheduledAt === slot && styles.chipTextActive]}>
                {formatDateTime(slot)}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
      {errors.slot ? <Text style={styles.error}>{errors.slot}</Text> : null}

      <Input
        label="Service address"
        value={address}
        onChangeText={setAddress}
        error={errors.address}
      />
      <Input
        label="Notes"
        value={notes}
        onChangeText={setNotes}
        placeholder="Gate code, focus areas…"
        multiline
      />

      <Button
        label={forceFail ? 'Demo: success mode' : 'Demo: force failure'}
        variant="ghost"
        onPress={() => setForceFail((v) => !v)}
      />
      <View style={{ height: spacing.sm }} />
      <Button label="Confirm booking" onPress={onConfirm} loading={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40, backgroundColor: colors.background },
  title: { ...typography.subtitle, color: colors.text },
  price: { ...typography.bodyBold, color: colors.primary, marginTop: spacing.sm },
  label: {
    ...typography.label,
    color: colors.textSecondary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.md },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { ...typography.caption, color: colors.text },
  chipTextActive: { color: colors.white, fontWeight: '700' },
  error: { ...typography.caption, color: colors.danger, marginBottom: spacing.sm },
});
