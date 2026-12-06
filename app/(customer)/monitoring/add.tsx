import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';

import { Body, Button, Input } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing } from '@/src/theme';

export default function AddPanelScreen() {
  const addPanel = useAppStore((s) => s.addPanel);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState('');
  const [installedAt, setInstalledAt] = useState('2024-06-01');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSave = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Panel name is required';
    if (!location.trim()) next.location = 'Location is required';
    const kw = Number(capacity);
    if (!capacity || Number.isNaN(kw) || kw <= 0) next.capacity = 'Enter a valid kW value';
    setErrors(next);
    if (Object.keys(next).length) return;

    addPanel({
      name: name.trim(),
      location: location.trim(),
      capacityKw: kw,
      installedAt,
    });
    Alert.alert('Panel added', 'Your panel was saved with mock data.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Body muted>Register a panel so camera scans and AI results can attach to it.</Body>
      <Input label="Panel name" value={name} onChangeText={setName} error={errors.name} />
      <Input
        label="Location"
        value={location}
        onChangeText={setLocation}
        error={errors.location}
        placeholder="Rooftop south side"
      />
      <Input
        label="Capacity (kW)"
        keyboardType="decimal-pad"
        value={capacity}
        onChangeText={setCapacity}
        error={errors.capacity}
      />
      <Input
        label="Installed date"
        value={installedAt}
        onChangeText={setInstalledAt}
        placeholder="YYYY-MM-DD"
      />
      <Button label="Save panel" onPress={onSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, backgroundColor: colors.background, gap: 4 },
});
