import React, { useState, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../main";
import styles from "../login.module.css";

export default function Login() {
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  if (isAuthenticated) return <Navigate to="/" />;

  const submitHandle = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "https://nodejs-todoapp-5.onrender.com/api/v1/users/login",
        { email, password },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (data.token) {
        localStorage.setItem("token", data.token);

      }
      
      toast.success(data.message);
      console.log(data.message);
      setIsAuthenticated(true);
      // window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || "An unexpected error occurred. Please try again.");
      setIsAuthenticated(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.authBox}>
        <h2 className={styles.title}>Login</h2>
        <form className={styles.form} onSubmit={submitHandle}>
          <input
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            placeholder="Email"
          />
          <input
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            placeholder="Password"
          />
          <button className={styles.button} type="submit">Login</button>
        </form>
        <p className={styles.toggleText}>
          Or <Link className={styles.toggleButton} to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
