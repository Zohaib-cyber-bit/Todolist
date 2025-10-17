"use client";
import { useState } from "react";

function Form({ todos, setTodos }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (title.trim() !== "") {
      setTodos([...todos, { title, desc }]);
      setTitle("");
      setDesc("");
    }
  };

  return (
    <div>
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter todo here"
          className="text-2xl border-zinc-700 border-4 m-4 px-2 py-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter description here"
          className="text-2xl border-zinc-700 border-4 m-4 px-2 py-3"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button className="bg-black text-white px-4 py-3 text-2xl font-bold rounded-2xl m-5">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default Form;
