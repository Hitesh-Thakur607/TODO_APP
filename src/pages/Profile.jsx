import React, { useContext } from "react";
import { Context } from "../main";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import styles from "../Profile.module.css";
import globalStyles from "../Global.module.css"; 
import {  useNavigate } from "react-router-dom";
export default function Profile() {
  const { isAuthenticated, setIsAuthenticated, user,setUser } = useContext(Context);
  const navigate = useNavigate();
  const logoutHandler = async () => {
    try {
      await axios.get(`https://nodejs-todoapp-5.onrender.com/api/v1/users/logout`, {
        withCredentials: true,
      });
      toast.success("Logged Out Successfully");
      setIsAuthenticated(false);
      navigate("/Login");
    } catch (error) {
      toast.error(error.message);
      setIsAuthenticated(true);
    }
  };

  return (
    <>
      {/* Navbar */}
         <div className={globalStyles.navbar}>
           <ul>
             <li><Link to="/" className={globalStyles.buttonNav}>Home</Link></li>
             <li><Link to="/about" className={globalStyles.buttonNav}>About</Link></li>
             <li><Link to="/privacy" className={globalStyles.buttonNav}>Privacy</Link></li>
              <li><Link to="/tasks" className={globalStyles.buttonNav}>TASKS</Link></li>
             {isAuthenticated ? (
              
               <li><button className={globalStyles.buttonNav} onClick={logoutHandler}>Logout</button></li>
             ) : (
               <li><Link to="/Login" className={globalStyles.buttonNav}>Login</Link></li>
               
             )}
             {/* <li><Link to="/profile" className={globalStyles.buttonNav}>Profile</Link></li> */}
           </ul>
         </div>

      {/* About Us Section */}
      <div className={styles.profileContainer}>
        <h1>Your Profile</h1>
        <button className={styles.buttonB}>
          <a href="#Downward">&#x25BC;</a>
        </button>
      </div>

      {/* User Profile or Not Authenticated Message */}
      {isAuthenticated && user ? (
        <div className={styles.profileContainer}>
          <div className={styles.profileCard}>
            <h1>Name:{user?.name || "No Name Found"}</h1>
            <p>Email:{user?.email || "No Email Found"}</p>
            <button className={styles.logoutButton} onClick={logoutHandler}>
              Logout
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.notAuthContainer}>
          <h2>User not logged in</h2>
          <Link to="/Login">Return to login page</Link>
        </div>
      )}
    </>
  );
}
