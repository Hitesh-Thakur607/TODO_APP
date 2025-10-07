// App.jsx
import { BrowserRouter , Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Index from './pages/Index';
import Privacy from './pages/Privacy';
import Signup from './pages/Signup';
import About from './pages/About';
import Login from './pages/Login';
import Profile from './pages/Profile'
import Task from './pages/Task'
import {Context} from './main'
import { useContext } from "react"; 
import { useEffect } from 'react';
import axios from 'axios';
function App() {
    const {setUser,setIsAuthenticated}=useContext(Context)
    useEffect(() => {
      const token = localStorage.getItem("token"); // Assuming token is stored in localStorage
      axios
        .get("https://nodejs-todoapp-5.onrender.com/api/v1/users/me", {
          headers: {
            Authorization: `Bearer ${token}`, // Add token to headers
          },
          withCredentials: true,
        })
        .then((res) => {
          setUser(res.data.user);
          setIsAuthenticated(true);
          // console.log(res.data.user); // Debugging
        })
        .catch((error) => {
          console.error("Error fetching user:", error);
          setUser({});
          setIsAuthenticated(false);
        });
    }, []);
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/signup" element={<Signup />} />
<Route path="/" element={<Index />} />
<Route path="/privacy" element={<Privacy />} />
<Route path="/about" element={<About />} />
<Route path="/login" element={<Login />} />
<Route path="/profile" element={<Profile />} />
<Route path="/tasks" element={<Task />} />
      </Routes>
      <Toaster/>
    </BrowserRouter>
  );
}

export default App;