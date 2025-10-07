import React from "react";

const TodoItem = ({ id, title, description, isCompleted, updateHandler, deleteHandler }) => {
    return (
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <p>{isCompleted ? "Completed" : "Not Completed"}</p>
        <button onClick={() => updateHandler(id)}>Update</button>
        <button onClick={() => deleteHandler(id)}>Delete</button>
      </div>
    );
  };
export default TodoItem