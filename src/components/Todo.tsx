import type { TodoType } from "../types";

type TodoProps = {
  todo: TodoType;
  handleDeleteTodo: (id: string) => void;
};

const Todo = ({ todo, handleDeleteTodo }: TodoProps) => {
  return (
    <article className="todo-item">
      <h3>{todo.title}</h3>
      <p>{todo.id}</p>

      <button onClick={() => handleDeleteTodo(todo.id)}>
        Delete Todo
      </button>
    </article>
  );
};

export default Todo;