import { motion } from 'framer-motion';
import { Pencil, Trash2, Pin } from 'lucide-react';
import { timeAgo } from '../utils';

const NoteCard = ({ note, onEdit, onDelete, onTogglePin, darkMode }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className={`relative flex flex-col justify-between rounded-2xl p-5 border shadow-sm hover:shadow-lg transition-all duration-300 h-56 ${
        darkMode
          ? 'bg-black border-gray-800'
          : 'bg-white border-[#E5F0FF]'
      }`}
    >
      {note.pinned && (
        <Pin
          size={16}
          className="absolute top-4 right-4 text-[#99C2FF] fill-[#99C2FF]"
        />
      )}

      <div className="overflow-hidden">
        <h3
          className={`font-bold text-lg leading-tight truncate pr-5 ${
            darkMode ? 'text-white' : 'text-black'
          }`}
        >
          {note.title}
        </h3>

        <p
          className={`mt-2 text-sm leading-relaxed line-clamp-4 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          {note.details}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4">
        <span
          className={`text-xs ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}
        >
          {timeAgo(note.updatedAt)}
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onTogglePin(note.id)}
            title="Pin Note"
            className={`p-2 rounded-lg transition ${
              darkMode
                ? 'hover:bg-gray-900 text-gray-400 hover:text-[#99C2FF]'
                : 'hover:bg-[#E5F0FF] text-gray-500 hover:text-[#99C2FF]'
            }`}
          >
            <Pin
              size={16}
              className={note.pinned ? 'fill-current text-[#99C2FF]' : ''}
            />
          </button>

          <button
            onClick={() => onEdit(note.id)}
            title="Edit Note"
            className={`p-2 rounded-lg transition ${
              darkMode
                ? 'hover:bg-gray-900 text-gray-400 hover:text-[#99C2FF]'
                : 'hover:bg-[#E5F0FF] text-gray-500 hover:text-[#99C2FF]'
            }`}
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onDelete(note.id)}
            title="Delete Note"
            className={`p-2 rounded-lg transition ${
              darkMode
                ? 'hover:bg-gray-900 text-gray-400 hover:text-red-400'
                : 'hover:bg-[#E5F0FF] text-gray-500 hover:text-red-500'
            }`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default NoteCard;