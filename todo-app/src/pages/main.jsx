import useTasks from "../hooks/useTasks";
import Task from "../components/task";
import { TaskModal } from "../components/modal";
import { Statistics } from "../components/statistics";
import { Filtration } from "../components/filtration";
import { useState } from "react";
export default function Main() {
  const { tasks, setTasks } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // "add" or "edit"
  const [selectedTask, setSelectedTask] = useState(null);
  const [filter, setFilter] = useState("all"); // "all", "completed", "pending"
  
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.isCompleted;
    if (filter === "pending") return !task.isCompleted;
    return true;
  });

  const closeModal = () => setModalOpen(false);
  const openModal = () => setModalOpen(true);

  const openAddModal = () => {
    setModalMode("add");
    setSelectedTask(null);
    openModal();
  };

  const openEditModal = (task) => {
    setModalMode("edit");
    setSelectedTask(task);
    openModal();
  };

  const handleComplete = (taskId) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t,
      ),
    );
  };
  
  const handleDelete = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }

  return (
    <>
      <section id="main">
        <h1>Todo App</h1>
      </section>

      <div className="ticks"></div>

      <section id="spacer">
        <div className="flex items-center w-fit p-2 mx-auto  ">
          <div className="flex gap-3 items-center ">
            <Statistics />
          </div>

          <button
            className="rounded-md px-4 py-1 bg-blue-400 text-sm text-black ml-10 transition-all duration-200 hover:opacity-75 cursor-pointer"
            onClick={openAddModal}
          >
            Add Task
          </button>
        </div>

        <div className="p-2">
          <Filtration filter={filter} setFilter={setFilter} />
        </div>
        <div className="grid grid-cols-4 gap-4 mt-2 p-2 w-fit">
          {filteredTasks.map((task) => (
            <Task
              key={task.id}
              task={task}
              onEdit={openEditModal}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>
      <TaskModal
        open={modalOpen}
        onClose={closeModal}
        task={selectedTask}
        mode={modalMode}
      />
    </>
  );
}
