import { HabitItem } from "@/shared/components/HabitItem";
import ParallaxScrollView from "@/shared/components/ParallaxScrollView";
import { useHabitStore } from "@/shared/store/useHabitStore";
import dayjs from "dayjs";
import { View } from "moti";
import { useEffect } from "react";
import { ActivityIndicator, FlatList } from "react-native";

export default function HomeScreen() {
  const { habits, fetchHabits, progress, toggleHabit, loading } = useHabitStore();
  const today = dayjs().format("YYYY-MM-DD");
  const completedToday = progress[today] || [];


  useEffect(() => {
    if (habits?.length === 0) {
      fetchHabits();
    }
  }, [fetchHabits, habits?.length]);

  return (
<ParallaxScrollView
  title="Mis Hábitos"
  subtitle="Construye tu mejor versión"
  headerColor="#2e86de"
>
      {loading ? (
        <View style={{ flex: 1, alignItems: "center", marginTop: 40 }}>
          <ActivityIndicator size="large" color="#2e86de" />
        </View>
      ) : (
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <HabitItem
            habit={item}
            completed={completedToday.includes(item.id)}
            onToggle={() => toggleHabit(item.id, today)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
      )}
    </ParallaxScrollView>
  );
}