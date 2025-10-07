import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Context } from "../main";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "../Privacy.module.css"; // Import Privacy styles
import globalStyles from "../Global.module.css"; // Import Global styles

const Privacy = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);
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
      <div className={styles.banner} id="Privacy">
        <div className={globalStyles.navbar}>
          <ul>
            <li><Link to="/" className={globalStyles.buttonNav}>Home</Link></li>
            <li><Link to="/about" className={globalStyles.buttonNav}>About</Link></li>
        {isAuthenticated ? (
          <>
            <li><button className={globalStyles.buttonNav} onClick={logoutHandler}>Logout</button></li>
            <li><Link to="/profile" className={globalStyles.buttonNav}>Profile</Link></li>
            <li><Link to="/tasks" className={globalStyles.buttonNav}>TASKS</Link></li>
          </>
        ) : (
          <li><Link to="/Login" className={globalStyles.buttonNav}>Login</Link></li>
        )}
          </ul>
        </div>

        <div className={styles.content} id="Home">
          <h1>Privacy Policy</h1>
          <button className={styles.buttonB}><a href="#Downward">&#x25BC;</a></button>
        </div>
      </div>

      <section id="Downward">
        <h1 className={styles.h1Div} style={{ marginTop: "10%" }}>Your Privacy Matters</h1>
        <p className={styles.pDiv}>
          We value your privacy. Read our policy to understand how we handle your data.
        </p>
      </section>

      <footer className={globalStyles.footer}>
        <div className={globalStyles.footerContent}>
          <a href="#Home" className={globalStyles.footerLogo}><img src="Pictures/Logo.png" alt="Logo" /></a>
          <div className={globalStyles.footerSection}>
            <p><b>CHATHUB</b></p>
            <p><b>Express your feelings — it's free and easy.</b></p>
          </div>
          <div className={globalStyles.footerSection}>
            <Link className={globalStyles.underline} to="/privacy">Privacy</Link>
          </div>
          <div className={globalStyles.footerSection}>
            <a href="https://www.facebook.com/login/" className={globalStyles.underline} target="_blank">Facebook</a>
            <a href="https://x.com/i/flow/login" className={globalStyles.underline} target="_blank">Twitter</a>
            <a href="https://in.linkedin.com/" className={globalStyles.underline} target="_blank">LinkedIn</a>
          </div>
          <button className={globalStyles.goToTop}><a href="#Home">GO TO TOP</a></button>
        </div>
        <div className={globalStyles.footerCopyright}>
          <p>Copyright&#169; 2024 All rights reserved. @Chathub</p>
        </div>
      </footer>
    </>
  );
};

export default Privacy;
