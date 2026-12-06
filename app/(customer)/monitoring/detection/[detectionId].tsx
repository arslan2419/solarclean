import { router, useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge, Body, Button, Card, EmptyState } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, severityColor, spacing, typography } from '@/src/theme';
import { formatDateTime } from '@/src/utils/mockApi';

function IssueRow({
  label,
  present,
  severity,
}: {
  label: string;
  present: boolean;
  severity: string;
}) {
  return (
    <View style={styles.issueLine}>
      <Text style={styles.issueLabel}>{label}</Text>
      {present ? (
        <Badge
          label={severity}
          color={severityColor(severity)}
          soft={`${severityColor(severity)}22`}
        />
      ) : (
        <Badge label="not detected" color={colors.success} soft={colors.successSoft} />
      )}
    </View>
  );
}

export default function DetectionDetailScreen() {
  const { detectionId } = useLocalSearchParams<{ detectionId: string }>();
  const detection = useAppStore((s) => s.detections.find((d) => d.id === detectionId));
  const panel = useAppStore((s) => s.panels.find((p) => p.id === detection?.panelId));

  if (!detection) {
    return (
      <EmptyState
        title="Detection not found"
        message="This scan is missing from mock data."
        actionLabel="Back"
        onAction={() => router.back()}
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: detection.imageUrl }} style={styles.image} />
      <Card>
        <Text style={styles.title}>{panel?.name ?? 'Panel'}</Text>
        <Body muted>Captured {formatDateTime(detection.capturedAt)}</Body>
        <View style={{ height: spacing.md }} />
        <IssueRow label="Dust" present={detection.dust} severity={detection.dustSeverity} />
        <IssueRow
          label="Bird droppings"
          present={detection.birdDroppings}
          severity={detection.birdSeverity}
        />
        <IssueRow
          label="Scratches"
          present={detection.scratches}
          severity={detection.scratchSeverity}
        />
        <View style={{ height: spacing.md }} />
        <Body>{detection.notes}</Body>
        <View style={{ height: spacing.md }} />
        <Badge
          label={`Recommendation: ${detection.recommendation}`}
          color={severityColor(detection.overallSeverity)}
          soft={`${severityColor(detection.overallSeverity)}22`}
        />
      </Card>

      {detection.recommendation === 'clean' ? (
        <View style={{ marginTop: spacing.lg }}>
          <Button
            label="Book a cleaning service"
            onPress={() => router.push('/(customer)/marketplace')}
          />
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40, backgroundColor: colors.background },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginBottom: spacing.md,
    backgroundColor: colors.surfaceMuted,
  },
  title: { ...typography.title, color: colors.text },
  issueLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  issueLabel: { ...typography.bodyBold, color: colors.text },
});
