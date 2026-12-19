import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CalendarChoiceCard } from '@/src/components/CalendarChoiceCard';
import { HapticPressable as Pressable } from '@/src/components/HapticPressable';
import { colors } from '@/src/constants/colors';

const background = require('@/assets/images/welcome-background.webp');
const privateIcon = require('@/assets/images/private-icon.png');

function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'God morgen!';
  if (hour >= 12 && hour < 17) return 'God dag!';
  return 'God kveld!';
}

export default function WelcomeScreen() {
  const router = useRouter();
  const [greeting, setGreeting] = useState(getGreeting());

  useEffect(() => {
    const timer = setInterval(() => setGreeting(getGreeting()), 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.background}>
      <Image source={background} style={styles.backgroundImage} resizeMode="cover" accessible={false} />
      <SafeAreaView style={styles.safeArea}>
        <Pressable accessibilityRole="button" onPress={() => router.push('/settings')} style={styles.settingsButton}>
          <Text style={styles.settingsText}>Innstillinger</Text>
        </Pressable>
        <View style={styles.header}>
          <Text accessibilityElementsHidden style={styles.sun}>☀︎</Text>
          <Text adjustsFontSizeToFit numberOfLines={1} style={styles.title}>{greeting}</Text>
          <Text numberOfLines={2} style={styles.subtitle}>Dine private avtaler</Text>
        </View>
        <View style={styles.cards}>
          <CalendarChoiceCard title="Privat" accent={colors.private} softBackground={colors.privateSoft} icon={privateIcon} onPress={() => router.push('/calendar')} />
        </View>
        <Text style={styles.privacy}>Avtalene dine lagres lokalt på telefonen</Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  backgroundImage: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  safeArea: { flex: 1, paddingHorizontal: 18, paddingVertical: 14 },
  settingsButton: { alignSelf: 'flex-end', padding: 12 },
  settingsText: { color: colors.textPrimary, fontSize: 16, fontWeight: '700' },
  header: { alignItems: 'center', marginTop: 2 },
  sun: { color: '#F1B542', fontSize: 52, lineHeight: 56, marginBottom: 12 },
  title: { color: colors.textPrimary, fontSize: 42, fontWeight: '600', letterSpacing: -1, textAlign: 'center' },
  subtitle: { color: colors.textSecondary, fontSize: 20, lineHeight: 27, marginTop: 10, textAlign: 'center' },
  cards: { flexDirection: 'row', marginTop: 36 },
  privacy: { color: '#4B5563', fontSize: 14, fontWeight: '600', marginTop: 'auto', paddingBottom: 18, textAlign: 'center' },
});
