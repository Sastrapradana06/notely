import { useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";

import {
  Pin,
  Trash2,
  Clock3,
  FileText,
  RotateCcw,
  Check,
  MoreHorizontal,
} from "lucide-react";

import Toolbar from "../ui/Toolbar";

export default function Editor({
  note,
  onUpdate,
  onDelete,
  onPin,
  onRestore,
  onPermanentDelete,
}) {
  const updateRef = useRef(onUpdate);

  useEffect(() => {
    updateRef.current = onUpdate;
  }, [onUpdate]);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Start writing your thoughts...",
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
    ],

    content: note?.content || "",

    editable: !note?.deleted,

    editorProps: {
      attributes: {
        class:
          "outline-none min-h-[450px] text-gray-600 dark:text-gray-300 leading-8 text-[15px]",
      },
    },

    onUpdate: ({ editor }) => {
      updateRef.current({
        content: editor.getHTML(),
      });
    },
  });

  // Sync editor with selected note
  useEffect(() => {
    if (!editor) return;

    editor.commands.setContent(note?.content || "", {
      emitUpdate: false,
    });

    editor.setEditable(!note?.deleted);
  }, [note?.id, editor, note?.deleted]);

  if (!note) {
    return (
      <main className="flex-1 min-w-0 h-full bg-white dark:bg-[#1c1c1c] flex items-center justify-center">
        <div className="text-center px-6">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-5">
            <FileText size={28} className="text-gray-400" />
          </div>

          <h2 className="font-semibold text-gray-800 dark:text-gray-200">
            Your notes await
          </h2>

          <p className="text-sm text-gray-400 mt-2">
            Select a note or create a new one.
          </p>
        </div>
      </main>
    );
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <main className="flex-1 min-w-0 w-full h-full bg-white dark:bg-[#1c1c1c] flex flex-col">
      {/* Header */}
      <header className="h-16 px-5 md:px-8 flex items-center justify-between border-b border-gray-100 dark:border-gray-800 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Clock3 size={14} className="text-gray-400 shrink-0" />

          <span className="text-xs text-gray-400 truncate">
            Edited {formatDate(note.updatedAt)}
          </span>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          {!note.deleted ? (
            <>
              <span className="hidden sm:flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400 mr-2">
                <Check size={14} />
                Saved locally
              </span>

              <button
                onClick={() => onPin(note.id)}
                title={note.pinned ? "Unpin note" : "Pin note"}
                className={`p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition ${
                  note.pinned ? "text-orange-500" : "text-gray-400"
                }`}
              >
                <Pin size={18} />
              </button>

              <button
                onClick={() => onDelete(note.id)}
                title="Move to trash"
                className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition"
              >
                <Trash2 size={18} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onRestore(note.id)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 px-3 py-2"
              >
                <RotateCcw size={16} />
                Restore
              </button>

              <button
                onClick={() => onPermanentDelete(note.id)}
                title="Delete permanently"
                className="p-2 text-gray-400 hover:text-red-500"
              >
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
      </header>

      {/* Editor Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-5 md:px-10 py-8 md:py-12">
          {/* Note Title */}
          <input
            value={note.title}
            onChange={(e) =>
              onUpdate({
                title: e.target.value,
              })
            }
            readOnly={note.deleted}
            placeholder="Untitled"
            className="w-full text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white outline-none placeholder:text-gray-300 dark:placeholder:text-gray-600 bg-transparent mb-6"
          />

          {/* Toolbar */}
          {!note.deleted && <Toolbar editor={editor} />}

          {/* Text Editor */}
          <div className="mt-7">
            <EditorContent editor={editor} />
          </div>

          {/* Deleted Note Message */}
          {note.deleted && (
            <div className="mt-8 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-500 text-sm">
              This note is in Recently Deleted. Restore it to edit.
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="h-10 px-5 md:px-8 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between shrink-0">
        <span className="text-[11px] text-gray-400">Notely Editor</span>

        <span className="text-[11px] text-gray-400">
          {note.title?.length || 0} characters in title
        </span>
      </footer>
    </main>
  );
}
