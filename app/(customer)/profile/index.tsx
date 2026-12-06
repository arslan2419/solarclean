import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Body, Button, Card, Input } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, spacing, typography } from '@/src/theme';

export default function CustomerProfileScreen() {
  const user = useAppStore((s) => s.user);
  const updateUserProfile = useAppStore((s) => s.updateUserProfile);
  const logout = useAppStore((s) => s.logout);

  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [address, setAddress] = useState(user?.address ?? '');
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSave = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!phone.trim()) next.phone = 'Phone is required';
    setErrors(next);
    if (Object.keys(next).length) return;
    updateUserProfile({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
    Alert.alert('Saved', 'Profile updated (mock).');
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
        <Text style={styles.role}>Customer account</Text>
        <Body muted>{user?.email}</Body>
      </Card>

      <View style={{ height: spacing.lg }} />
      <Input label="Full name" value={name} onChangeText={setName} error={errors.name} />
      <Input label="Phone" value={phone} onChangeText={setPhone} error={errors.phone} />
      <Input label="Address" value={address} onChangeText={setAddress} />
      <Button label="Save profile" onPress={onSave} />

      <Card style={{ marginTop: spacing.xl }}>
        <Text style={styles.section}>Notification preferences</Text>
        <View style={styles.switchRow}>
          <Body>Push alerts</Body>
          <Switch value={pushEnabled} onValueChange={setPushEnabled} />
        </View>
        <View style={styles.switchRow}>
          <Body>Email digests</Body>
          <Switch value={emailEnabled} onValueChange={setEmailEnabled} />
        </View>
      </Card>

      <View style={{ height: spacing.lg }} />
      <Button
        label="View alerts"
        variant="secondary"
        onPress={() => router.push('/(customer)/profile/alerts')}
      />
      <View style={{ height: spacing.sm }} />
      <Button
        label="My panels"
        variant="secondary"
        onPress={() => router.push('/(customer)/monitoring')}
      />
      <View style={{ height: spacing.lg }} />
      <Button label="Sign out" variant="danger" onPress={onLogout} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: 40, backgroundColor: colors.background },
  role: { ...typography.subtitle, color: colors.primary, marginBottom: 4 },
  section: { ...typography.subtitle, color: colors.text, marginBottom: spacing.md },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
});
