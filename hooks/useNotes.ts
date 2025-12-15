import { useQuery, useMutation } from "convex/react";
import * as notesApi from "../convex/notes"; // беремо всі функції напряму
import type { Note } from "../types/notes";
import type { Id } from "../convex/_generated/dataModel";

export function useNotes() {
    // Отримання нотаток
    const notes: Note[] = useQuery(notesApi.getNotes) ?? [];

    // Мутації
    const addNote = useMutation(notesApi.addNote);
    const toggleNote = useMutation(notesApi.toggleNote);
    const removeNote = useMutation(notesApi.removeNote);
    const removeAll = useMutation(notesApi.removeAll);

    return { notes, addNote, toggleNote, removeNote, removeAll };
}

