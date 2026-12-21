import { useEffect, useState } from "react";
import { getNotes, saveNotes } from "../utils/storage";

export default function useNotes() {
  const [notes, setNotes] = useState(getNotes);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const addNote = () => {
    const note = {
      id: crypto.randomUUID(),
      title: "",
      content: "",
      folder: "All Notes",
      pinned: false,
      deleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes((prev) => [note, ...prev]);
    return note.id;
  };

  const updateNote = (id, data) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? { ...note, ...data, updatedAt: new Date().toISOString() }
          : note
      )
    );
  };

  const deleteNote = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, deleted: true, pinned: false } : note
      )
    );
  };

  const restoreNote = (id) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, deleted: false } : note))
    );
  };

  const permanentlyDeleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    restoreNote,
    permanentlyDeleteNote,
    togglePin,
  };
}
