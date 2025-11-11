"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation';

export class User {
  id: number;
  title: string;
  description: string;
  status : string;

  constructor(id: number, title: string, description: string, status : string) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status=status;
  }
}

export default function RetrieveTasks() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleRetrieveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setTasks([]);

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("You must be logged in to view tasks.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/tasks", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        if (Array.isArray(data) && data.length > 0) {
          setTasks(data);
        } else {
          setMessage("No tasks found.");
        }
      } else {
        setMessage(data.message || "Failed to retrieve tasks.");
      }
    } catch {
      setMessage("Network error. Please try again.");
    }
  };

  const handleCompleted = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setTasks([]);

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("You must be logged in to view tasks.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/tasks?status=completed", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        if (Array.isArray(data) && data.length > 0) {
          setTasks(data);
        } else {
          setMessage("No tasks found.");
        }
      } else {
        setMessage(data.message || "Failed to retrieve tasks.");
      }
    } catch {
      setMessage("Network error. Please try again.");
    }
  };

  const handleDelete = async (taskId: number) => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("You must be logged in to delete tasks.");
      return;
    }

    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      const res = await fetch(`http://localhost:3001/tasks/${taskId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setTasks((prev) => prev.filter((t) => t._id !== taskId));
      } else {
        setMessage(data.message || "Failed to delete task.");
      }
    } catch {
      setMessage("Network error. Please try again.");
    }
  };

  const handleUpdate = (taskId: number) => {
    alert(`Update clicked for task: ${taskId}`);
    router.push('/updateTsk/'+[taskId]);

  };

  handleRetrieveAll;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Retrieve All Tasks</h1>
      <form onSubmit={handleRetrieveAll}>
        <button type="submit" style={{ marginTop: "1rem" }}>
          GET ALL TASKS
        </button>
      </form>

      <form onSubmit={handleCompleted}>
        <button type="submit" style={{ marginTop: "1rem" }}>
          GET ALL Pending
        </button>
      </form>

      {message && <p style={{ color: "red" }}>{message}</p>}

      {tasks.length > 0 && (
  <table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "2rem",
  }}
>
  <thead>
    <tr style={{ backgroundColor: "#f0f0f0" }}>
      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Title</th>
      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Description</th>
      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
      <th style={{ border: "1px solid #ccc", padding: "8px", width: "150px" }}>Actions</th>
    </tr>
  </thead>
  <tbody>
    {tasks.map((task) => (
      <tr key={task._id}>
        <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>
          {task.title}
        </td>
        <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>
          {task.description}
        </td>
        <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>
          {task.status}
        </td>

        {/* Actions Column */}
        <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
            <button
              onClick={() => handleUpdate(task.id)}
              style={{
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                padding: "5px 8px",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              Update
            </button>
            <button
              onClick={() => handleDelete(task.id)}
              style={{
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                padding: "5px 8px",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              Delete
            </button>
          </div>
        </td>
      </tr>
    ))}
  </tbody>
</table>

)}
    </div>
  );
}
