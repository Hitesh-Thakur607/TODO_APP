import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../main";
import toast from "react-hot-toast";
import axios from "axios";
import styles from "../Index.module.css"; // ✅ Import specific styles
import globalStyles from "../Global.module.css"; // ✅ Import global styles

const Index = () => {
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
<div className={styles.container}>
  {/* Navbar */}
  <div className={styles.banner} id="Home">
    <div className={globalStyles.navbar}>
      <ul>
        <li><Link to="/" className={globalStyles.buttonNav}>Home</Link></li>
        <li><Link to="/about" className={globalStyles.buttonNav}>About</Link></li>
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

        {/* Main Content */}
        <div className={styles.content}>
          <h1>Welcome to the World of Web Chat</h1>
          <p><b>THE FUTURE OF COMMUNICATION</b><br />Stay Connected, Stay Engaged</p>
          <button type="button" className={styles.button}>Get Started</button>
          <button className={styles.scrollButton}><a href="#Downward">&#x25BC;</a></button>
        </div>
      </div>

      {/* Chat Rooms Section */}
      <section id="Downward">
        <h1 className={styles.sectionTitle}>Chathub provides a 100% free and efficient way to connect the world</h1>
        <p className={styles.sectionSubtitle}>Here are some of the popular communities ranked <span>#10</span> globally</p>
        <div className={styles.chatRooms}>
          {["Olympics 2024", "World Cup 2024", "FIFA Cast", "Random Chats", "Meme Hub", "Troller", "Astrology", "Sci-Fi", "Entertainment"].map(room => (
            <div key={room} className={styles.chatRoom}>
              {room} <br />
              <button type="button" className={styles.joinButton}>Join Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <a href="#Home" className={styles.footerLogo}>
            <img src="Pictures/Logo.png" alt="Logo" />
          </a>
          <div>
            <p><b>CHATHUB</b></p>
            <p><b>Express your feelings — it's free and easy.</b></p>
          </div>
          <div className={styles.footerLinks}>
            <Link to="/about" className={styles.underline}>About Us</Link>
            <Link to="/privacy" className={styles.underline}>Privacy</Link>
          </div>
          <div className={styles.socialLinks}>
            <a href="https://www.facebook.com/login/" target="_blank" className={styles.underline}>Facebook</a>
            <a href="https://x.com/i/flow/login" target="_blank" className={styles.underline}>Twitter</a>
            <a href="https://in.linkedin.com/" target="_blank" className={styles.underline}>LinkedIn</a>
          </div>
          <button className={styles.topButton}><a href="#Home">GO TO TOP</a></button>
        </div>
        <div className={styles.footerCopyright}>
          <p>Copyright&#169; 2024 All rights reserved. @Chathub</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
