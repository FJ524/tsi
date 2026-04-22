import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { useRef, useState, useCallback } from "react";

const { width } = Dimensions.get("window");

// ─── Score formula ────────────────────────────────────────────────────────────
// Elite ~4.3s → ~100pts | Average ~5.5s → ~50pts | Scaled linearly
function calcScore(seconds: number): number {
  const score = Math.max(0, Math.min(100, Math.round((6.5 - seconds) / 0.022)));
  return score;
}

function getGrade(score: number): { label: string; color: string } {
  if (score >= 90) return { label: "ELITE", color: "#00C851" };
  if (score >= 75) return { label: "EXCELLENT", color: "#33b5e5" };
  if (score >= 60) return { label: "GOOD", color: "#E6A700" };
  if (score >= 45) return { label: "AVERAGE", color: "#FF8800" };
  return { label: "KEEP TRAINING", color: "#ff4444" };
}

type Phase = "idle" | "running" | "done";

export default function FortyYardDash() {
  const router = useRouter();

  const startTsRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const [elapsed, setElapsed] = useState(0); // ms
  const [phase, setPhase] = useState<Phase>("idle");
  const [finalTime, setFinalTime] = useState<number | null>(null);

  // ── Ticker — uses requestAnimationFrame for zero-lag display ──
  const tick = useCallback(() => {
    setElapsed(performance.now() - startTsRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const handleStart = useCallback(() => {
    startTsRef.current = performance.now();
    setElapsed(0);
    setFinalTime(null);
    setPhase("running");
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const handleStop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const stopped = performance.now() - startTsRef.current;
    setElapsed(stopped);
    setFinalTime(stopped);
    setPhase("done");
  }, []);

  const handleReset = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setElapsed(0);
    setFinalTime(null);
    setPhase("idle");
  }, []);

  // ── Format display ─────────────────────────────────────────────
  const totalMs = phase === "done" && finalTime !== null ? finalTime : elapsed;
  const secs = Math.floor(totalMs / 1000);
  const ms = Math.floor((totalMs % 1000) / 10); // centiseconds
  const displaySecs = String(secs).padStart(2, "0");
  const displayMs = String(ms).padStart(2, "0");

  const score = finalTime !== null ? calcScore(finalTime / 1000) : null;
  const grade = score !== null ? getGrade(score) : null;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />

      {/* Back */}
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Text style={styles.backArrow}>‹</Text>
        <Text style={styles.backLabel}>Drills</Text>
      </TouchableOpacity>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.eyebrow}>DRILL</Text>
        <Text style={styles.title}>40-Yard Dash</Text>
      </View>

      {/* Clock face */}
      <View style={styles.clockSection}>
        <View style={styles.clockRing}>
          <View style={styles.clockInner}>
            <Text style={styles.clockTime}>
              {displaySecs}
              <Text style={styles.clockDot}>.</Text>
              {displayMs}
            </Text>
            <Text style={styles.clockUnit}>seconds</Text>
          </View>
        </View>

        {/* Status pill */}
        <View style={[
          styles.statusPill,
          phase === "running" && styles.statusRunning,
          phase === "done" && styles.statusDone,
        ]}>
          <View style={[
            styles.statusDot,
            phase === "running" && styles.dotRunning,
            phase === "done" && styles.dotDone,
          ]} />
          <Text style={styles.statusText}>
            {phase === "idle" ? "READY" : phase === "running" ? "RUNNING" : "STOPPED"}
          </Text>
        </View>
      </View>

      {/* Score card — only when done */}
      {phase === "done" && score !== null && grade !== null && (
        <View style={styles.scoreCard}>
          <View style={styles.scoreLeft}>
            <Text style={styles.scoreLabel}>YOUR TIME</Text>
            <Text style={styles.scoreTime}>{(finalTime! / 1000).toFixed(2)}s</Text>
          </View>
          <View style={styles.scoreDivider} />
          <View style={styles.scoreRight}>
            <Text style={styles.scoreLabel}>TSI SCORE</Text>
            <Text style={styles.scoreValue}>0</Text>
            <Text style={[styles.scoreGrade, { color: grade.color }]}>{grade.label}</Text>
          </View>
        </View>
      )}

      {/* Spacer */}
      <View style={{ flex: 1 }} />

      {/* Controls */}
      <View style={styles.controls}>
        {phase === "idle" && (
          <TouchableOpacity style={styles.btnStart} activeOpacity={0.8} onPress={handleStart}>
            <Text style={styles.btnStartText}>START</Text>
          </TouchableOpacity>
        )}

        {phase === "running" && (
          <TouchableOpacity style={styles.btnStop} activeOpacity={0.8} onPress={handleStop}>
            <Text style={styles.btnStopText}>STOP</Text>
          </TouchableOpacity>
        )}

        {phase === "done" && (
          <View style={styles.doneRow}>
            <TouchableOpacity style={styles.btnReset} activeOpacity={0.8} onPress={handleReset}>
              <Text style={styles.btnResetText}>TRY AGAIN</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSave} activeOpacity={0.8} disabled>
              <Text style={styles.btnSaveText}>SAVE </Text>
              <Text style={styles.btnSaveText}>(not available yet)</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.hint}>
          {phase === "idle"
            ? "Tap START the moment you leave the line"
            : phase === "running"
            ? "Tap STOP the instant you cross 40 yards"
            : "Nice run! Save your result or try again"}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const GOLD = "#E6A700";
const GOLD_DIM = "#3D2D00";
const BG = "#fff";
const CARD_BG = "#1A1A1A";
const BORDER = "#2A2A2A";

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
    marginTop: StatusBar.currentHeight,
  },
  back: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 2,
  },
  backArrow: {
    fontSize: 28,
    color: GOLD,
    lineHeight: 30,
    fontWeight: "300",
  },
  backLabel: {
    fontSize: 15,
    color: GOLD,
    fontWeight: "600",
  },

  /* Header */
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 3,
    color: GOLD,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111",
    letterSpacing: -0.4,
  },

  /* Clock */
  clockSection: {
    alignItems: "center",
    marginTop: 28,
    gap: 20,
  },
  clockRing: {
    width: width * 0.72,
    height: width * 0.72,
    borderRadius: width * 0.36,
    borderWidth: 3,
    borderColor: GOLD_DIM,
    backgroundColor: CARD_BG,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 30,
    elevation: 12,
  },
  clockInner: {
    alignItems: "center",
  },
  clockTime: {
    fontSize: 72,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -2,
    fontVariant: ["tabular-nums"],
  },
  clockDot: {
    color: GOLD,
    fontSize: 72,
    fontWeight: "800",
  },
  clockUnit: {
    fontSize: 12,
    color: "#555",
    letterSpacing: 3,
    fontWeight: "700",
    marginTop: -6,
  },

  /* Status pill */
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#1E1E1E",
    borderWidth: 1,
    borderColor: BORDER,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 30,
  },
  statusRunning: {
    borderColor: "#00C851",
    backgroundColor: "#001A0A",
  },
  statusDone: {
    borderColor: GOLD,
    backgroundColor: GOLD_DIM,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#444",
  },
  dotRunning: { backgroundColor: "#00C851" },
  dotDone: { backgroundColor: GOLD },
  statusText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2.5,
    color: "#888",
  },

  /* Score card */
  scoreCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 24,
    marginTop: 28,
    backgroundColor: CARD_BG,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: GOLD_DIM,
    paddingVertical: 22,
    paddingHorizontal: 28,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
  scoreLeft: { flex: 1, alignItems: "center" },
  scoreDivider: {
    width: 1,
    height: 50,
    backgroundColor: BORDER,
    marginHorizontal: 12,
  },
  scoreRight: { flex: 1, alignItems: "center" },
  scoreLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#555",
    marginBottom: 6,
  },
  scoreTime: {
    fontSize: 30,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.5,
  },
  scoreValue: {
    fontSize: 40,
    fontWeight: "900",
    color: GOLD,
    letterSpacing: -1,
    lineHeight: 44,
  },
  scoreGrade: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginTop: 2,
  },

  /* Controls */
  controls: {
    paddingHorizontal: 24,
    paddingBottom: 36,
    alignItems: "center",
    gap: 14,
  },
  btnStart: {
    width: "100%",
    backgroundColor: GOLD,
    borderRadius: 18,
    paddingVertical: 22,
    alignItems: "center",
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  btnStartText: {
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 4,
    color: "#fff",
  },
  btnStop: {
    width: "100%",
    backgroundColor: "#ff4444",
    borderRadius: 18,
    paddingVertical: 22,
    alignItems: "center",
    shadowColor: "#ff4444",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 10,
  },
  btnStopText: {
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 4,
    color: "#fff",
  },
  doneRow: {
    flexDirection: "row",
    width: "100%",
    gap: 12,
  },
  btnReset: {
    flex: 1,
    borderWidth: 2,
    borderColor: GOLD,
    borderRadius: 18,
    paddingVertical: 24,
    alignItems: "center",
  },
  btnResetText: {
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 2,
    color: GOLD
  },
  btnSave: {
    flex: 1,
    backgroundColor: GOLD,
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 8,
  },
  btnSaveText: {
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#fff",    
    textAlign: "center",
  },
  hint: {
    fontSize: 12,
    color: "#555",
    textAlign: "center",
    letterSpacing: 0.3,
  },
});