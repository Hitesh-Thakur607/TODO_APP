import React, { useContext, useEffect, useState } from "react"; // ✅ added useState and useEffect
import { Context } from "../main";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import Todoitem from "../components/Todoitem";
import xstyles from "../Task.module.css"; // ✅ Import specific styles
import globalStyles from "../Global.module.css"; // ✅ Import global styles

const Task = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);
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

  const updateHandler = async (id) => {
    try {
      const { data } = await axios.put(
        `https://nodejs-todoapp-5.onrender.com/api/v1/task/${id}`,
        {},
        { withCredentials: true }
      );
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update task");
    }
  };

  const deleteHandler = async (id) => {
    try {
      const response = await axios.delete(
        `https://nodejs-todoapp-5.onrender.com/api/v1/task/${id}`,
        { withCredentials: true }
      );
      toast.success(response.data.message);
      fetchTasks(); // ✅ Refresh after delete
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete task");
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get("https://nodejs-todoapp-5.onrender.com/api/v1/task/my", {
        withCredentials: true,
      });
      setTasks(res.data.taskData || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch tasks");
      setTasks([]);
    }
  };

  const submitHandle = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "https://nodejs-todoapp-5.onrender.com/api/v1/task/new",
        { title, description },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      toast.success(data.message);
      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    
    <div className="xstyles.container">
        <div className={globalStyles.navbar}>
                   <ul>
                     <li><Link to="/" className={globalStyles.buttonNav}>Home</Link></li>
                     <li><Link to="/about" className={globalStyles.buttonNav}>About</Link></li>
                     <li><Link to="/privacy" className={globalStyles.buttonNav}>Privacy</Link></li>
                     {isAuthenticated ? (
                      
                       <li><button className={globalStyles.buttonNav} onClick={logoutHandler}>Logout</button></li>
                     ) : (
                       <li><Link to="/Login" className={globalStyles.buttonNav}>Login</Link></li>
                       
                     )}
                     {/* <li><Link to="/profile" className={globalStyles.buttonNav}>Profile</Link></li> */}
                   </ul>
                 </div>
                 <br></br>
      <section>
        <form onSubmit={submitHandle}>
          <input
            value={title}
            type="text"
            required
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            value={description}
            type="text"
            required
            placeholder="Description"
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="xstyles.submit">Add Task</button>

        </form>
      </section>

      <section className="xstyles.todosContainer">
        {tasks.map((i) => (
          <Todoitem
            key={i._id}
            title={i.title}
            description={i.description}
            isCompleted={i.isCompleted}
            updateHandler={updateHandler}
            deleteHandler={deleteHandler}
            id={i._id}
          />
        ))}
      </section>
    </div>
  );
};

export default Task;
