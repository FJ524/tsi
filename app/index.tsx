import {
  Text,
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.container}>

        {/* Top tag line */}
        <View style={styles.topBadge}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>TOMORROW'S STAR INDEX</Text>
          <View style={styles.badgeDot} />
        </View>

        {/* Logo */}
        <View style={styles.logoWrap}>
          {/* Glow ring behind logo */}
          <View style={styles.glowRing} />
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Tagline strip */}
        <View style={styles.taglineRow}>
          <Text style={styles.tagItem}>GET RANKED</Text>
          <View style={styles.tagDivider} />
          <Text style={styles.tagItem}>BE SEEN</Text>
          <View style={styles.tagDivider} />
          <Text style={styles.tagItem}>GET RECRUITED</Text>
        </View>

        {/* Spacer */}
        <View style={{ flex: 1 }} />

        {/* Bottom CTA section */}
        <View style={styles.ctaSection}>
          <Text style={styles.welcomeText}>Ready to prove yourself?</Text>
          <Text style={styles.subText}>
            Run your drills. Get your score. Rise up the rankings.
          </Text>

          <TouchableOpacity
            style={styles.ctaButton}
            activeOpacity={0.85}
            onPress={() => router.push("/screen1")}
          >
            <Text style={styles.ctaText}>LET'S GET STARTED</Text>
            <Text style={styles.ctaArrow}>→</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const GOLD = "#E6A700";
const GOLD_LIGHT = "#FFF4CC";

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: StatusBar.currentHeight || 0,
  },
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 36,
  },

  /* Top badge */
  topBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  badgeDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: GOLD,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 3,
    color: "#333",
  },

  /* Logo */
  logoWrap: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    width: width * 0.82,
    height: width * 0.82,
  },
  glowRing: {
    position: "absolute",
    width: width * 0.68,
    height: width * 0.68,
    borderRadius: width * 0.34,
    backgroundColor: GOLD_LIGHT,
    opacity: 0.6,
  },
  logo: {
    width: width * 0.82,
    height: width * 0.82,
  },

  /* Tagline strip */
  taglineRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111",
    borderRadius: 40,
    paddingVertical: 10,
    paddingHorizontal: 20,
    gap: 12,
    marginTop: 4,
  },
  tagItem: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
    color: GOLD,
  },
  tagDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: GOLD,
    opacity: 0.5,
  },

  /* CTA section */
  ctaSection: {
    width: "100%",
    alignItems: "center",
    gap: 6,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111",
    letterSpacing: -0.3,
    textAlign: "center",
  },
  subText: {
    fontSize: 13,
    color: "#888",
    textAlign: "center",
    lineHeight: 19,
    marginBottom: 10,
  },
  ctaButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    width: "100%",
    paddingVertical: 18,
    borderRadius: 16,
    gap: 10,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 2,
    color: "#fff",
  },
  ctaArrow: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "700",
  },
});