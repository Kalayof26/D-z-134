import React from "react";
import { View, Text, Switch, StyleSheet, Alert } from "react-native";
import { useTheme } from "@/hooks/ThemeProvider";
import { useNotes } from "@/hooks/useNotes";

export default function SettingsScreen() {
    const { theme, toggleTheme, colors } = useTheme();
    const { removeAll } = useNotes();

    const handleRemoveAll = () => {
        Alert.alert("Підтвердження", "Видалити всі нотатки?", [
            { text: "Скасувати" },
            { text: "Так", onPress: async () => await removeAll() },
        ]);
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.bg }]}>
            <View style={styles.centerBox}>
                <Text style={[styles.text, { color: colors.text }]}>Тема: {theme}</Text>
                <Switch
                    value={theme === "dark"}
                    onValueChange={toggleTheme}
                    trackColor={{ false: "#3b3b3bff", true: "#81b0ff" }}
                    thumbColor={theme === "dark" ? "#f5dd4b" : "#f4f3f4"}
                />
                <Text onPress={handleRemoveAll} style={[styles.removeAll, { color: colors.danger }]}>
                    Видалити всі нотатки
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
    centerBox: { justifyContent: "center", alignItems: "center" },
    text: { fontSize: 20, marginBottom: 20 },
    removeAll: { fontSize: 18, marginTop: 20 },
});
