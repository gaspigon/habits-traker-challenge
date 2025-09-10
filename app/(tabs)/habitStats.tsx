import ParallaxScrollView from "@/shared/components/ParallaxScrollView";
import { useHabitStore } from "@/shared/store/useHabitStore";
import dayjs from "dayjs";
import { Dimensions, Text, View } from "react-native";
import { BarChart } from "react-native-chart-kit";

export default function StatsScreen() {
  const { progress } = useHabitStore();


const weekDaysEs = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"];


const startOfWeek = dayjs().startOf("week"); 
const last7Days = [...Array(7)].map((_, i) => startOfWeek.add(i, "day"));

const labels = last7Days.map((d) => weekDaysEs[d.day()]);

const data = last7Days.map((d) => progress[d.format("YYYY-MM-DD")]?.length || 0);

const total = data.reduce((sum, val) => sum + val, 0);


  return (
    <ParallaxScrollView
      title="Tus estadísticas"
      subtitle="Resumen semanal 📊"
      headerColor="#10b981"
    >
      <View style={{ alignItems: "center", marginTop: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 16 }}>
          Hábitos completados en la última semana
        </Text>

        <BarChart
          data={{
            labels,
            datasets: [{ data }],
          }}
          width={Dimensions.get("window").width - 40}
          height={220}
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          }}
          style={{ borderRadius: 12 }}
          fromZero
        />

        <Text style={{ fontSize: 16, marginTop: 20 }}>
          ✅ Esta semana completaste <Text style={{ fontWeight: "bold" }}>{total}</Text> hábitos
        </Text>
      </View>
    </ParallaxScrollView>
  );
}