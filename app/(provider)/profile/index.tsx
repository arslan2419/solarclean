import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Card, Input } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';

export default function ProviderProfileScreen() {
  const user = useAppStore((s) => s.user);
  const provider = useAppStore((s) => s.providers.find((p) => p.userId === s.user?.id));
  const updateProviderProfile = useAppStore((s) => s.updateProviderProfile);
  const logout = useAppStore((s) => s.logout);

  const [businessName, setBusinessName] = useState(provider?.businessName ?? '');
  const [bio, setBio] = useState(provider?.bio ?? '');
  const [serviceArea, setServiceArea] = useState(provider?.serviceArea ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saveError, setSaveError] = useState(false);

  const onSave = () => {
    const next: Record<string, string> = {};
    if (!businessName.trim()) next.businessName = 'Business name is required';
    if (!bio.trim()) next.bio = 'Bio is required';
    if (!serviceArea.trim()) next.serviceArea = 'Service area is required';
    setErrors(next);
    if (Object.keys(next).length) return;

    if (saveError) {
      Alert.alert('Save failed', 'Mock error while saving profile.');
      return;
    }

    updateProviderProfile({
      businessName: businessName.trim(),
      bio: bio.trim(),
      serviceArea: serviceArea.trim(),
    });
    Alert.alert('Saved', 'Business profile updated.');
  };

  const onLogout = () => {
    Alert.alert('Sign out?', 'You will return to the login screen.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card>
        <Text style={styles.role}>Provider account</Text>
        <Body muted>{user?.email}</Body>
      </Card>
      <View style={{ height: spacing.lg }} />
      <Input
        label="Business name"
        value={businessName}
        onChangeText={setBusinessName}
        error={errors.businessName}
      />
      <Input label="Bio" value={bio} onChangeText={setBio} error={errors.bio} multiline />
      <Input
        label="Service area"
        value={serviceArea}
        onChangeText={setServiceArea}
        error={errors.serviceArea}
      />
      <Button
        label={saveError ? 'Demo: success mode' : 'Demo: force save error'}
        variant="ghost"
        onPress={() => setSaveError((v) => !v)}
      />
      <View style={{ height: spacing.sm }} />
      <Button label="Save profile" onPress={onSave} />
      <View style={{ height: spacing.lg }} />
      <Button
        label="View reviews"
        variant="secondary"
        onPress={() => router.push('/(provider)/profile/reviews')}
      />
      <View style={{ height: spacing.lg }} />
      <Button label="Sign out" variant="danger" onPress={onLogout} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40, backgroundColor: colors.background },
  role: { ...typography.subtitle, color: colors.primary, marginBottom: 4 },
});
