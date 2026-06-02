import React, { useState } from "react";

type AddTodoProps = {
  onAddTodo: (title: string) => void;
};

const AddTodo = ({ onAddTodo }: AddTodoProps) => {
  const [title, setTitle] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTodo(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-input">
        <label htmlFor="title">Todo Title: </label>
        <input
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={handleChange}
          required
          autoFocus
        />
      </div>
      <button type="submit">Add Todo</button>
    </form>
  );
};

export default AddTodo;