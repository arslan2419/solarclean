import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge, Body, Button, Card, EmptyState, SectionHeader } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, severityColor, spacing, statusColor, typography } from '@/src/theme';
import { formatDateTime } from '@/src/utils/mockApi';

export default function PanelDetailScreen() {
  const { panelId } = useLocalSearchParams<{ panelId: string }>();
  const panels = useAppStore((s) => s.panels);
  const detections = useAppStore((s) => s.detections);
  const panel = useMemo(() => panels.find((p) => p.id === panelId), [panels, panelId]);
  const history = useMemo(
    () =>
      detections
        .filter((d) => d.panelId === panelId)
        .sort((a, b) => +new Date(b.capturedAt) - +new Date(a.capturedAt)),
    [detections, panelId]
  );
  const latest = history[0];

  if (!panel) {
    return (
      <EmptyState
        title="Panel not found"
        message="This panel is not in the mock dataset."
        actionLabel="Back"
        onAction={() => router.back()}
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card>
        <View style={styles.row}>
          <Text style={styles.title}>{panel.name}</Text>
          <Badge
            label={panel.status.replace(/_/g, ' ')}
            color={statusColor(panel.status)}
            soft={`${statusColor(panel.status)}22`}
          />
        </View>
        <Body muted>{panel.location}</Body>
        <Text style={styles.meta}>
          {panel.capacityKw} kW · Installed {panel.installedAt}
        </Text>
      </Card>

      {latest ? (
        <Card style={{ marginTop: spacing.md }}>
          <Text style={styles.section}>Latest capture</Text>
          <Image source={{ uri: latest.imageUrl }} style={styles.image} />
          <Body>{latest.notes}</Body>
          <View style={styles.issueRow}>
            {latest.dust ? (
              <Badge label={`Dust · ${latest.dustSeverity}`} color={severityColor(latest.dustSeverity)} soft={colors.warningSoft} />
            ) : null}
            {latest.birdDroppings ? (
              <Badge label={`Bird droppings · ${latest.birdSeverity}`} color={severityColor(latest.birdSeverity)} soft={colors.dangerSoft} />
            ) : null}
            {latest.scratches ? (
              <Badge label={`Scratches · ${latest.scratchSeverity}`} color={severityColor(latest.scratchSeverity)} soft={colors.infoSoft} />
            ) : null}
            {!latest.dust && !latest.birdDroppings && !latest.scratches ? (
              <Badge label="Clean" color={colors.success} soft={colors.successSoft} />
            ) : null}
          </View>
          {latest.recommendation === 'clean' ? (
            <Button
              label="Book cleaning"
              onPress={() => router.push('/(customer)/marketplace')}
            />
          ) : null}
          {latest.recommendation === 'maintenance' ? (
            <Card style={{ backgroundColor: colors.infoSoft, borderColor: '#BAE6FD', marginTop: spacing.sm }}>
              <Body>Maintenance notice: scratches found. Further inspection recommended.</Body>
            </Card>
          ) : null}
        </Card>
      ) : null}

      <SectionHeader title="Detection history" />
      {history.length === 0 ? (
        <EmptyState
          icon="images-outline"
          title="No scans yet"
          message="When the camera uploads images, AI results will appear here."
        />
      ) : (
        history.map((det) => (
          <Card
            key={det.id}
            style={{ marginBottom: spacing.sm }}
            onPress={() => router.push(`/(customer)/monitoring/detection/${det.id}`)}
          >
            <View style={styles.row}>
              <Text style={styles.cardTitle}>{formatDateTime(det.capturedAt)}</Text>
              <Badge
                label={det.recommendation}
                color={severityColor(det.overallSeverity)}
                soft={`${severityColor(det.overallSeverity)}22`}
              />
            </View>
            <Body muted>{det.notes}</Body>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40, backgroundColor: colors.background },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  title: { ...typography.title, color: colors.text, flex: 1 },
  section: { ...typography.subtitle, color: colors.text, marginBottom: spacing.sm },
  meta: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: spacing.md,
    backgroundColor: colors.surfaceMuted,
  },
  issueRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: spacing.md },
  cardTitle: { ...typography.bodyBold, color: colors.text, flex: 1 },
});
