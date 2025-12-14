import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  PanResponder,
  TouchableOpacity,
  Animated,
} from "react-native";
import { useEffect, useState, useRef } from "react";
import { loadDayData } from "../../utils/storage";
import Svg, { Circle } from "react-native-svg";

export default function Month() {
  const baseDate = new Date();
  const [monthOffset, setMonthOffset] = useState(0);
  const [days, setDays] = useState([]);
  const [monthName, setMonthName] = useState("");

  // POPUP STATE
  const [selectedDayInfo, setSelectedDayInfo] = useState(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  function openPopup(info) {
    setSelectedDayInfo(info);
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }

  // SWIPE
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 20,
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -40) goToNextMonth();
        else if (gesture.dx > 40) goToPrevMonth();
      },
    })
  ).current;

  // Recalculate when month changes
  useEffect(() => {
    const newDate = new Date(baseDate);
    newDate.setMonth(baseDate.getMonth() + monthOffset);
    generateCalendar(newDate);
  }, [monthOffset]);

  async function generateCalendar(date) {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const firstWeekday = firstDay.getDay();

    setMonthName(
      date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    );

    const temp = [];

    for (let i = 0; i < firstWeekday; i++) {
      temp.push({ empty: true });
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const dt = new Date(year, month, d);
      const key = dt.toISOString().split("T")[0];

      const saved = await loadDayData(key);

      let color = "#dcdcdc";
      let completed = 0;
      let total = 11; // fixed habits count

      if (saved) {
        completed = Object.values(saved).filter(Boolean).length;
        if (completed === 0) color = "#ff4d4d";
        else if (completed === total) color = "#4caf50";
        else color = "#ffd633";
      }

      const today = new Date();
      const isToday =
        dt.getFullYear() === today.getFullYear() &&
        dt.getMonth() === today.getMonth() &&
        dt.getDate() === today.getDate();

      temp.push({
        date: d,
        key,
        color,
        completed,
        total,
        isToday,
      });
    }

    setDays(temp);
  }

  function goToNextMonth() {
    setMonthOffset((o) => o + 1);
  }

  function goToPrevMonth() {
    setMonthOffset((o) => o - 1);
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container} {...panResponder.panHandlers}>
        {/* Header */}
        <View style={styles.headerBar}>
          <TouchableOpacity onPress={goToPrevMonth} style={styles.arrowBtn}>
            <Text style={styles.arrowText}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.monthTitle}>{monthName}</Text>

          <TouchableOpacity onPress={goToNextMonth} style={styles.arrowBtn}>
            <Text style={styles.arrowText}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Week labels */}
        <View style={styles.weekRow}>
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <Text key={d} style={styles.weekLabel}>
              {d}
            </Text>
          ))}
        </View>

        {/* Calendar Grid */}
        <View style={styles.grid}>
          {days.map((day, idx) => {
            if (day.empty)
              return <View key={idx} style={styles.dayCell} />;

            return (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.dayCell,
                  day.isToday && styles.todayOutline,
                ]}
                onPress={() =>
                  openPopup({
                    date: day.date,
                    completed: day.completed,
                    total: day.total,
                  })
                }
              >
                <Text
                  style={[
                    styles.dayText,
                    day.isToday && styles.todayText,
                  ]}
                >
                  {day.date}
                </Text>

                <View
                  style={[styles.dot, { backgroundColor: day.color }]}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Legend */}
        <View style={styles.legendBox}>
          <Text style={styles.legendTitle}>Legend</Text>

          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: "#4caf50" }]} />
            <Text>All habits completed</Text>
          </View>

          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: "#ffd633" }]} />
            <Text>Partially completed</Text>
          </View>

          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: "#ff4d4d" }]} />
            <Text>No habits completed</Text>
          </View>

          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: "#dcdcdc" }]} />
            <Text>No data</Text>
          </View>
        </View>
      </ScrollView>

      {/* POPUP MODAL */}
      {selectedDayInfo && (
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[styles.modalBox, { opacity: fadeAnim }]}
          >
            <Text style={styles.modalTitle}>
              Day {selectedDayInfo.date} Progress
            </Text>

            {/* --- DONUT CHART --- */}
            <View style={{ marginVertical: 15 }}>
              <Svg height="80" width="80" viewBox="0 0 100 100">
                <Circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#eee"
                  strokeWidth="10"
                  fill="none"
                />
                <Circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#4caf50"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray={Math.PI * 2 * 40}
                  strokeDashoffset={
                    Math.PI * 2 * 40 *
                    (1 -
                      selectedDayInfo.completed /
                        selectedDayInfo.total)
                  }
                  strokeLinecap="round"
                />
              </Svg>
            </View>

            <Text style={styles.modalText}>
              {selectedDayInfo.completed}/{selectedDayInfo.total} habits completed
            </Text>

            <TouchableOpacity
              onPress={() => setSelectedDayInfo(null)}
              style={styles.modalCloseBtn}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef6e4",
    paddingTop: 40,
  },

  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  arrowBtn: { padding: 10 },
  arrowText: {
    fontSize: 30,
    fontWeight: "700",
    color: "#444",
  },

  monthTitle: {
    fontSize: 22,
    fontWeight: "800",
  },

  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  weekLabel: {
    width: 40,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "700",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 10,
  },

  dayCell: {
    width: "14.28%",
    alignItems: "center",
    paddingVertical: 8,
    marginVertical: 6,
    borderRadius: 10,
  },

  dayText: { fontSize: 16 },

  todayOutline: {
    borderWidth: 2,
    borderColor: "#1e90ff",
  },
  todayText: {
    color: "#1e90ff",
    fontWeight: "700",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 3,
  },

  legendBox: {
    marginTop: 20,
    padding: 16,
    borderRadius: 14,
    backgroundColor: "white",
    width: "90%",
    alignSelf: "center",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  legendTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },
  legendDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 10,
  },

  /* Modal styles */
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 100,
  },
  modalBox: {
    width: "75%",
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  modalText: {
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
  },
  modalCloseBtn: {
    marginTop: 20,
    backgroundColor: "#ff8a00",
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 10,
  },
  modalCloseText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
