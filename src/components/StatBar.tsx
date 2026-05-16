import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MONO, colors } from '../theme';

const BAR_SEGMENTS = 12;

interface Props {
  label: string;
  value: number;
}

export function StatBar({ label, value }: Props) {
  const pct = Math.max(0, Math.min(100, value));
  const filled = Math.round((pct / 100) * BAR_SEGMENTS);
  const empty = BAR_SEGMENTS - filled;

  let color = colors.good;
  if (pct < 30) color = colors.bad;
  else if (pct < 60) color = colors.warn;

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label.padEnd(6, ' ')}</Text>
      <Text style={styles.bracket}>[</Text>
      <Text style={[styles.filled, { color }]}>{'='.repeat(filled)}</Text>
      <Text style={styles.empty}>{'.'.repeat(empty)}</Text>
      <Text style={styles.bracket}>]</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 2 },
  label: { color: colors.fg, fontFamily: MONO, fontSize: 12 },
  bracket: { color: colors.muted, fontFamily: MONO, fontSize: 14 },
  filled: { fontFamily: MONO, fontSize: 14 },
  empty: { color: colors.muted, fontFamily: MONO, fontSize: 14 },
});
