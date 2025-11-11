"use client";


import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import '../../components/nav.css';
import styles from "../../components/reg.module.css";

import form from "../components/form.module.css";
import Navbar from '../../components/Navbar.jsx';


interface Task {
  id: number;
  title: string;
  description: string;
  status:string;
}



export async function getTsk() {

    const token = localStorage.getItem("token");
    if (!token) {
      
      return;
    }

    const taskFields: { title?: string; description?: string; status?: string } = {};
    const { id } = useParams();

    const res = await fetch(`http://localhost:3001/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        }
      });
      return res.json();
    }



export default function UpdateTask() {
  const [taskId, setTaskId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const { id } = useParams();

  const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userName, setuserName] = useState('');
    const [error, setError] = useState('');

    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [taskStatus, setTaskStatus] = useState<string | ''>('');
  
    const [tasks, setTasks] = useState<Task| null>(null);
    const [message, setMessage] = useState("");
    const router = useRouter();




  useEffect(() => {
     async function myTsk(){
  
  setMessage("");

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("You must be logged in to view tasks.");
      return;
    }

    try {
  const res = await fetch(`http://localhost:3001/tasks/${id}`, { // 👈 fetch task with ID 1
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data : Task = await res.json();

  if (res.ok) {
    if (data) {
      setTasks(data);
    } else {
      setMessage("Task not found.");
    }
  } else {
    setMessage( "Failed to retrieve task.");
  }
} catch {
  setMessage("Network error. Please try again.");
}

    }

    myTsk();
  }, []);

    
    

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("You must be logged in to update a task.");
      return;
    }

   
    const updatedFields: { title?: string; description?: string; status?: string } = {};
    if (newTitle.trim()) updatedFields.title = newTitle;
    if (newDescription.trim()) updatedFields.description = newDescription;
    if (newStatus.trim()) updatedFields.status = newStatus;

    if (Object.keys(updatedFields).length === 0) {

      alert("Please provide at least one field to update.");
      return;
    }

    

    try {
      const res = await fetch(`http://localhost:3001/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(updatedFields),
      });

      const data = await res.json();

      if (res.ok) {
        //setMessage("Task updated successfully!");
        alert("Task updated successfully!");
        router.push('/select');
      } else {
        setMessage(data.message || "Failed to update task.");
      }
    } catch (err) {
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <div >


    <div> <Navbar/> </div>

    
      
    
      
      <h1 style={{ textAlign: "center"}}>Update Task</h1>
      <form onSubmit={handleUpdate}>
        <div className={styles.container}>
          <hr />

          <label htmlFor="taskTitle"><b>Title</b></label>
          <input
            type="text"
            placeholder={tasks?.title ?? ''}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <label htmlFor="taskDescription"><b>Description</b></label>
          <input
            type="text"
            placeholder={tasks?.description ?? ''}
            name="taskDescription"
            id="taskDescription"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />

          <label htmlFor="taskStatus"><b> Task Status</b></label>
          <select
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value)}
          style={{ marginTop: "0.5rem" }}
        >
          <option value="">-- Select Status --</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select><br/>


          

          <hr />

          <button type="submit" className={styles.registerbtn}>Update Task</button>
        </div>

      </form>
      {message && <p>{message}</p>}


      
    </div>
  );
}
