import { View, Text, StyleSheet, Animated, Pressable } from "react-native";
import { useEffect, useRef, useState } from "react";
import { loadDayData } from "../../utils/storage";
import Svg, { Path, Circle } from "react-native-svg";

export default function WeekScreen() {
  const [weekData, setWeekData] = useState([]);
  const animatedHeights = useRef(
    Array.from({ length: 7 }, () => new Animated.Value(0))
  ).current;

  const [tooltip, setTooltip] = useState(null); // {x, y, label}
  const [points, setPoints] = useState([]); // for trend line

  useEffect(() => {
    loadWeekProgress();
  }, []);

  async function loadWeekProgress() {
    const today = new Date();
    const week = [];

    for (let i = 0; i < 7; i++) {
      const day = new Date();
      day.setDate(today.getDate() - (6 - i));

      const key = day.toISOString().split("T")[0];
      const saved = await loadDayData(key);

      let percent = 0;
      if (saved) {
        const total = Object.values(saved).length;
        const completed = Object.values(saved).filter(Boolean).length;
        percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      }

      week.push({
        key,
        percent,
        dayName: day.toLocaleDateString("en-US", { weekday: "short" }),
        dateObj: day,
      });
    }

    setWeekData(week);

    // animate bars
    week.forEach((day, i) => {
      animatedHeights[i].setValue(0);
      Animated.timing(animatedHeights[i], {
        toValue: day.percent,
        duration: 700,
        delay: i * 80,
        useNativeDriver: false,
      }).start();
    });

    // calculate smooth curve points
    const pts = week.map((d, i) => ({
      x: 40 + i * 45,
      y: 180 - (d.percent * 1.5), // map percent -> height
    }));

    setPoints(pts);
  }

  function getColor(percent) {
    if (percent === 0) return "#ff4d4d";
    if (percent === 100) return "#4caf50";
    if (percent > 0 && percent < 100) return "#ffd633";
    return "#dcdcdc";
  }

  // create curved trend line using Bézier smoothing
  function buildSmoothPath(points) {
    if (points.length < 2) return "";

    let d = `M ${points[0].x},${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const p = points[i];
      const cp1x = (points[i - 1].x + p.x) / 2;
      d += ` Q ${cp1x},${points[i - 1].y} ${p.x},${p.y}`;
    }
    return d;
  }

  const path = buildSmoothPath(points);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weekly Overview</Text>

      {/* Tooltip */}
      {tooltip && (
        <View style={[styles.tooltip, { left: tooltip.x - 40, top: tooltip.y - 55 }]}>
          <Text style={styles.tooltipText}>{tooltip.label}</Text>
        </View>
      )}

      {/* Graph */}
      <View style={styles.graphArea}>
        <Svg width="100%" height="200">
          {/* Trend line */}
          <Path
            d={path}
            fill="none"
            stroke="#1e90ff"
            strokeWidth={3}
          />

          {/* points on line */}
          {points.map((p, i) => (
            <Circle key={i} cx={p.x} cy={p.y} r={4} fill="#1e90ff" />
          ))}
        </Svg>
      </View>

      <View style={styles.chartContainer}>
        {weekData.map((day, index) => {
          const height = animatedHeights[index].interpolate({
            inputRange: [0, 100],
            outputRange: [3, 150],
          });

          const isToday =
            day.dateObj.toDateString() === new Date().toDateString();

          return (
            <Pressable
              key={index}
              style={styles.column}
              onPress={(event) => {
                const x = event.nativeEvent.pageX;
                const y = event.nativeEvent.pageY;

                setTooltip({
                  x,
                  y,
                  label: `${day.dayName} – ${day.percent}%`,
                });
              }}
            >
              <Animated.View
                style={[
                  styles.bar,
                  {
                    height,
                    backgroundColor: getColor(day.percent),
                    borderColor: isToday ? "#1e90ff" : "transparent",
                    borderWidth: isToday ? 2 : 0,
                  },
                ]}
              />

              <Text style={styles.percentLabel}>{day.percent}%</Text>
              <Text style={[styles.dayLabel, isToday && styles.todayLabel]}>
                {day.dayName}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// ---------- STYLES ----------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef6e4",
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },
  graphArea: {
    height: 200,
    marginVertical: 10,
  },
  chartContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 200,
    paddingHorizontal: 12,
  },
  column: {
    alignItems: "center",
  },
  bar: {
    width: 26,
    borderRadius: 8,
    marginBottom: 8,
  },
  percentLabel: {
    fontSize: 12,
    marginBottom: 4,
    color: "#444",
  },
  dayLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#444",
  },
  todayLabel: {
    color: "#1e90ff",
    fontWeight: "800",
  },
  tooltip: {
    position: "absolute",
    backgroundColor: "black",
    padding: 8,
    borderRadius: 8,
    zIndex: 10,
  },
  tooltipText: {
    color: "white",
    fontWeight: "600",
  },
});
