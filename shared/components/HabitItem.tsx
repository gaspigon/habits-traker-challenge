import { MotiView } from "moti";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Habit } from "../types/habit";

type Props = {
  habit: Habit;
  completed: boolean;
  onToggle: () => void;
};

export function HabitItem({ habit, completed, onToggle }: Props) {
  return (
    <Pressable onPress={onToggle} style={styles.container}>
      <MotiView
        from={{ scale: 0.9, opacity: 0.7 }}
        animate={{ scale: completed ? 1.1 : 1, opacity: 1 }}
        transition={{ type: "spring" }}
        style={[styles.check, completed && styles.checkCompleted]}
      >
        {completed && <Text style={styles.checkMark}>✓</Text>}
      </MotiView>

      <View style={styles.textContainer}>
        <Text style={[styles.text, completed && styles.textCompleted]}>
          {habit.title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // sombra en Android
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#2e86de",
    marginRight: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  checkCompleted: {
    backgroundColor: "#2e86de",
  },
  checkMark: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  textContainer: {
    flex: 1,
  },
  text: {
    fontSize: 18,
    color: "#222",
  },
  textCompleted: {
    color: "#999",
    textDecorationLine: "line-through",
  },
});
