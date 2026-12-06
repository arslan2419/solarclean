import { router, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge, Body, Button, Card, EmptyState } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, statusColor, typography } from '@/src/theme';
import { formatDateTime } from '@/src/utils/mockApi';

export default function BookingDetailScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === bookingId));
  const provider = useAppStore((s) => s.providers.find((p) => p.id === booking?.providerId));
  const service = useAppStore((s) => s.services.find((svc) => svc.id === booking?.serviceId));
  const panel = useAppStore((s) => s.panels.find((p) => p.id === booking?.panelId));
  const reviews = useAppStore((s) => s.reviews);
  const cancelBooking = useAppStore((s) => s.cancelBooking);

  if (!booking) {
    return (
      <EmptyState
        title="Booking not found"
        message="This booking is not in mock data."
        actionLabel="Back"
        onAction={() => router.back()}
      />
    );
  }

  const alreadyReviewed = reviews.some((r) => r.bookingId === booking.id);
  const canCancel = booking.status === 'pending' || booking.status === 'confirmed';

  const onCancel = () => {
    Alert.alert('Cancel booking?', 'This will mark the booking as cancelled.', [
      { text: 'Keep', style: 'cancel' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: () => {
          cancelBooking(booking.id);
          Alert.alert('Cancelled', 'Your booking was cancelled.');
        },
      },
    ]);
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
        <Body muted>{provider?.businessName}</Body>
        <Text style={styles.meta}>Scheduled {formatDateTime(booking.scheduledAt)}</Text>
        <Text style={styles.meta}>Address: {booking.address}</Text>
        {panel ? <Text style={styles.meta}>Panel: {panel.name}</Text> : null}
        {booking.notes ? <Body muted>Notes: {booking.notes}</Body> : null}
        {booking.providerNote ? (
          <Card style={{ marginTop: spacing.md, backgroundColor: colors.dangerSoft }}>
            <Body>Provider note: {booking.providerNote}</Body>
          </Card>
        ) : null}
      </Card>

      <View style={{ height: spacing.lg }} />
      {canCancel ? <Button label="Cancel booking" variant="danger" onPress={onCancel} /> : null}

      {booking.status === 'completed' && !alreadyReviewed ? (
        <View style={{ marginTop: spacing.md }}>
          <Button
            label="Leave a review"
            onPress={() =>
              router.push({
                pathname: '/(customer)/bookings/review',
                params: { bookingId: booking.id },
              })
            }
          />
        </View>
      ) : null}

      {booking.status === 'completed' && alreadyReviewed ? (
        <Card style={{ marginTop: spacing.md, backgroundColor: colors.successSoft }}>
          <Body>You already reviewed this booking.</Body>
        </Card>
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
  meta: { ...typography.caption, color: colors.textSecondary, marginTop: 6 },
});
