import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { MONO, colors } from '../theme';

interface Props {
  label: string;
  value: boolean;
  onToggle: () => void;
}

export function Toggle({ label, value, onToggle }: Props) {
  return (
    <Pressable
      onPress={onToggle}
      hitSlop={8}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: value ? colors.good : colors.muted }]}>
        {value ? '[ on ]' : '[ off ]'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
  },
  pressed: { opacity: 0.6 },
  label: { color: colors.fg, fontFamily: MONO, fontSize: 12 },
  value: { fontFamily: MONO, fontSize: 13 },
});
