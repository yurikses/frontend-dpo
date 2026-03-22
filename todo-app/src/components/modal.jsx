import useTasks from "../hooks/useTasks";
import { gradients } from "../lib/gradient";

export function TaskModal({ task, mode, open, onClose }) {
  const { setTasks } = useTasks();

  const handleEdit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const description = formData.get("description");
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id ? {...t, title: title, description: description } : t,
      ),
    );
    onClose();
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const description = formData.get("description");
    const gradientId = Math.floor(Math.random() * gradients.length);
    setTasks((prev) => [...prev, {id: prev.length + 1 ,title: title, description: description, isCompleted: false, gradientId: gradientId }]);
    onClose();
  };

  return (
    open && (
      <div className="fixed inset-0 flex items-center justify-center bg-black/30  backdrop-blur-lg">
        {mode === "edit" ? (
          <form className="bg-black p-4 rounded-xl relative" onSubmit={handleEdit}>
            <span
              onClick={onClose}
              className="absolute top-2 right-2 cursor-pointer text-gray-400"
            >
              &times;
            </span>
            <h2 className="text-xl mb-4">Edit Task</h2>
            <input
              type="text"
              name="title"
              defaultValue={task.title}
              className="w-full mb-2 p-2 rounded"
            />
            <textarea
              defaultValue={task.description}
              name="description"
              className="w-full mb-4 p-2 rounded"
            ></textarea>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-400 text-sm text-black rounded"
            >
              Save
            </button>
          </form>
        ) : (
          <form className="bg-black p-4 rounded-xl relative" onSubmit={handleAdd}>
            <span
              onClick={onClose}
              className="absolute top-2 right-2 cursor-pointer text-gray-400"
            >
              &times;
            </span>
            <h2 className="text-xl mb-4">Add Task</h2>
            <input
              type="text"
              name="title"
              placeholder="Task title"
              className="w-full mb-2 p-2 rounded"
            />
            <textarea
              placeholder="Task description"
              name="description"
              className="w-full mb-4 p-2 rounded"
            ></textarea>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-400 text-sm text-black rounded"
            >
              Add
            </button>
          </form>
        )}
      </div>
    )
  );
}
