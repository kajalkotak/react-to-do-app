import React, { useEffect, useState } from "react";
import Header from "./Header";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("low");
  const [date, setDate] = useState("");
  const [reminderDateTime, setReminderDateTime] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [sortoption, setSortOption] = useState("date-asc");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [category, setCategory] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];
      if (Array.isArray(parsedTasks)) {
        setTasks(parsedTasks);
      } else {
        setTasks([]);
      }
    } catch (err) {
      console.error("Failed to load tasks:", err);
      setTasks([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission().then((permission) => {
        console.log("Notification permission:", permission);
      });
    }
  }, []);

  useEffect(() => {
    if (!notificationsEnabled) return;

    const interval = setInterval(() => {
      const now = new Date();
      tasks.forEach((task) => {
        if (
          task.reminderDateTime &&
          new Date(task.reminderDateTime).getTime() <= now.getTime() &&
          !task.completed &&
          !task.reminderShown
        ) {
          new Notification("Task Reminder", {
            body: `"${task.title}" is due now!`,
          });

          const updatedTasks = tasks.map((t) =>
            t.id === task.id ? { ...t, reminderShown: true } : t
          );
          setTasks(updatedTasks);
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [tasks, notificationsEnabled]);

  const handleAddTask = () => {
    if (!title || !date) return;

    if (editingTask) {
      const updatedTasks = tasks.map((task) =>
        task.id === editingTask.id
          ? { ...task, title, priority, date, category, reminderDateTime }
          : task
      );
      setTasks(updatedTasks);
      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now(),
        title,
        priority,
        date,
        category,
        completed: false,
        reminderDateTime,
        reminderShown: false,
      };
      setTasks([...tasks, newTask]);
    }

    setTitle("");
    setPriority("low");
    setDate("");
    setReminderDateTime("");
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setPriority(task.priority);
    setDate(task.date);
    setReminderDateTime(task.reminderDateTime);
  };

  const handleToggleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const handleClearCompleted = () => {
    const clearTasks = tasks.filter((task) => !task.completed);
    setTasks(clearTasks);
  };

  let displayedTasks = [...tasks];

  if (sortoption === "date-asc") {
    displayedTasks.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (sortoption === "date-desc") {
    displayedTasks.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sortoption === "priority-low") {
    displayedTasks.sort((a, b) => a.priority.localeCompare(b.priority));
  } else if (sortoption === "priority-high") {
    displayedTasks.sort((a, b) => b.priority.localeCompare(a.priority));
  }

  if (filterCategory) {
    displayedTasks = displayedTasks.filter(
      (task) => task.category === filterCategory
    );
  }

  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const paginatedTasks = displayedTasks.slice(
    indexOfFirstTask,
    indexOfLastTask
  );

  //export karva mate no code json

  const handleExportTasks = () => {
    const datastr = JSON.stringify(tasks, null, 2);
    const blob = new Blob([datastr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "tasks.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  //export csv file

  const handleExportTasksCSV = () => {
    if (tasks.length === 0) return;

    const header = Object.keys(tasks[0]).join(",");
    const rows = tasks.map((task) =>
      Object.values(task)
        .map((value) => `"${value}"`)
        .join(",")
    );

    const csvContent = [header, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "task.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filterCategory, sortoption]);

  displayedTasks = displayedTasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Header title="My To-Do App" />
      <AddTaskForm
        title={title}
        setTitle={setTitle}
        priority={priority}
        setPriority={setPriority}
        date={date}
        setDate={setDate}
        category={category}
        setCategory={setCategory}
        reminderDateTime={reminderDateTime}
        setReminderDateTime={setReminderDateTime}
        handleAddTask={handleAddTask}
        notificationsEnabled={notificationsEnabled}
        setNotificationsEnabled={setNotificationsEnabled}
      />

      <div className="max-w-md mx-auto mb-4 flex justify-between items-center">
        <label className="font-medium">Sort by:</label>
        <select
          value={sortoption}
          onChange={(e) => setSortOption(e.target.value)}
          className="w-full mx-auto mb-2 border rounded p-2"
        >
          <option value="date-asc">Date Ascending</option>
          <option value="date-desc">Date Descending</option>
          <option value="priority-low">Priority Low to High</option>
          <option value="priority-high">Priority High to Low</option>
        </select>
      </div>

      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        className="border rounded p-2"
      >
        <option value="">All categories</option>
        {[...new Set(tasks.map((task) => task.category))].map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <div className="max-w-md mx-auto mb-4">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border rounded p-2"
        />
      </div>

      <h2 className="bg-gray-300 border rounded mb-10 text-black p-3 mx-auto">
        Pending Task
      </h2>

      {displayedTasks.filter((task) => !task.completed).length > 0 ? (
        <TaskList
          tasks={displayedTasks.filter((task) => !task.completed)}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
          onToggleComplete={handleToggleComplete}
        />
      ) : (
        <p className="text-center text-gray-500">No pending tasks found</p>
      )}

      <h2 className="bg-gray-300 border rounded mb-10 text-black p-3 mx-auto">
        Complete Task
      </h2>

      {displayedTasks.filter((task) => task.completed).length > 0 ? (
        <TaskList
          tasks={displayedTasks.filter((task) => task.completed)}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
          onToggleComplete={handleToggleComplete}
        />
      ) : (
        <p className="text-center text-gray-500">No completed tasks found</p>
      )}

      <div className="flex justify-center space-x-4 my-4">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Previous
        </button>

        <span>Page {currentPage}</span>

        <button
          disabled={indexOfLastTask >= displayedTasks.length}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Next
        </button>
      </div>

      <button
        onClick={handleClearCompleted}
        className="bg-red-500 text-white mx-auto rounded hover:bg-red-700 p-3"
        disabled={tasks.filter((task) => task.completed).length === 0}
      >
        Clear all completed task
      </button>

      <button
        onClick={handleExportTasks}
        className="bg-blue-500 text-white mx-auto rounded hover:bg-blue-700 p-3 mt-4"
      >
        Export Tasks as JSON
      </button>

      <button
        onClick={handleExportTasksCSV}
        className="bg-green-500 text-white mx-auto rounded hover:bg-green-700 p-3 mt-4"
      >
        Export Tasks as CSV
      </button>

      <ToastContainer />
    </div>
  );
}

export default Home;
