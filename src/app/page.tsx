
"use client";

import styles from "./components/reg.module.css";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
  const [passwordRepeat, setPasswordRepeat] = useState("");

  const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userName, setuserName] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if(token)
          localStorage.removeItem('token');
      }, []);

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

    

    

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_LOG!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }), 
      });

      const data = await res.json();

      if (res.ok) {
        

        const token = data.access_token;

        localStorage.setItem('token', token);

        alert('Login successful');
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
      <form onSubmit={formSubmit}>
        <div className={styles.container}>
          <h1>Login</h1>
          <p>Please fill the fields below.</p>
          <hr />

          <label htmlFor="email"><b>Email</b></label>
          <input
            type="text"
            placeholder="Enter Email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          

          <label htmlFor="psw"><b>Password</b></label>
          <input
            type="password"
            placeholder="Enter Password"
            name="psw"
            id="psw"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          

          <hr />

          <button type="submit" className={styles.registerbtn}>Login</button>
        </div>

        <div className={styles.signin}>
          <p>
            To create an account <a href={`${process.env.NEXT_PUBLIC_REGISTER}`}>Register here</a>.
          </p>
        </div>
      </form>
    </div>
  );
}
