import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { Body, Button, EmptyState, Input } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';

export default function LeaveReviewScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === bookingId));
  const reviews = useAppStore((s) => s.reviews);
  const addReview = useAppStore((s) => s.addReview);
  const user = useAppStore((s) => s.user);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  if (!booking || booking.status !== 'completed') {
    return (
      <EmptyState
        title="Review unavailable"
        message="You can only review completed bookings."
        actionLabel="Back"
        onAction={() => router.back()}
      />
    );
  }

  if (reviews.some((r) => r.bookingId === booking.id)) {
    return (
      <EmptyState
        title="Already reviewed"
        message="This booking already has a review."
        actionLabel="Back"
        onAction={() => router.back()}
      />
    );
  }

  const onSubmit = () => {
    if (!comment.trim()) {
      setError('Please write a short comment');
      return;
    }
    addReview({
      bookingId: booking.id,
      customerId: user!.id,
      providerId: booking.providerId,
      rating,
      comment: comment.trim(),
    });
    Alert.alert('Thanks!', 'Your review was saved (mock).', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <View style={styles.container}>
      <Body muted>Rate the cleaning service for this completed booking.</Body>
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable key={n} onPress={() => setRating(n)}>
            <Text style={[styles.star, n <= rating && styles.starActive]}>★</Text>
          </Pressable>
        ))}
      </View>
      <Input
        label="Comment"
        value={comment}
        onChangeText={setComment}
        error={error}
        multiline
        placeholder="How was the service?"
      />
      <Button label="Submit review" onPress={onSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, backgroundColor: colors.background },
  stars: { flexDirection: 'row', gap: 8, marginVertical: spacing.lg },
  star: { fontSize: 32, color: colors.border },
  starActive: { color: colors.accent },
});
