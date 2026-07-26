import { FileText, Star, Moon, Sun } from 'lucide-react';

const Sidebar = ({
  activeFilter,
  setActiveFilter,
  darkMode,
  setDarkMode,
  noteCount,
}) => {
  return (
    <aside
      className={`w-full lg:w-64 shrink-0 px-6 py-8 flex flex-col gap-8 border-r transition-colors duration-300 ${
        darkMode
          ? 'bg-black border-gray-800'
          : 'bg-white border-[#E5F0FF]'
      }`}
    >
      {/* Logo */}
      <h1
        className={`text-3xl font-bold ${
          darkMode ? 'text-[#99C2FF]' : 'text-black'
        }`}
      >
        Notes App
      </h1>

      {/* Navigation */}
      <nav className="flex flex-col gap-3">
        <button
          onClick={() => setActiveFilter('all')}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
            activeFilter === 'all'
              ? 'bg-[#99C2FF] text-black shadow-md'
              : darkMode
              ? 'text-white hover:bg-gray-900'
              : 'text-black hover:bg-[#E5F0FF]'
          }`}
        >
          <FileText size={18} />
          Notes
          <span className="ml-auto bg-white/30 px-2 py-1 rounded-full text-xs">
            {noteCount}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('favorites')}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
            activeFilter === 'favorites'
              ? 'bg-[#99C2FF] text-black shadow-md'
              : darkMode
              ? 'text-white hover:bg-gray-900'
              : 'text-black hover:bg-[#E5F0FF]'
          }`}
        >
          <Star size={18} />
          Favorites
        </button>
      </nav>

      {/* Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
          darkMode
            ? 'text-white hover:bg-gray-900'
            : 'text-black hover:bg-[#E5F0FF]'
        }`}
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </aside>
  );
};

export default Sidebar;