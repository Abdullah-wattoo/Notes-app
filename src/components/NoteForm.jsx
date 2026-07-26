const NoteForm = ({
  title,
  setTitle,
  details,
  setDetails,
  isEditing,
  onSubmit,
  darkMode,
}) => {
  return (
    <div
      className={`rounded-2xl p-8 shadow-md border transition-all duration-300 ${
        darkMode
          ? 'bg-black border-gray-800'
          : 'bg-white border-[#E5F0FF]'
      }`}
    >
      <h2
        className={`text-2xl font-bold mb-6 ${
          darkMode ? 'text-[#99C2FF]' : 'text-black'
        }`}
      >
        {isEditing ? 'Edit Note' : 'Add a Note'}
      </h2>

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        {/* Title */}
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className={`w-full bg-transparent border-b-2 px-2 py-2 text-lg font-medium outline-none transition ${
            darkMode
              ? 'border-gray-700 focus:border-[#99C2FF] text-white placeholder:text-gray-500'
              : 'border-[#E5F0FF] focus:border-[#99C2FF] text-black placeholder:text-gray-400'
          }`}
        />

        {/* Details */}
        <textarea
          placeholder="Take a note..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          required
          rows={4}
          className={`w-full bg-transparent border-b-2 px-2 py-2 resize-none outline-none transition ${
            darkMode
              ? 'border-gray-700 focus:border-[#99C2FF] text-white placeholder:text-gray-500'
              : 'border-[#E5F0FF] focus:border-[#99C2FF] text-black placeholder:text-gray-400'
          }`}
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-3 w-full sm:w-auto self-start bg-[#99C2FF] hover:bg-[#7EB4FF] text-black font-semibold px-7 py-3 rounded-xl shadow-md transition-all duration-300 active:scale-95"
        >
          {isEditing ? 'Update Note' : 'Add Note'}
        </button>
      </form>
    </div>
  );
};

export default NoteForm;