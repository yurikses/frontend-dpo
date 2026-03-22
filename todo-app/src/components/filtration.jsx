export function Filtration({ filter, setFilter }) {
  return (
    <div className="flex gap-2">
      <button
        className={`px-3 py-1 rounded-md text-neutral-800 cursor-pointer  ${
          filter === "all" ? "bg-blue-400 " : "bg-gray-200 transition-all duration-200 hover:opacity-75"
        }`}
        onClick={() => setFilter("all")}
      >
        All
      </button>
      <button
        className={`px-3 py-1 rounded-md text-neutral-800 cursor-pointer ${
          filter === "completed" ? "bg-blue-400 " : "bg-gray-200 transition-all duration-200 hover:opacity-75"
        }`}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
      <button
        className={`px-3 py-1 rounded-md text-neutral-800 cursor-pointer ${
          filter === "pending" ? "bg-blue-400 " : "bg-gray-200 transition-all duration-200 hover:opacity-75"
        }`}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>
    </div>
  );
}