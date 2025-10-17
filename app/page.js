"use client";
import { useState } from "react";
import Header from "./components/head";
import Form from "./components/form";

export default function Home() {
  const [todos, setTodos] = useState([]);

  const deleteHandler = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  let rendertask = <h2>No Tasks here</h2>;

  if (todos.length > 0) {
    rendertask = todos.map((todo, index) => (
      <li
        className="flex items-center justify-between bg-white p-4 mb-2 rounded shadow"
        key={index}
      >
        <div className="flex items-center gap-120">
          <h3 className="font-bold">{todo.title}</h3>
          <p className="text-gray-600">{todo.desc}</p>
        </div>
        <button
          onClick={() => deleteHandler(index)}
          className="bg-red-500 text-white px-4 py-2 rounded font-bold hover:bg-red-600"
        >
          Delete
        </button>
      </li>
    ));
  }

  return (
    <>
      <Header />
      <Form todos={todos} setTodos={setTodos} />
      <br />
      <div className="p-8 bg-slate-200 min-h-screen">
        <ul>{rendertask}</ul>
      </div>
    </>
  );
}
