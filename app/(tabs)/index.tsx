import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNotes } from "@/hooks/useNotes";

export default function HomeScreen() {
  const { notes } = useNotes();

  const totalNotes = notes.length;
  const completedNotes = notes.filter(n => n.completed).length;
  const activeNotes = notes.filter(n => !n.completed).length;
  const completionRate = totalNotes > 0 ? Math.round((completedNotes / totalNotes) * 100) : 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTimestamp = today.getTime();
  const todayNotes = notes.filter(n => n.createdAt >= todayTimestamp).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Статистика</Text>

      <View style={styles.card}>
        <Text>Всього нотаток: {totalNotes}</Text>
        <Text>Виконані: {completedNotes}</Text>
        <Text>Активні: {activeNotes}</Text>
        <Text>Виконано: {completionRate}%</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>⚡ Сьогодні</Text>
        <Text>Створено нотаток: {todayNotes}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  subtitle: { fontWeight: "600", marginBottom: 5 },
  card: { padding: 15, borderRadius: 10, backgroundColor: "#f2f2f2", marginBottom: 15 },
});
