import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';

import { Body, Button, Input } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing } from '@/src/theme';

export default function EditServiceScreen() {
  const { serviceId } = useLocalSearchParams<{ serviceId?: string }>();
  const userId = useAppStore((s) => s.user?.id);
  const providers = useAppStore((s) => s.providers);
  const allServices = useAppStore((s) => s.services);
  const provider = useMemo(
    () => providers.find((p) => p.userId === userId),
    [providers, userId]
  );
  const existing = useMemo(
    () => allServices.find((svc) => svc.id === serviceId),
    [allServices, serviceId]
  );
  const upsertService = useAppStore((s) => s.upsertService);
  const isEdit = Boolean(serviceId && existing);

  const [name, setName] = useState(existing?.name ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [price, setPrice] = useState(existing ? String(existing.price) : '');
  const [duration, setDuration] = useState(
    existing ? String(existing.durationMinutes) : '90'
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const title = isEdit ? 'Update service' : 'Create service';

  const onSave = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!description.trim()) next.description = 'Description is required';
    const priceNum = Number(price);
    const durationNum = Number(duration);
    if (!price || Number.isNaN(priceNum) || priceNum <= 0) next.price = 'Enter a valid price';
    if (!duration || Number.isNaN(durationNum) || durationNum <= 0) {
      next.duration = 'Enter duration in minutes';
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    if (!provider) return;

    upsertService({
      id: existing?.id ?? `svc-${Date.now()}`,
      providerId: provider.id,
      name: name.trim(),
      description: description.trim(),
      price: priceNum,
      durationMinutes: durationNum,
      active: existing?.active ?? true,
    });

    Alert.alert('Saved', 'Service updated in mock data.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: isEdit ? 'Edit service' : 'Add service' }} />
      <Body muted>{title} for your marketplace listing.</Body>
      <Input label="Service name" value={name} onChangeText={setName} error={errors.name} />
      <Input
        label="Description"
        value={description}
        onChangeText={setDescription}
        error={errors.description}
        multiline
      />
      <Input
        label="Price (PKR)"
        keyboardType="number-pad"
        value={price}
        onChangeText={setPrice}
        error={errors.price}
      />
      <Input
        label="Duration (minutes)"
        keyboardType="number-pad"
        value={duration}
        onChangeText={setDuration}
        error={errors.duration}
      />
      <Button label="Save service" onPress={onSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, backgroundColor: colors.background },
});
