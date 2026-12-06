import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button, Input } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, radii, spacing, typography } from '@/src/theme';
import type { UserRole } from '@/src/types';

export default function RegisterScreen() {
  const register = useAppStore((s) => s.register);
  const clearAuthError = useAppStore((s) => s.clearAuthError);
  const authLoading = useAppStore((s) => s.authLoading);
  const authError = useAppStore((s) => s.authError);

  const [role, setRole] = useState<UserRole>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);

  const onSubmit = async () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!email.trim()) next.email = 'Email is required';
    if (!phone.trim()) next.phone = 'Phone is required';
    if (password.length < 6) next.password = 'Use at least 6 characters';
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitted(true);
    const ok = await register({ name, email, phone, password, role });
    if (ok) {
      router.replace(role === 'provider' ? '/(provider)/home' : '/(customer)/home');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.roleRow}>
        {(['customer', 'provider'] as UserRole[]).map((r) => (
          <Pressable
            key={r}
            onPress={() => setRole(r)}
            style={[styles.roleChip, role === r && styles.roleChipActive]}
          >
            <Text style={[styles.roleChipText, role === r && styles.roleChipTextActive]}>
              {r === 'customer' ? 'Customer' : 'Provider'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Input label="Full name" value={name} onChangeText={setName} error={errors.name} />
      <Input
        label="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
      />
      <Input
        label="Phone"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        error={errors.phone}
      />
      <Input
        label="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        error={errors.password}
      />

      {submitted && authError ? <Text style={styles.error}>{authError}</Text> : null}
      <Button label="Create account" onPress={onSubmit} loading={authLoading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.xxl },
  roleRow: { flexDirection: 'row', gap: 8, marginBottom: spacing.lg },
  roleChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  roleChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  roleChipText: { ...typography.bodyBold, color: colors.textSecondary },
  roleChipTextActive: { color: colors.white },
  error: { ...typography.caption, color: colors.danger, marginBottom: spacing.sm },
});
