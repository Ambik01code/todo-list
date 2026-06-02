import Todo from "./Todo";
import type { TodoType } from "../types";

type TodosProps = {
  todos: TodoType[];
  handleDeleteTodo: (id: string) => void; 
};

const Todos = ({ todos, handleDeleteTodo }: TodosProps) => {
  return (
    <section className="todos">
      {todos.map((todo) => (
        <Todo 
          key={todo.id} 
          todo={todo} 
          handleDeleteTodo={handleDeleteTodo} 
        />
      ))}
    </section>
  );
};

export default Todos;
