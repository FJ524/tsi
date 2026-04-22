import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

const DRILLS = [
  {
    id: '40yd',
    name: '40-Yard Dash',
    description: 'Timed sprint — measure your raw speed',
    icon: '⚡',
    available: true,
  },
];

export default function DrillsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.eyebrow}>PERFORMANCE</Text>
        <Text style={styles.title}>Drills</Text>
      </View>

      {/* Drill List */}
      <View style={styles.list}>
        {DRILLS.map((drill) => (
          <TouchableOpacity
            key={drill.id}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => drill.available && router.push(`/forty`)}
          >
            {/* Left accent bar */}
            <View style={styles.accentBar} />

            {/* Icon */}
            <View style={styles.iconWrap}>
              <Text style={styles.icon}>{drill.icon}</Text>
            </View>

            {/* Text */}
            <View style={styles.cardText}>
              <Text style={styles.drillName}>{drill.name}</Text>
              <Text style={styles.drillDesc}>{drill.description}</Text>
            </View>

            {/* Arrow */}
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Coming soon placeholder */}
        <View style={[styles.card, styles.cardDisabled]}>
          <View style={[styles.accentBar, styles.accentBarDisabled]} />
          <View style={[styles.iconWrap, styles.iconWrapDisabled]}>
            <Text style={styles.icon}>🏃</Text>
          </View>
          <View style={styles.cardText}>
            <Text style={[styles.drillName, styles.textDisabled]}>More Coming Soon</Text>
            <Text style={[styles.drillDesc, styles.textDisabled]}>New drills on the way</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>SOON</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const GOLD = '#E6A700';
const GOLD_LIGHT = '#FFF4CC';

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: StatusBar.currentHeight || 0,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2.5,
    color: GOLD,
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111',
    letterSpacing: -0.5,
  },
  list: {
    padding: 20,
    gap: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#EFEFEF',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardDisabled: {
    opacity: 0.5,
  },
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
    backgroundColor: GOLD,
  },
  accentBarDisabled: {
    backgroundColor: '#CCC',
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: GOLD_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 14,
  },
  iconWrapDisabled: {
    backgroundColor: '#F5F5F5',
  },
  icon: {
    fontSize: 22,
  },
  cardText: {
    flex: 1,
    paddingVertical: 16,
  },
  drillName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 3,
  },
  drillDesc: {
    fontSize: 13,
    color: '#888',
    fontWeight: '400',
  },
  textDisabled: {
    color: '#AAA',
  },
  arrow: {
    fontSize: 26,
    color: GOLD,
    fontWeight: '300',
    paddingRight: 18,
  },
  badge: {
    backgroundColor: '#F0F0F0',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 16,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#999',
  },
});