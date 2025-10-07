import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Context } from "../main";
import styles from "../styles.module.css"; 
import globalStyles from "../Global.module.css"; 

const About = () => {
  const navigate = useNavigate();
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);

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
      <div className={styles.banner} id="About">
        {/* ✅ Navbar using Global Styles */}
        <div className={globalStyles.navbar}>
          <ul>
            <li><Link to="/" className={globalStyles.buttonNav}>Home</Link></li>
            <li><Link to="/privacy" className={globalStyles.buttonNav}>Privacy</Link></li>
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
          <h1>About Us</h1>
          <button className={styles["button-b"]}>
            <a href="#Downward">&#x25BC;</a>
          </button>
        </div>
      </div>

      <section id="Downward">
        <h1 className={styles["h1-div"]} style={{ marginTop: "10%" }}>
          Any issues? Talk freely to us
        </h1>
        <section id="ContactForm">
          <h1 className={styles["h1-div"]}>Get in Touch</h1>
          <form className={styles["contact-form"]}>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" required />

            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" required />

            <label htmlFor="message">Message:</label>
            <textarea id="message" name="message" rows="4" required></textarea>

            <button type="submit" className={styles["contact-form"]}>Send Message</button>
          </form>
        </section>

        <h1 className={styles.end}>Chathub <br />Where Conversations Connect the World</h1>
        <p className={styles["p-div"]}>
          Step into a world of endless conversations and new friendships...
        </p>
      </section>

      <footer className={styles.footer}>
        <div className={styles["footer-content"]}>
          <a href="#Home" className={styles.footer}>
            <img src="Pictures/Logo.png" alt="Logo" />
          </a>
          <div className={styles["footer-section"]}>
            <p><b>CHATHUB</b></p>
            <p><b>Express your feelings — it's free and easy.</b></p>
          </div>
          <div className={styles["footer-section"]}>
            <Link className={styles.underline} to="/about">About Us</Link>
            <Link className={styles.underline} to="/privacy">Privacy</Link>
          </div>
          <div className={styles["footer-section"]}>
            <a
              href="https://www.facebook.com/login/"
              className={styles.underline}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook"></i> Facebook
            </a>
            <a
              href="https://x.com/i/flow/login"
              className={styles.underline}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-twitter"></i> Twitter
            </a>
            <a
              href="https://in.linkedin.com/"
              className={styles.underline}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin"></i> LinkedIn
            </a>
          </div>
          <button className={styles["go-to-top"]}>
            <a href="#Home">GO TO TOP</a>
          </button>
        </div>
        <div className={styles["footer-copyright"]}>
          <p>Copyright&#169; 2024 All rights reserved. @Chathub</p>
        </div>
      </footer>
    </>
  );
};

export default About;
