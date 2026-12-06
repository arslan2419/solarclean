import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge, Body, Button, Card, EmptyState, Input } from '@/src/components/ui';
import { users } from '@/src/mocks/data';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, statusColor, typography } from '@/src/theme';
import { formatDateTime } from '@/src/utils/mockApi';

export default function ProviderRequestDetail() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === bookingId));
  const service = useAppStore((s) => s.services.find((svc) => svc.id === booking?.serviceId));
  const detection = useAppStore((s) =>
    s.detections.find((d) => d.id === booking?.detectionId)
  );
  const updateBookingStatus = useAppStore((s) => s.updateBookingStatus);
  const [note, setNote] = useState('');

  const customerName =
    users.find((u) => u.id === booking?.customerId)?.name ?? 'Customer';

  if (!booking) {
    return (
      <EmptyState
        title="Request not found"
        message="This booking request is missing."
        actionLabel="Back"
        onAction={() => router.back()}
      />
    );
  }

  const onAccept = () => {
    updateBookingStatus(booking.id, 'confirmed');
    Alert.alert('Accepted', 'Booking marked as confirmed.');
  };

  const onReject = () => {
    updateBookingStatus(booking.id, 'rejected', note.trim() || 'Unavailable for that slot');
    Alert.alert('Rejected', 'Booking was rejected.');
  };

  const onComplete = () => {
    updateBookingStatus(booking.id, 'completed');
    Alert.alert('Completed', 'Job marked as completed.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card>
        <View style={styles.row}>
          <Text style={styles.title}>{service?.name ?? 'Service'}</Text>
          <Badge
            label={booking.status}
            color={statusColor(booking.status)}
            soft={`${statusColor(booking.status)}22`}
          />
        </View>
        <Body muted>Customer: {customerName}</Body>
        <Text style={styles.meta}>When: {formatDateTime(booking.scheduledAt)}</Text>
        <Text style={styles.meta}>Where: {booking.address}</Text>
        {booking.notes ? <Body muted>Customer notes: {booking.notes}</Body> : null}
      </Card>

      {detection ? (
        <Card style={{ marginTop: spacing.md, backgroundColor: colors.warningSoft }}>
          <Text style={styles.cardTitle}>Linked AI detection</Text>
          <Body muted>{detection.notes}</Body>
          <Text style={styles.meta}>
            Dust: {detection.dust ? detection.dustSeverity : 'no'} · Bird:{' '}
            {detection.birdDroppings ? detection.birdSeverity : 'no'} · Scratch:{' '}
            {detection.scratches ? detection.scratchSeverity : 'no'}
          </Text>
        </Card>
      ) : null}

      {booking.status === 'pending' ? (
        <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
          <Input
            label="Note (for reject)"
            value={note}
            onChangeText={setNote}
            placeholder="Optional reason"
          />
          <Button label="Accept request" onPress={onAccept} />
          <Button label="Reject request" variant="danger" onPress={onReject} />
        </View>
      ) : null}

      {booking.status === 'confirmed' ? (
        <View style={{ marginTop: spacing.lg }}>
          <Button label="Mark completed" onPress={onComplete} />
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40, backgroundColor: colors.background },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  title: { ...typography.title, color: colors.text, flex: 1 },
  cardTitle: { ...typography.subtitle, color: colors.text, marginBottom: 4 },
  meta: { ...typography.caption, color: colors.textSecondary, marginTop: 6 },
});
