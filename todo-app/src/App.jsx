import "./App.css";
import { TaskProvider } from "./contexts/task-context";
import Main from "./pages/main";

import { createHashRouter, RouterProvider } from "react-router";

const router = createHashRouter([
  {
    path: "/",
    element: <Main />,
  },
]);

function App() {
  return (
    <TaskProvider>
      <RouterProvider router={router} />
    </TaskProvider>
  );
}

export default App;
