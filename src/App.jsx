import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Search, ArrowDownAZ, Clock } from 'lucide-react';

import Sidebar from './components/Sidebar';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';
import EmptyState from './components/EmptyState';
import { useLocalStorage } from './hooks/useLocalStorage';

const App = () => {
  const [notes, setNotes] = useLocalStorage('notes-app:notes', []);
  const [darkMode, setDarkMode] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [editId, setEditId] = useState(null);

  // Filter/Search/Sort
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  // Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const resetForm = () => {
    setTitle('');
    setDetails('');
    setEditId(null);
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setNotes(
        notes.map((note) =>
          note.id === editId
            ? {
                ...note,
                title,
                details,
                updatedAt: Date.now(),
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: crypto.randomUUID(),
        title,
        details,
        pinned: false,
        updatedAt: Date.now(),
      };

      setNotes([newNote, ...notes]);
    }

    resetForm();
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));

    if (editId === id) {
      resetForm();
    }
  };

  const editNote = (id) => {
    const note = notes.find((n) => n.id === id);

    if (!note) return;

    setTitle(note.title);
    setDetails(note.details);
    setEditId(id);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const togglePin = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? { ...note, pinned: !note.pinned }
          : note
      )
    );
  };

  // Visible Notes
  const visibleNotes = useMemo(() => {
    let result = [...notes];

    if (activeFilter === 'favorites') {
      result = result.filter((note) => note.pinned);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      result = result.filter(
        (note) =>
          note.title.toLowerCase().includes(query) ||
          note.details.toLowerCase().includes(query)
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }

      return b.updatedAt - a.updatedAt;
    });

    // Keep pinned notes on top
    result.sort((a, b) => Number(b.pinned) - Number(a.pinned));

    return result;
  }, [notes, activeFilter, searchQuery, sortBy]);

  return (
    <div className="min-h-screen lg:flex bg-[#E5F0FF] dark:bg-gray-950">
      <Sidebar
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        noteCount={notes.length}
      />

      <main className="flex-1 p-6 lg:p-10 bg-[#E5F0FF] dark:bg-gray-950">
        <NoteForm
          title={title}
          setTitle={setTitle}
          details={details}
          setDetails={setDetails}
          isEditing={editId !== null}
          onSubmit={submitHandler}
          darkMode={darkMode}
        />

        <div className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-black dark:text-white">
              My Notes{' '}
              <span className="text-[#99C2FF] font-normal">
                ({visibleNotes.length})
              </span>
            </h2>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search notes..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-black border border-[#E5F0FF] dark:border-gray-800 text-black dark:text-white outline-none focus:border-[#99C2FF] w-full sm:w-60 transition"
                />
              </div>

              {/* Sort */}
              <button
                onClick={() =>
                  setSortBy(
                    sortBy === 'date' ? 'alphabetical' : 'date'
                  )
                }
                title={`Sort by ${
                  sortBy === 'date' ? 'Title (A-Z)' : 'Date'
                }`}
                className="p-2.5 rounded-xl bg-white dark:bg-black border border-[#E5F0FF] dark:border-gray-800 text-gray-600 dark:text-white hover:bg-[#E5F0FF] dark:hover:bg-gray-900 hover:text-[#99C2FF] transition"
              >
                {sortBy === 'date' ? (
                  <Clock size={18} />
                ) : (
                  <ArrowDownAZ size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visibleNotes.length === 0 ? (
                <EmptyState
                  hasSearch={searchQuery.trim().length > 0}
                  darkMode={darkMode}
                />
              ) : (
                visibleNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={editNote}
                    onDelete={deleteNote}
                    onTogglePin={togglePin}
                    darkMode={darkMode}
                  />
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;