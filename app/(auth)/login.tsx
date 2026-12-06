import { Link, Redirect, router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Body, Button, Caption, Input } from '@/src/components/ui';
import { useAppStore } from '@/src/store/appStore';
import { colors, radii, spacing, typography } from '@/src/theme';
import type { UserRole } from '@/src/types';

export default function LoginScreen() {
  const user = useAppStore((s) => s.user);
  const login = useAppStore((s) => s.login);
  const clearAuthError = useAppStore((s) => s.clearAuthError);
  const authLoading = useAppStore((s) => s.authLoading);
  const authError = useAppStore((s) => s.authError);

  useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);

  const [email, setEmail] = useState('customer@demo.com');
  const [password, setPassword] = useState('password');
  const [role, setRole] = useState<UserRole>('customer');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  if (user?.role === 'customer') return <Redirect href="/(customer)/home" />;
  if (user?.role === 'provider') return <Redirect href="/(provider)/home" />;

  const onSubmit = async () => {
    const nextErrors: typeof errors = {};
    if (!email.trim()) nextErrors.email = 'Email is required';
    if (!password) nextErrors.password = 'Password is required';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const ok = await login(email, password, role);
    if (ok) {
      router.replace(role === 'provider' ? '/(provider)/home' : '/(customer)/home');
    }
  };

  const fillDemo = (nextRole: UserRole) => {
    setRole(nextRole);
    setEmail(nextRole === 'customer' ? 'customer@demo.com' : 'provider@demo.com');
    setPassword('password');
    setErrors({});
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.brandBlock}>
            <View style={styles.logoMark}>
              <Text style={styles.logoText}>SC</Text>
            </View>
            <Text style={styles.brand}>SolarClean</Text>
            <Body muted>Monitor panels. Book cleaning. One app for owners and providers.</Body>
          </View>

          <View style={styles.roleRow}>
            {(['customer', 'provider'] as UserRole[]).map((r) => (
              <Pressable
                key={r}
                onPress={() => fillDemo(r)}
                style={[styles.roleChip, role === r && styles.roleChipActive]}
              >
                <Text style={[styles.roleChipText, role === r && styles.roleChipTextActive]}>
                  {r === 'customer' ? 'Customer' : 'Provider'}
                </Text>
              </Pressable>
            ))}
          </View>

          <Input
            label="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            placeholder="you@email.com"
          />
          <Input
            label="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            placeholder="••••••••"
          />

          {authError ? <Text style={styles.error}>{authError}</Text> : null}

          <Button label="Sign in" onPress={onSubmit} loading={authLoading} />

          <View style={styles.links}>
            <Link href="/(auth)/forgot-password" asChild>
              <Pressable>
                <Text style={styles.link}>Forgot password?</Text>
              </Pressable>
            </Link>
            <Link href="/(auth)/register" asChild>
              <Pressable>
                <Text style={styles.link}>Create account</Text>
              </Pressable>
            </Link>
          </View>

          <View style={styles.demoBox}>
            <Caption>Demo accounts (password: password)</Caption>
            <Text style={styles.demoLine}>customer@demo.com → Customer</Text>
            <Text style={styles.demoLine}>provider@demo.com → Provider</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.xxl, gap: spacing.sm },
  brandBlock: { marginBottom: spacing.xl, gap: spacing.sm },
  logoMark: {
    width: 56,
    height: 56,
    borderRadius: radii.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  logoText: { color: colors.white, fontWeight: '800', fontSize: 20 },
  brand: { ...typography.hero, color: colors.primary },
  roleRow: { flexDirection: 'row', gap: 8, marginBottom: spacing.md },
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
  links: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  link: { ...typography.bodyBold, color: colors.primary },
  demoBox: {
    marginTop: spacing.xxl,
    padding: spacing.lg,
    borderRadius: radii.lg,
    backgroundColor: colors.primaryLight,
    gap: 4,
  },
  demoLine: { ...typography.caption, color: colors.primaryDark },
});
