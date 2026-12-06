import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Body, Button, Card, Input } from '@/src/components/ui';
import { colors, spacing, typography } from '@/src/theme';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failCase, setFailCase] = useState(false);

  const onSubmit = async () => {
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    if (failCase || email.toLowerCase().includes('fail')) {
      setSent(false);
      setError('We could not find an account with that email.');
      return;
    }
    setSent(true);
  };

  return (
    <View style={styles.container}>
      <Body muted>
        Enter your account email. We will send a mock password reset link (UI only).
      </Body>
      <View style={{ height: spacing.lg }} />
      <Input
        label="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        error={error}
        placeholder="you@email.com"
      />
      <Button label="Send reset link" onPress={onSubmit} loading={loading} />
      <View style={{ height: spacing.md }} />
      <Button
        label={failCase ? 'Demo: success mode' : 'Demo: force error'}
        variant="ghost"
        onPress={() => setFailCase((v) => !v)}
      />
      {sent ? (
        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.successTitle}>Check your inbox</Text>
          <Body muted>
            A reset link was “sent” to {email}. This is mock UI — no email is actually delivered.
          </Body>
        </Card>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.xxl, backgroundColor: colors.background },
  successTitle: { ...typography.subtitle, color: colors.success, marginBottom: spacing.sm },
});
