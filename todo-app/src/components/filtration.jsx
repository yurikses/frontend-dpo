export function Filtration({ filter, setFilter }) {
  return (
    <div className="flex gap-2">
      <button
        className={`px-3 py-1 rounded-md text-neutral-800  ${
          filter === "all" ? "bg-blue-400 " : "bg-gray-200"
        }`}
        onClick={() => setFilter("all")}
      >
        All
      </button>
      <button
        className={`px-3 py-1 rounded-md text-neutral-800 ${
          filter === "completed" ? "bg-blue-400 " : "bg-gray-200"
        }`}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
      <button
        className={`px-3 py-1 rounded-md text-neutral-800 ${
          filter === "pending" ? "bg-blue-400 " : "bg-gray-200"
        }`}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>
    </div>
  );
}