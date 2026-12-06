import { useMemo } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Body, Card, EmptyState } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';
import { DAY_NAMES } from '@/src/utils/mockApi';

export default function AvailabilityScreen() {
  const userId = useAppStore((s) => s.user?.id);
  const providers = useAppStore((s) => s.providers);
  const availability = useAppStore((s) => s.availability);
  const toggleAvailability = useAppStore((s) => s.toggleAvailability);
  const provider = useMemo(
    () => providers.find((p) => p.userId === userId),
    [providers, userId]
  );
  const slots = useMemo(
    () =>
      availability
        .filter((a) => a.providerId === provider?.id)
        .sort((a, b) => a.dayOfWeek - b.dayOfWeek || a.startTime.localeCompare(b.startTime)),
    [availability, provider?.id]
  );
  const enabledCount = slots.filter((s) => s.enabled).length;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Body muted>Toggle weekly slots on or off. Customers see enabled windows only.</Body>
      <View style={{ height: spacing.md }} />

      {enabledCount === 0 ? (
        <Card style={{ backgroundColor: colors.warningSoft, marginBottom: spacing.md }}>
          <Body>Warning: no open slots. Customers cannot book you until you enable hours.</Body>
        </Card>
      ) : null}

      {slots.length === 0 ? (
        <EmptyState
          icon="time-outline"
          title="No schedule set"
          message="Availability slots will appear here once configured."
        />
      ) : (
        slots.map((slot) => (
          <Card key={slot.id} style={{ marginBottom: spacing.sm }}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{DAY_NAMES[slot.dayOfWeek]}</Text>
                <Body muted>
                  {slot.startTime} – {slot.endTime}
                </Body>
              </View>
              <Switch
                value={slot.enabled}
                onValueChange={() => toggleAvailability(slot.id)}
              />
            </View>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40, backgroundColor: colors.background },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { ...typography.subtitle, color: colors.text },
});
