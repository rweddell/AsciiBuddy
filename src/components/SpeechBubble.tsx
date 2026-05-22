import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MONO, colors } from '../theme';

const MAX_LINE = 26;
// Container reserves room for the tallest bubble (4 rows) so the layout
// doesn't jump when the buddy starts or stops talking.
const RESERVED_HEIGHT = 4 * 14;

function wrapText(text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (current === '') {
      current = word;
    } else if ((current + ' ' + word).length <= maxWidth) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

function buildBubble(text: string): string {
  const lines = wrapText(text, MAX_LINE);
  const inner = Math.max(...lines.map((l) => l.length));
  const bar = '-'.repeat(inner + 2);

  const top = '.' + bar + '.';
  const body = lines.map((l) => '| ' + l.padEnd(inner, ' ') + ' |');

  // Bottom border carries a downward tail near its center.
  const bottomChars = bar.split('');
  bottomChars[Math.floor(bottomChars.length / 2)] = 'v';
  const bottom = "'" + bottomChars.join('') + "'";

  return [top, ...body, bottom].join('\n');
}

interface Props {
  text: string | null;
}

function SpeechBubbleBase({ text }: Props) {
  return (
    <View style={styles.container}>
      {text !== null && <Text style={styles.bubble}>{buildBubble(text)}</Text>}
    </View>
  );
}

export const SpeechBubble = React.memo(SpeechBubbleBase);

const styles = StyleSheet.create({
  container: {
    height: RESERVED_HEIGHT,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bubble: {
    color: colors.fg,
    fontFamily: MONO,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
  },
});
