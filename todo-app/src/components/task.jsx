import { gradients } from "../lib/gradient";

export default function Task({ task, onComplete, onEdit, onDelete }) {


  return (
    <div
      className="w-60 h-fit rounded-xl bg-black/20 text-white flex flex-col
      items-start gap-2 z-0 relative hover:scale-105 transition-transform ease-in group overflow-hidden"
    >
      <div className={'w-full h-11 ' + gradients[task.gradientId]}></div>
      <div className="flex flex-col p-4 pt-1">
        <div className=" absolute top-2 left-0 right-0 flex justify-end gap-2 px-2">
          <span
            className="size-7 rounded-full bg-red-500 flex items-center justify-center
          cursor-pointer opacity-0 group-hover:opacity-70 hover:opacity-100 transition-opacity"
            onClick={() => onDelete(task.id)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-trash2-icon lucide-trash-2 size-4"
            >
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
              <path d="M3 6h18" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </span>
          <span
            className="flex items-center justify-center size-7 cursor-pointer rounded-full p-1.5 bg-black/50 hover:bg-black transition-colors"
            onClick={() => onEdit(task)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-pencil-icon lucide-pencil size-6"
            >
              <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
              <path d="m15 5 4 4" />
            </svg>
          </span>
        </div>
        <h3 className="font-semibold w-44 wrap-break-word text-left">
          {task.title}
        </h3>
        <p className="text-sm h-16 w-52 text-left wrap-break-word line-clamp-3">
          {task.description}
        </p>
        <label className="flex items-center gap-1 text-xs">
          <input
            type="checkbox"
            className="z-10"
            disabled={task.isCompleted}
            defaultChecked={task.isCompleted}
            onInput={() => onComplete(task.id)}
          />
          <p> {task.isCompleted ? "Выполнено" : "Выполнить"}</p>
        </label>
      </div>
    </div>
  );
}
