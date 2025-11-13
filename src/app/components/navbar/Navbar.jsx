"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from "next/link";
import styles from "./navi.module.css";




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
</ul>
    </div>
  );
}