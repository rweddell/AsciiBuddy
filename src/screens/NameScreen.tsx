import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useBuddyStore } from '../state/buddyStore';
import { MONO, colors } from '../theme';
import { renderBuddy } from '../character/frames';

const PREVIEW = renderBuddy('idle', 'center').join('\n');

export function NameScreen() {
  const [name, setName] = useState('');
  const setBuddyName = useBuddyStore((s) => s.setName);

  const trimmed = name.trim();
  const canSubmit = trimmed.length > 0 && trimmed.length <= 20;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>a new buddy appeared</Text>
      <Text style={styles.art}>{PREVIEW}</Text>
      <Text style={styles.prompt}>what's their name?</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="..."
        placeholderTextColor={colors.muted}
        maxLength={20}
        autoFocus
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="done"
        onSubmitEditing={() => canSubmit && setBuddyName(trimmed)}
      />
      <Pressable
        style={({ pressed }) => [
          styles.btn,
          !canSubmit && styles.btnDisabled,
          pressed && canSubmit && styles.btnPressed,
        ]}
        disabled={!canSubmit}
        onPress={() => setBuddyName(trimmed)}
      >
        <Text style={styles.btnText}>name them</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 18,
  },
  title: {
    color: colors.muted,
    fontFamily: MONO,
    fontSize: 14,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  art: {
    color: colors.scene,
    fontFamily: MONO,
    fontSize: 18,
    lineHeight: 20,
    textAlign: 'center',
  },
  prompt: {
    color: colors.fg,
    fontFamily: MONO,
    fontSize: 16,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: colors.panelEdge,
    backgroundColor: colors.panel,
    color: colors.fg,
    fontFamily: MONO,
    fontSize: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    textAlign: 'center',
  },
  btn: {
    backgroundColor: colors.accent,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  btnDisabled: { opacity: 0.35 },
  btnPressed: { opacity: 0.75 },
  btnText: {
    color: colors.bg,
    fontFamily: MONO,
    fontSize: 16,
    fontWeight: '700',
  },
});
