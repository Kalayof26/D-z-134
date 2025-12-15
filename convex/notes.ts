import { query, mutation } from "./_generated/server";
import type { Note } from "../types/notes";
import type { Id } from "./_generated/dataModel";

// Отримати всі нотатки
export const getNotes = query(async ({ db }) => {
    return await db.query("notes").collect();
});

// Додати нотатку
export const addNote = mutation(async ({ db }, args: { text: string }) => {
    return await db.insert("notes", {
        text: args.text,
        completed: false,
        createdAt: Date.now(),
    });
});

// Перемикання нотатки
export const toggleNote = mutation(async ({ db }, args: { id: Id<"notes"> }) => {
    const note = await db.get("notes", args.id);
    if (!note) return null;

    await db.patch("notes", args.id, { completed: !note.completed });
    return { ...note, completed: !note.completed };
});

// Видалити одну нотатку
export const removeNote = mutation(async ({ db }, args: { id: Id<"notes"> }) => {
    await db.delete("notes", args.id);
});

// Видалити всі нотатки
export const removeAll = mutation(async ({ db }) => {
    const notes = await db.query("notes").collect();
    await Promise.all(notes.map(note => db.delete("notes", note._id)));
});
