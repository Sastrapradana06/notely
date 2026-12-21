import {
  FileText,
  Folder,
  Trash2,
  Plus,
  Settings,
  PanelLeftClose,
  Sun,
  Moon,
  ChevronRight,
} from "lucide-react";

export default function Sidebar({
  activeFolder,
  setActiveFolder,
  folders,
  onAddFolder,
  notes,
  darkMode,
  setDarkMode,
}) {
  const activeNotes = notes.filter((note) => !note.deleted);
  const deletedNotes = notes.filter((note) => note.deleted);

  const menu = [
    {
      name: "All Notes",
      icon: FileText,
      count: activeNotes.length,
    },
    {
      name: "Recently Deleted",
      icon: Trash2,
      count: deletedNotes.length,
    },
  ];

  return (
    <aside className="w-[280px] max-w-[85vw] h-full bg-[#f7f7f5] dark:bg-[#171717] border-r border-gray-200 dark:border-gray-800 flex flex-col shrink-0 transition-colors duration-200">
      {/* Logo */}
      <div className="h-16 px-5 flex items-center justify-between shrink-0">
        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          notely<span className="text-orange-500">.</span>
        </h1>

        <button
          className="p-2 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          title="Sidebar"
        >
          <PanelLeftClose size={18} />
        </button>
      </div>

      {/* Navigation */}
      <div className="px-3 mt-5">
        <div className="px-3 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Workspace
          </span>
        </div>

        <div className="space-y-1">
          {menu.map(({ name, icon: Icon, count }) => {
            const active = activeFolder === name;

            return (
              <button
                key={name}
                onClick={() => setActiveFolder(name)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                  active
                    ? "bg-white dark:bg-[#292929] shadow-sm text-gray-900 dark:text-white font-medium"
                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-200/60 dark:hover:bg-gray-800"
                }`}
              >
                <Icon size={17} className={active ? "text-orange-500" : ""} />

                <span className="flex-1 text-left">{name}</span>

                <span className="text-xs text-gray-400">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Folders */}
      <div className="mt-8 px-3">
        <div className="flex items-center justify-between px-3 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Folders
          </span>

          <button
            onClick={onAddFolder}
            className="p-1 rounded-md text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            title="Add folder"
          >
            <Plus size={16} />
          </button>
        </div>

        <div className="space-y-1">
          {folders.map((folder) => {
            const active = activeFolder === folder;

            const folderCount = activeNotes.filter(
              (note) => note.folder === folder
            ).length;

            return (
              <button
                key={folder}
                onClick={() => setActiveFolder(folder)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                  active
                    ? "bg-white dark:bg-[#292929] shadow-sm text-gray-900 dark:text-white font-medium"
                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-200/60 dark:hover:bg-gray-800"
                }`}
              >
                <Folder size={17} className={active ? "text-orange-500" : ""} />

                <span className="flex-1 text-left truncate">{folder}</span>

                <span className="text-xs text-gray-400">{folderCount}</span>
              </button>
            );
          })}
        </div>

        {folders.length === 0 && (
          <p className="px-3 text-xs text-gray-400">No folders yet.</p>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="mt-auto border-t border-gray-200 dark:border-gray-800 p-4 space-y-2">
        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white p-2.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}

          <span className="flex-1 text-left">
            {darkMode ? "Light Mode" : "Dark Mode"}
          </span>

          <span className="text-xs text-gray-400">
            {darkMode ? "On" : "Off"}
          </span>
        </button>

        {/* Settings */}
        <button className="w-full flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white p-2.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition">
          <Settings size={17} />
          Settings
          <ChevronRight size={15} className="ml-auto" />
        </button>

        {/* Footer */}
        <div className="px-2 pt-3">
          <p className="text-[11px] text-gray-400">Notely v1.0.0</p>
        </div>
      </div>
    </aside>
  );
}
