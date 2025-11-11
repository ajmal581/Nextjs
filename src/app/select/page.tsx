"use client";

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
export const dynamic = 'force-dynamic';
import   "../components/nav.css";
import styles from "../components/btn.module.css";
import form from "../components/form.module.css";
import Navbar from '../components/Navbar.jsx';


interface Task {
  id: number;
  title: string;
  description: string;
  status:string;
}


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

  const [taskId, setTaskId] = useState<number | ''>('');
  const [taskTemp, setTaskTemp] = useState<number | ''>('');
  const [taskStatus, setTaskStatus] = useState<string | ''>('');


  useEffect(() => {
    //router.refresh();
       async function myTsk(){
        
    
    setMessage("");
    setTasks([]);

    const token = localStorage.getItem("token");
    if (!token) {
      router.push('/');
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
          //setMessage("No tasks found.");
        }
      } else {
        setMessage(data.message || "Failed to retrieve tasks.");
        router.push('/');
      }
    } catch {
      setMessage("Network error. Please try again.");
    }
  
      }
  
      myTsk();
    }, []);



  const handleDelete = async (taskId: number,) => {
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

        alert('Successfully deleted task!');

         window.location.reload();

      } else {
        setMessage(data.message || "Failed to delete task.");
      }
    } catch {
      setMessage("Network error. Please try again.");
    }
  };

  const handleUpdate = (taskId: number) => {
    router.push('/updating/'+[taskId]);

  };

  function MyComponent() {
  const myFunction = () => {
    router.push('/log/');
  };
}

 
const handleClick = () => {
    if (taskId === '') return alert('Please enter a number');
    console.log('Number entered:', taskId);


    async function myTsk(){
    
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
  
      }

  


  };


  const handleTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setTasks([]);


    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("You must be logged in to view tasks.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/tasks/" + taskTemp  , {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setTasks([{ 'id':data.id, 'title' : data.title, 'description': data.description , 'status':data.status},]);
        
      } else {
        setMessage(data.message || "Failed to retrieve tasks.");
      }
    } catch {

    }
  };


  const handleStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("You must be logged in to view tasks.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/tasks?status=" + taskStatus, {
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



  return (
    
    <div >
    
  <div>
    <Navbar/>
  </div>
    
      <h1 style={{ textAlign: "center"}}>Tasks</h1>

<div style={{ textAlign: "center", padding: "20px" }}>
      <button onClick={() => router.push('/createTask')}  className={styles.button}>Add New Task</button>
</div>







<form onSubmit={handleTask} className={form.forminline}>
        <label htmlFor="email">Task Number:</label>
        <input
          type="number"
          id="num"
          placeholder="Enter Task Number here"
          name="email"
          value={taskTemp}
          onChange={(e) => setTaskTemp(Number(e.target.value))}
        />

        <button type="submit" >Submit</button>
      </form>


<form onSubmit={handleStatus} className={form.forminline}>
        <label htmlFor="email">Select Status:</label>

        <select
          value={taskStatus}
          onChange={(e) => setTaskStatus(e.target.value)}
          style={{ marginTop: "0.5rem" }}
        >
          <option value="">-- Select Status --</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select><br/>

        <button type="submit" >Submit</button>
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
      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Id</th>
      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Title</th>
      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Description</th>
      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
      <th style={{ border: "1px solid #ccc", padding: "8px", width: "150px" }}>Actions</th>
    </tr>
  </thead>
  <tbody>
    {tasks.map((task) => (
      <tr key={task.id}>
        <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>
          {task.id}
        </td>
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
