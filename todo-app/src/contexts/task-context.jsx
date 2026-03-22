import React from "react";

const TaskContext = React.createContext();

const sampleTasks = [
  {
    id: 1,
    title: "Buy groceries",
    description: "Milk, Bread, Eggs, Butter",
    isCompleted: false,
    gradientId: 2,
  },
  {
    id: 2,
    title: "Finish project report",
    description: "Complete the final report for the project",
    isCompleted: true,
    gradientId: 6,
  },
  {
    id: 3,
    title: "Call mom",
    description: "Check in with mom and see how she's doing",
    isCompleted: false,
    gradientId: 8,
  },
  {
    id: 4,
    title: "Workout",
    description: "Go to the gym for a workout session",
    isCompleted: true,
    gradientId: 10,
  },
  {
    id: 5,
    title: "Read a book",
    description: "Read 'The Great Gatsby' for book club",
    isCompleted: false,
    gradientId: 1,
  },
];

function TaskProvider({ children }) {
  const [tasks, setTasks] = React.useState(sampleTasks);

  const loadTasks = () => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      return storedTasks ? JSON.parse(storedTasks) : [];
    }
    return [];
  };

  const saveTasks = (tasks) => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  React.useEffect(() => {
    const storedTasks = loadTasks();
    if (storedTasks.length > 0) {
      setTasks(storedTasks);
    }
  }, []);

  React.useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  return (
    <TaskContext.Provider value={{ tasks, setTasks }}>
      {children}
    </TaskContext.Provider>
  );
}

export { TaskContext, TaskProvider };
