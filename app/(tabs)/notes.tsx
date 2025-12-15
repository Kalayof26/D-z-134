import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { useNotes } from "../../hooks/useNotes";
import NotesList from "../../components/NotesList";
import ModalNotes from "../../components/ModalNotes";

export default function NotesScreen() {
    const { notes, addNote, toggleNote, removeNote } = useNotes();
    const [modalVisible, setModalVisible] = useState(false);
    const [textNote, setTextNote] = useState("");

    const handleAddNote = async () => {
        if (!textNote.trim()) return;
        await addNote({ text: textNote });
        setTextNote("");
        setModalVisible(false);
    };

    return (
        <View style={styles.container}>
            <NotesList
                notes={notes}
                toggleNote={(args) => toggleNote(args)}
                deleteNote={(args) => removeNote(args)}
            />
            <ModalNotes
                modalVisible={modalVisible}
                setModalVisible={setModalVisible}
                textNote={textNote}
                setTextNote={setTextNote}
                addNote={handleAddNote}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
});
