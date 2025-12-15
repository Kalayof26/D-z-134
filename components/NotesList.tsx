import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import type { Note } from "../types/notes";
import { useTheme } from "../hooks/ThemeProvider";

type Props = {
    notes: Note[];
    toggleNote: (args: { id: Note["_id"] }) => void;
    deleteNote: (args: { id: Note["_id"] }) => void;
};

export default function NotesList({ notes, toggleNote, deleteNote }: Props) {
    const { colors } = useTheme();

    return (
        <FlatList
            data={notes}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
                <View style={[styles.noteItem, { backgroundColor: colors.card }]}>
                    <TouchableOpacity onPress={() => toggleNote({ id: item._id })} style={{ flex: 1 }}>
                        <Text style={[styles.text, { color: colors.text }, item.completed && styles.completed]}>
                            {item.text}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => deleteNote({ id: item._id })}>
                        <Text style={styles.delete}>✖</Text>
                    </TouchableOpacity>
                </View>
            )}
        />
    );
}

const styles = StyleSheet.create({
    noteItem: { padding: 15, borderRadius: 10, marginVertical: 6, flexDirection: "row", alignItems: "center" },
    text: { fontSize: 16 },
    completed: { textDecorationLine: "line-through", opacity: 0.5 },
    delete: { color: "red", fontSize: 20, marginLeft: 12 },
});
