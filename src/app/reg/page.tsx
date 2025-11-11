"use client";
//import styles from "../components/register.module.css";
import styles from "../components/reg.module.css";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
  const [passwordRepeat, setPasswordRepeat] = useState("");

  const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userName, setuserName] = useState('');
    const [error, setError] = useState('');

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

    

    try {
      const res = await fetch('http://localhost:3001/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ "email": email, "password" : password,  "name" : userName  }),
      });

      const data = await res.json();

      if (res.ok) {
        

        if(data.message){
          alert(data.message)
        }else{
          alert('Registration successful');
        }

        
        router.push('/'); // Redirect after login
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
          <h1>Register</h1>
          <p>Please fill in this form to create an account.</p>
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

          <label htmlFor="name"><b>Name</b></label>
          <input
            type="text"
            placeholder="Enter Name"
            name="userName"
            id="userName"
            value={userName}
            onChange={(e) => setuserName(e.target.value)}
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

          <label htmlFor="psw-repeat"><b>Repeat Password</b></label>
          <input
            type="password"
            placeholder="Repeat Password"
            name="psw-repeat"
            id="psw-repeat"
            value={passwordRepeat}
            onChange={(e) => setPasswordRepeat(e.target.value)}
            required
          />

          <hr />

          <button type="submit" className={styles.registerbtn}>Register</button>
        </div>

        <div className={styles.signin}>
          <p>
            Already have an account? <a href="/">Sign in</a>.
          </p>
        </div>
      </form>
    </div>
  );
}
