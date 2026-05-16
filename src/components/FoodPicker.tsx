import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MONO, colors } from '../theme';
import { FOODS } from '../state/foods';

interface Props {
  onFeed: (foodValue: number) => void;
}

export function FoodPicker({ onFeed }: Props) {
  return (
    <View style={styles.row}>
      {FOODS.map((food) => (
        <Pressable
          key={food.id}
          style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
          onPress={() => onFeed(food.hungerValue)}
        >
          <Text style={styles.glyph}>{food.glyph}</Text>
          <Text style={styles.name}>{food.name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 12,
  },
  btn: {
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.panelEdge,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
    minWidth: 60,
  },
  btnPressed: {
    backgroundColor: colors.panelEdge,
  },
  glyph: {
    color: colors.accent,
    fontFamily: MONO,
    fontSize: 22,
    lineHeight: 24,
  },
  name: {
    color: colors.muted,
    fontFamily: MONO,
    fontSize: 11,
    marginTop: 2,
  },
});
