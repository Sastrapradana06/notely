import { useMemo, useState, useEffect } from "react";

import Sidebar from "../components/layout/Sidebar";
import NotesList from "../components/layout/NotesList";
import Editor from "../components/layout/Editor";
import useNotes from "../hooks/useNotes";
import { Menu, ArrowLeft, Plus } from "lucide-react";

export default function Home() {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    restoreNote,
    permanentlyDeleteNote,
    togglePin,
  } = useNotes();

  const [mobileView, setMobileView] = useState("list");
  const [showSidebar, setShowSidebar] = useState(false);

  const handleAddNote = () => {
    if (activeFolder === "Recently Deleted") return;

    const id = addNote();
    setSelectedId(id);
    setSearch("");
    setMobileView("editor");
  };

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("notely_theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("notely_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Application State
  const [activeFolder, setActiveFolder] = useState("All Notes");
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");

  const [folders, setFolders] = useState(["Personal", "Work", "Ideas"]);

  // Filter Notes
  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        if (activeFolder === "Recently Deleted") {
          return note.deleted;
        }

        if (note.deleted) return false;

        if (activeFolder !== "All Notes" && note.folder !== activeFolder) {
          return false;
        }

        return true;
      })
      .filter((note) =>
        `${note.title} ${note.content}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (a.pinned !== b.pinned) {
          return Number(b.pinned) - Number(a.pinned);
        }

        return new Date(b.updatedAt) - new Date(a.updatedAt);
      });
  }, [notes, activeFolder, search]);

  // Selected Note
  const selectedNote = notes.find((note) => note.id === selectedId) || null;

  const visibleSelectedNote =
    filteredNotes.find((note) => note.id === selectedId) || null;

  // Create Note

  // Create Folder
  const handleAddFolder = () => {
    const name = prompt("Masukkan nama folder:");

    if (!name?.trim()) return;

    const folderName = name.trim();

    if (
      folders.some(
        (folder) => folder.toLowerCase() === folderName.toLowerCase()
      )
    ) {
      alert("Folder sudah tersedia.");
      return;
    }

    setFolders((prev) => [...prev, folderName]);
    setActiveFolder(folderName);
  };

  // Update Note
  const handleUpdateNote = (data) => {
    if (!selectedNote || selectedNote.deleted) return;

    updateNote(selectedNote.id, data);
  };

  // Delete Note
  const handleDeleteNote = (id) => {
    deleteNote(id);
    setSelectedId(null);
  };

  // Restore Note
  const handleRestoreNote = (id) => {
    restoreNote(id);
    setSelectedId(null);
    setActiveFolder("All Notes");
  };

  // Permanently Delete
  const handlePermanentDelete = (id) => {
    const confirmDelete = window.confirm("Hapus catatan ini secara permanen?");

    if (!confirmDelete) return;

    permanentlyDeleteNote(id);
    setSelectedId(null);
  };

  // Change Folder
  const handleChangeFolder = (folder) => {
    setActiveFolder(folder);
    setSelectedId(null);
    setSearch("");
  };

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-white dark:bg-[#1c1c1c]">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 z-30 bg-white dark:bg-[#171717] border-b border-gray-200 dark:border-gray-800 flex items-center px-4 justify-between">
        <button
          onClick={() => {
            if (mobileView === "editor") {
              setMobileView("list");
            } else {
              setShowSidebar(true);
            }
          }}
          className="p-2 text-gray-600 dark:text-gray-300"
        >
          {mobileView === "editor" ? (
            <ArrowLeft size={20} />
          ) : (
            <Menu size={20} />
          )}
        </button>

        <span className="font-bold text-gray-900 dark:text-white">
          notely<span className="text-orange-500">.</span>
        </span>

        <button onClick={handleAddNote} className="p-2 text-orange-500">
          <Plus size={20} />
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`
        fixed inset-0 z-40 md:relative md:z-auto
        ${showSidebar ? "flex" : "hidden md:flex"}
      `}
      >
        <div
          className="absolute inset-0 bg-black/40 md:hidden"
          onClick={() => setShowSidebar(false)}
        />

        <div className="relative z-10 h-full">
          <Sidebar
            activeFolder={activeFolder}
            setActiveFolder={(folder) => {
              handleChangeFolder(folder);
              setShowSidebar(false);
              setMobileView("list");
            }}
            folders={folders}
            onAddFolder={handleAddFolder}
            notes={notes}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        </div>
      </div>

      {/* Notes List */}
      <div
        className={`
        w-full md:w-80 md:shrink-0
        ${mobileView === "list" ? "flex" : "hidden md:flex"}
      `}
      >
        <NotesList
          notes={filteredNotes}
          selectedId={selectedId}
          setSelectedId={(id) => {
            setSelectedId(id);
            setMobileView("editor");
          }}
          onAddNote={handleAddNote}
          search={search}
          setSearch={setSearch}
          activeFolder={activeFolder}
        />
      </div>

      {/* Editor */}
      <div
        className={`
        flex-1 min-w-0
        ${mobileView === "editor" ? "flex" : "hidden md:flex"}
      `}
      >
        <Editor
          note={visibleSelectedNote}
          onUpdate={handleUpdateNote}
          onDelete={handleDeleteNote}
          onPin={togglePin}
          onRestore={handleRestoreNote}
          onPermanentDelete={handlePermanentDelete}
        />
      </div>
    </div>
  );
}
