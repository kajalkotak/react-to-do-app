//TaskList.jsx

import AddTaskForm from "./AddTaskForm";

function TaskList({ tasks, onEdit, onDelete, onToggleComplete }) {
  return (
    <div>
      {tasks.map((task) => (
        <div
          key={task.id}
          className="p-4 bg-white shadow rounded mb-3 flex justify-between items-center mb-10"
        >
          <div>
            <h2
              className={`text-lg font-semibold ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {task.title}
            </h2>
            <span className="text-sm text-gray-500">Due: {task.date}</span>
            <span className="ml-2 px-2 py-1 text-xs bg-yellow-300 rounded">
              {task.priority}
            </span>
            <span className="ml-2 px-2 py-1 text-xs bg-gray-500 rounded text-white">
              Category : {task.category}
            </span>
            <span>
              {task.reminderDateTime && (
                <p className="text-sm text-gray-500">
                  Reminder:{" "}
                  {task.reminderDateTime
                    ? new Date(task.reminderDateTime).toLocaleString()
                    : "No reminder set"}
                </p>
              )}
            </span>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
              className="ml-5 mt-3"
            />
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(task)}
              className="bg-blue-500 text-white p-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="bg-red-500 text-white p-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
