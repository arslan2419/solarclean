import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  Badge,
  Body,
  Button,
  Card,
  SectionHeader,
} from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, radii, severityColor, spacing, statusColor, typography } from '@/src/theme';
import { formatDateTime } from '@/src/utils/mockApi';

export default function CustomerHome() {
  const user = useAppStore((s) => s.user);
  const allPanels = useAppStore((s) => s.panels);
  const detections = useAppStore((s) => s.detections);
  const allAlerts = useAppStore((s) => s.alerts);

  const panels = useMemo(
    () => allPanels.filter((p) => p.customerId === user?.id),
    [allPanels, user?.id]
  );
  const alerts = useMemo(
    () => allAlerts.filter((a) => a.userId === user?.id && !a.read),
    [allAlerts, user?.id]
  );
  const latestByPanel = useMemo(
    () =>
      panels.map((panel) => {
        const latest = detections
          .filter((d) => d.panelId === panel.id)
          .sort((a, b) => +new Date(b.capturedAt) - +new Date(a.capturedAt))[0];
        return { panel, latest };
      }),
    [panels, detections]
  );
  const needsCleaning = latestByPanel.filter(
    (x) => x.latest?.recommendation === 'clean'
  ).length;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.hello}>Hello, {user?.name.split(' ')[0]}</Text>
          <Body muted>Here is your solar panel health overview.</Body>
        </View>
        <Pressable style={styles.bell} onPress={() => router.push('/(customer)/profile/alerts')}>
          <Ionicons name="notifications-outline" size={22} color={colors.primary} />
          {alerts.length > 0 ? (
            <View style={styles.badgeDot}>
              <Text style={styles.badgeDotText}>{alerts.length}</Text>
            </View>
          ) : null}
        </Pressable>
      </View>
      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{panels.length}</Text>
          <Caption>Panels</Caption>
        </Card>
        <Card style={styles.statCard}>
          <Text style={[styles.statValue, { color: colors.warning }]}>{needsCleaning}</Text>
          <Caption>Need clean</Caption>
        </Card>
        <Card style={styles.statCard}>
          <Text style={[styles.statValue, { color: colors.danger }]}>{alerts.length}</Text>
          <Caption>Alerts</Caption>
        </Card>
      </View>

      {needsCleaning > 0 ? (
        <Card style={styles.ctaCard}>
          <Text style={styles.ctaTitle}>Cleaning recommended</Text>
          <Body muted>
            AI detected dust or bird droppings on one or more panels. Book a cleaner now.
          </Body>
          <View style={{ height: spacing.md }} />
          <Button
            label="Browse cleaning services"
            icon="storefront-outline"
            onPress={() => router.push('/(customer)/marketplace')}
          />
        </Card>
      ) : (
        <Card>
          <Badge label="All clear" color={colors.success} soft={colors.successSoft} />
          <View style={{ height: spacing.sm }} />
          <Body muted>No urgent cleaning recommendations right now.</Body>
        </Card>
      )}

      <SectionHeader
        title="Latest scans"
        actionLabel="See all"
        onAction={() => router.push('/(customer)/monitoring')}
      />

      {latestByPanel.length === 0 ? (
        <Card>
          <Body muted>No panels linked yet.</Body>
          <View style={{ height: spacing.md }} />
          <Button
            label="Add a panel"
            variant="secondary"
            onPress={() => router.push('/(customer)/monitoring/add')}
          />
        </Card>
      ) : (
        latestByPanel.map(({ panel, latest }) => (
          <Card
            key={panel.id}
            style={{ marginBottom: spacing.md }}
            onPress={() => router.push(`/(customer)/monitoring/${panel.id}`)}
          >
            <View style={styles.rowBetween}>
              <Text style={styles.cardTitle}>{panel.name}</Text>
              <Badge
                label={panel.status.replace('_', ' ')}
                color={statusColor(panel.status)}
                soft={`${statusColor(panel.status)}22`}
              />
            </View>
            <Caption>{panel.location}</Caption>
            {latest ? (
              <>
                <View style={{ height: spacing.sm }} />
                <Body muted>{latest.notes}</Body>
                <View style={styles.issueRow}>
                  {latest.dust ? (
                    <Badge
                      label={`Dust ${latest.dustSeverity}`}
                      color={severityColor(latest.dustSeverity)}
                      soft={colors.warningSoft}
                    />
                  ) : null}
                  {latest.birdDroppings ? (
                    <Badge
                      label={`Bird ${latest.birdSeverity}`}
                      color={severityColor(latest.birdSeverity)}
                      soft={colors.dangerSoft}
                    />
                  ) : null}
                  {latest.scratches ? (
                    <Badge
                      label={`Scratch ${latest.scratchSeverity}`}
                      color={severityColor(latest.scratchSeverity)}
                      soft={colors.infoSoft}
                    />
                  ) : null}
                  {!latest.dust && !latest.birdDroppings && !latest.scratches ? (
                    <Badge label="Clean" color={colors.success} soft={colors.successSoft} />
                  ) : null}
                </View>
                <Caption>Scanned {formatDateTime(latest.capturedAt)}</Caption>
              </>
            ) : (
              <Body muted>No detections yet.</Body>
            )}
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
  container: { padding: spacing.lg, paddingBottom: 32 },
  headerRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  hello: { ...typography.hero, color: colors.text },
  bell: {
    width: 44,
    height: 44,
    borderRadius: radii.full,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeDotText: { color: colors.white, fontSize: 10, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  statCard: { flex: 1, alignItems: 'center', paddingVertical: spacing.md },
  statValue: { ...typography.title, color: colors.primary },
  caption: { ...typography.caption, color: colors.textSecondary },
  ctaCard: {
    marginBottom: spacing.md,
    backgroundColor: colors.accentSoft,
    borderColor: '#F0D6A0',
  },
  ctaTitle: { ...typography.subtitle, color: colors.text, marginBottom: spacing.xs },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  cardTitle: { ...typography.subtitle, color: colors.text, flex: 1 },
  issueRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: spacing.sm },
});
