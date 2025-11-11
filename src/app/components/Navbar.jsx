"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from "next/link";
//import styles from "./Navbar.module.css";
import styles from "./navi.module.css";

/* export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>MySite</div>
      <ul className={styles.navLinks}>
        <li><Link href="/view" className={styles.link}>Home</Link></li>
        <li><Link href="/updateTsk" className={styles.link}>Tasks </Link></li>
        <li><Link href="/updateTsk" className={styles.link}>Tasks 2</Link></li>
      </ul>
    </nav>
  );
} */


export default function Navbar() {

  const router = useRouter();

  useEffect(() => { 
        const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in .");
        router.push('/');
        return;
      } }, []);

  return (
    <div>
      
      <ul>
  <li><a href="/select">Task Scheduler</a></li>
  <li><a href="/select">Tasks</a></li>
  <li style={{ float: 'right' }}><a href="/">logout</a></li>
  {/* <li><a href="#contact">Contact</a></li>
  <li><a href="#about">About</a></li> */}
</ul>
    </div>
  );
}