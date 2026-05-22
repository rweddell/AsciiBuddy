import React, { useMemo } from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { useBuddyStore } from '../state/buddyStore';
import { useWorldStore } from '../state/worldStore';
import { useSettingsStore } from '../state/settingsStore';
import { composeScene } from '../world/scene';
import { computeGaze } from '../character/gaze';
import { StatBar } from '../components/StatBar';
import { FoodPicker } from '../components/FoodPicker';
import { Toggle } from '../components/Toggle';
import { SpeechBubble } from '../components/SpeechBubble';
import { MONO, colors } from '../theme';

export function MainScreen() {
  const name = useBuddyStore((s) => s.name);
  const hunger = useBuddyStore((s) => s.hunger);
  const mood = useBuddyStore((s) => s.mood);
  const energy = useBuddyStore((s) => s.energy);
  const age = useBuddyStore((s) => s.age);
  const currentAnimation = useBuddyStore((s) => s.currentAnimation);
  const speech = useBuddyStore((s) => s.speech);
  const feed = useBuddyStore((s) => s.feed);
  const pet = useBuddyStore((s) => s.pet);
  const resetBuddy = useBuddyStore((s) => s.reset);

  const frame = useWorldStore((s) => s.frame);
  const weather = useWorldStore((s) => s.weather);
  const timeOfDay = useWorldStore((s) => s.timeOfDay);
  const events = useWorldStore((s) => s.activeEvents);

  const lookAround = useSettingsStore((s) => s.lookAround);
  const toggleLookAround = useSettingsStore((s) => s.toggleLookAround);

  const gaze = useMemo(
    () =>
      computeGaze({
        lookAround,
        frame,
        events,
        expression: currentAnimation,
      }),
    [lookAround, frame, events, currentAnimation],
  );

  const scene = useMemo(
    () =>
      composeScene({
        frame,
        weather,
        timeOfDay,
        events,
        buddyAnimation: currentAnimation,
        gaze,
      }),
    [frame, weather, timeOfDay, events, currentAnimation, gaze],
  );

  const sceneColor = timeOfDay === 'night' ? colors.sceneNight : colors.scene;

  const onResetPress = () => {
    Alert.alert(
      'start over?',
      'this will forget your buddy and let you name a new one.',
      [
        { text: 'cancel', style: 'cancel' },
        { text: 'start over', style: 'destructive', onPress: () => resetBuddy() },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{name}</Text>
        <Pressable onPress={onResetPress} hitSlop={12}>
          <Text style={styles.menuBtn}>×</Text>
        </Pressable>
      </View>

      <View style={styles.stats}>
        <StatBar label="FOOD" value={100 - hunger} />
        <StatBar label="MOOD" value={mood} />
        <StatBar label="REST" value={energy} />
      </View>

      <SpeechBubble text={speech} />

      <Pressable style={styles.sceneBox} onPress={pet}>
        <Text style={[styles.scene, { color: sceneColor }]}>{scene}</Text>
      </Pressable>

      <View style={styles.controlRow}>
        <Text style={styles.meta}>
          {timeOfDay} · {weather} · age {age}
        </Text>
        <Toggle label="look around" value={lookAround} onToggle={toggleLookAround} />
      </View>

      <FoodPicker onFeed={feed} />

      <Text style={styles.hint}>tap the world to pet · pick a snack to feed</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
    alignItems: 'center',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    color: colors.fg,
    fontFamily: MONO,
    fontSize: 22,
    fontWeight: '700',
  },
  menuBtn: {
    color: colors.muted,
    fontFamily: MONO,
    fontSize: 24,
    paddingHorizontal: 4,
  },
  stats: {
    width: '100%',
    marginBottom: 14,
  },
  sceneBox: {
    paddingVertical: 14,
    paddingHorizontal: 6,
    backgroundColor: colors.panel,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.panelEdge,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  scene: {
    fontFamily: MONO,
    fontSize: 14,
    lineHeight: 16,
    textAlign: 'left',
  },
  controlRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  meta: {
    color: colors.muted,
    fontFamily: MONO,
    fontSize: 12,
    textTransform: 'lowercase',
  },
  hint: {
    color: colors.muted,
    fontFamily: MONO,
    fontSize: 10,
    marginTop: 14,
    textAlign: 'center',
  },
});
