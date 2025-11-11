"use client";
//import styles from "../components/register.module.css";
import   "../components/nav.css";
import styles from "../components/reg.module.css";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar.jsx';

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
      //setMessage("You must be logged in to update a task.");
      return;
    }

    //alert(taskTitle);
    //alert(taskDescription);

    try {

      const res = await fetch(`http://localhost:3001/tasks`, {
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
        router.push('/select'); // Redirect after login
      } else {
        alert(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };


  return (
    <div >
        {/* <div>
      
      <ul>
  <li><a href="/select">Task Scheduler</a></li>
  <li><a href="/select">Tasks</a></li>
  <li><a href="#contact">Contact</a></li>
  <li><a href="#about">About</a></li>
</ul>
    </div> */}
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
