"use client";
import   "../components/navbar/nav.css";
import styles from "../components/reg.module.css";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/navbar/Navbar.jsx';

export default function RegisterForm() {
  const [passwordRepeat, setPasswordRepeat] = useState("");

  const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userName, setuserName] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState("");

    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');

    

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password !== passwordRepeat) {
      alert("Passwords do not match!");
      return;
    }
    console.log({ email, password });
  };

  const formSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== passwordRepeat) {
      alert("Passwords do not match!");
      return;
    }

    setMessage("");

    const token = localStorage.getItem("token");
    if (!token) {
      return;
    }

    try {

      const res = await fetch(process.env.NEXT_PUBLIC_TASK!, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ "title": taskTitle, "description" : taskDescription  }),
      });

      const data = await res.json();

      if (res.ok) {
        

        alert('Task successfully Added');
        router.push(process.env.NEXT_PUBLIC_SELECT!); 
      } else {
        alert(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };


  return (
    <div >
        
    <div> <Navbar/> </div>

      <form onSubmit={formSubmit}>
        <div className={styles.container}>
          <h1>Add New Task</h1>
          <p>Please fill in the fields below</p>
          <hr />

          <label htmlFor="taskTitle"><b>Title</b></label>
          <input
            type="text"
            placeholder="Enter Task Title"
            name="taskTitle"
            id="taskTitle"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            required
          />

          <label htmlFor="taskDescription"><b>Description</b></label>
          <input
            type="text"
            placeholder="Enter Task Description"
            name="taskDescription"
            id="taskDescription"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            required
          />

          

          <hr />

          <button type="submit" className={styles.registerbtn}>Add New Task</button>
        </div>

      </form>
    </div>
  );
}
