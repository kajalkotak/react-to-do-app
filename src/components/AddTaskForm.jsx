//AddTaskForm.jsx

import React from "react";

const AddTaskForm = ({
  title,
  setTitle,
  priority,
  setPriority,
  date,
  setDate,
  category,
  setCategory,
  reminderDateTime,
  setReminderDateTime,
  notificationsEnabled,
  setNotificationsEnabled,
  handleAddTask,
  showCompletedOnly,
  setShowCompletedOnly,
}) => {
  return (
    <div className="max-w-md mx-auto mb-6">
      <input
        type="text"
        name="title"
        value={title}
        placeholder="Enter Title"
        onChange={(e) => setTitle(e.target.value)}
        className="w-full  mx-auto rounded p-2 mb-2 mt-3 border"
      ></input>
      <br />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full mx-auto rounded p-2 mb-2 border"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="High">High</option>
      </select>
      <br />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full mx-auto rounded p-2 mb-2 border"
      ></input>

      <input
        type="datetime-local"
        value={reminderDateTime}
        onChange={(e) => setReminderDateTime(e.target.value)}
        className="w-full mx-auto rounded p-2 mb-2 border"
      ></input>

      <label>Select category:</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border rounded p-2"
      >
        <option value="work">Work</option>
        <option value="personal">personal</option>
        <option value="shopping">Shopping</option>
        <option value="study">study</option>
      </select>

      <button
        onClick={handleAddTask}
        className="w-full bg-blue-500 text-white rounded p-2 mt-2 mb-4"
      >
        Add Task
      </button>
      <button
        onClick={() => setShowCompletedOnly(!showCompletedOnly)}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        {showCompletedOnly ? "Show All Task" : "Show only completed task"}
      </button>
      <button
        onClick={() => setNotificationsEnabled(!notificationsEnabled)}
        className="bg-blue-500 text-white rounded p-2 mb-4"
      >
        {notificationsEnabled
          ? "Disable Notifications"
          : "Enable Notificatrions"}
      </button>
    </div>
  );
};
export default AddTaskForm;
