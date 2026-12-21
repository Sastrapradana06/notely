import { useMemo } from "react";
import { Search, Plus, Pin, FileText, X } from "lucide-react";

export default function NotesList({
  notes,
  selectedId,
  setSelectedId,
  onAddNote,
  search,
  setSearch,
  activeFolder,
}) {
  const pinnedNotes = useMemo(
    () => notes.filter((note) => note.pinned),
    [notes]
  );

  const recentNotes = useMemo(
    () => notes.filter((note) => !note.pinned),
    [notes]
  );

  const formatDate = (date) => {
    const noteDate = new Date(date);
    const today = new Date();

    if (noteDate.toDateString() === today.toDateString()) {
      return noteDate.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }

    return noteDate.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
    });
  };

  const getPreview = (content) => {
    const temp = document.createElement("div");
    temp.innerHTML = content || "";

    return temp.textContent || "No additional text";
  };

  const renderNote = (note) => (
    <button
      key={note.id}
      onClick={() => setSelectedId(note.id)}
      className={`w-full text-left p-3.5 rounded-xl mb-1 border transition-all ${
        selectedId === note.id
          ? "bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20"
          : "border-transparent hover:bg-gray-50 dark:hover:bg-[#292929]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
          {note.title || "Untitled"}
        </h3>

        {note.pinned && <Pin size={13} className="text-orange-500 shrink-0" />}
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 line-clamp-2 leading-relaxed">
        {getPreview(note.content)}
      </p>

      <div className="flex items-center justify-between mt-3">
        <span className="text-[11px] text-gray-400">
          {formatDate(note.updatedAt)}
        </span>

        {note.folder && (
          <span className="text-[10px] text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md">
            {note.folder}
          </span>
        )}
      </div>
    </button>
  );

  return (
    <section className="w-full md:w-80 h-full border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1c1c1c] flex flex-col shrink-0">
      {/* Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-gray-100 dark:border-gray-800 shrink-0">
        <div>
          <h2 className="font-semibold text-lg text-gray-900 dark:text-white">
            {activeFolder}
          </h2>

          <p className="text-[11px] text-gray-400">{notes.length} notes</p>
        </div>

        <button
          onClick={onAddNote}
          disabled={activeFolder === "Recently Deleted"}
          className="p-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:opacity-80 transition disabled:opacity-30 disabled:cursor-not-allowed"
          title="Create note"
        >
          <Plus size={17} />
        </button>
      </div>

      {/* Search */}
      <div className="p-4 shrink-0">
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-[#292929] rounded-lg px-3 py-2.5">
          <Search size={16} className="text-gray-400 shrink-0" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="bg-transparent outline-none text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 w-full"
          />

          {search && (
            <button onClick={() => setSearch("")}>
              <X size={15} className="text-gray-400" />
            </button>
          )}
        </div>
      </div>

      {/* Notes */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center mt-20 px-5">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <FileText size={22} className="text-gray-400" />
            </div>

            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              No notes found
            </h3>

            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Your notes will appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Pinned */}
            {pinnedNotes.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center gap-2 px-2 py-2">
                  <Pin size={12} className="text-orange-500" />

                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Pinned
                  </span>
                </div>

                {pinnedNotes.map(renderNote)}
              </div>
            )}

            {/* Recent */}
            {recentNotes.length > 0 && (
              <div>
                <div className="px-2 py-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Recently Updated
                  </span>
                </div>

                {recentNotes.map(renderNote)}
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-gray-100 dark:border-gray-800">
        <p className="text-[11px] text-gray-400">
          {notes.length} {notes.length === 1 ? "note" : "notes"} in{" "}
          {activeFolder}
        </p>
      </div>
    </section>
  );
}
