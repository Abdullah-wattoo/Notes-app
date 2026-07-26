import { NotebookPen } from 'lucide-react';

const EmptyState = ({ hasSearch, darkMode }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 col-span-full">
      <div
        className={`w-20 h-20 rounded-full flex items-center justify-center mb-5 transition-all duration-300 ${
          darkMode ? 'bg-gray-900' : 'bg-[#E5F0FF]'
        }`}
      >
        <NotebookPen size={34} className="text-[#99C2FF]" />
      </div>

      <h3
        className={`text-xl font-semibold ${
          darkMode ? 'text-white' : 'text-black'
        }`}
      >
        {hasSearch ? 'No notes match your search' : 'No notes yet'}
      </h3>

      <p
        className={`mt-2 max-w-sm text-sm leading-6 ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}
      >
        {hasSearch
          ? 'Try a different keyword or clear your filters.'
          : 'Write your first note above and it will show up here.'}
      </p>
    </div>
  );
};

export default EmptyState;